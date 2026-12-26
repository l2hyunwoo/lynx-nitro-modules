import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const path = (name) => fileURLToPath(new URL(name, import.meta.url))

const SET_VALUE = 3

// Runs the app and returns every value each row showed, as [class name, text] pairs in screen order.
function runApp(env) {
  const child = spawnSync(
    process.execPath,
    ['--require', path('print-patches.cjs'), path('../../../packages/lynx-nitro-modules/test/rspeedy/run-bundle.cjs'), 'background', process.env.LNM_BUNDLE],
    { encoding: 'utf8', env: { ...env, LNM_RUN_MS: '2000' } }
  )
  assert.equal(child.status, 0, child.stderr)
  const [, ...updates] = child.stdout
    .split('\n')
    .filter((line) => line.startsWith('patch '))
    .flatMap((line) => JSON.parse(line.slice('patch '.length)))
  const nodes = new Map()
  for (const update of updates) {
    for (let i = 0; i < update.length; i += 4) {
      const [operation, node, , value] = update.slice(i, i + 4)
      assert.equal(operation, SET_VALUE)
      nodes.set(node, [...(nodes.get(node) ?? []), value])
    }
  }
  return [...nodes].sort(([a], [b]) => a - b).map(([, values]) => values)
}

test('every demo shows the result of its native call', () => {
  assert.deepEqual(runApp(process.env), [
    ['result done'],
    ['5 + 13 = 18'],
    ['result done'],
    ['Hello Lynx, from the desktop stand-in'],
    ['result done'],
    ['sum = 10'],
    ['result done'],
    ['3', '3, 2', '3, 2, 1', '3, 2, 1, done'],
    ['result failed'],
    ['Calculator.divide(...): Cannot divide by zero'],
  ])
})

test('without native code, every demo shows what to install', () => {
  const { LNM_ADDON: _, ...env } = process.env
  const rows = runApp(env)
  assert.equal(rows.length, 10)
  for (let i = 0; i < rows.length; i += 2) {
    assert.deepEqual(rows[i], ['result failed'])
    assert.match(rows[i + 1][0], /^Cannot use example\.(Calculator|Greeter): Nitro is not installed/)
  }
})
