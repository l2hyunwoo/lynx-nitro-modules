#pragma once

#include <fbjni/fbjni.h>

namespace lynxnitro {

// Native side of NitroRuntimeListener.kt.
struct JNitroRuntimeListener final : facebook::jni::JavaClass<JNitroRuntimeListener> {
  static constexpr auto kJavaDescriptor = "Lio/github/l2hyunwoo/lynx/nitro/NitroRuntimeListener;";

  static void registerNatives();

 private:
  static void attach(facebook::jni::alias_ref<jclass>, jlong env);
  static void detach(facebook::jni::alias_ref<jclass>, jlong env);
};

} // namespace lynxnitro
