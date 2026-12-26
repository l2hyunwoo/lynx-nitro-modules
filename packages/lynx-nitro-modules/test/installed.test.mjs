import assert from 'node:assert/strict'
import { test } from 'node:test'
import { installFakeNative } from './fake-native.mjs'

const native = installFakeNative()
const warnings = []
console.warn = (message) => warnings.push(message)

const core = await import('nitro-core')
const lynx = await import('lynx-nitro-modules')

test('exports the same names as nitro-core', () => {
  assert.deepEqual(Object.keys(lynx).sort(), Object.keys(core).sort())
})

test('exports the native objects themselves', () => {
  assert.equal(lynx.NitroModules, native.proxy)
  assert.equal(lynx.HybridObject, native.HybridObject)
  assert.equal(lynx.NitroModulesProxy, native.NitroModulesProxy)
  assert.ok(lynx.NitroModules instanceof lynx.NitroModulesProxy)
})

test('does not warn when the versions match', () => {
  assert.deepEqual(warnings, [])
})

test('annotations throw like the ones in nitro-core', () => {
  for (const name of ['Apple', 'iOS', 'Android']) {
    assert.throws(() => core[name]({}), /must never run/)
    assert.throws(() => lynx[name]({}), /must never run/)
  }
})
