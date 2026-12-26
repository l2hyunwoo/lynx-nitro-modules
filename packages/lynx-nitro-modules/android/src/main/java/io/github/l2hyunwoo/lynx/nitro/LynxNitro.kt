package io.github.l2hyunwoo.lynx.nitro

import android.content.Context
import com.facebook.soloader.nativeloader.NativeLoader
import com.facebook.soloader.nativeloader.SystemDelegate
import com.lynx.tasm.LynxBackgroundRuntime
import com.lynx.tasm.LynxEnv
import com.lynx.tasm.LynxView
import com.lynx.tasm.LynxViewClient
import com.margelo.nitro.JNIOnLoad
import com.margelo.nitro.NitroModules

/** Runs Nitro Modules in Lynx's background thread runtime. */
object LynxNitro {
  private var isInitialized = false

  /**
   * Loads Nitro's native library and gives modules the application context of [context]. [install] does this too. Safe
   * to call more than once.
   */
  @JvmStatic
  @Synchronized
  fun initialize(context: Context) {
    // In Application.attachBaseContext, the base context has no application context yet. A later call replaces it.
    val application = context.applicationContext
    if (application != null || !isInitialized) NitroModules.applicationContext = application ?: context
    if (isInitialized) return
    // fbjni's HybridData loads libfbjni through NativeLoader. An app that uses SoLoader has already set it up.
    NativeLoader.initIfUninitialized(SystemDelegate())
    // fbjni's own JNI_OnLoad must run before a native worker thread needs its class loader.
    System.loadLibrary("fbjni")
    JNIOnLoad.initializeNativeNitro()
    isInitialized = true
  }

  /**
   * Makes Nitro available to the background thread scripts of [view]. Call it once, before the view loads a template.
   * Nitro is released when the JS environment ends: when the view is destroyed or loads another template, or with the
   * last view of a shared `LynxGroup`.
   *
   * Lynx runs the preload scripts of a `LynxGroup` before it reports the JS environment, so they cannot use Nitro.
   * Neither can a view that already loaded a template and then calls `renderSSR`, until it loads a template again.
   */
  @JvmStatic
  fun install(view: LynxView) {
    initialize(view.context)
    view.addRuntimeLifecycleListener(NitroRuntimeListener())
    // Loading another template replaces the JS environment, and Lynx does not carry the listeners over. This is called
    // for every load, after the replacement and before any script of the template runs.
    view.addLynxViewClient(
      object : LynxViewClient() {
        override fun onPageStart(url: String?) = view.addRuntimeLifecycleListener(NitroRuntimeListener())
      },
    )
  }

  /**
   * Makes Nitro available to the scripts of [runtime]. Call it before the first `evaluateJavaScript`.
   *
   * A view that was built with [runtime] replaces it when the view loads a second template. Also call [install] with the
   * view if it loads more than one.
   *
   * With `setPendingCoreJsLoad(true)`, call `transitionToFullRuntime` before `destroy`. Otherwise Lynx never reports the
   * end of the JS environment, and Nitro cannot be released.
   */
  @JvmStatic
  fun install(runtime: LynxBackgroundRuntime) {
    initialize(LynxEnv.inst().appContext)
    runtime.addRuntimeLifecycleListener(NitroRuntimeListener())
  }
}
