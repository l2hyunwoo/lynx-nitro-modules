// Strict link, a real C++ fixture, and the unmodified upstream bundle with table-driven skips.
// Like the upstream Hermes host, each test file runs in a fresh runtime: here, one worker (own env) per file.
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');
const { judgeCases } = require('./known-failures.cjs');

const root = path.join(__dirname, '../../..');
const runner = path.join(root, 'tests/upstream/test-runner/build');
const UNAVAILABLE = 'platform fixture unavailable on desktop';
const DEFAULT_TIMEOUT_MS = 10_000;

function loadBundle() {
  vm.runInThisContext(fs.readFileSync(path.join(runner, 'runtime-tests.js'), 'utf8'), { filename: 'runtime-tests.js' });
}

function withTimeout(promise, ms) {
  let timer;
  return Promise.race([promise, new Promise((_, reject) => (timer = setTimeout(() => reject(new Error(`Timed out after ${ms}ms`)), ms)))]).finally(() => clearTimeout(timer));
}

// Hermes finalizes objects inside gc(). Node finalizes them in the next immediate phase, and the bundle can continue
// before that phase in two ways, so both wait for it: jobs that are already dispatched, and native promises that settled
// before they reached JS, which Nitro passes to Promise.resolve() without a job.
function finalizeBeforeContinuing(addon) {
  const collect = globalThis.gc;
  const resolve = Promise.resolve;
  let finalized = null;
  globalThis.gc = () => {
    collect();
    if (finalized) return;
    addon.holdJobs(true);
    finalized = new Promise((done) => {
      setImmediate(() => {
        finalized = null;
        addon.holdJobs(false);
        done();
      });
    });
  };
  Promise.resolve = function (value) {
    return finalized && !(value instanceof Promise) ? finalized.then(() => value) : resolve.call(this, value);
  };
}

async function runFile() {
  const addon = require(process.env.LNM_ADDON);
  addon.installUpstreamGlobals();
  finalizeBeforeContinuing(addon);
  const results = {};
  try {
    loadBundle();
  } catch (error) {
    parentPort.postMessage({ loadError: String(error?.stack ?? error) });
    addon.detach('task');
    return;
  }
  for (const id of workerData.ids) {
    fs.writeSync(2, `[case] ${id}\n`); // names the case if the process dies inside it
    try {
      await withTimeout(runNitroTest(id), getNitroTestTimeoutMs(id) ?? DEFAULT_TIMEOUT_MS);
      results[id] = { status: 'passed' };
    } catch (error) {
      const message = String(error?.stack ?? error);
      results[id] = { status: 'failed', stub: message.includes(UNAVAILABLE), error: message.split('\n').slice(0, 3).join(' | ') };
    }
  }
  parentPort.postMessage({ results });
  addon.detach('task');
}

// These tools must not load the sanitizer that is preloaded into this process.
const tool = (name, ...args) => execFileSync(name, args, { encoding: 'utf8', maxBuffer: 1 << 28, env: { ...process.env, LD_PRELOAD: '' } });
const nm = (...args) => tool('nm', ...args).trim().split('\n');

// Every undefined symbol must come from a system library or the Node executable (bundle loader).
function macImports(addonPath) {
  return nm('-m', '-u', addonPath).map((line) => {
    const provider = /\(from ([^)]+)\)/.exec(line)?.[1] ?? (line.includes('dynamically looked up') ? 'dynamic_lookup' : 'unknown');
    return { symbol: line.trim(), provider };
  });
}

