package io.github.l2hyunwoo.lynx.nitro.host

import android.app.Application
import android.content.Context
import androidx.test.platform.app.InstrumentationRegistry
import com.lynx.jsbridge.LynxMethod
import com.lynx.jsbridge.LynxModule
import com.lynx.tasm.LynxBackgroundRuntime
import com.lynx.tasm.LynxBackgroundRuntimeOptions
import com.lynx.tasm.LynxEnv
import com.lynx.tasm.LynxGroup
import com.lynx.tasm.LynxView
import com.lynx.tasm.LynxViewBuilder
import java.util.concurrent.LinkedBlockingQueue
import java.util.concurrent.TimeUnit
import org.json.JSONObject

private val instrumentation = InstrumentationRegistry.getInstrumentation()

val targetContext: Context = instrumentation.targetContext

fun loadModules() = HostApp.loadModules(targetContext)

val app: Application by lazy {
  val app = targetContext.applicationContext as Application
  onMain { LynxEnv.inst().init(app, null, null, null) }
  app
}

fun <T> onMain(block: () -> T): T {
  var result: Result<T>? = null
  instrumentation.runOnMainSync { result = runCatching(block) }
  return result!!.getOrThrow()
}

/**
 * A background thread script. [body] is an async function body that may use `report(value)`; what it returns or throws
 * is reported as well. `host` is the [TestHost] of the script.
 */
class Script(
  body: String,
  val globals: UpstreamGlobals? = null,
) {
  val source =
    """
    (function () {
      return {
        init: function (params) {
          var host = params.tt.NativeModules.TestHost;
          var send = function (kind, value) {
            var message = {};
            message[kind] = value === undefined ? null : value;
            host.report(JSON.stringify(message));
          };
          var report = function (value) { send('value', value); };
          (async function () { $body
          })().then(report, function (error) { send('error', String(error && error.message || error)); });
        }
      };
    })()
    """.trimIndent()
  private val reports = LinkedBlockingQueue<JSONObject>()

  fun add(report: String) = reports.put(JSONObject(report))

  fun drain() = reports.clear()

  /** The next reported value. A JS error fails the test. */
  fun next(timeoutSeconds: Long = 20): Any {
    val report = reports.poll(timeoutSeconds, TimeUnit.SECONDS) ?: throw AssertionError("The script reported nothing")
    if (report.has("error")) throw AssertionError("JS error: ${report.getString("error")}")
    return report.get("value")
  }
}

class TestHost(
  context: Context,
  param: Any,
) : LynxModule(context, param) {
  private val script = param as Script

  @LynxMethod fun source(): String = script.source

  /** Runs on the JS thread, like every method that returns a value. */
  @LynxMethod fun installGlobals(): Boolean {
    script.globals!!.install()
    return true
  }

  @LynxMethod fun asset(name: String): String = io.github.l2hyunwoo.lynx.nitro.host.asset(name)

  @LynxMethod fun report(message: String) = script.add(message)
}

fun createRuntime(
  script: Script,
  group: LynxGroup? = null,
): LynxBackgroundRuntime {
  val context = app
  return onMain {
    val options = LynxBackgroundRuntimeOptions()
    options.registerModule("TestHost", TestHost::class.java, script)
    options.lynxGroup = group
    LynxBackgroundRuntime(context, options)
  }
}

fun LynxBackgroundRuntime.run(script: Script) = evaluateJavaScript("/app-service.js", script.source)

fun createView(
  script: Script,
  group: LynxGroup? = null,
): LynxView {
  val context = app
  return onMain {
    val builder = LynxViewBuilder()
    builder.registerModule("TestHost", TestHost::class.java, script)
    builder.setLynxGroup(group)
    builder.build(context)
  }
}

private fun assetBytes(name: String) = instrumentation.context.assets.open(name).use { it.readBytes() }

fun asset(name: String) = assetBytes(name).decodeToString()

private val template by lazy { assetBytes("test.lynx.bundle") }

fun LynxView.load() = onMain { renderTemplateWithBaseUrl(template, "", "test.lynx.bundle") }

fun LynxView.close() = onMain { destroy() }
