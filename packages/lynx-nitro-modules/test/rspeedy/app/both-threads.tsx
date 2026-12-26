import { root } from '@lynx-js/react'
import { NitroModules } from 'lynx-nitro-modules'
import { NitroModules as fromCore } from 'nitro-core'
import { TestObjectCpp } from '../../../../../tests/upstream/nitro-test/specs/TestObject.nitro'

declare const report: (value: unknown) => void

// Module scope runs on both threads.
report({
  sameObject: NitroModules === fromCore,
  className: TestObjectCpp.name,
  create: (() => {
    try {
      return new TestObjectCpp().addNumbers(5, 13)
    } catch (error) {
      return (error as Error).message
    }
  })(),
})

function App() {
  return <view />
}

root.render(<App />)
