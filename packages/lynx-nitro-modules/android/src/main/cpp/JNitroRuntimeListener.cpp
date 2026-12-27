#include "JNitroRuntimeListener.hpp"

#include "LynxNodeApi.hpp"

#include <LynxNitro/EnvHost.hpp>

#include <stdexcept>

namespace lynxnitro {
namespace {

// Lynx calls the lifecycle listeners outside of any JS call, so no handle scope is open.
class HandleScope {
 public:
  explicit HandleScope(napi_env env) : env_(env) {
    if (napi_open_handle_scope(env_, &scope_) != napi_ok) throw std::runtime_error("napi_open_handle_scope failed");
  }
  ~HandleScope() { napi_close_handle_scope(env_, scope_); }
  HandleScope(const HandleScope&) = delete;
  HandleScope& operator=(const HandleScope&) = delete;

 private:
  napi_env env_;
  napi_handle_scope scope_ = nullptr;
};

} // namespace

void JNitroRuntimeListener::attach(facebook::jni::alias_ref<jclass>, jlong napiEnv) {
  auto* env = reinterpret_cast<napi_env>(napiEnv);
  HandleScope scope(env);
  EnvHost::attach(env, lynxNodeApi());
}

void JNitroRuntimeListener::detach(facebook::jni::alias_ref<jclass>, jlong napiEnv) {
  auto* env = reinterpret_cast<napi_env>(napiEnv);
  EnvHost* host = EnvHost::find(env);
  if (host == nullptr) return;
  HandleScope scope(env);
  host->detach(DetachSite::Lifecycle);
}

void JNitroRuntimeListener::registerNatives() {
  javaClassStatic()->registerNatives({
      makeNativeMethod("attach", JNitroRuntimeListener::attach),
      makeNativeMethod("detach", JNitroRuntimeListener::detach),
  });
}

} // namespace lynxnitro
