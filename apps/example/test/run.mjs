// Builds the app and the template module's C++ code, then runs the background script of the bundle in Node.
import { execFileSync, spawnSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildDesktop } from '../../../tests/desktop/scripts/build.mjs'

const root = fileURLToPath(new URL('../../../', import.meta.url))
const app = join(root, 'apps/example')
const module = join(root, 'templates/module')
const generated = join(module, 'nitrogen/generated')

function buildAddon() {
  // Prepares the patched sources and the stubs that the addon needs.
  buildDesktop()
  const desktop = join(root, 'build/desktop/debug')
  const out = join(root, 'build/desktop/example')
  const sources = [
    join(app, 'test/native.cpp'),
    join(module, 'cpp/HybridCalculator.cpp'),
    join(generated, 'shared/c++/HybridCalculatorSpec.cpp'),
    join(generated, 'apple/c++/HybridCalculatorSpecClass.cpp'),
  ]
  const includes = [join(module, 'cpp'), join(generated, 'shared/c++/include')]
  const cmake = (...args) => execFileSync('cmake', args, { stdio: 'inherit' })
  cmake('-S', join(root, 'tests/desktop'), '-B', out, '-G', 'Ninja', '-DCMAKE_BUILD_TYPE=Debug',
    `-DPATCHED=${join(desktop, 'src')}`, `-DSTUBS_CPP=${join(desktop, 'stubs.cpp')}`, `-DNODE_EXECUTABLE=${process.execPath}`,
    `-DEXTRA_SOURCES=${sources.join(';')}`, `-DCMAKE_CXX_FLAGS=${includes.map((path) => `-I"${path}"`).join(' ')}`)
  cmake('--build', out, '-j', '6')
  return join(out, 'lynx_nitro_desktop.node')
}

function buildBundle() {
  // In debug mode rspeedy also writes the script of each thread.
  execFileSync('bun', ['run', 'build'], { cwd: app, stdio: 'inherit', env: { ...process.env, DEBUG: 'rspeedy' } })
  const dir = join(app, 'dist/.lynx/main')
  return join(dir, readdirSync(dir).find((file) => /^background.*\.js$/.test(file)))
}

const env = { ...process.env, LNM_ADDON: buildAddon(), LNM_BUNDLE: buildBundle() }
const { status } = spawnSync(process.execPath, ['--test', join(app, 'test/app.test.mjs')], { stdio: 'inherit', env })
process.exit(status ?? 1)
