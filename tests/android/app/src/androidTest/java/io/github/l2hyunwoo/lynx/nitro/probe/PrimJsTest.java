package io.github.l2hyunwoo.lynx.nitro.probe;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

import android.app.Application;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import com.lynx.jsbridge.RuntimeLifecycleListener;
import com.lynx.tasm.LynxBackgroundRuntime;
import com.lynx.tasm.LynxBackgroundRuntimeOptions;
import com.lynx.tasm.LynxEnv;
import java.util.concurrent.Callable;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import org.junit.Test;
import org.junit.runner.RunWith;

/** Nitro installed on PrimJS QuickJS. Every check gets a new JS environment. */
@RunWith(AndroidJUnit4.class)
public class PrimJsTest {
  private interface OnAttach {
    String run(long napiEnv) throws Exception;
  }

  private void check(String name) throws Exception {
    run(napiEnv -> NativeProbe.check(napiEnv, name), () -> null);
  }

  /** Runs {@code onAttach} on the JS thread, which returns why it failed, and then {@code afterwards} on the test thread. */
  private void run(OnAttach onAttach, Callable<Void> afterwards) throws Exception {
    Application app = (Application) InstrumentationRegistry.getInstrumentation().getTargetContext().getApplicationContext();
    CompletableFuture<String> failure = new CompletableFuture<>();
    CompletableFuture<Boolean> released = new CompletableFuture<>();
    CompletableFuture<LynxBackgroundRuntime> runtime = new CompletableFuture<>();
    InstrumentationRegistry.getInstrumentation().runOnMainSync(() -> {
      LynxEnv.inst().init(app, null, null, null);
      LynxBackgroundRuntime created = new LynxBackgroundRuntime(app, new LynxBackgroundRuntimeOptions());
      created.addRuntimeLifecycleListener(new RuntimeLifecycleListener() {
        private long env;

        @Override
        public void onRuntimeAttach(long napiEnv, String runtimeType) {
          env = napiEnv;
          try {
            failure.complete(onAttach.run(napiEnv));
          } catch (Exception error) {
            failure.completeExceptionally(error);
          }
        }

        @Override
        public void onRuntimeDetach() {
          released.complete(NativeProbe.detach(env));
        }
      });
      runtime.complete(created);
    });
    try {
      assertEquals("", failure.get(60, TimeUnit.SECONDS));
      afterwards.call();
    } finally {
      runtime.get().destroy();
    }
    assertTrue(released.get(60, TimeUnit.SECONDS));
  }

  @Test
  public void microtasksRunAfterACallbackThatThrows() throws Exception {
    run(napiEnv -> {
      NativeProbe.callThrowingCallback(napiEnv);
      return "";
    }, () -> {
      long deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(10);
      while (NativeProbe.microtasks() < 2 && System.nanoTime() < deadline) Thread.sleep(20);
      assertEquals(2, NativeProbe.microtasks());
      return null;
    });
  }

  @Test
  public void scripts() throws Exception {
    check("scripts");
  }

  @Test
  public void classes() throws Exception {
    check("classes");
  }

  @Test
  public void membersCheckThis() throws Exception {
    check("membersCheckThis");
  }

  @Test
  public void objectsKeptByAFailingFunction() throws Exception {
    check("objectsKeptByAFailingFunction");
  }

  @Test
  public void nativeStateIsPerObject() throws Exception {
    check("nativeStateIsPerObject");
  }

  @Test
  public void hostObjectsDoNotSeeNativeState() throws Exception {
    check("hostObjectsDoNotSeeNativeState");
  }

  @Test
  public void nativeStateIsReleasedOnce() throws Exception {
    check("nativeStateIsReleasedOnce");
  }

  @Test
  public void weakObjectsOfOnePrototype() throws Exception {
    check("weakObjectsOfOnePrototype");
  }
}
