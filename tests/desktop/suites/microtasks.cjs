// Microtasks queued by a JS callback run when native code leaves JS, also when the callback throws.
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { addon, checkAsync, finish } = require('./harness.cjs');

// Promise jobs of this context wait in its own queue, which runs only when a script of the context ends.
const context = vm.createContext({ log: [] }, { microtaskMode: 'afterEvaluate' });
const endOfScript = new vm.Script('0');
addon.microtasksDrainWith(() => {
  endOfScript.runInContext(context);
  // A failing queueMicrotask callback fails the PrimJS call that ran it.
  if (context.failures > 0) throw new Error(`microtask failure ${context.failures--}`);
});
const define = (name, body) => {
  globalThis[name] = vm.runInContext(`(function () { Promise.resolve().then(() => log.push('first')).then(() => log.push('second')); ${body} })`, context);
};
define('__returns', '');
define('__throws', "throw new Error('callback failure')");

// Waits without any call from the host into JS, which would run the queue and hide a missed checkpoint.
const settle = () => new Promise((resolve) => setTimeout(resolve, 50));
const log = () => [...context.log];

async function main() {
  const observed = {};
  for (const call of ['microtasksCallAsync', 'microtasksCallSync']) {
    for (const name of ['__returns', '__throws']) {
      await checkAsync(`${call} ${name}`, async () => {
        context.log = [];
        addon[call](name);
        assert.deepEqual(log(), [], 'the callback runs later');
        await settle();
        observed[`${call} ${name}`] = log();
        assert.deepEqual(log(), ['first', 'second']);
      });
    }
  }
  await checkAsync('a failing microtask does not stop the checkpoint', async () => {
    context.log = [];
    context.failures = 2;
    addon.microtasksCallAsync('__throws');
    await settle();
    observed.failuresLeft = context.failures;
    assert.equal(context.failures, 0);
    assert.deepEqual(log(), ['first', 'second']);
  });
  await checkAsync('a checkpoint that cannot enter JS gives up', async () => {
    context.log = [];
    addon.microtasksCallSync('__throws');
    addon.microtasksRefuseCalls(1000);
    await settle();
    observed.refusalsLeft = addon.microtasksRefuseCalls(0);
    assert.equal(observed.refusalsLeft, 999);
  });
  finish({ suite: 'microtasks', observed });
  addon.detach('task');
}

main();
