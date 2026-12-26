import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { pluginLynxNitro } from 'lynx-nitro-modules/rspeedy'
import { bundle } from './bundle.mjs'

const runner = fileURLToPath(new URL('run-bundle.cjs', import.meta.url))
const entries = { background: './background.tsx', 'both-threads': './both-threads.tsx' }
const nitroVersion = createRequire(import.meta.url)('nitro-core/package.json').version

function run(thread, file, { native = false } = {}) {
  const { LNM_ADDON, ...env } = process.env
  if (native) assert.ok(LNM_ADDON, 'LNM_ADDON is not set; use `bun run test:rspeedy`')
  const child = spawnSync(process.execPath, [runner, thread, file], {
    encoding: 'utf8',
    env: native ? { ...env, LNM_ADDON } : env,
  })
  return { status: child.status, stderr: child.stderr, reports: child.status === 0 ? JSON.parse(child.stdout.trim().split('\n').at(-1)) : undefined }
}

const calls = {
  sync: 18,
  bigint: String(2n ** 63n),
  promise: 7,
  callback: 21,
  error: 'Promise throws :)',
}

const withPlugin = await bundle('with-plugin', {
  entries: { ...entries, 'script-scope': './script-scope.tsx' },
  plugins: [pluginLynxNitro()],
})
const withoutPlugin = await bundle('without-plugin', { entries })
const development = await bundle('development', { entries, plugins: [pluginLynxNitro()], mode: 'development' })

for (const [name, bundles] of Object.entries({ withPlugin, withoutPlugin, development })) {
  test(`${name}: generated code calls native from the background thread`, () => {
    const { status, stderr, reports } = run('background', bundles.background.background.path, { native: true })
    assert.equal(status, 0, stderr)
    assert.deepEqual(reports, [calls])
  })

  test(`${name}: code used only on the background thread stays out of the main-thread script`, () => {
    assert.ok(/getHybridClass\('test\.TestObjectCpp'\)/.test(bundles.background.background.source))
    assert.ok(!/getHybridClass/.test(bundles.background.mainThread.source))
  })

  test(`${name}: BigInt syntax is not lowered`, () => {
    assert.ok(/2n ?\*\* ?63n/.test(bundles.background.background.source))
  })
}

test('with the plugin, nitro-core and lynx-nitro-modules are one module', () => {
  assert.ok(!/must be installed before importing nitro-core/.test(withPlugin['both-threads'].background.source))
  const { stderr, reports } = run('background', withPlugin['both-threads'].background.path, { native: true })
  assert.deepEqual(reports, [{ sameObject: true, className: 'TestObjectCpp', create: 18 }], stderr)
})

test('with the plugin, the main thread can import Nitro and gets the setup error when it uses it', () => {
  for (const bundles of [withPlugin, development]) {
    const { status, stderr, reports } = run('mainThread', bundles['both-threads'].mainThread.path)
    assert.equal(status, 0, stderr)
    assert.equal(reports[0].className, 'TestObjectCpp')
    assert.match(reports[0].create, /^Cannot use test\.TestObjectCpp: Nitro is not installed/)
  }
})

test('with the plugin, the main-thread script does not define NitroModulesProxy as a global', () => {
  const { path, source } = withPlugin['script-scope'].mainThread
  assert.ok(/^var (Native)?NitroModulesProxy = /m.test(source), 'the module is not at the top level of the script')
  const { status, stderr, reports } = run('mainThread', path)
  assert.equal(status, 0, stderr)
  assert.deepEqual(reports, [{ types: ['object', 'function'], version: nitroVersion }])
})

test('without the plugin, the main thread cannot start', () => {
  const { status } = run('mainThread', withoutPlugin['both-threads'].mainThread.path)
  assert.notEqual(status, 0)
})
