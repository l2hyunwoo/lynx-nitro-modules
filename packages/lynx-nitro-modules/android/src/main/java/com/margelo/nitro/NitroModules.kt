package com.margelo.nitro

import android.content.Context

/** The class that Nitro Modules written for React Native get their context from. */
class NitroModules private constructor() {
  companion object {
    /**
     * The application's context, or null before `LynxNitro.initialize`. It is a plain [Context], because Lynx has no
     * `ReactApplicationContext`.
     */
    @JvmStatic
    var applicationContext: Context? = null
      internal set
  }
}
