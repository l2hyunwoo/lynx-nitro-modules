package io.github.l2hyunwoo.lynx.nitro.host

import android.util.Log
import org.json.JSONArray
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Test
import org.junit.runner.RunWith
import org.junit.runners.Parameterized

/**
 * Runs upstream's test bundle. As in upstream's own runner, each test file gets a fresh runtime. Every
 * difference from tests/shared/known-failures.json fails the test, and so does a listed case that passes.
 */
@RunWith(Parameterized::class)
class UpstreamTest(
  private val file: String,
) {
  @Test
  fun run() {
    loadModules()
    val ids = manifest.getJSONArray(file).let { ids -> List(ids.length()) { ids.getString(it) } }
    val cases = ids.filterNot { BuildConfig.BUILD_TYPE in skips(it) }
    val globals = UpstreamGlobals()
    val script =
      Script(
        """
        globalThis.__nitroTestPlatform = 'android';
        ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'].forEach(function (name) {
          globalThis[name] = globalThis[name] || params.tt[name];
        });
        // PrimJS has no ES2022 library.
        Object.hasOwn = Object.hasOwn || function (object, key) { return Object.prototype.hasOwnProperty.call(object, key); };
        Array.prototype.at = Array.prototype.at || function (index) { return this[index < 0 ? this.length + index : index]; };
        host.installGlobals();
        (0, eval)(host.asset('runtime-tests.js'));
        var ids = JSON.parse(host.asset('runtime-tests.json'))['$file'];
        ids.forEach(getNitroTestTimeoutMs);
        report('loaded');
        for (var id of ${JSONArray(cases)}) {
          report('start ' + id);
          var timer;
          try {
            await Promise.race([runNitroTest(id), new Promise(function (_, reject) {
              var ms = getNitroTestTimeoutMs(id) || $DEFAULT_TIMEOUT_MS;
              timer = setTimeout(function () { reject(new Error('Timed out after ' + ms + 'ms')); }, ms);
            })]);
            report('');
          } catch (error) {
            report(String(error && error.message || error) + '\n' + (error && error.stack || ''));
          }
          clearTimeout(timer);
        }
        """,
        globals,
      )
    val runtime = createRuntime(script)
    HostApp.install(runtime)
    runtime.addRuntimeLifecycleListener(globals)
    runtime.run(script)
    assertEquals("loaded", script.next())

    val problems = mutableListOf<String>()
    for (id in cases) {
      assertEquals("start $id", script.next())
      val error = script.next(timeoutSeconds = 200) as String
      val known = known.optJSONObject(id)
      when {
        error.isEmpty() -> if (known != null) problems += "known failure passes now, remove it from the list: $id"
        known == null -> problems += "unexpected failure: $id: ${error.take(600)}"
        known.getString("error") !in error -> problems += "known failure has a different error: $id: ${error.take(600)}"
      }
    }
    onMain { runtime.destroy() }
    Log.i("UpstreamTest", "$file: ${cases.size} cases ran, ${ids.size - cases.size} skipped by upstream in this build type")
    problems.forEach { Log.e("UpstreamTest", it) }
    assertEquals("", problems.joinToString("\n"))
  }

  private fun skips(id: String): Set<String> = skips.optJSONObject(id)?.keys()?.asSequence()?.toSet().orEmpty()

  companion object {
    private const val DEFAULT_TIMEOUT_MS = 10_000

    private fun json(name: String) = JSONObject(asset(name))

    private val manifest by lazy { json("runtime-tests.json") }
    private val skips by lazy { json("runtime-test-skips.json") }

    /** An entry without `engines` applies to every engine. Lynx for Android runs these scripts on QuickJS. */
    private val known by lazy {
      json("known-failures.json").apply {
        for (id in keys().asSequence().toList()) {
          val engines = getJSONObject(id).optJSONArray("engines") ?: continue
          if ((0 until engines.length()).none { engines.getString(it) == "quickjs" }) remove(id)
        }
      }
    }

    @JvmStatic
    @Parameterized.Parameters(name = "{0}")
    fun files(): List<String> = manifest.keys().asSequence().toList()
  }
}
