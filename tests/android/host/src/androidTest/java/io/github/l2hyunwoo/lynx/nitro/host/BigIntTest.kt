package io.github.l2hyunwoo.lynx.nitro.host

import androidx.test.ext.junit.runners.AndroidJUnit4
import org.junit.Assert.assertEquals
import org.junit.Test
import org.junit.runner.RunWith

/** PrimJS's Node-API says that every BigInt fits into 64 bits. */
@RunWith(AndroidJUnit4::class)
class BigIntTest {
  private fun setAndRead(
    property: String,
    value: String,
  ): Any {
    HostApp.loadModules()
    val script =
      Script(
        """
        return ['test.TestObjectCpp', 'test.TestObjectSwiftKotlin'].map(function (name) {
          var object = new (NitroModulesProxy.getHybridClass(name))();
          object.$property = BigInt(7);
          try { object.$property = BigInt('$value'); } catch (error) { return 'threw, ' + object.$property; }
          return String(object.$property);
        }).join('; ');
        """,
      )
    val runtime = createRuntime(script)
    HostApp.install(runtime)
    runtime.run(script)
    return script.next().also { onMain { runtime.destroy() } }
  }

  @Test
  fun valuesThatDoNotFitThrow() {
    val values = listOf("uint64Value" to "-1", "uint64Value" to "18446744073709551616", "int64Value" to "9223372036854775808", "int64Value" to "-9223372036854775809")
    val results = values.map { (property, value) -> "$property = $value: ${setAndRead(property, value)}" }
    assertEquals(values.joinToString("\n") { (property, value) -> "$property = $value: threw, 7; threw, 7" }, results.joinToString("\n"))
  }

  @Test
  fun boundariesAreKept() {
    val values = listOf("uint64Value" to "0", "uint64Value" to "18446744073709551615", "int64Value" to "9223372036854775807", "int64Value" to "-9223372036854775808")
    for ((property, value) in values) assertEquals("$value; $value", setAndRead(property, value))
  }
}
