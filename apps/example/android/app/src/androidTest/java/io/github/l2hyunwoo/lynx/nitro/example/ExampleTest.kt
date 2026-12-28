package io.github.l2hyunwoo.lynx.nitro.example

import android.content.Intent
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import com.lynx.tasm.behavior.ui.LynxBaseUI
import com.lynx.tasm.behavior.ui.text.FlattenUIText
import com.lynx.tasm.behavior.ui.text.UIText
import org.junit.Assert.assertEquals
import org.junit.Test
import org.junit.runner.RunWith

/** The app never loads or registers the module: Lynx's autolinking does. */
@RunWith(AndroidJUnit4::class)
class ExampleTest {
  private val expected =
    listOf(
      "Synchronous call (C++)" to "5 + 13 = 18",
      "Synchronous call (Swift or Kotlin)" to "Hello Lynx, from Kotlin",
      "Promise" to "sum = 10",
      "Callback" to "3, 2, 1, done",
      "Error" to "Calculator.divide(...): Cannot divide by zero",
    )

  private fun LynxBaseUI.texts(): List<String> =
    when (this) {
      is UIText -> listOf(originText.toString())
      is FlattenUIText -> listOf(originText.toString())
      else -> children.flatMap { it.texts() }
    }

  @Test
  fun showsTheResultOfEveryDemo() {
    val instrumentation = InstrumentationRegistry.getInstrumentation()
    val intent = Intent(instrumentation.targetContext, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
    val activity = instrumentation.startActivitySync(intent) as MainActivity
    var rows = emptyList<Pair<String, String>>()
    val deadline = System.nanoTime() + 30_000_000_000
    while (rows != expected && System.nanoTime() < deadline) {
      Thread.sleep(100)
      instrumentation.runOnMainSync {
        // The first two texts are the heading and the hint.
        rows = activity.lynxView.lynxUIRoot?.texts().orEmpty().drop(2).chunked(2) { it.first() to it.last() }
      }
    }
    instrumentation.runOnMainSync { activity.finish() }
    assertEquals(expected, rows)
  }
}
