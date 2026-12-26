package io.github.l2hyunwoo.lynx.nitro

import com.facebook.soloader.nativeloader.NativeLoader
import com.facebook.soloader.nativeloader.SystemDelegate
import com.margelo.nitro.JNIOnLoad

/** Runs Nitro Modules in Lynx's background thread runtime. */
object LynxNitro {
  private var isInitialized = false

  /** Loads Nitro's native library. Safe to call more than once. */
  @JvmStatic
  @Synchronized
  fun initialize() {
    if (isInitialized) return
    // fbjni's HybridData loads libfbjni through NativeLoader. An app that uses SoLoader has already set it up.
    NativeLoader.initIfUninitialized(SystemDelegate())
    // fbjni's own JNI_OnLoad must run before a native worker thread needs its class loader.
    System.loadLibrary("fbjni")
    JNIOnLoad.initializeNativeNitro()
    isInitialized = true
  }
}
