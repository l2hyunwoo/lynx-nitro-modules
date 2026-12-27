package io.github.l2hyunwoo.lynx.nitro

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.lynx.jsbridge.RuntimeLifecycleListener

/**
 * Installs Nitro into the JS environment of one view or runtime. Lynx calls it on the JS thread.
 *
 * Views of a shared `LynxGroup` report the same environment, and all their listeners are told when it ends. The native
 * side installs on the first attach of an environment and releases on its first detach.
 */
@Keep
@DoNotStrip
internal class NitroRuntimeListener : RuntimeLifecycleListener {
  private var env = 0L

  override fun onRuntimeAttach(
    napiEnv: Long,
    runtimeType: String?,
  ) {
    attach(napiEnv)
    env = napiEnv
  }

  // Lynx destroys the environment right after this returns, so the release must be complete by then.
  override fun onRuntimeDetach() {
    if (env == 0L) return
    detach(env)
    env = 0L
  }

  private companion object {
    @JvmStatic
    @DoNotStrip
    external fun attach(napiEnv: Long)

    @JvmStatic
    @DoNotStrip
    external fun detach(napiEnv: Long)
  }
}
