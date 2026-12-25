package io.github.l2hyunwoo.lynx.nitro.probe;

import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;

import android.app.Application;
import android.os.Bundle;
import android.util.Log;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import com.lynx.jsbridge.RuntimeLifecycleListener;
import com.lynx.tasm.LynxBackgroundRuntime;
import com.lynx.tasm.LynxBackgroundRuntimeOptions;
import com.lynx.tasm.LynxEnv;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicReference;
import org.junit.Test;
import org.junit.runner.RunWith;

/** Memory accounting on PrimJS QuickJS: the napi_env comes from a Lynx background runtime, as an app would receive it. */
@RunWith(AndroidJUnit4.class)
public class MemoryProbeTest {
  private static final String TAG = "LynxNitroProbe";

  @Test
  public void quickJsExternalMemory() throws Exception {
    Application app = (Application) InstrumentationRegistry.getInstrumentation().getTargetContext().getApplicationContext();
    AtomicReference<String> report = new AtomicReference<>();
    CountDownLatch attached = new CountDownLatch(1);
    AtomicReference<LynxBackgroundRuntime> runtime = new AtomicReference<>();
    InstrumentationRegistry.getInstrumentation().runOnMainSync(() -> {
      LynxEnv.inst().init(app, null, null, null);
      LynxBackgroundRuntime created = new LynxBackgroundRuntime(app, new LynxBackgroundRuntimeOptions());
      created.addRuntimeLifecycleListener(new RuntimeLifecycleListener() {
        @Override
        public void onRuntimeAttach(long napiEnv, String runtimeType) {
          Log.i(TAG, "attach env=" + napiEnv + " type=" + runtimeType + " thread=" + Thread.currentThread().getName());
          report.set(NativeProbe.measureMemory(napiEnv, runtimeType));
          attached.countDown();
        }

        @Override
        public void onRuntimeDetach() {}
      });
      runtime.set(created);
    });
    if (!attached.await(10, TimeUnit.SECONDS)) {
      // Some runtimes attach only once a script runs.
      runtime.get().evaluateJavaScript("probe.js", "1");
      assertTrue("onRuntimeAttach within 20 s", attached.await(10, TimeUnit.SECONDS));
    }
    assertNotNull(report.get());
    Log.i(TAG, "report " + report.get());
    Bundle status = new Bundle();
    status.putString("lnm-report", report.get());
    InstrumentationRegistry.getInstrumentation().sendStatus(0, status);
    InstrumentationRegistry.getInstrumentation().runOnMainSync(() -> runtime.get().destroy());
  }
}
