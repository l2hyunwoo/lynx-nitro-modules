// Two envs on one thread, each with its own Node-API table: every call must use the table of its own env,
// also after the other env ended.
const assert = require('node:assert/strict');
const { addon, check, checkAsync, finish } = require('./harness.cjs');

const BUILTINS = ['Object', 'Array', 'Error', 'Symbol', 'Proxy', 'Promise', 'Function', 'BigInt', 'ArrayBuffer', 'String', 'Date', 'Map', 'Reflect'];
const observed = {};

function load(index) {
  const slotGlobal = (globalThis[`__global${index}`] = Object.fromEntries(BUILTINS.map((name) => [name, globalThis[name]])));
  addon.useSlotForNextLoad(index);
  const module = { exports: {} };
  process.dlopen(module, process.env.LNM_ADDON);
  const TestObject = slotGlobal.NitroModulesProxy.getHybridClass('test.TestObjectCpp');
  return { addon: module.exports, global: slotGlobal, object: new TestObject() };
}

// One round per env: sync call, error, host object trap, and native -> JS callback through the dispatcher.
async function round(env, value) {
  assert.equal(env.object.addNumbers(value, 1), value + 1);
  env.object.stringValue = `text ${value}`;
  assert.equal(env.object.stringValue, `text ${value}`);
  assert.throws(() => env.object.funcThatThrows(), /This function will only work after sacrificing/);
  assert.equal(env.global.hostObject.anything, 42);
  const called = await new Promise((resolve) => env.object.callCallback(() => resolve(value)));
  assert.equal(called, value);
}

const assertOwnTables = () => {
  observed.slots = addon.slotStats();
  for (const [index, slot] of observed.slots.entries()) {
    assert.ok(slot.calls > 0, `table ${index} is used`);
    assert.equal(slot.foreign, 0, `table ${index} got calls of another env`);
  }
};

async function main() {
  const a = load(0);
  const b = load(1);
  a.addon.installHostObject();
  b.addon.installHostObject();

  await checkAsync('alternating calls', async () => {
    for (let i = 0; i < 5; i++) {
      await round(a, i);
      await round(b, i);
    }
    await Promise.all([round(a, 100), round(b, 200), round(a, 300)]);
  });
  check('alternating calls use the table of their own env', assertOwnTables);

  const staleMethod = b.object.addNumbers.bind(b.object);
  b.addon.detach('lifecycle');
  check('a detached env throws while the other one works', () => {
    assert.throws(() => staleMethod(1, 2), /Runtime disposed/);
    assert.equal(a.object.addNumbers(1, 2), 3);
  });
  b.addon.endEnv();
  await checkAsync('an env keeps working after another env ended', () => round(a, 7));
  check('calls after an env ended use the table of their own env', assertOwnTables);

  finish({ suite: 'two-envs', observed });
  a.addon.detach('task');
  addon.detach('task');
}

main();
