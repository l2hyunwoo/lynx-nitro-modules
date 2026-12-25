package io.github.l2hyunwoo.lynx.nitro.probe;

/** JNI entry points of the Android probe. */
public final class NativeProbe {
  static {
    System.loadLibrary("lynx_nitro_probe");
  }

  private NativeProbe() {}

  /** Runs the memory measurement on the JS thread that owns {@code napiEnv}; returns a JSON report. */
  public static native String measureMemory(long napiEnv, String runtimeType);
}
