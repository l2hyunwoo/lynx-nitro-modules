// M0 A6 (Node): validate the observation counter first, then check that a Nitro native ArrayBuffer is counted once.
const assert = require('node:assert/strict');
const { addon, check, finish } = require('./harness.cjs');
const { NitroModules } = require('nitro-core');

const MIB = 1024 * 1024;
const SIZE = 64 * MIB;
const observed = {};

// Sensitivity control: a direct engine report that bypasses the core must move the counter by 64 MiB +-10 %.
const beforeDirect = addon.externalTotal();
addon.reportExternal(SIZE);
observed.sensitivity = addon.externalTotal() - beforeDirect;
addon.reportExternal(-SIZE);
const valid = Math.abs(observed.sensitivity - SIZE) <= SIZE * 0.1;
check('Node counter reacts to a direct 64 MiB report', () => assert.ok(valid, `${observed.sensitivity}`));

if (valid) {
  const core = addon.coreAdjustments();
  const before = addon.externalTotal();
  const buffer = NitroModules.createNativeArrayBuffer(SIZE);
  observed.increase = addon.externalTotal() - before;
  observed.ratio = observed.increase / SIZE;
  observed.coreCallsForBuffer = addon.coreAdjustments().calls - core.calls;
  observed.byteLength = buffer.byteLength;
  check('native ArrayBuffer counted once (0.9-1.1 x 64 MiB)', () => assert.ok(observed.ratio >= 0.9 && observed.ratio <= 1.1, `${observed.ratio}`));
  check('core forwarded no pressure for the ArrayBuffer', () => assert.equal(observed.coreCallsForBuffer, 0));
}
observed.verdict = !valid ? 'not measurable' : observed.ratio >= 0.9 && observed.ratio <= 1.1 ? 'pass' : observed.ratio > 1.8 ? 'double count' : 'not counted';
finish({ suite: 'memory-double-count', observed });
addon.detach('task');
