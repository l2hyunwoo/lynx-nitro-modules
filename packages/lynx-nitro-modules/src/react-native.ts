// Takes the place of `react-native-nitro-modules` in a Lynx bundle. See `reactNativeModules` in rspeedy.ts.
export * from './index.js'

// Generated view modules read this together with `getHostComponent`.
export const NitroViewProp = {}

export function getHostComponent(name: string): never {
  throw new Error(`Cannot use the view "${name}": it is a React Native view, and Lynx cannot render it.`)
}
