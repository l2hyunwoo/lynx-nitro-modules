// Builds the fixture app with rspeedy and returns the scripts of both threads.
import { createRspeedy } from '@lynx-js/rspeedy'
import { pluginReactLynx } from '@lynx-js/react-rsbuild-plugin'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const app = fileURLToPath(new URL('app/', import.meta.url))
const out = fileURLToPath(new URL('../../../../build/rspeedy/', import.meta.url))

export async function bundle(name, { entries, plugins = [], mode = 'production', resolve = {} }) {
  const root = join(out, name)
  // rspeedy writes the script of each thread next to the bundle only in debug mode.
  process.env.DEBUG = 'rspeedy'
  const rspeedy = await createRspeedy({
    cwd: app,
    rspeedyConfig: {
      mode,
      resolve,
      source: { entry: entries },
      output: { distPath: { root }, minify: false, cleanDistPath: true },
      plugins: [pluginReactLynx(), ...plugins],
    },
  })
  const { close } = await rspeedy.build()
  await close()
  const read = (entry, prefix) => {
    const dir = join(root, '.lynx', entry)
    const path = join(dir, readdirSync(dir).find((file) => file.startsWith(prefix) && file.endsWith('.js')))
    return { path, source: readFileSync(path, 'utf8') }
  }
  return Object.fromEntries(
    Object.keys(entries).map((entry) => [entry, { background: read(entry, 'background'), mainThread: read(entry, 'main-thread') }])
  )
}
