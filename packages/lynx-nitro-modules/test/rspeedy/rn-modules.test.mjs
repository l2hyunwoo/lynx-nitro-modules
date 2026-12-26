import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const path = (name) => fileURLToPath(new URL(name, import.meta.url))
// The modules' native code is not in the desktop addon.
const { LNM_ADDON: _, ...env } = process.env
const node = (...args) => spawnSync(process.execPath, args, { encoding: 'utf8', env })
const lastLine = (text) => text.trim().split('\n').at(-1)
const output = ({ stdout, stderr }) => stdout + stderr

test('a module generated for react-native reaches its native classes', () => {
  const build = node(path('rn-modules.mjs'), 'react-native-nitro-sqlite')
  assert.equal(build.status, 0, output(build))
  const run = node('--require', path('fake-sqlite.cjs'), path('run-bundle.cjs'), 'background', lastLine(build.stdout))
  assert.equal(run.status, 0, output(run))
  assert.deepEqual(JSON.parse(lastLine(run.stdout)), [{ isNativeClass: true, databaseDirectory: '/databases' }])
})

test('a module that uses React Native APIs fails the build with an explanation', () => {
  const build = node(path('rn-modules.mjs'), 'react-native-mmkv')
  assert.notEqual(build.status, 0)
  assert.match(output(build), /react-native-mmkv\/\S+ imports `react-native`, which does not exist on Lynx\./)
  assert.match(output(build), /set `resolve\.alias\['react-native\$'\]`/)
  assert.doesNotMatch(output(build), /at \S*missingReactNative/)
})

test('a module built for Nitro 0.x fails the build with an explanation', () => {
  const build = node(path('rn-modules.mjs'), 'react-native-mmkv', '--alias-react-native')
  assert.notEqual(build.status, 0)
  assert.doesNotMatch(output(build), /imports `react-native`/)
  assert.match(output(build), /react-native-mmkv\/\S+ calls `NitroModules\.createHybridObject`, which Nitro 1\.0 removed\./)
})

test('every way of calling the Nitro 0.x API fails the build, and mentioning it in a comment does not', () => {
  const build = node(path('nitro-0.mjs'))
  assert.notEqual(build.status, 0)
  const stopped = [...output(build).matchAll(/([\w-]+)\.js calls `NitroModules\.createHybridObject`/g)].map(([, name]) => name)
  assert.deepEqual([...new Set(stopped)].sort(), ['after-regex', 'after-url', 'between-templates', 'in-template', 'optional-call', 'renamed-import'])
})

test('the replacement has every export of react-native-nitro-modules, and views say why they fail', async () => {
  const replacement = await import(new URL('../../lib/react-native.js', import.meta.url))
  const lynx = await import('lynx-nitro-modules')
  assert.deepEqual(Object.keys(replacement).sort(), [...Object.keys(lynx), 'NitroViewProp', 'getHostComponent'].sort())
  assert.throws(() => replacement.getHostComponent('CameraView'), /Cannot use the view "CameraView": it is a React Native view/)
})
