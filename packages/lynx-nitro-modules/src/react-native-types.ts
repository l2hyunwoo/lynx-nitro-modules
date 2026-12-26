// The types that Nitrogen's view declarations import from `react-native`. Without React Native installed, point
// TypeScript at them with `"paths": { "react-native": ["<path to lynx-nitro-modules>/lib/react-native-types.d.ts"] }`.
import type { ReactNode } from '@lynx-js/react'
import type { ViewProps as LynxViewProps } from '@lynx-js/types'

export type ViewProps = LynxViewProps
export type HostComponent<Props> = (props: Props) => ReactNode
