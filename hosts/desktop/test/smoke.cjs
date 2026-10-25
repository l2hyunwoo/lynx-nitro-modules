// Spec A22: pinned Hermes JSI + node-api-jsi + npm nitro-core, imported in Node and called through a C++ fixture.
const assert = require('node:assert/strict');
const { addon, check, finish } = require('./harness.cjs');
const { NitroModules } = require('nitro-core');
const pkg = require('nitro-core/package.json');

const observed = {};
check('nitro-core import', () => {
  observed.version = NitroModules.version;
  assert.equal(NitroModules.version, pkg.version);
});
check('getHybridClass is a function', () => {
  observed.getHybridClass = typeof NitroModules.getHybridClass;
  assert.equal(typeof NitroModules.getHybridClass, 'function');
});
check('createHybridObject is undefined', () => {
  observed.createHybridObject = typeof NitroModules.createHybridObject;
  assert.equal(typeof NitroModules.createHybridObject, 'undefined');
});
check('C++ fixture roundtrip', () => {
  const TestObjectCpp = NitroModules.getHybridClass('test.TestObjectCpp');
  const object = new TestObjectCpp();
  observed.addNumbers = object.addNumbers(5, 13);
  assert.equal(observed.addNumbers, 18);
  assert.equal(object.addNumbers(-7.5, 2.25), -5.25);
});

finish({ suite: 'smoke', observed });
addon.detach('task');
