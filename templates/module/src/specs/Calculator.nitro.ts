import { Android, Apple, type HybridObject } from 'nitro-core'

export * from '#nitro/Calculator'

/** Implemented once, in C++, for both platforms. */
@Apple({
  language: 'c++',
  implementation: { include: '"HybridCalculator.hpp"', className: 'HybridCalculator' },
})
@Android({
  language: 'c++',
  implementation: { include: '"HybridCalculator.hpp"', className: 'HybridCalculator' },
})
export declare class Calculator extends HybridObject {
  constructor()
  add(a: number, b: number): number
  /** Throws when `b` is 0. */
  divide(a: number, b: number): number
  /** Calculates on another thread. */
  sum(values: number[]): Promise<number>
  /** Calls `onTick` with `from`, `from - 1`, … `1` from another thread, then resolves. */
  countDown(from: number, onTick: (remaining: number) => void): Promise<void>
}
