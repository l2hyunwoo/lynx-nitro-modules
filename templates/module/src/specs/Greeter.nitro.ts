import { Android, Apple, type HybridObject } from 'nitro-core'

export * from '#nitro/Greeter'

/** Implemented in Swift on iOS and in Kotlin on Android. */
@Apple({
  language: 'swift',
  implementation: { className: 'HybridGreeter' },
})
@Android({
  language: 'kotlin',
  implementation: { className: 'HybridGreeter' },
})
export declare class Greeter extends HybridObject {
  constructor()
  /** The language this object is implemented in. */
  readonly language: string
  greet(name: string): string
}
