import type * as Core from 'nitro-core'
import corePackage from 'nitro-core/package.json' with { type: 'json' }
import { createMissingNitroModules } from './missing.js'

// nitro-core throws while it is being imported when native is missing. Lynx evaluates the same modules
// on its main thread, where Nitro is not installed, so only its types are used here.
export type * from 'nitro-core'

const native = globalThis.NitroModulesProxy

if (native != null && native.version !== corePackage.version) {
  console.warn(
    `The native Nitro Modules version is ${native.version}, but the JS version is ${corePackage.version}. Keep both versions in sync.`
  )
}

export const NitroModules: Core.NitroModulesProxy = native ?? createMissingNitroModules()

export const HybridObject: typeof Core.HybridObject = NitroModules.getHybridClass('HybridObject')
export type HybridObject = Core.HybridObject

// Lynx runs the main-thread bundle as a global script, where a top-level `NitroModulesProxy` would become the
// global that says Nitro is installed.
const NativeNitroModulesProxy: typeof Core.NitroModulesProxy = NitroModules.getHybridClass('NitroModulesProxy')
type NativeNitroModulesProxy = Core.NitroModulesProxy
export { NativeNitroModulesProxy as NitroModulesProxy }

function annotation(name: string): never {
  throw new Error(
    `\`@${name}(...)\` is a Nitrogen annotation for \`export declare class\` HybridObject specs and must never run. ` +
      `If the spec uses \`class\`, change it to \`declare class\`.`
  )
}

export const Apple: typeof Core.Apple = () => annotation('Apple')
export const iOS: typeof Core.iOS = Apple
export const Android: typeof Core.Android = () => annotation('Android')
