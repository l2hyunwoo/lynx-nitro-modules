package io.github.l2hyunwoo.lynx.nitro.example

import android.app.Application
import com.lynx.tasm.LynxEnv

class ExampleApplication : Application() {
  override fun onCreate() {
    super.onCreate()
    LynxEnv.inst().init(this, null, null, null)
  }
}
