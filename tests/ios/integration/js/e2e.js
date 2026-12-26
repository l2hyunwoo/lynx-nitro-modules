// Calls Swift and C++ HybridObjects the way an app does. run.mjs bundles this file into a Lynx script, whose
// `report(value)` sends a value to ../LynxTests/EndToEndTests.swift. Each case returns what the test expects to see.
import { NitroModules } from 'lynx-nitro-modules';

const Swift = NitroModules.getHybridClass('test.TestObjectSwiftKotlin');
const Cpp = NitroModules.getHybridClass('test.TestObjectCpp');

const message = (action) => {
  try {
    action();
    return 'did not throw';
  } catch (error) {
    return `${error instanceof Error}: ${error.message}`;
  }
};
const rejection = (promise) => promise.then(() => 'did not reject', (error) => `${error instanceof Error}: ${error.message}`);
const calledBack = (start) => new Promise((resolve) => start(resolve));

const cases = {
  syncReturn: (object) => [object.addNumbers(5, 13), object.addStrings('a', 'b'), object.bounceStrings(['x', '한글', '😀'])],
  properties: (object) => {
    object.stringValue = 'kept';
    object.numberValue = -0.5;
    return [object.stringValue, object.numberValue];
  },
  syncError: (object) => message(() => object.funcThatThrows()),
  wrongArgument: (object) => message(() => object.addNumbers('5', 13)),
  stringWithNul: (object) => {
    const text = 'a\0b\0';
    object.stringValue = text;
    return [object.stringValue === text, object.stringValue.length, object.addStrings(text, 'c') === 'a\0b\0c'];
  },
  bigint: (object) =>
    [-1n, 0n, -(2n ** 63n), 2n ** 63n - 1n].map((value) => {
      object.int64Value = value;
      return object.int64Value === value;
    }),
  unsignedBigint: (object) => {
    object.uint64Value = 2n ** 64n - 1n;
    return [object.uint64Value === 2n ** 64n - 1n, message(() => (object.uint64Value = -1n)).startsWith('true: ')];
  },
  promise: async (object) => [await object.promiseReturnsInstantly(), String(await object.calculateFibonacciAsync(20))],
  promiseRejection: (object) => rejection(object.promiseThrows()),
  callback: (object) => calledBack((resolve) => object.callSyncCallback(41, (value) => resolve(value + 1))),
  asyncCallback: (object) => object.callAsyncCallback(20, (value) => value * 2),
  callbackFromOtherThread: (object) => object.getValueFromJSCallbackAndWait(() => 7),
  resultFromOtherThread: async (object) => {
    const pending = object.createPendingPromise();
    object.resolvePendingPromiseOnWorker();
    return typeof (await pending);
  },
  manyCallsFromOtherThreads: async (object) => {
    let calls = 0;
    const results = await Promise.all(Array.from({ length: 50 }, (_, i) => object.callAsyncCallback(i, (value) => (calls++, value))));
    return [calls, results.every((value, i) => value === i)];
  },
  construct: (object, type) => {
    const created = new type();
    return [created !== object, created.addNumbers(1, 2), created instanceof type];
  },
  classLookupAfterCreating: (object, type) => {
    const found = NitroModules.getHybridClass(`test.${object.constructor.name}`);
    return [found === type, new found().addNumbers(1, 2)];
  },
  stateOfEachObject: (object) => {
    const other = object.newTestObject();
    object.stringValue = 'first';
    other.stringValue = 'second';
    return [object.stringValue, other.stringValue];
  },
  objects: (object) => [object.newTestObject() instanceof object.constructor, object.createChild().constructor.name],
};

async function run(report) {
  for (const [name, type] of Object.entries({ Swift, Cpp })) {
    for (const [id, body] of Object.entries(cases)) {
      let result;
      try {
        result = await body(new type(), type);
      } catch (error) {
        result = { thrown: String(error?.stack ?? error) };
      }
      report([name, id, result]);
    }
  }
  report('done');
}

globalThis.LynxNitroE2E = { run };
