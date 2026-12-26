import assert from 'node:assert/strict'
import { test } from 'node:test'
import { coreVersion, installFakeNative } from './fake-native.mjs'

test('warns when native and JS versions differ', async () => {
  installFakeNative({ version: '0.0.1' })
  const warnings = []
  console.warn = (message) => warnings.push(message)
  await import('lynx-nitro-modules')
  assert.equal(warnings.length, 1)
  assert.ok(warnings[0].includes('0.0.1') && warnings[0].includes(coreVersion), warnings[0])
})
