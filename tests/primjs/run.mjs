// Runs Nitro and the example app on the engines Lynx ships, built for macOS from PrimJS's source.
// Usage: node tests/primjs/run.mjs
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, renameSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildBundle } from '../../apps/example/test/bundle.mjs'
import { updatePatchedSources } from '../../scripts/patches.mjs'

// The commit of PrimJS 4.3.0, the version that apps install with Lynx 4.3.0.
const PRIMJS_COMMIT = '2dfe901006e82f8aa2288f5dd49e10982faf93f7'

const root = fileURLToPath(new URL('../../', import.meta.url))
const run = (command, ...args) => execFileSync(command, args, { stdio: 'inherit' })

function downloadPrimJS() {
  const target = join(root, '.cache/primjs', PRIMJS_COMMIT)
  if (existsSync(target)) return target
  const partial = `${target}.partial`
  rmSync(partial, { recursive: true, force: true })
  mkdirSync(partial, { recursive: true })
  const git = (...args) => run('git', '-C', partial, ...args)
  git('init', '--quiet')
  git('fetch', '--quiet', '--depth', '1', 'https://github.com/lynx-family/primjs.git', PRIMJS_COMMIT)
  git('checkout', '--quiet', 'FETCH_HEAD')
  renameSync(partial, target)
  return target
}

function buildHosts() {
  const out = join(root, 'build/primjs')
  updatePatchedSources(join(out, 'src'))
  const primjs = downloadPrimJS()
  // Nitro checks more in debug builds, so some mistakes only crash in release builds.
  for (const type of ['Debug', 'Release']) {
    run('cmake', '-S', join(root, 'tests/primjs'), '-B', join(out, type), '-G', 'Ninja', `-DCMAKE_BUILD_TYPE=${type}`,
      `-DPRIMJS=${primjs}`, `-DPATCHED=${join(out, 'src')}`)
    run('cmake', '--build', join(out, type), '-j', '4')
  }
  return out
}

const env = { ...process.env, LNM_HOSTS: buildHosts(), LNM_BUNDLE: buildBundle() }
const { status } = spawnSync(process.execPath, ['--test', join(root, 'tests/primjs/primjs.test.mjs')], { stdio: 'inherit', env })
process.exit(status ?? 1)
