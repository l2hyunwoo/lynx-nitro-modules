import { createElement, useEffect, useRef, useState } from '@lynx-js/react'
import type { HybridObject } from 'nitro-core'
import { NitroModules } from './index.js'
import { missingNativeError } from './missing.js'
import type { HostComponent } from './react-native-types.js'

/** The native side of one mounted view, from `lynx-nitro-view`. */
interface ViewState extends HybridObject {
  /** Returns the value that makes the element show these props. */
  setProps(props: Record<string, unknown>): string
}

const VIEW_STATE = 'LynxNitroViewState'

/** Creates the component of a native view. Nitrogen generates the calls. */
export function getHostComponent<Props extends object>(
  name: string,
  validAttributes: Readonly<Record<string, unknown>>
): HostComponent<Props> {
  if (typeof validAttributes === 'function') {
    throw new Error(`Cannot use the view "${name}": its module was built for Nitro 0.x. Use a version of it that supports Nitro 1.0.`)
  }
  // Lynx also renders on its main thread, which has no Nitro. The background thread sends the props when it hydrates.
  const isInstalled = globalThis.NitroModulesProxy != null
  if (isInstalled && !NitroModules.hasHybridClass(VIEW_STATE)) {
    throw new Error(
      `Cannot use the view "${name}": the native code of \`lynx-nitro-view\` is not in this app. ` +
        'Add `lynx-nitro-view` to the dependencies of the app itself, and build the app again.'
    )
  }

  return function HybridViewComponent(props) {
    const state = useRef<ViewState | null>(null)
    const [, render] = useState({})

    useEffect(() => {
      if (!isInstalled) throw missingNativeError(name)
      // Fast Refresh runs the cleanup of a component that stays mounted.
      if (state.current == null) render({})
      return () => {
        state.current?.dispose()
        state.current = null
      }
    }, [])

    const nativeProps: Record<string, unknown> = {}
    const elementProps: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(props)) (key in validAttributes ? nativeProps : elementProps)[key] = value
    if (isInstalled) {
      state.current ??= new (NitroModules.getHybridClass(VIEW_STATE) as new (name: string) => ViewState)(name)
      elementProps['nitro-props'] = state.current.setProps(nativeProps)
    }
    return createElement('nitro-view', elementProps)
  }
}
