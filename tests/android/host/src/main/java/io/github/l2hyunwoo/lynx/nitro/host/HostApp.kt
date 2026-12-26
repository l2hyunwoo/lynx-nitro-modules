package io.github.l2hyunwoo.lynx.nitro.host

import android.content.Context
import com.lynx.tasm.LynxBackgroundRuntime
import com.lynx.tasm.LynxView
import com.margelo.nitro.NitroModules
import com.margelo.nitro.core.ArrayBuffer
import com.margelo.nitro.test.HybridTestObjectKotlin
import com.margelo.nitro.test.NitroTest
import io.github.l2hyunwoo.lynx.nitro.LynxNitro

/** Uses Nitro from app code, so R8 sees the same references as in a real app. */
object HostApp {
  fun loadModules(context: Context) {
    LynxNitro.initialize(context)
    NitroTest.initialize()
  }

  /** What a module written for React Native reads. */
  fun moduleContext(): Context? = NitroModules.applicationContext

  fun install(view: LynxView) = LynxNitro.install(view)

  fun install(runtime: LynxBackgroundRuntime) = LynxNitro.install(runtime)

  fun allocateBuffer(size: Int): Int {
    val buffer = ArrayBuffer.allocate(size)
    check(buffer.isOwner)
    return buffer.size
  }

  fun add(
    a: Double,
    b: Double,
  ): Double = HybridTestObjectKotlin().addNumbers(a, b)
}
