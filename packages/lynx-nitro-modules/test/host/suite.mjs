import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { after, test } from 'node:test'

const addon = createRequire(import.meta.url)(process.env.LNM_ADDON)
after(() => addon.detach('task'))

const core = await import('nitro-core')
const lynx = await import('lynx-nitro-modules')

test('the native exports are the ones nitro-core exports', () => {
  assert.deepEqual(Object.keys(lynx).sort(), Object.keys(core).sort())
  for (const name of ['NitroModules', 'HybridObject', 'NitroModulesProxy']) assert.equal(lynx[name], core[name], name)
})

test('calls a C++ HybridObject', () => {
  const TestObjectCpp = lynx.NitroModules.getHybridClass('test.TestObjectCpp')
  const object = new TestObjectCpp()
  assert.equal(object.addNumbers(5, 13), 18)
  assert.ok(object instanceof lynx.HybridObject)
})
