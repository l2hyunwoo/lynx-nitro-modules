package io.github.l2hyunwoo.lynx.nitro.probe;

/** JNI entry points of the M0 Android probe. */
public final class NativeProbe {
  static {
    System.loadLibrary("lynx_nitro_probe");
  }

  private NativeProbe() {}

  /** Runs the M0 A6 memory measurement on the JS thread that owns {@code napiEnv}; returns a JSON report. */
  public static native String measureMemory(long napiEnv, String runtimeType);
}