// ELF does not record which library a symbol comes from, so this searches in the order of the loader: executable first.
function linuxImports(addonPath) {
  const defined = (file) => nm('-D', '--defined-only', file).map((line) => line.split(' ').at(-1));
  const names = (symbols) => new Set(symbols.map((symbol) => symbol.replace(/@.*/, '')));
  const libraries = [...tool('ldd', addonPath).matchAll(/^\s*(?:\S+ => )?(\/\S+) \(/gm)].map((m) => m[1]);
  if (process.env.LD_PRELOAD) libraries.push(process.env.LD_PRELOAD); // the sanitizer runtime
  const providers = [
    // The executable holds copies of glibc's variables, such as stderr, under glibc's versions.
    { name: 'executable', symbols: names(defined(process.execPath).filter((symbol) => !symbol.includes('@GLIBC'))) },
    ...libraries.map((file) => ({ name: path.basename(file).replace(/(-x86[_-]64|-aarch64)?\.so.*/, ''), symbols: names(defined(file)) })),
  ];
  // Weak symbols may stay undefined.
  return nm('-D', '--undefined-only', addonPath).filter((line) => !/^\s*w /.test(line)).map((line) => {
    const symbol = line.trim().split(' ').at(-1).replace(/@.*/, '');
    return { symbol, provider: providers.find((p) => p.symbols.has(symbol))?.name ?? 'unknown' };
  });
}

function strictLink(addonPath, build) {
  const mac = process.platform === 'darwin';
  const system = mac ? ['libSystem', 'libc++'] : ['libc', 'libm', 'libgcc_s', 'ld-linux'];
  const sanitizer = mac ? `libclang_rt.${build}_osx_dynamic` : `libclang_rt.${build}`;
  const allowed = [...system, 'executable', ...(build === 'debug' ? [] : [sanitizer])];
  const imports = (mac ? macImports : linuxImports)(addonPath);
  const providers = {};
  for (const { provider } of imports) providers[provider] = (providers[provider] ?? 0) + 1;
  // Only Node-API may come from Node itself: the addon must not pick up the C++ library inside Node.
  const allowedImport = ({ symbol, provider }) => allowed.includes(provider) && (mac || provider !== 'executable' || /^(napi|node_api)_/.test(symbol));
  return { imported: imports.length, providers, offenders: imports.filter((i) => !allowedImport(i)).map((i) => `${i.symbol} (${i.provider})`) };
}

async function main() {
  const { addon, check, checkAsync, failures, finish } = require('./harness.cjs');
  const { NitroModules } = require('nitro-core');
  const table = JSON.parse(fs.readFileSync(process.env.LNM_FIXTURE_TABLE, 'utf8')).table;
  const manifest = JSON.parse(fs.readFileSync(path.join(runner, 'runtime-tests.json'), 'utf8'));
  const ids = Object.values(manifest).flat();
  const observed = {};

  check('strict link', () => {
    observed.link = strictLink(process.env.LNM_ADDON, addon.buildProbe);
    assert.deepEqual(observed.link.offenders, []);
  });
  check('TestObjectCpp roundtrip', () => {
    const object = new (NitroModules.getHybridClass('test.TestObjectCpp'))();
    observed.addNumbers = object.addNumbers(5, 13);
    assert.equal(observed.addNumbers, 18);
  });
  check('bundle loads without exceptions', () => loadBundle());
  check('registered cases equal the manifest', () => {
    let registered = 0;
    for (const id of ids) if (getNitroTestTimeoutMs(id) !== null) registered++;
    assert.throws(() => getNitroTestTimeoutMs('unknown case'), /Unknown Nitro test/);
    observed.registered = registered;
    observed.manifest = ids.length;
    assert.equal(registered, ids.length);
    assert.equal(Object.keys(table).length, ids.length);
  });

  const results = {};
  for (const id of ids) if (!table[id].desktop) results[id] = { status: 'skipped', category: 'platform-fixture' };
  await checkAsync('run table-true cases', async () => {
    for (const [file, fileIds] of Object.entries(manifest)) {
      const run = fileIds.filter((id) => table[id].desktop);
      if (!run.length) continue;
      const message = await new Promise((resolve, reject) => {
        const worker = new Worker(__filename, { workerData: { ids: run } });
        let reply;
        worker.on('message', (m) => (reply = m));
        worker.on('error', reject);
        worker.on('exit', (code) => (code === 0 && reply ? resolve(reply) : reject(new Error(`${file}: worker exit ${code}`))));
      });
      if (message.loadError) throw new Error(`${file}: bundle load failed: ${message.loadError}`);
      Object.assign(results, message.results);
    }
  });
  const statuses = Object.values(results);
  observed.cases = {
    total: statuses.length,
    skipped: statuses.filter((r) => r.status === 'skipped').length,
    passed: statuses.filter((r) => r.status === 'passed').length,
    failed: statuses.filter((r) => r.status === 'failed').length,
    stub_failures: statuses.filter((r) => r.stub).length,
  };
  check('every manifest case has a result', () => assert.equal(statuses.length, ids.length));
  check('no stub-exception failures', () => assert.equal(observed.cases.stub_failures, 0));
  const failed = Object.fromEntries(Object.entries(results).filter(([, r]) => r.status === 'failed'));
  const known = JSON.parse(fs.readFileSync(path.join(__dirname, '../known-failures.json'), 'utf8'));
  failures.push(...judgeCases(results, known));
  observed.flaky = Object.fromEntries(Object.keys(known).filter((id) => known[id].kind === 'flaky').map((id) => [id, results[id]?.status ?? 'missing']));
  finish({ suite: 'upstream-load', observed, failed });
  addon.detach('task');
}

if (isMainThread) main();
else runFile();
