import type { NitroModulesProxy } from 'nitro-core'

export function missingNativeError(what: string): Error {
  return new Error(
    [
      `Cannot use ${what}: Nitro is not installed in this JavaScript runtime.`,
      '* Android: call `LynxNitro.install(...)` with the LynxView or LynxBackgroundRuntime before it loads the bundle.',
      '* iOS: call `LynxNitro.setup()` at app start, and `LynxNitro.install(on:)` for each LynxBackgroundRuntime you create.',
      '* ReactLynx: Nitro runs on the background thread. Use it in an effect, an event handler or a `background only` function, not while rendering.',
      '* Web and tests: importing is safe, but there is no native code to call. Mock the module instead.',
    ].join('\n')
  )
}

// Bundlers, test runners and Fast Refresh read these keys from every export they see.
const PROBED_KEYS = new Set(['$$typeof', '__esModule', 'then', 'toJSON', 'displayName', 'asymmetricMatch', 'nodeType'])

function throwOnUse<T extends object>(target: T, name: string): T {
  return new Proxy(target, {
    get(object, key, receiver) {
      if (typeof key === 'symbol' || key in object || PROBED_KEYS.has(key)) return Reflect.get(object, key, receiver)
      throw missingNativeError(`${name}.${key}`)
    },
  })
}

function missingClass(name: string): unknown {
  class MissingHybridClass {
    constructor() {
      throw missingNativeError(name)
    }
  }
  Object.defineProperty(MissingHybridClass, 'name', { value: name.slice(name.lastIndexOf('.') + 1) })
  return throwOnUse(MissingHybridClass, name)
}

/**
 * Stands in for the native proxy so that a module graph can be evaluated without native code.
 * Looking up a class works, because generated modules can do it while they are imported. Using one throws.
 */
export function createMissingNitroModules(): NitroModulesProxy {
  return throwOnUse({ getHybridClass: missingClass }, 'NitroModules') as unknown as NitroModulesProxy
}
