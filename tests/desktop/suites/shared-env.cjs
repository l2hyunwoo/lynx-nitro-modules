// One env, several attach and detach notices: only the first attach installs and only the first detach releases.
// Each case runs in its own worker, whose exit ends the env.
const assert = require('node:assert/strict');
const { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');

const DETACHES = 3;
const CASES = { shared: '', 'after an in-task detach': 'in-task', 'after a graceful detach': 'graceful' };

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// The env ends while a detach on another thread has not returned yet.
async function runEndWhileNotifying(addon) {
  addon.lifecycleDetach(1, 'notifying');
  const deadline = Date.now() + 3000;
  while (addon.detachResult().steps.length < 1 && Date.now() < deadline) await sleep(5);
  addon.endEnv();
  await sleep(50); // Node frees the threadsafe function, and with it the last owner of the dispatcher, on a later turn
  addon.finishNotifying();
  parentPort.postMessage(addon.detachResult());
}

async function runCase() {
  const addon = require(process.env.LNM_ADDON);
  if (workerData.pending === 'notifying') return runEndWhileNotifying(addon);
  const { NitroModules } = require('nitro-core');
  const before = addon.stats();
  const observed = { before, sameHost: [addon.attachAgain(), addon.attachAgain()], attaches: addon.stats().attaches };
  const object = new (NitroModules.getHybridClass('test.TestObjectCpp'))();
  observed.sum = object.addNumbers(1, 2);

  addon.lifecycleDetach(DETACHES, workerData.pending);
  const deadline = Date.now() + 3000;
  while (addon.detachResult().steps.length < DETACHES && Date.now() < deadline) await sleep(5);
  Object.assign(observed, addon.detachResult());

  // A late attach finds the released host. Nitro cannot be installed twice into one global.
  observed.lateSameHost = addon.attachAgain();
  observed.after = addon.stats();
  try {
    object.addNumbers(1, 2);
  } catch (error) {
    observed.callAfterDetach = error.message;
  }
  parentPort.postMessage(observed);
}

function run(name, pending) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(__filename, { workerData: { pending } });
    let reply;
    worker.on('message', (message) => (reply = message));
    worker.on('error', reject);
    worker.on('exit', (code) => (code === 0 && reply ? resolve(reply) : reject(new Error(`${name}: worker exit ${code}`))));
  });
}

async function main() {
  const { addon, check, finish } = require('./harness.cjs');
  const observed = {};
  for (const [name, pending] of Object.entries(CASES)) {
    const start = addon.stats();
    const r = (observed[name] = await run(name, pending));
    r.end = addon.stats();
    check(`${name}: only the first attach installs`, () => {
      assert.equal(r.before.attaches - start.attaches, 1);
      assert.deepEqual(r.sameHost, [1, 1]);
      assert.equal(r.attaches, r.before.attaches);
      assert.equal(r.sum, 3);
    });
    check(`${name}: released before the first lifecycle detach returned, once`, () => {
      const released = { released: 1, releases: start.releases + 1 };
      assert.deepEqual(r.steps, Array(DETACHES).fill(released));
    });
    check(`${name}: a late attach does not install again`, () => {
      assert.equal(r.lateSameHost, 1);
      assert.equal(r.after.attaches, r.before.attaches);
      assert.equal(r.after.released, 1);
      assert.match(r.callAfterDetach, /Runtime disposed/);
    });
    if (pending) check(`${name}: the queued job was cancelled`, () => assert.equal(r.queuedJobCancelled, 1));
    check(`${name}: the env ended without a leak`, () => {
      assert.equal(r.end.leaks, start.leaks);
      assert.equal(r.end.releases - start.releases, 1);
      assert.equal(r.end.cleanups - start.cleanups, 1);
      assert.equal(r.end.jsiEntriesInCleanup, start.jsiEntriesInCleanup);
    });
  }
  // A freed dispatcher aborts the process here.
  const ended = (observed.notifying = await run('notifying', 'notifying'));
  check('env end during a detach on another thread', () => assert.equal(ended.steps[0]?.released, 1));
  finish({ suite: 'shared-env', observed });
  addon.detach('task');
}

if (isMainThread) main();
else runCase();
