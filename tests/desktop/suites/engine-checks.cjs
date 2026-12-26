// The engine checks that the Android tests run on PrimJS, here on Node's own Node-API. The checks that need a GC are left
// out, because Node runs finalizers later on the event loop; finalizer-alloc covers them.
const assert = require('node:assert/strict');
const { addon, check, finish } = require('./harness.cjs');

const NAMES = ['scripts', 'classes', 'membersCheckThis', 'objectsKeptByAFailingFunction', 'nativeStateIsPerObject',
  'hostObjectsDoNotSeeNativeState'];
for (const name of NAMES) check(name, () => assert.equal(addon.engineCheck(name), ''));

// An env with the differences of PrimJS: Node-API functions are not constructors, so the attach itself already runs a
// script, and napi_wrap is not usable.
const BUILTINS = ['Object', 'Array', 'Error', 'Symbol', 'Proxy', 'Promise', 'Function', 'BigInt', 'ArrayBuffer', 'String', 'Date', 'Map', 'Reflect',
  'TypeError'];
const load = (builtins) => {
  globalThis.__primJsGlobal = Object.fromEntries(builtins.map((name) => [name, globalThis[name]]));
  addon.usePrimJsLikeEnvForNextLoad();
  const module = { exports: {} };
  process.dlopen(module, process.env.LNM_ADDON);
  return module;
};
check('an attach that fails halfway is undone', () => {
  assert.throws(() => load(BUILTINS.filter((name) => name !== 'Reflect')), /Reflect/);
});
const primJsLike = load(BUILTINS);
// Node, unlike PrimJS, does not set properties while an exception is pending, which keeping an object needs here.
for (const name of NAMES.filter((name) => name !== 'objectsKeptByAFailingFunction')) {
  check(`${name} with a Node-API like PrimJS`, () => assert.equal(primJsLike.exports.engineCheck(name), ''));
}
check('NitroModulesProxy with a Node-API like PrimJS', () => {
  const TestObject = __primJsGlobal.NitroModulesProxy.getHybridClass('test.TestObjectCpp');
  assert.equal(new TestObject().addNumbers(1, 2), 3);
});

finish({ suite: 'engine-checks' });
primJsLike.exports.detach('task');
addon.detach('task');
