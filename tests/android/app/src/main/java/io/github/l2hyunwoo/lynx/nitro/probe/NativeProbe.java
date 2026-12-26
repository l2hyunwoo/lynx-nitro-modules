package io.github.l2hyunwoo.lynx.nitro.probe;

/** JNI entry points of the Android probe. */
public final class NativeProbe {
  static {
    System.loadLibrary("lynx_nitro_probe");
  }

  private NativeProbe() {}

  /** Runs the memory measurement on the JS thread that owns {@code napiEnv}; returns a JSON report. */
  public static native String measureMemory(long napiEnv, String runtimeType);

  /** Installs Nitro and runs one check of tests/shared/engine-checks.cpp on the JS thread that owns {@code napiEnv}; returns why it failed, or "". */
  public static native String check(long napiEnv, String name);

  /** Installs Nitro and lets it call a JS callback in a later job. The callback queues two microtasks and throws. */
  public static native void callThrowingCallback(long napiEnv);

  /** How many of the two microtasks ran. */
  public static native int microtasks();

  /** Releases Nitro on the JS thread before the environment ends; returns whether it is released. */
  public static native boolean detach(long napiEnv);
}
