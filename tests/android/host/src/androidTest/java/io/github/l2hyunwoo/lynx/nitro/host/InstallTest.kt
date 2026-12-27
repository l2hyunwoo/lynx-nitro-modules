package io.github.l2hyunwoo.lynx.nitro.host

import androidx.test.ext.junit.runners.AndroidJUnit4
import com.lynx.jsbridge.RuntimeLifecycleListener
import com.lynx.tasm.LynxGroup
import java.util.concurrent.CompletableFuture
import java.util.concurrent.TimeUnit
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith

/** Nitro lives exactly as long as the JS environment that Lynx hands to it. */
@RunWith(AndroidJUnit4::class)
class InstallTest {
  private val callKotlin = "return new (NitroModulesProxy.getHybridClass('test.TestObjectSwiftKotlin'))().addNumbers(1, 2)"
  private val keepCalling =
    """
    var object = new (NitroModulesProxy.getHybridClass('test.TestObjectSwiftKotlin'))();
    while (true) {
      await object.wait(0);
      report('called');
    }
    """
  private lateinit var before: HostCounters

  @Before
  fun setUp() {
    HostApp.loadModules()
    before = HostCounters.now()
  }

  /**
   * Waits until [count] of [attached] environments have ended, each installed and released exactly once. An environment
   * that ends before Nitro is released counts as a leak.
   */
  private fun assertReleased(
    count: Int,
    attached: Int = count,
  ) {
    val expected = HostCounters(attaches = attached, releases = count, cleanups = count)
    val deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(20)
    while (HostCounters.now() - before != expected && System.nanoTime() < deadline) Thread.sleep(20)
    assertEquals(expected, HostCounters.now() - before)
  }

  @Test
  fun backgroundRuntime() {
    val script = Script(callKotlin)
    val runtime = createRuntime(script)
    HostApp.install(runtime)
    runtime.run(script)
    assertEquals(3, script.next())
    runtime.destroy()
    assertReleased(1)
  }

  @Test
  fun view() {
    val script = Script(callKotlin)
    val view = createView(script)
    HostApp.install(view)
    view.load()
    assertEquals(3, script.next())
    view.close()
    assertReleased(1)
  }

  @Test
  fun loadingAnotherTemplateInstallsAgain() {
    val script = Script(callKotlin)
    val view = createView(script)
    HostApp.install(view)
    repeat(3) {
      view.load()
      assertEquals(3, script.next())
    }
    view.close()
    assertReleased(3)
  }

  @Test
  fun isReleasedWhenDetachReturns() {
    val script = Script(callKotlin)
    val runtime = createRuntime(script)
    val listener = ObservedListener()
    runtime.addRuntimeLifecycleListener(listener)
    runtime.run(script)
    assertEquals(3, script.next())
    runtime.destroy()
    assertEquals(HostCounters(attaches = 1, releases = 1), listener.afterDetach.get(20, TimeUnit.SECONDS) - before)
    assertReleased(1)
  }

  @Test
  fun queuedWorkFindsAppClasses() {
    val script = Script(callKotlin)
    val runtime = createRuntime(script)
    val listener = ObservedListener()
    runtime.addRuntimeLifecycleListener(listener)
    runtime.run(script)
    assertEquals(3, script.next())
    assertTrue(HostCounters.findsAppClassInTask(listener.env.get()))
    runtime.destroy()
    assertReleased(1)
  }

  @Test
  fun finalizersFindAppClasses() {
    val script = Script(callKotlin)
    val runtime = createRuntime(script)
    val listener = ObservedListener()
    runtime.addRuntimeLifecycleListener(listener)
    runtime.run(script)
    assertEquals(3, script.next())
    val (found, missed) = HostCounters.finalizerProbes()
    HostCounters.addFinalizerProbe(listener.env.get())
    runtime.destroy()
    assertReleased(1)
    val deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(20)
    while (HostCounters.finalizerProbes().sum() == found + missed && System.nanoTime() < deadline) Thread.sleep(20)
    assertEquals(listOf(found + 1, missed), HostCounters.finalizerProbes().toList())
  }

