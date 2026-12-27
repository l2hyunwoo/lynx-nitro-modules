import { Android, Apple } from 'nitro-core'
import type { HybridView } from 'lynx-nitro-modules/view'

export * from '#nitro/PlainProbe'

/** A view that cannot be recycled. */
@Apple({ language: 'swift', implementation: { className: 'HybridPlainProbe' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridPlainProbe' } })
export declare class PlainProbe extends HybridView {
  label: string
}
