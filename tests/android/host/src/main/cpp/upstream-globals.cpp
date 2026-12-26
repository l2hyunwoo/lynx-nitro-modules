// The globals that upstream's test bundle expects from its native runner.
#include <LynxNitro/EnvHost.hpp>

#include <dlfcn.h>
#include <jni.h>

#include <stdexcept>
#include <string>
#include <thread>

namespace {

namespace jsi = facebook::jsi;

template <typename Function>
Function* load(const char* library, const char* name) {
  void* handle = dlopen(library, RTLD_NOW);
  void* symbol = handle ? dlsym(handle, name) : nullptr;
  if (!symbol) throw std::runtime_error(std::string("Cannot find ") + name + " in " + library);
  return reinterpret_cast<Function*>(symbol);
}

// PrimJS has no gc() in JS and none in its Node-API.
void collectGarbage(napi_env env) {
  struct LEPUSContext;
  struct LEPUSRuntime;
  static auto* getContext = load<LEPUSContext*(napi_env)>("libnapi.so", "napi_get_env_context_quickjs");
  static auto* getRuntime = load<LEPUSRuntime*(LEPUSContext*)>("libquick.so", "LEPUS_GetRuntime");
  static auto* runGC = load<void(LEPUSRuntime*)>("libquick.so", "LEPUS_RunGC");
  runGC(getRuntime(getContext(env)));
}

jsi::Value destroyOnBackgroundThread(jsi::Runtime& rt, const jsi::Value&, const jsi::Value* args, size_t count) {
  if (count != 1) throw jsi::JSError(rt, "destroyOnBackgroundThread(...) expects a native function");
  jsi::Function function = args[0].asObject(rt).asFunction(rt);
  if (!function.isHostFunction(rt)) throw jsi::JSError(rt, "destroyOnBackgroundThread(...) expects a native function");
  jsi::HostFunctionType state = std::move(function.getHostFunction(rt));
  std::thread([state = std::move(state)]() mutable { state = nullptr; }).join();
  return jsi::Value::undefined();
}

void define(jsi::Runtime& rt, const char* name, unsigned count, jsi::HostFunctionType function) {
  auto id = jsi::PropNameID::forAscii(rt, name);
  rt.global().setProperty(rt, name, jsi::Function::createFromHostFunction(rt, id, count, std::move(function)));
}

} // namespace

// Call it on the JS thread of `napiEnv`, after Nitro was installed.
extern "C" JNIEXPORT void JNICALL Java_io_github_l2hyunwoo_lynx_nitro_host_UpstreamGlobals_install(JNIEnv* jni, jclass, jlong napiEnv) {
  try {
    auto env = reinterpret_cast<napi_env>(napiEnv);
    auto* host = lynxnitro::EnvHost::find(env);
    if (!host) throw std::runtime_error("Nitro is not installed");
    jsi::Runtime& rt = host->runtime();
    jsi::Scope scope(rt);
    define(rt, "destroyOnBackgroundThread", 1, destroyOnBackgroundThread);
    define(rt, "gc", 0, [env](jsi::Runtime&, const jsi::Value&, const jsi::Value*, size_t) {
      collectGarbage(env);
      return jsi::Value::undefined();
    });
  } catch (const std::exception& error) {
    jni->ThrowNew(jni->FindClass("java/lang/IllegalStateException"), error.what());
  }
}
