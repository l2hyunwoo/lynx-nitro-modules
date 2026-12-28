package io.github.l2hyunwoo.lynx.nitro.host

import android.app.Application
import android.content.Context
import io.github.l2hyunwoo.lynx.nitro.LynxNitro

/** Starts Nitro at the earliest point an app can, before [base] has an application context. */
class HostApplication : Application() {
  override fun attachBaseContext(base: Context) {
    super.attachBaseContext(base)
    LynxNitro.initialize(base)
  }
}
