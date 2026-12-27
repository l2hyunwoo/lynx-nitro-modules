package io.github.l2hyunwoo.lynx.nitro.host

import com.lynx.jsbridge.RuntimeLifecycleListener

/** Adds what upstream's test bundle expects from its native runner to one JS environment. */
class UpstreamGlobals : RuntimeLifecycleListener {
  @Volatile private var env = 0L

  override fun onRuntimeAttach(
    napiEnv: Long,
    runtimeType: String?,
  ) {
    env = napiEnv
  }

  override fun onRuntimeDetach() = Unit

  /** Call it on the JS thread. */
  fun install() = install(env)

  private companion object {
    init {
      System.loadLibrary("HostTests")
    }

    @JvmStatic private external fun install(napiEnv: Long)
  }
}
