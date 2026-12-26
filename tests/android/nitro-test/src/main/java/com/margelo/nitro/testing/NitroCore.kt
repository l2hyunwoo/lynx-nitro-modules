package com.margelo.nitro.testing

import io.github.l2hyunwoo.lynx.nitro.LynxNitro

/** The upstream fixture's NitroTest.kt starts Nitro through this object of the upstream test host. */
object NitroCore {
  fun initialize() = LynxNitro.initialize()
}
