// Every finalizer holder node-api-jsi allocates is freed, counted per allocation site.
// Without the node-api-jsi finalizer patch the difference per site equals the holders allocated in that scenario.
const assert = require('node:assert/strict');
const { addon, check, finish } = require('./harness.cjs');

const N = 10_000;
// Holders and native states per scenario, precomputed. An object keeps one holder when its native state is replaced.
const SCENARIOS = {
  arraybuffer: { site: 'arraybuffer', holders: N, states: 0 },
  'nativestate-gc': { site: 'nativestate', holders: N, states: N },
  'nativestate-replace': { site: 'nativestate', holders: 1, states: N + 1 }, // initial state + N replacements
  'nativestate-remove': { site: 'nativestate', holders: N, states: N },
};

async function collect(site) {
  const deadline = Date.now() + 5000;
  let counts;
  do {
    globalThis.gc();
    await new Promise((resolve) => setImmediate(resolve));
    const { statesCreated, statesDestroyed, ...sites } = addon.holderCounts();
    counts = { ...sites[site], statesCreated, statesDestroyed };
  } while ((counts.freed < counts.created || counts.statesDestroyed < counts.statesCreated) && Date.now() < deadline);
  return counts;
}

(async () => {
  const observed = {};
  for (const [name, { site, holders, states }] of Object.entries(SCENARIOS)) {
    addon.holderTrack(true);
    addon.holderScenario(name, N);
    const counts = await collect(site);
    addon.holderTrack(false);
    observed[name] = { site, expected: holders, created: counts.created, freed: counts.freed, diff: counts.created - counts.freed, states: counts.statesDestroyed };
    check(`${name}: holders allocated as precomputed`, () => assert.equal(counts.created, holders));
    check(`${name}: every holder freed`, () => assert.equal(counts.freed, counts.created));
    check(`${name}: native states created as precomputed`, () => assert.equal(counts.statesCreated, states));
    check(`${name}: every native state destroyed once`, () => assert.equal(counts.statesDestroyed, states));
  }
  finish({ suite: 'finalizer-alloc', observed });
  addon.detach('task');
})();
