import * as core from 'nitro-core'
import * as lynx from 'lynx-nitro-modules'
import type { AnyHybridObject, AnyJSON, BoxedHybridObject, CustomType, Inline, Int64, UInt64 } from 'lynx-nitro-modules'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
const same = <_T extends true>() => {}

same<Equal<typeof lynx.NitroModules, typeof core.NitroModules>>()
same<Equal<typeof lynx.HybridObject, typeof core.HybridObject>>()
same<Equal<typeof lynx.NitroModulesProxy, typeof core.NitroModulesProxy>>()
same<Equal<typeof lynx.Android, typeof core.Android>>()
same<Equal<typeof lynx.Apple, typeof core.Apple>>()
same<Equal<typeof lynx.iOS, typeof core.iOS>>()
same<Equal<keyof typeof lynx, keyof typeof core>>()
same<Equal<lynx.HybridObject, core.HybridObject>>()
same<Equal<lynx.NitroModulesProxy, core.NitroModulesProxy>>()

same<Equal<AnyHybridObject, core.AnyHybridObject>>()
same<Equal<AnyJSON, core.AnyJSON>>()
same<Equal<BoxedHybridObject<lynx.HybridObject>, core.BoxedHybridObject<core.HybridObject>>>()
same<Equal<CustomType<string, 'A', { include: 'A.hpp' }>, core.CustomType<string, 'A', { include: 'A.hpp' }>>>()
same<Equal<Inline<() => void>, core.Inline<() => void>>>()
same<Equal<Int64, core.Int64>>()
same<Equal<UInt64, core.UInt64>>()

// @ts-expect-error A callback type is required.
type _Inline = Inline<string>

// Specs can extend the re-exported class and use the re-exported annotations.
@lynx.iOS({ language: 'swift', allowMultipleImplementations: true })
@lynx.Android({ language: 'kotlin', allowMultipleImplementations: true })
export declare class Image extends lynx.HybridObject {
  constructor()
  readonly width: number
}
new Image().equals(new Image())

same<Equal<typeof globalThis.NitroModulesProxy, core.NitroModulesProxy | undefined>>()
