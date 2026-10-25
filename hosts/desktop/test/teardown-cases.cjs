// Detach scenarios shared by teardown-sync (spec A15), reentrant-host (A21) and detach-modes (M0 A4).
// Each scenario runs in a fresh worker env; checks run on the main thread from the posted results.
const assert = require('node:assert/strict');
const { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function until(predicate, ms) {
  const deadline = Date.now() + ms;
  while (Date.now() < deadline) {
    if (predicate()) return true;
    await sleep(5);
  }
  return false;
}

// Worker side.
const WORKER = {
  async 'other-thread'(addon) {
    addon.teardownStart('other-thread');
    await until(() => addon.teardownResult()?.waiters.length === 3 && addon.stats().released && addon.teardownResult().w0WokeAt > 0, 5000);
  },
  async lifecycle(addon) {
    addon.teardownStart('lifecycle');
    await until(() => addon.teardownResult()?.waiters.length === 3 && addon.stats().released, 3000);
  },
  async reentrant(addon) {
    addon.teardownStart('reentrant');
    const js = {};
    detachHybrid.detach(() => (js.callbackArgSeen = true));
    js.releasedAfterReturn = addon.stats().released;
    await Promise.resolve();
    js.releasedInMicrotask = addon.stats().released;
    js.outerEnd = addon.now();
    await until(() => addon.stats().released, 3000);
    return js;
  },
  async host(addon) {
    addon.teardownStart('host');
    const { NitroModules } = require('nitro-core');
    const c = new (NitroModules.getHybridClass('test.TestObjectCpp'))();
    const report = { reachedLastLine: false };
    // Fixed host-run JS (spec A21): A detaches, then B, C, a 50 ms loop and a pure JS callback.
    addon.hostCall(function event() {
      detachHybrid.detach(() => {});
      try { report.B = detachHybrid.ping(); } catch (error) { report.B = `error: ${error.message}`; }
      try { report.C = c.addNumbers(1, 2); } catch (error) { report.C = `error: ${error.message}`; }
      const end = Date.now() + 50;
      while (Date.now() < end) {}
      report.pure = [1, 2, 3].map((x) => x * 2).reduce((a, b) => a + b);
      report.tOuterEnd = addon.now();
      report.reachedLastLine = true;
    });
    await until(() => addon.stats().released, 3000);
    // After release the host runs JS again in the same env and calls Nitro objects.
    addon.hostCall(function after() {
      try { detachHybrid.ping(); report.afterHybrid = 'returned'; } catch (error) { report.afterHybrid = `JS exception: ${error.message}`; }
      try { c.addNumbers(1, 2); report.afterObject = 'returned'; } catch (error) { report.afterObject = `JS exception: ${error.message}`; }
    });
    await until(() => report.afterObject !== undefined, 2000);
    return report;
  },
  forced(addon) {
    addon.teardownStart('forced');
    parentPort.postMessage({ spinning: true });
    for (;;) {} // a running JS task; the main thread terminates this worker
  },
};

async function workerMain() {
  const addon = require(process.env.LNM_ADDON);
  const js = await WORKER[workerData.name](addon);
  addon.teardownJoin();
  parentPort.postMessage({ result: addon.teardownResult(), stats: addon.stats(), js });
}

function runWorker(name, onMessage) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(__filename, { workerData: { name } });
    let reply;
    worker.on('message', (m) => (onMessage?.(m, worker) ? null : (reply = m)));
    worker.on('error', reject);
    worker.on('exit', (code) => resolve({ ...reply, exitCode: code }));
  });
}

