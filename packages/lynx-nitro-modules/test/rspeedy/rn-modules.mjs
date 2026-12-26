// Builds an app that imports a published React Native Nitro module.
// Usage: node rn-modules.mjs <name> [--alias-react-native]. Prints the path of the background script as the last line.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { pluginLynxNitro } from 'lynx-nitro-modules/rspeedy'
import { bundle } from './bundle.mjs'

// Downloaded instead of installed, because installing them also installs React Native.
const MODULES = {
  'react-native-nitro-sqlite': { version: '11.0.0-nitro-v1.2', integrity: 'sha512-U0NduRX7L4c4Fd5PMdBQlEh7NL5iDcJchY+hO8uEJgnohfy7i7lbxqV2ETfPs+wDJSoHBe0gpewU/ScgbiPIBg==' },
  'react-native-mmkv': { version: '4.3.2', integrity: 'sha512-49OAyfkg0/TMWiWELZN6VuVQPZPhizwL4DTmp8b7B1md3dB/s3LH3mGfC3T+lp9W0y/rqxZMEnotLFTIbOAenQ==' },
}

const project = fileURLToPath(new URL('../../../../build/rn-modules/', import.meta.url))

async function download(name) {
  const { version, integrity } = MODULES[name]
  const target = join(project, 'node_modules', name)
  const done = join(target, `.${version}`)
  if (existsSync(done)) return
  const response = await fetch(`https://registry.npmjs.org/${name}/-/${name}-${version}.tgz`)
  if (!response.ok) throw new Error(`${response.url}: ${response.status}`)
  const tarball = Buffer.from(await response.arrayBuffer())
  const actual = `sha512-${createHash('sha512').update(tarball).digest('base64')}`
  if (actual !== integrity) throw new Error(`${name}@${version}: expected ${integrity}, got ${actual}`)
  rmSync(target, { recursive: true, force: true })
  mkdirSync(target, { recursive: true })
  execFileSync('tar', ['-xz', '--strip-components=1', '-C', target], { input: tarball })
  writeFileSync(done, '')
}

const [name, flag] = process.argv.slice(2)
await download(name)
const entry = join(project, `${name}.ts`)
// Mentioning the old API in a comment is fine.
writeFileSync(entry, `// NitroModules.createHybridObject\nimport 'react-native-nitro-modules'\nimport * as module from '${name}'\nif (__BACKGROUND__) report((globalThis as any).useModule(module))\n`)
const reactNative = join(project, 'react-native.js')
writeFileSync(reactNative, 'export const Platform = {}, AppState = {}, NativeModules = {}, Appearance = {}, TurboModuleRegistry = {}\n')
const { app } = await bundle(name, {
  entries: { app: entry },
  plugins: [pluginLynxNitro({ reactNativeModules: true })],
  resolve: flag === '--alias-react-native' ? { alias: { 'react-native$': reactNative } } : {},
})
console.log(app.background.path)
