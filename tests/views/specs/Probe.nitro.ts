import { Android, Apple } from 'nitro-core'
import type { HybridView } from 'lynx-nitro-modules/view'
import type { Token } from './Token.nitro'

export * from '#nitro/Probe'

/** A view that can be recycled and records everything that happens to it. */
@Apple({ language: 'swift', implementation: { className: 'HybridProbe' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridProbe' } })
export declare class Probe extends HybridView {
  label: string
  color?: string
  token?: Token
  onPress?: (label: string) => void
  describe(): string
}
