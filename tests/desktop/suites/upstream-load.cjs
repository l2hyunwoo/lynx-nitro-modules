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

// Hermes finalizes objects inside gc(). Node finalizes them in the next immediate phase, and it can run many dispatched
// jobs before that phase, so jobs wait for it.
function finalizeBeforeNextJob(addon) {
  const collect = globalThis.gc;
  let held = false;
  globalThis.gc = () => {
    collect();
    if (held) return;
    held = true;
    addon.holdJobs(true);
    setImmediate(() => {
      held = false;
      addon.holdJobs(false);
    });
  };
}

async function runFile() {
  const addon = require(process.env.LNM_ADDON);
  addon.installUpstreamGlobals();
  finalizeBeforeNextJob(addon);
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

// `nm -m -u`: every undefined symbol must come from libSystem, libc++ or the Node executable (bundle loader).
function strictLink(addonPath, allowed) {
  const lines = execFileSync('nm', ['-m', '-u', addonPath], { encoding: 'utf8' }).trim().split('\n');
  const providers = {};
  const offenders = [];
  for (const line of lines) {
    const provider = /\(from ([^)]+)\)/.exec(line)?.[1] ?? (line.includes('dynamically looked up') ? 'dynamic_lookup' : 'unknown');
    providers[provider] = (providers[provider] ?? 0) + 1;
    if (!allowed.includes(provider)) offenders.push(line.trim());
  }
  return { imported: lines.length, providers, offenders };
}

async function main() {
  const { addon, check, checkAsync, failures, finish } = require('./harness.cjs');
  const { NitroModules } = require('nitro-core');
  const table = JSON.parse(fs.readFileSync(process.env.LNM_FIXTURE_TABLE, 'utf8')).table;
  const manifest = JSON.parse(fs.readFileSync(path.join(runner, 'runtime-tests.json'), 'utf8'));
  const ids = Object.values(manifest).flat();
  const observed = {};

  check('strict link', () => {
    // An asan build also imports from the sanitizer runtime it was linked against.
    const allowed = ['libSystem', 'libc++', 'executable', ...(addon.buildProbe === 'asan' ? ['libclang_rt.asan_osx_dynamic'] : [])];
    observed.link = strictLink(process.env.LNM_ADDON, allowed);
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
