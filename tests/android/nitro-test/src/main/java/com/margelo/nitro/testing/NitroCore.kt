package com.margelo.nitro.testing

import com.margelo.nitro.NitroModules

/** The upstream fixture's NitroTest.kt starts Nitro through this object, but only the app has a context to do it. */
object NitroCore {
  fun initialize() {
    checkNotNull(NitroModules.applicationContext) { "Call LynxNitro.initialize(context) first" }
  }
}