  @Test
  fun closesWhileKotlinAwaitsPromises() {
    val script =
      Script(
        """
        var object = new (NitroModulesProxy.getHybridClass('test.TestObjectSwiftKotlin'))();
        for (var i = 0; i < 100; i++) {
          object.awaitPromise(new Promise(function () {})).catch(function () {});
          object.awaitAndGetPromise(new Promise(function () {})).catch(function () {});
        }
        return 'started';
        """,
      )
    val view = createView(script)
    HostApp.install(view)
    view.load()
    assertEquals("started", script.next())
    view.close()
    assertReleased(1)
  }

  @Test
  fun promisesWithoutValueSettle() {
    val script =
      Script(
        """
        await new (NitroModulesProxy.getHybridClass('test.TestObjectSwiftKotlin'))().awaitPromise(Promise.resolve());
        return 'settled';
        """,
      )
    val runtime = createRuntime(script)
    HostApp.install(runtime)
    runtime.run(script)
    assertEquals("settled", script.next())
    runtime.destroy()
    assertReleased(1)
  }

  @Test
  fun installingTwiceInstallsOnce() {
    val script = Script(callKotlin)
    val view = createView(script)
    HostApp.install(view)
    HostApp.install(view)
    view.load()
    assertEquals(3, script.next())
    view.close()
    assertReleased(1)
  }

  @Test
  fun viewsOpenAndCloseRepeatedly() {
    repeat(30) {
      val script = Script(callKotlin)
      val view = createView(script)
      HostApp.install(view)
      view.load()
      assertEquals(3, script.next())
      view.close()
    }
    assertReleased(30)
  }

  @Test
  fun viewsWithoutSharedGroupAreIndependent() {
    val scripts = List(3) { Script(keepCalling) }
    val views = scripts.map { script -> createView(script).also(HostApp::install).also { it.load() } }
    scripts.forEach { it.next() }
    views.dropLast(1).forEach { it.close() }
    assertReleased(2, attached = 3)
    scripts.last().drain()
    repeat(5) { assertEquals("called", scripts.last().next()) }
    views.last().close()
    assertReleased(3)
  }

  @Test
  fun closingOneViewKeepsTheSharedGroupAlive() {
    val group = LynxGroup.LynxGroupBuilder().setGroupName("nitro").setID("nitro-shared").build()
    val first = Script(callKotlin)
    val second = Script(keepCalling)
    val firstView = createView(first, group).also(HostApp::install).also { it.load() }
    val secondView = createView(second, group).also(HostApp::install).also { it.load() }
    assertEquals(3, first.next())
    assertEquals("called", second.next())

    firstView.close()
    Thread.sleep(500)
    assertEquals(HostCounters(attaches = 1), HostCounters.now() - before)
    second.drain()
    repeat(5) { assertEquals("called", second.next()) }

    // A view that joins later finds Nitro as well.
    val third = Script(callKotlin)
    val thirdView = createView(third, group).also(HostApp::install).also { it.load() }
    assertEquals(3, third.next())
    secondView.close()
    thirdView.close()
    assertReleased(1)
  }

  @Test
  fun closesWithWorkInFlight() {
    repeat(10) {
      val script =
        Script(
          """
          var object = new (NitroModulesProxy.getHybridClass('test.TestObjectSwiftKotlin'))();
          for (var i = 0; i < 20; i++) object.wait(i % 2).then(function () {});
          return 'started';
          """,
        )
      val view = createView(script)
      HostApp.install(view)
      view.load()
      assertEquals("started", script.next())
      view.close()
    }
    assertReleased(10)
    // Promises that settle after their environment is gone must not touch it.
    Thread.sleep(1500)
  }
}

/** The listener that [HostApp.install] adds, observed right after its calls return. */
private class ObservedListener : RuntimeLifecycleListener {
  private val listener =
    Class
      .forName("io.github.l2hyunwoo.lynx.nitro.NitroRuntimeListener")
      .getDeclaredConstructor()
      .newInstance() as RuntimeLifecycleListener
  val env = CompletableFuture<Long>()
  val afterDetach = CompletableFuture<HostCounters>()

  override fun onRuntimeAttach(
    napiEnv: Long,
    runtimeType: String?,
  ) {
    listener.onRuntimeAttach(napiEnv, runtimeType)
    env.complete(napiEnv)
  }

  override fun onRuntimeDetach() {
    listener.onRuntimeDetach()
    afterDetach.complete(HostCounters.now())
  }
}
