#include <LynxNitro/EnvHost.hpp>

#include <jni.h>

#include <atomic>
#include <memory>

// Order matches HostCounters.kt.
extern "C" JNIEXPORT jintArray JNICALL Java_io_github_l2hyunwoo_lynx_nitro_host_HostCounters_read(JNIEnv* env, jclass) {
  auto& counters = lynxnitro::counters();
  const jint values[] = {counters.attaches, counters.releases, counters.leaks, counters.cleanups, counters.jsiEntriesInCleanup};
  jintArray result = env->NewIntArray(5);
  env->SetIntArrayRegion(result, 0, 5, values);
  return result;
}

namespace {

JavaVM* vm = nullptr;

bool findsAppClass() {
  JNIEnv* env = nullptr;
  if (vm->GetEnv(reinterpret_cast<void**>(&env), JNI_VERSION_1_6) != JNI_OK) return false;
  jclass type = env->FindClass("io/github/l2hyunwoo/lynx/nitro/host/HostApp");
  env->ExceptionClear();
  env->DeleteLocalRef(type);
  return type != nullptr;
}

// The JS engine destroys it.
struct FinalizerProbe final : facebook::jsi::HostObject {
  static inline std::atomic<int> found{0}, missed{0};
  ~FinalizerProbe() override { ++(findsAppClass() ? found : missed); }
};

} // namespace

extern "C" JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* loadedBy, void*) {
  vm = loadedBy;
  return JNI_VERSION_1_6;
}

// Whether native code that Nitro's dispatcher runs on the JS thread can find classes of the app.
extern "C" JNIEXPORT jboolean JNICALL Java_io_github_l2hyunwoo_lynx_nitro_host_HostCounters_findsAppClassInTask(JNIEnv*, jclass, jlong napiEnv) {
  bool found = false;
  lynxnitro::EnvHost::find(reinterpret_cast<napi_env>(napiEnv))->dispatcher()->runSync([&] { found = findsAppClass(); });
  return found;
}

// Leaves a native object in the environment that looks up an app class when the engine destroys it.
extern "C" JNIEXPORT void JNICALL Java_io_github_l2hyunwoo_lynx_nitro_host_HostCounters_addFinalizerProbe(JNIEnv*, jclass, jlong napiEnv) {
  auto* host = lynxnitro::EnvHost::find(reinterpret_cast<napi_env>(napiEnv));
  host->dispatcher()->runSync([&] {
    auto& runtime = host->runtime();
    auto probe = facebook::jsi::Object::createFromHostObject(runtime, std::make_shared<FinalizerProbe>());
    runtime.global().setProperty(runtime, "finalizerProbe", std::move(probe));
  });
}

// The number of destroyed probes that found the class, and of those that did not.
extern "C" JNIEXPORT jintArray JNICALL Java_io_github_l2hyunwoo_lynx_nitro_host_HostCounters_finalizerProbes(JNIEnv* env, jclass) {
  const jint values[] = {FinalizerProbe::found, FinalizerProbe::missed};
  jintArray result = env->NewIntArray(2);
  env->SetIntArrayRegion(result, 0, 2, values);
  return result;
}
