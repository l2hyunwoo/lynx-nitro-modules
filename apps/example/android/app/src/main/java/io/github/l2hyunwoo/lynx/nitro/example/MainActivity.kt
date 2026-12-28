package io.github.l2hyunwoo.lynx.nitro.example

import android.app.Activity
import android.os.Bundle
import com.lynx.tasm.LynxView
import com.lynx.tasm.LynxViewBuilder
import io.github.l2hyunwoo.lynx.nitro.LynxNitro

class MainActivity : Activity() {
  lateinit var lynxView: LynxView
    private set

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    lynxView = LynxViewBuilder().build(this)
    LynxNitro.install(lynxView)
    setContentView(lynxView)
    val bundle = assets.open("main.lynx.bundle").use { it.readBytes() }
    lynxView.renderTemplateWithBaseUrl(bundle, "", "main.lynx.bundle")
  }

  override fun onDestroy() {
    lynxView.destroy()
    super.onDestroy()
  }
}
