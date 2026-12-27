// A destroyed runtime frees its native memory, whenever its last JSI values die.
// Without the node-api-jsi teardown patch each runtime leaves several kilobytes behind.
const assert = require('node:assert/strict');
const { addon, check, finish } = require('./harness.cjs');

const N = 500;
const MAX_BYTES_PER_RUNTIME = 500; // Node allocates a little on its own.

async function heapBytes() {
  for (let i = 0; i < 3; i++) {
    globalThis.gc();
    await new Promise((resolve) => setImmediate(resolve));
  }
  return addon.heapBytes();
}

(async () => {
  const observed = {};
  for (const kind of ['before', 'after', 'other-thread']) {
    addon.repeatRuntimes(kind, 50); // Fills caches.
    const before = await heapBytes();
    addon.repeatRuntimes(kind, N);
    observed[kind] = ((await heapBytes()) - before) / N;
    check(`values die ${kind}: no memory stays per runtime`, () => assert.ok(observed[kind] < MAX_BYTES_PER_RUNTIME, `${observed[kind]} bytes per runtime`));
  }
  finish({ suite: 'runtime-teardown', observed });
  addon.detach('task');
})();
