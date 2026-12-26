import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { inspect } from 'node:util'

const { HybridObject, NitroModules, NitroModulesProxy } = await import('lynx-nitro-modules')

test('nitro-core itself cannot be imported without native', async () => {
  await assert.rejects(import('nitro-core'), /must be installed/)
})

test('importing leaves the global alone', () => {
  assert.equal('NitroModulesProxy' in globalThis, false)
})

test('the module does not define the global when a bundler puts it in a global script', () => {
  const source = readFileSync(fileURLToPath(import.meta.resolve('lynx-nitro-modules')), 'utf8')
  assert.doesNotMatch(source, /^(?:export )?(?:const|let|var|class|function) NitroModulesProxy\b/m)
})

test('looking up a class works, so generated modules can be evaluated', () => {
  const Image = NitroModules.getHybridClass('image.Image')
  assert.equal(typeof Image, 'function')
  assert.equal(Image.name, 'Image')
  assert.equal({} instanceof Image, false)
  assert.equal({} instanceof HybridObject, false)
  assert.equal({} instanceof NitroModulesProxy, false)
})

test('using a class names it and says what to install', () => {
  const Image = NitroModules.getHybridClass('image.Image')
  for (const [use, name] of [
    [() => new Image(), 'image.Image'],
    [() => Image.load('a.png'), 'image.Image.load'],
    [() => new (class extends Image {})(), 'image.Image'],
    [() => new (class extends HybridObject {})(), 'HybridObject'],
  ]) {
    assert.throws(use, (error) => {
      assert.ok(error.message.startsWith(`Cannot use ${name}: Nitro is not installed`), error.message)
      for (const part of ['LynxNitro.install(', 'LynxNitro.setup()', 'LynxNitro.install(on:)', 'background thread']) {
        assert.ok(error.message.includes(part), `missing ${part}`)
      }
      return true
    })
  }
})

test('every other member of NitroModules throws the same error', () => {
  for (const key of ['hasHybridClass', 'isHybridObject', 'getAllHybridClassNames', 'box', 'version', 'buildType', 'createNativeArrayBuffer']) {
    assert.throws(() => NitroModules[key], { message: new RegExp(`^Cannot use NitroModules\\.${key}: Nitro is not installed`) })
  }
})

test('tools can look at the exports without triggering the error', async () => {
  const Image = NitroModules.getHybridClass('image.Image')
  for (const value of [NitroModules, Image, HybridObject]) {
    inspect(value, { showProxy: false })
    String(value)
    JSON.stringify({ value })
    assert.equal(value.$$typeof, undefined)
    assert.equal(await Promise.resolve(value), value)
  }
})
