package com.margelo.nitro.example

class HybridGreeter : HybridGreeterSpec() {
  override val language = "Kotlin"

  override fun greet(name: String): String = "Hello $name, from $language"

  companion object : HybridGreeterSpec.Companion {
    override fun constructor() = HybridGreeter()
  }
}
