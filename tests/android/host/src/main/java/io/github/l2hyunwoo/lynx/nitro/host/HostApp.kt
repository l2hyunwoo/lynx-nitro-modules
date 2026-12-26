package io.github.l2hyunwoo.lynx.nitro.host

import com.margelo.nitro.core.ArrayBuffer
import com.margelo.nitro.test.HybridTestObjectKotlin
import com.margelo.nitro.test.NitroTest

/** Uses Nitro from app code, so R8 sees the same references as in a real app. */
object HostApp {
  fun loadModules() = NitroTest.initialize()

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
