// Native threads deliver results while the runtime ends in one of four ways. Each round gets a fresh env (worker).
// Reproduce one round with LNM_DELIVERY=<ending>:<seed>.
const assert = require('node:assert/strict');
const { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');

const ENDINGS = ['shutdown', 'detach', 'lifecycle', 'terminate'];
const ROUNDS = 8;
const THREADS = 4;
const PER_THREAD = 40;
const COUNT = THREADS * PER_THREAD;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runWorker() {
  const addon = require(process.env.LNM_ADDON);
  const { ending, seed, calls, notes, settled } = workerData;
  globalThis.__deliver = (id) => { Atomics.add(calls, id, 1); return id; };
  globalThis.__notify = (id) => { Atomics.add(notes, id, 1); };
  addon.deliveryStart(THREADS, PER_THREAD, seed);
  __deliveries.forEach((promise, id) => promise.then(
    (value) => Atomics.add(settled, id, value === id && id % 2 === 0 ? 1 : 100),
    (error) => Atomics.add(settled, id, /odd/.test(error.message) && id % 2 === 1 ? 1 : 100)
  ));
  delete globalThis.__deliveries;
  const pause = seed % 8;
  if (pause) await sleep(pause);
  if (ending === 'terminate') {
    parentPort.postMessage('ready');
    for (;;) await sleep(1);
  }
  if (ending === 'shutdown') addon.shutdown();
  else if (ending === 'detach') addon.detach('task');
  else addon.deliveryDetachLifecycle();
  while (!addon.stats().released) await sleep(1);
}

async function playRound(addon, ending, seed) {
  const shared = () => new Int32Array(new SharedArrayBuffer(COUNT * 4));
  const calls = shared(), notes = shared(), settled = shared();
  const before = addon.stats();
  await new Promise((resolve, reject) => {
    const worker = new Worker(__filename, { workerData: { ending, seed, calls, notes, settled } });
    worker.on('message', () => worker.terminate());
    worker.on('error', reject);
    worker.on('exit', (code) => (code === 0 || ending === 'terminate' ? resolve() : reject(new Error(`worker exit ${code}`))));
  });
  const results = addon.deliveryResult();
  const after = addon.stats();
  assert.equal(after.jsiEntriesInCleanup, before.jsiEntriesInCleanup, 'JSI entered in the cleanup hook');
  assert.equal(after.leaks - before.leaks, ending === 'terminate' ? 1 : 0, 'leaked runtimes');
  for (let id = 0; id < COUNT; id++) {
    const what = `id ${id}: ${results[id]}, called ${calls[id]}, notified ${notes[id]}, settled ${settled[id]}`;
    assert.ok(['resolved', 'closed', 'failed'].includes(results[id]), what);
    assert.ok(calls[id] <= 1 && notes[id] <= 1 && settled[id] <= 1, what);
    if (results[id] === 'resolved') assert.equal(calls[id], 1, what);
    if (results[id] === 'closed') assert.equal(calls[id], 0, what);
    // Termination interrupts the JS function that runs at that moment.
    if (results[id] === 'failed') assert.equal(ending, 'terminate', what);
    if (ending === 'shutdown') assert.ok(results[id] === 'resolved' && notes[id] === 1 && settled[id] === 1, what);
  }
  return results.filter((result) => result === 'resolved').length;
}

async function main() {
  const { addon, checkAsync, finish } = require('./harness.cjs');
  const [only, onlySeed] = (process.env.LNM_DELIVERY ?? '').split(':');
  const delivered = {};
  for (const ending of only ? [only] : ENDINGS) {
    delivered[ending] = [];
    for (const seed of only ? [Number(onlySeed)] : Array.from({ length: ROUNDS }, (_, i) => i * 101)) {
      await checkAsync(`${ending}, seed ${seed}`, async () => delivered[ending].push(await playRound(addon, ending, seed)));
    }
  }
  finish({ suite: 'delivery', submitted: COUNT, delivered });
  addon.detach('task');
}

if (isMainThread) main();
else runWorker();
