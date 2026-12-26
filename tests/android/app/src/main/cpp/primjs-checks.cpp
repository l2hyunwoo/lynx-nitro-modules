// Installs Nitro in a Lynx background runtime and runs the shared engine checks there.
#include "adapter.hpp"
#include "engine-checks.hpp"

#include <LynxNitro/EnvHost.hpp>
#include <NitroModules/JSIConverter+Callback.hpp>

#include <jni.h>

#include <atomic>
#include <exception>

using lynxnitro::EnvHost;
namespace jsi = facebook::jsi;

static std::atomic<int> microtasks{0};

// Returns an empty string when the check passes, otherwise the reason.
extern "C" JNIEXPORT jstring JNICALL Java_io_github_l2hyunwoo_lynx_nitro_probe_NativeProbe_check(JNIEnv* jni, jclass, jlong napiEnv, jstring name) {
  const char* chars = jni->GetStringUTFChars(name, nullptr);
  std::string check = chars;
  jni->ReleaseStringUTFChars(name, chars);
  auto* env = reinterpret_cast<napi_env>(napiEnv);
  napi_handle_scope scope;
  napi_open_handle_scope(env, &scope);
  std::string failure;
  try {
    lynxnitro::runEngineCheck(EnvHost::attach(env, adapter()).runtime(), check);
  } catch (const std::exception& error) {
    failure = error.what();
  }
  napi_close_handle_scope(env, scope);
  return jni->NewStringUTF(failure.c_str());
}

// Nitro calls a JS callback in a later job. The callback queues two microtasks and throws.
extern "C" JNIEXPORT void JNICALL Java_io_github_l2hyunwoo_lynx_nitro_probe_NativeProbe_callThrowingCallback(JNIEnv*, jclass, jlong napiEnv) {
  auto* env = reinterpret_cast<napi_env>(napiEnv);
  napi_handle_scope scope;
  napi_open_handle_scope(env, &scope);
  {
    microtasks = 0;
    jsi::Runtime& rt = EnvHost::attach(env, adapter()).runtime();
    auto count = jsi::Function::createFromHostFunction(rt, jsi::PropNameID::forAscii(rt, "count"), 0,
                                                       [](jsi::Runtime&, const jsi::Value&, const jsi::Value*, size_t) -> jsi::Value {
                                                         ++microtasks;
                                                         return jsi::Value::undefined();
                                                       });
    auto create = rt.evaluateJavaScript(std::make_shared<jsi::StringBuffer>(
        "(function (count) { return function () { Promise.resolve().then(function () { count(); }).then(function () { count(); }); throw new Error('callback'); }; })"), "microtasks.js");
    auto callback = create.getObject(rt).getFunction(rt).call(rt, count);
    margelo::nitro::JSIConverter<margelo::nitro::Callback<void()>>::fromJSI(rt, callback)();
  }
  napi_close_handle_scope(env, scope);
}

// Reads the count without a call into JS, which would run the microtasks.
extern "C" JNIEXPORT jint JNICALL Java_io_github_l2hyunwoo_lynx_nitro_probe_NativeProbe_microtasks(JNIEnv*, jclass) {
  return microtasks;
}

// Returns whether Nitro was installed and is released now.
extern "C" JNIEXPORT jboolean JNICALL Java_io_github_l2hyunwoo_lynx_nitro_probe_NativeProbe_detach(JNIEnv*, jclass, jlong napiEnv) {
  auto* env = reinterpret_cast<napi_env>(napiEnv);
  auto* host = EnvHost::find(env);
  if (!host) return JNI_FALSE;
  napi_handle_scope scope;
  napi_open_handle_scope(env, &scope);
  host->detach(lynxnitro::DetachSite::Lifecycle);
  napi_close_handle_scope(env, scope);
  return host->released();
}
