package io.github.l2hyunwoo.lynx.nitro.host

import androidx.test.ext.junit.runners.AndroidJUnit4
import com.margelo.nitro.core.Promise
import java.util.concurrent.CountDownLatch
import java.util.concurrent.LinkedBlockingQueue
import java.util.concurrent.TimeUnit
import java.util.concurrent.atomic.AtomicIntegerArray
import kotlin.concurrent.thread
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertSame
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith

/** Android aborts the app when more than 51,200 JNI global references are alive. */
private const val MORE_THAN_REFERENCES = 60_000

@RunWith(AndroidJUnit4::class)
class PromiseTest {
  @Before
  fun setUp() = loadModules()

  /** The Promises stay alive, so no garbage collection can hide a reference. */
  @Test
  fun settledPromisesHoldNoReferences() {
    val resolved = List(MORE_THAN_REFERENCES) { Promise<Any>().apply { resolve(Any()) } }
    val rejected = List(MORE_THAN_REFERENCES) { Promise<Any>().apply { reject(Exception("$it")) } }
    assertEquals(MORE_THAN_REFERENCES * 2, resolved.size + rejected.size)
  }

  @Test
  fun openViewReceivesManyResults() {
    val script =
      Script(
        """
        var object = new (NitroModulesProxy.getHybridClass('test.TestObjectSwiftKotlin'))(), sum = 0;
        for (var i = 0; i < 400; i++) sum += await object.callSumUpNTimes(function () { return 1; }, 200);
        return sum;
        """,
      )
    assertEquals(80_000, run(script))
  }

  @Test
  fun openViewSettlesManyPromises() {
    val script =
      Script(
        """
        var object = new (NitroModulesProxy.getHybridClass('test.TestObjectSwiftKotlin'))(), settled = 0;
        var count = function () { settled++; };
        for (var i = 0; i < 600; i++) {
          var batch = [];
          for (var j = 0; j < 50; j++) {
            batch.push(object.promiseReturnsInstantlyAsync().then(count));
            batch.push(object.promiseThrows().catch(count));
          }
          await Promise.all(batch);
        }
        return settled;
        """,
      )
    assertEquals(MORE_THAN_REFERENCES, run(script))
  }

  private fun run(script: Script): Any {
    val view = createView(script)
    HostApp.install(view)
    view.load()
    return script.next(180).also { view.close() }
  }

  @Test
  fun lateListenersReceiveTheOutcome() {
    val result = Any()
    val resolved = Promise<Any?>()
    val received = LinkedBlockingQueue<Any>()
    resolved.then { received.add(it!!) }
    resolved.resolve(result)
    repeat(2) { resolved.then { received.add(it!!) } }
    resolved.catch { throw AssertionError("A resolved Promise called its rejection listener") }
    assertEquals(3, received.size)
    received.forEach { assertSame(result, it) }
    repeat(2) { assertSame(result, runBlocking { resolved.await() }) }
    assertNull(runBlocking { Promise<Any?>().apply { resolve(null) }.await() })

    val error = IllegalStateException("late")
    val rejected = Promise<Any?>()
    val errors = LinkedBlockingQueue<Throwable>()
    rejected.catch { errors.add(it) }
    rejected.reject(error)
    repeat(2) { rejected.catch { errors.add(it) } }
    rejected.then { throw AssertionError("A rejected Promise called its result listener") }
    assertEquals(3, errors.size)
    errors.forEach { assertSame(error, it) }
  }

  /** These errors have no Throwable. The rejection races with `await()`, so listeners are added before and after it. */
  @Test
  fun rejectionsFromJsReachKotlin() {
    val script =
      Script(
        """
        var object = new (NitroModulesProxy.getHybridClass('test.TestObjectSwiftKotlin'))(), received = 0;
        for (var i = 0; i < 1000; i++) {
          try {
            await object.awaitEnumArrayPromise(Promise.reject(new Error('from JS ' + i + '.')));
          } catch (error) {
            if (String(error).indexOf('from JS ' + i + '.') >= 0) received++;
          }
        }
        return received;
        """,
      )
    assertEquals(1000, run(script))
  }

  @Test
  fun collectedPendingPromiseIsRejected() {
    val rejected = CountDownLatch(1)
    thread { Promise<Any?>().catch { rejected.countDown() } }.join()
    val deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(20)
    while (!rejected.await(100, TimeUnit.MILLISECONDS) && System.nanoTime() < deadline) Runtime.getRuntime().gc()
    assertEquals(0, rejected.count)
  }

  /** Each Promise settles on one thread while another adds listeners, and becomes garbage right after. */
  @Test
  fun settlingRacesWithListenersAndGarbageCollection() {
    val rounds = 20_000
    val calls = AtomicIntegerArray(rounds)
    val promises = LinkedBlockingQueue<Pair<Int, Promise<Int>>>(4)
    val collector = thread { while (!Thread.interrupted()) Runtime.getRuntime().gc() }
    val settler =
      thread {
        repeat(rounds) {
          val (index, promise) = promises.take()
          if (index % 2 == 0) promise.resolve(index) else promise.reject(Exception("$index"))
        }
      }
    repeat(rounds) { index ->
      val promise = Promise<Int>()
      promises.put(index to promise)
      repeat(2) {
        promise.then { if (it == index && index % 2 == 0) calls.incrementAndGet(index) }
        promise.catch { if (it.message == "$index" && index % 2 == 1) calls.incrementAndGet(index) }
      }
    }
    settler.join()
    collector.interrupt()
    collector.join()
    assertTrue((0 until rounds).all { calls[it] == 2 })
  }
}
