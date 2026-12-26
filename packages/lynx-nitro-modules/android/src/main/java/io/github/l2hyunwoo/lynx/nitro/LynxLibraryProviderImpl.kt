package io.github.l2hyunwoo.lynx.nitro

import androidx.annotation.Keep
import com.lynx.tasm.library.LynxLibraryProvider
import com.lynx.tasm.library.LynxLibraryRegistry

/** Lynx's autolinking creates this by name while `LynxEnv` starts. */
@Keep
class LynxLibraryProviderImpl : LynxLibraryProvider {
  override fun register(registry: LynxLibraryRegistry) = LynxNitro.initialize(registry.contextOrThrow)
}
