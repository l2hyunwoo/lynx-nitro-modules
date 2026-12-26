import { root } from '@lynx-js/react'
import { NitroModules, NitroModulesProxy } from 'nitro-core'
import corePackage from 'nitro-core/package.json'

declare const report: (value: unknown) => void

// With no CommonJS importer, Rspack puts lynx-nitro-modules at the top level of the script, where its variables
// become globals on the main thread.
report({ types: [typeof NitroModules, typeof NitroModulesProxy], version: corePackage.version })

function App() {
  return <view />
}

root.render(<App />)
