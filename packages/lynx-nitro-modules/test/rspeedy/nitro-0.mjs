// Builds every file in app/nitro-0. The build must fail; the test reads which files it names.
import { readdirSync } from 'node:fs'
import { pluginLynxNitro } from 'lynx-nitro-modules/rspeedy'
import { bundle } from './bundle.mjs'

const files = readdirSync(new URL('app/nitro-0/', import.meta.url))
await bundle('nitro-0', {
  entries: Object.fromEntries(files.map((file) => [file.replace('.js', ''), `./nitro-0/${file}`])),
  plugins: [pluginLynxNitro({ reactNativeModules: true })],
})
