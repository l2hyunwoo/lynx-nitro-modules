import { Android, Apple } from 'nitro-core'
import type { HybridView } from 'lynx-nitro-modules/view'

export * from '#nitro/Badge'

/** A button that counts its presses. Implemented in Swift on iOS. */
@Apple({
  language: 'swift',
  implementation: { className: 'HybridBadge' },
})
@Android({
  language: 'kotlin',
  implementation: { className: 'HybridBadge' },
})
export declare class Badge extends HybridView {
  label: string
  /** The background color as `#rrggbb`. */
  color?: string
  onPress?: (count: number) => void
  /** Sets the count back to 0. */
  reset(): void
}
