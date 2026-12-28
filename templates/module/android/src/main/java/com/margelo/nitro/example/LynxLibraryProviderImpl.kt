package com.margelo.nitro.example

import androidx.annotation.Keep
import com.lynx.tasm.library.LynxLibraryProvider
import com.lynx.tasm.library.LynxLibraryRegistry
import io.github.l2hyunwoo.lynx.nitro.LynxNitro

/** Lynx's autolinking creates this by name while `LynxEnv` starts, so apps need no code for this module. */
@Keep
class LynxLibraryProviderImpl : LynxLibraryProvider {
  override fun register(registry: LynxLibraryRegistry) {
    // Lynx starts libraries in the order of their npm names, so Nitro may not be loaded yet.
    LynxNitro.initialize(registry.contextOrThrow)
    NitroExampleOnLoad.initializeNative()
  }
}
