// M0 A3: cancelled awaitables reject with DispatcherClosed within 1 s; JSI closures die on the JS thread after the
// running task. Each case gets a fresh env (worker). Run without the nitro-core patch, the rejections never come.
const assert = require('node:assert/strict');
const { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');

const CASES = ['queued', 'after-close', 'combined'];
const WAIT_MS = 3000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runCase() {
  const addon = require(process.env.LNM_ADDON);
  const name = workerData.name;
  const js = { reactedAt: null, reaction: null };
  addon.cancelStart(name);
  if (name === 'combined') {
    globalThis.__cancelJsPromise.then(
      () => ((js.reaction = 'resolved'), (js.reactedAt = addon.now())),
      (error) => ((js.reaction = `rejected: ${error?.message}`), (js.reactedAt = addon.now()))
    );
  }
  const expected = name === 'combined' ? 2 : 1;
  const deadline = Date.now() + WAIT_MS;
  let result;
  while (Date.now() < deadline) {
    result = addon.cancelResult();
    if (result && Object.keys(result.rejects).length >= expected && addon.stats().released) break;
    await sleep(10);
  }
  await sleep(300); // a JS reaction, if any, gets a few more turns
  addon.cancelJoin();
  parentPort.postMessage({ result: addon.cancelResult(), stats: addon.stats(), js, timedOut: Date.now() >= deadline });
}

async function main() {
  const { addon, check, finish } = require('./harness.cjs');
  const observed = {};
  for (const name of CASES) {
    const message = await new Promise((resolve, reject) => {
      const worker = new Worker(__filename, { workerData: { name } });
      let reply;
      worker.on('message', (m) => (reply = m));
      worker.on('error', reject);
      worker.on('exit', (code) => (reply ? resolve(reply) : reject(new Error(`${name}: worker exit ${code}`))));
    });
    const { result: r, stats, js, timedOut } = message;
    const rejectDelays = Object.fromEntries(Object.entries(r?.rejects ?? {}).map(([label, at]) => [label, at - r.t0]));
    observed[name] = { timedOut, rejectDelays, rejectMessage: r?.rejectMessage, detachReturnMs: r && r.detachReturned - r.t0, resolves: r?.resolves,
      trackers: r && { destroyed: r.trackersDestroyed, offJs: r.trackersOffJs, afterRelease: r.trackersAfterRelease },
      releasedAfterT0Ms: stats.runtimeDestroyedAt - r?.t0, lastTrackerDestroyedMs: r && r.lastTrackerDestroyed - r.t0,
      jobMs: r && { started: r.jobStarted - r.t0, ended: r.jobEnded - r.t0 }, syncResult: r?.syncResult, js };
    const expected = name === 'combined' ? ['js-held', 'native-held'] : [name];
    check(`${name}: every awaitable rejected (no timeout)`, () => assert.deepEqual(Object.keys(rejectDelays).sort(), expected));
    check(`${name}: DispatcherClosed`, () => assert.equal(r.rejectMessage, 'DispatcherClosed'));
    check(`${name}: rejected within t0 + 1 s`, () => { for (const ms of Object.values(rejectDelays)) assert.ok(ms <= 1000, `${ms} ms`); });
    check(`${name}: detach returned within 1 s`, () => assert.ok(r.detachReturned - r.t0 < 1000));
    check(`${name}: cancelled work never ran`, () => assert.equal(r.resolves, 0));
    check(`${name}: closures destroyed on the JS thread before the runtime`, () => {
      assert.equal(r.trackersDestroyed, expected.length);
      assert.equal(r.trackersOffJs, 0);
      assert.equal(r.trackersAfterRelease, 0);
      assert.ok(r.lastTrackerDestroyed <= stats.runtimeDestroyedAt);
    });
    if (name === 'combined') {
      check('combined: running task finished with its result', () => assert.equal(r.syncResult, 1));
      check('combined: JSI closures destroyed after the running task', () => assert.ok(r.lastTrackerDestroyed >= r.jobEnded));
      check('combined: release within 1 s after the running task', () => {
        assert.ok(stats.runtimeDestroyedAt >= r.jobEnded);
        assert.ok(stats.runtimeDestroyedAt - r.jobEnded < 1000);
      });
    }
  }
  finish({ suite: 'cancel', observed });
  addon.detach('task');
}

if (isMainThread) main();
else runCase();
