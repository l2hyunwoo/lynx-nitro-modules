import { Android, Apple, HybridObject } from 'nitro-core'

export * from '#nitro/Token'

@Apple({ language: 'swift', implementation: { className: 'HybridToken' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridToken' } })
export declare class Token extends HybridObject {
  constructor(name: string)
  readonly name: string
}
