import { root, useEffect } from '@lynx-js/react'
import { TestObjectCpp } from '../../../../../tests/upstream/nitro-test/specs/TestObject.nitro'

declare const report: (value: unknown) => void

async function run() {
  const object = new TestObjectCpp()
  report({
    sync: object.addNumbers(5, 13),
    bigint: String((await object.bounceUnsignedAsync(2n ** 63n)) as bigint),
    promise: await object.awaitAndGetPromise(Promise.resolve(7)),
    callback: await object.callAsyncCallback(20, (value) => value + 1),
    error: await object.promiseThrows().catch((error: Error) => error.message),
  })
}

if (__BACKGROUND__) void run()

function App() {
  useEffect(() => void run(), [])
  return <view />
}

root.render(<App />)
