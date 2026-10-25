// M0 A7: every finalizer holder node-api-jsi allocates is freed, counted per allocation site (M0 R7).
// Without the node-api-jsi finalizer patch the difference per site equals the holders allocated in that scenario.
const assert = require('node:assert/strict');
const { addon, check, finish } = require('./harness.cjs');

const N = 10_000;
// Holders per scenario, precomputed (NodeApiJsiRuntime.cpp:1733-1747, :1944-1953 at 4b8a4a5).
const SCENARIOS = {
  arraybuffer: { site: 'arraybuffer', holders: N },
  'nativestate-gc': { site: 'nativestate', holders: N },
  'nativestate-replace': { site: 'nativestate', holders: N + 1 }, // initial state + N replacements
  'nativestate-remove': { site: 'nativestate', holders: N },
};

async function collect(site) {
  const deadline = Date.now() + 5000;
  let counts;
  do {
    globalThis.gc();
    await new Promise((resolve) => setImmediate(resolve));
    counts = addon.holderCounts()[site];
  } while (counts.freed < counts.created && Date.now() < deadline);
  return counts;
}

(async () => {
  const observed = {};
  for (const [name, { site, holders }] of Object.entries(SCENARIOS)) {
    addon.holderTrack(true);
    addon.holderScenario(name, N);
    const counts = await collect(site);
    addon.holderTrack(false);
    observed[name] = { site, expected: holders, created: counts.created, freed: counts.freed, diff: counts.created - counts.freed };
    check(`${name}: holders allocated as precomputed`, () => assert.equal(counts.created, holders));
    check(`${name}: every holder freed`, () => assert.equal(counts.freed, counts.created));
  }
  finish({ suite: 'finalizer-alloc', observed });
  addon.detach('task');
})();
