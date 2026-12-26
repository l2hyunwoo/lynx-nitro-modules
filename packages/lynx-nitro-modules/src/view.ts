import type { HybridObject } from 'nitro-core'

/**
 * The base class of a spec for a native view.
 *
 * Properties become props of the generated component, and methods can be called on the object that its `hybridRef`
 * prop receives. Modules with views need the package `lynx-nitro-view`.
 *
 * @example
 * ```ts
 * import type { HybridView } from 'lynx-nitro-modules/view'
 *
 * export declare class Badge extends HybridView {
 *   label: string
 *   onPress?: (count: number) => void
 *   flash(): void
 * }
 *
 * export * from '#nitro/Badge'
 * ```
 */
export declare abstract class HybridView extends HybridObject {
  protected constructor()
}
