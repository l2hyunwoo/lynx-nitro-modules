// A JavaScript stand-in for the proxy that native installs.
import { createRequire } from 'node:module'

export const coreVersion = createRequire(import.meta.url)('nitro-core/package.json').version

export function installFakeNative({ version = coreVersion } = {}) {
  class HybridObject {}
  class NitroModulesProxy extends HybridObject {
    version = version
    getHybridClass(name) {
      return { HybridObject, NitroModulesProxy }[name]
    }
  }
  globalThis.NitroModulesProxy = new NitroModulesProxy()
  return { HybridObject, NitroModulesProxy, proxy: globalThis.NitroModulesProxy }
}