// Main side: each returns observed data and adds checks through `check(name, fn)`.
const SCENARIOS = {
  async 'other-thread'(check) {
    const { result: r, stats } = await runWorker('other-thread');
    const errors = r.waiters.filter((w) => w.outcome.startsWith('error: DispatcherClosed'));
    check('other-thread: W1-W3 woken with an error within t0 + 1 s', () => {
      assert.equal(errors.length, 3);
      for (const w of r.waiters) assert.ok(w.at - r.t0 <= 1000, `${w.at - r.t0} ms`);
    });
    check('other-thread: detach returned within 1 s', () => assert.ok(r.detachReturned - r.t0 <= 1000));
    check('other-thread: runSync after t0 failed within 50 ms', () => assert.ok(r.lateSyncErrorMs >= 0 && r.lateSyncErrorMs <= 50, `${r.lateSyncErrorMs}`));
    check('other-thread: W0 woke with its result after its task', () => {
      assert.equal(r.w0Outcome, 'result');
      assert.ok(r.w0WokeAt >= r.w0Ended);
    });
    check('other-thread: release after W0 ended and within 1 s', () => {
      assert.ok(stats.runtimeDestroyedAt >= r.w0Ended);
      assert.ok(stats.runtimeDestroyedAt - r.w0Ended <= 1000);
    });
    return { waiterMs: r.waiters.map((w) => w.at - r.t0), detachReturnMs: r.detachReturned - r.t0, lateSyncErrorMs: r.lateSyncErrorMs,
      w0: { outcome: r.w0Outcome, endedMs: r.w0Ended - r.t0, wokeMs: r.w0WokeAt - r.t0 }, releasedMs: stats.runtimeDestroyedAt - r.t0 };
  },
  async lifecycle(check) {
    const { result: r, stats } = await runWorker('lifecycle');
    check('lifecycle: W1-W3 woken with an error within t0 + 1 s', () => {
      assert.equal(r.waiters.filter((w) => w.outcome.startsWith('error: DispatcherClosed')).length, 3);
      for (const w of r.waiters) assert.ok(w.at - r.t0 <= 1000);
    });
    check('lifecycle: released before detach returned', () => {
      assert.equal(r.releasedBeforeReturn, 1);
      assert.ok(stats.runtimeDestroyedAt <= r.detachReturned);
    });
    return { waiterMs: r.waiters.map((w) => w.at - r.t0), releasedBeforeReturn: !!r.releasedBeforeReturn };
  },
  async reentrant(check) {
    const { result: r, stats, js } = await runWorker('reentrant');
    check('reentrant: detach returned without release', () => assert.equal(r.releasedInMethod, 0));
    check('reentrant: JSI value and JS callback after t0 in the same method', () => assert.equal(r.callbackRan, 1));
    check('reentrant: runSync after t0 failed at once', () => assert.ok(r.syncThrewInMethod === 1 && r.methodSyncErrorMs <= 50));
    check('reentrant: not released during the outer call or its microtasks', () => {
      assert.equal(js.releasedAfterReturn, 0);
      assert.equal(js.releasedInMicrotask, 0);
    });
    check('reentrant: released on a later JS-thread turn, after the outer call', () => assert.ok(stats.runtimeDestroyedAt >= js.outerEnd));
    return { methodSyncErrorMs: r.methodSyncErrorMs, releasedAfterOuterMs: stats.runtimeDestroyedAt - js.outerEnd };
  },
  async host(check) {
    const { stats, js: report } = await runWorker('host');
    check('host: outer JS reached its last line', () => assert.equal(report.reachedLastLine, true));
    check('host: released at or after t_outer_end', () => assert.ok(stats.runtimeDestroyedAt >= report.tOuterEnd));
    check('host: Nitro calls after release end in JS exceptions', () => {
      assert.match(report.afterHybrid, /^JS exception: /);
      assert.match(report.afterObject, /^JS exception: /);
    });
    return { B: report.B, C: report.C, pure: report.pure, reachedLastLine: report.reachedLastLine,
      releasedAfterOuterMs: stats.runtimeDestroyedAt - report.tOuterEnd, afterHybrid: report.afterHybrid, afterObject: report.afterObject };
  },
  async forced(check, addon) {
    const before = addon.stats();
    let terminatedAt = 0;
    const exit = await runWorker('forced', (m, worker) => {
      if (!m.spinning) return false;
      setTimeout(() => {
        terminatedAt = addon.now();
        worker.terminate();
      }, 50);
      return true;
    });
    await until(() => addon.teardownResult()?.waiters.length === 1 && addon.teardownResult().awaitableRejectedAt > 0, 1500);
    addon.teardownJoin();
    const r = addon.teardownResult();
    const after = addon.stats();
    check('forced: native waiter got an error within 1 s', () => {
      assert.match(r.waiters[0]?.outcome ?? '', /^error: DispatcherClosed/);
      assert.ok(r.waiters[0].at - terminatedAt <= 1000);
    });
    check('forced: awaitable rejected with DispatcherClosed within 1 s', () => {
      assert.equal(r.awaitableError, 'DispatcherClosed');
      assert.ok(r.awaitableRejectedAt - terminatedAt <= 1000);
    });
    check('forced: no JSI entry in the cleanup hook', () => assert.equal(after.jsiEntriesInCleanup - before.jsiEntriesInCleanup, 0));
    check('forced: leak counter is 1', () => assert.equal(after.leaks - before.leaks, 1));
    return { exitCode: exit.exitCode, waiterMs: r.waiters[0] && r.waiters[0].at - terminatedAt, awaitableMs: r.awaitableRejectedAt - terminatedAt,
      leaks: after.leaks - before.leaks, jsiEntriesInCleanup: after.jsiEntriesInCleanup - before.jsiEntriesInCleanup };
  },
};

async function runSuite(suite, names) {
  const { addon, check, finish } = require('./harness.cjs');
  const observed = {};
  for (const name of names) observed[name] = await SCENARIOS[name](check, addon);
  finish({ suite, observed });
  addon.detach('task');
}

if (!isMainThread) workerMain();
module.exports = { runSuite };
