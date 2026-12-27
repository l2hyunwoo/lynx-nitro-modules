import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { readFileSync } from 'node:fs'
import { describe, test } from 'node:test'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const { LNM_HOSTS, LNM_BUNDLE } = process.env
const js = (name) => fileURLToPath(new URL(`js/${name}`, import.meta.url))

const ENGINES = { quickjs_gc: 'QuickJS with the tracing GC', quickjs_rc: 'QuickJS with reference counting', jsc: 'JavaScriptCore' }
const source = readFileSync(new URL('../shared/engine-checks.cpp', import.meta.url), 'utf8')
const CHECKS = [...source.matchAll(/^    \{"(\w+)", \1\},$/gm)].map(([, name]) => name)
assert.ok(CHECKS.length > 0, 'found the names of the checks')

async function host(type, engine, ...args) {
  const child = spawn(join(LNM_HOSTS, type, `host_${engine.split('_')[0]}`), [engine, ...args], { stdio: ['ignore', 'pipe', 'pipe'], timeout: 120_000 })
  let stdout = ''
  let output = ''
  child.stdout.on('data', (data) => ((stdout += data), (output += data)))
  child.stderr.on('data', (data) => (output += data))
  const [code, signal] = await once(child, 'close')
  assert.ok(code === 0, `exit code ${code}, signal ${signal}\n${output}`)
  assert.equal(stdout.split('\n', 1)[0], `engine ${engine}`)
  return stdout
}

describe('PrimJS', { concurrency: 3 }, () => {
  for (const type of ['Debug', 'Release']) {
    for (const [engine, name] of Object.entries(ENGINES)) {
      test(`${name}, ${type}`, { concurrency: 2 }, async (t) => {
        const checks = CHECKS.map((check) => t.test(check, () => host(type, engine, 'check', check)))
        const example = t.test('every demo of the example app shows its result', async () => {
          const stdout = await host(type, engine, 'run', js('lynx.js'), LNM_BUNDLE, js('first-screen.js'))
          const line = stdout.split('\n').find((text) => text.startsWith('nodes '))
          // Each demo has three nodes: its state, its title and its text. A quick demo can finish before the first patch.
          const nodes = JSON.parse(line.slice('nodes '.length)).map((texts) => texts.filter((text) => text !== 'result running' && text !== '…'))
          assert.deepEqual(nodes, [
            ['result done'],
            ['Synchronous call (C++)'],
            ['5 + 13 = 18'],
            ['result done'],
            ['Synchronous call (Swift or Kotlin)'],
            ['Hello Lynx, from the desktop stand-in'],
            ['result done'],
            ['Promise'],
            ['sum = 10'],
            ['result done'],
            ['Callback'],
            ['3', '3, 2', '3, 2, 1', '3, 2, 1, done'],
            ['result failed'],
            ['Error'],
            ['Calculator.divide(...): Cannot divide by zero'],
          ])
        })
        // PrimJS keeps two allocations of a threadsafe function after its release, and each EnvHost has one.
        const memory = ['scripts', 'membersCheckThis'].map((check) => t.test(`nothing else stays allocated after an engine that ran ${check}`, async () => {
          const alive = [...(await host(type, engine, 'repeat', '30', check)).matchAll(/^alive (\d+)$/gm)].map(([, count]) => Number(count))
          assert.equal(alive.length, 30)
          assert.equal((alive[29] - alive[9]) / 20, 2, `C++ allocations after each engine: ${alive}`)
        }))
        await Promise.all([...checks, example, ...memory])
      })
    }
  }
})
