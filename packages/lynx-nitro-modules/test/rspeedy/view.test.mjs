import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { pluginLynxNitro } from 'lynx-nitro-modules/rspeedy'
import { bundle } from './bundle.mjs'

const path = (name) => fileURLToPath(new URL(name, import.meta.url))
const { LNM_ADDON: _, ...env } = process.env
const bundles = await bundle('view', { entries: { view: './view.tsx', 'nitro-0-view': './nitro-0-view.ts' }, plugins: [pluginLynxNitro()] })

function run(thread, { entry = 'view', setup = [], ...variables } = {}) {
  const args = [...setup.flatMap((file) => ['--require', path(file)]), path('run-bundle.cjs'), thread, bundles[entry][thread].path]
  const child = spawnSync(process.execPath, args, { encoding: 'utf8', env: { ...env, ...variables } })
  const lines = child.stdout.split('\n').filter((line) => line.startsWith('view '))
  return { ...child, calls: lines.map((line) => JSON.parse(line.slice('view '.length))) }
}

test('a view converts its native props on every render, and its element gets only the version of them', () => {
  const { status, stderr, calls } = run('background', { setup: ['fake-view.cjs'] })
  assert.equal(status, 0, stderr)
  assert.deepEqual(calls, [
    ['create', 'example.Badge'],
    ['setProps', [['label', 'step 0'], ['onPress', 'function']]],
    ['element', '1:1'],
    ['setProps', [['label', 'step 1'], ['onPress', 'function']]],
    ['element', '1:2'],
    ['dispose'],
  ])
})

test('without lynx-nitro-view, a view says what to install', () => {
  const { stderr } = run('background', { setup: ['fake-view.cjs'], LNM_NO_VIEW: '1' })
  assert.match(stderr, /Cannot use the view "example\.Badge": the native code of `lynx-nitro-view` is not in this app\. Add `lynx-nitro-view`/)
})

test('without Nitro, a view reports the setup error on the background thread and does not throw on the main thread', () => {
  assert.match(run('background').stderr, /Cannot use example\.Badge: Nitro is not installed/)
  const { status, stderr } = run('mainThread')
  assert.equal(status, 0, stderr)
})

test('a view built for Nitro 0.x says so instead of losing its props', () => {
  const { stderr } = run('background', { entry: 'nitro-0-view', setup: ['fake-view.cjs'] })
  assert.match(stderr, /Cannot use the view "Skeleton": its module was built for Nitro 0\.x/)
})
