const assert = require('node:assert/strict');
const { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runWorker() {
  const addon = require(process.env.LNM_ADDON);
  const observations = { calls: 0, value: null, error: null, reactionBeforeRelease: false };
  globalThis.__gracefulOk = () => { observations.calls++; return 42; };
  globalThis.__gracefulError = () => { observations.calls++; throw new Error('original failure'); };
  if (workerData === 'shutdown') {
    addon.gracefulStart('empty-init');
    addon.requestStart();
    addon.shutdown();
    addon.shutdown();
    assert.throws(() => addon.requestStart(), /HostClosing/);
    await sleep(30);
    assert.equal(addon.stats().released, 0, 'delayed producer keeps runtime alive');
    let value;
    let beforeRelease;
    globalThis.__requestPromise.then((v) => {
      value = v;
      beforeRelease = !addon.stats().released;
      addon.gracefulFollowup();
    });
    addon.requestFinish();
    await sleep(30);
    assert.equal(value, 73, 'completion is delivered while another request is pending');
    assert.equal(addon.stats().released, 0, 'every admitted request must finish');
    addon.requestRelease();
    const deadline = Date.now() + 3000;
    while (!addon.stats().released && Date.now() < deadline) await sleep(10);
    assert.throws(() => addon.requestStart(), /HostClosing/);
    parentPort.postMessage({ value, beforeRelease, native: addon.gracefulResult(), stats: addon.stats() });
    return;
  }
  addon.gracefulStart(workerData);
  globalThis.__gracefulOkPromise?.then((value) => {
    observations.value = value;
    observations.reactionBeforeRelease = !addon.stats().released;
    addon.gracefulFollowup();
  }).catch((e) => { observations.unexpected = e.message; });
  globalThis.__gracefulErrorPromise?.catch((e) => { observations.error = e.message; });
  const deadline = Date.now() + 3000;
  while (!addon.stats().released && Date.now() < deadline) await sleep(10);
  parentPort.postMessage({ ...observations, native: addon.gracefulResult(), stats: addon.stats() });
}

async function main() {
  const { addon, check, finish } = require('./harness.cjs');
  const observed = {};
  for (const site of ['task', 'other', 'reentrant', 'empty', 'mixed', 'shutdown']) {
    observed[site] = await new Promise((resolve, reject) => {
      const worker = new Worker(__filename, { workerData: site });
      let result;
      worker.on('message', (value) => { result = value; });
      worker.on('error', reject);
      worker.on('exit', (code) => code === 0 && result ? resolve(result) : reject(new Error(`worker exit ${code}`)));
    });
    const r = observed[site];
    if (site === 'shutdown') {
      check('shutdown: gate, producer wait, Promise reaction and release', () => {
        assert.equal(r.value, 73);
        assert.equal(r.beforeRelease, true);
        assert.equal(r.native.followups, 1);
        assert.equal(r.stats.released, 1);
        assert.equal(r.stats.leaks, 0);
        assert.equal(r.stats.jsiEntriesInCleanup, 0);
      });
      continue;
    }
    if (site === 'empty') {
      check('empty: repeated graceful detach releases without running work', () => {
        assert.equal(r.calls, 0);
        assert.equal(r.stats.released, 1);
        assert.equal(r.stats.leaks, 0);
        assert.equal(r.stats.jsiEntriesInCleanup, 0);
      });
      continue;
    }
    check(`${site}: queued callbacks and original errors reach JS`, () => {
      assert.equal(r.calls, 2);
      assert.equal(r.value, 42);
      assert.match(r.error, /original failure/);
      assert.equal(r.unexpected, undefined);
    });
    check(`${site}: reactions and followup finish before release`, () => {
      assert.equal(r.reactionBeforeRelease, true);
      assert.equal(r.native.ready, 2);
      assert.equal(r.native.followups, 1);
      assert.equal(r.stats.released, 1);
    });
    check(`${site}: captures die on owner thread before runtime`, () => {
      assert.equal(r.native.destroyed, 1);
      assert.equal(r.native.offThread, 0);
      assert.equal(r.native.afterRelease, 0);
      assert.equal(r.stats.jsiEntriesInCleanup, 0);
      assert.equal(r.stats.leaks, 0);
    });
  }
  finish({ suite: 'graceful-detach', observed });
  addon.detach('task');
}

if (isMainThread) main();
else runWorker();
