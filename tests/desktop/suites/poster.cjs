// Work for the JS thread goes through a poster of the host instead of a threadsafe function. Each case gets a fresh env.
const assert = require('node:assert/strict');
const { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');

const SUBMITTED = { ran: 0, offThread: 0, syncReturned: 0, syncRejected: 0 };
const turn = () => new Promise((resolve) => setImmediate(resolve));

const cases = {
  async delivers(addon) {
    addon.posterSubmit();
    assert.equal(addon.posterStats().posted, 2, 'one turn per submission');
    assert.equal(addon.runPosted(), true);
    assert.equal(addon.runPosted(), true);
    assert.equal(addon.runPosted(), false);
    assert.deepEqual(addon.posterOutcome(), { ...SUBMITTED, ran: 2, syncReturned: 1 });
    addon.detach('task');
    assert.equal(addon.stats().released, 0, 'a detach inside a task releases in a later turn');
    assert.equal(addon.runPosted(), true);
    assert.equal(addon.stats().released, 1);
  },
  // Another thread closes the queue first; the turns of the cancelled work and of the release come later.
  async 'detach elsewhere'(addon) {
    addon.posterSubmit();
    addon.posterDetachElsewhere();
    assert.deepEqual(addon.posterOutcome(), { ...SUBMITTED, syncRejected: 1 });
    assert.equal(addon.stats().released, 0);
    while (addon.runPosted()) await turn();
    assert.deepEqual(addon.posterOutcome(), { ...SUBMITTED, syncRejected: 1 });
    assert.equal(addon.stats().released, 1);
  },
  // The host ends the env while turns are still queued, and runs them afterwards.
  async 'env ends first'(addon) {
    addon.posterSubmit();
    addon.posterDetachLifecycle();
    assert.equal(addon.stats().released, 1);
    assert.deepEqual(addon.posterOutcome(), { ...SUBMITTED, syncRejected: 1 });
  },
  async 'env ends without detach'(addon) {
    addon.posterSubmit();
  },
};

async function runWorker() {
  globalThis.__usePoster = true;
  const addon = require(process.env.LNM_ADDON);
  await cases[workerData](addon);
  parentPort.postMessage(addon.posterStats());
}

async function main() {
  const { addon, checkAsync, finish } = require('./harness.cjs');
  const observed = {};
  for (const name of Object.keys(cases)) {
    await checkAsync(name, async () => {
      const before = addon.stats();
      const stats = await new Promise((resolve, reject) => {
        const worker = new Worker(__filename, { workerData: name });
        let result;
        worker.on('message', (value) => { result = value; });
        worker.on('error', reject);
        worker.on('exit', (code) => (code === 0 && result ? resolve(result) : reject(new Error(`worker exit ${code}`))));
      });
      const outcomeAfter = addon.posterOutcome();
      const leftovers = addon.runLeftovers();
      const after = addon.stats();
      observed[name] = { ...stats, leftovers, outcomeAfter };
      const endsEarly = name.startsWith('env ends');
      assert.equal(stats.threadsafeFunctions, 0);
      assert.equal(leftovers, endsEarly ? 2 : 0);
      assert.deepEqual(addon.posterOutcome(), outcomeAfter, 'a turn after the env ended does nothing');
      if (endsEarly) assert.equal(outcomeAfter.ran, 0);
      assert.equal(after.leaks - before.leaks, name === 'env ends without detach' ? 1 : 0);
      assert.equal(after.jsiEntriesInCleanup, before.jsiEntriesInCleanup);
    });
  }
  finish({ suite: 'poster', observed });
  addon.detach('task');
}

if (isMainThread) main();
else runWorker();
