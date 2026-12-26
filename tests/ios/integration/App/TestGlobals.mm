#import "TestGlobals.h"

#import <JavaScriptCore/JavaScriptCore.h>
#import <Lynx/LynxRuntimeLifecycleListener.h>

#include <LynxNitro/EnvHost.hpp>
#include <jsi/jsi.h>

#include <string_view>
#include <thread>

using namespace facebook;

extern "C" {
struct LEPUSContext;
struct LEPUSRuntime;
JSGlobalContextRef napi_get_env_context_jsc(napi_env env);
LEPUSContext *napi_get_env_context_quickjs(napi_env env);
LEPUSRuntime *LEPUS_GetRuntime(LEPUSContext *context);
void LEPUS_RunGC(LEPUSRuntime *runtime);
void JSSynchronousGarbageCollectForDebugging(JSContextRef context);
}

namespace {

void define(jsi::Runtime &rt, const char *name, unsigned count, jsi::HostFunctionType function) {
  rt.global().setProperty(
      rt, name, jsi::Function::createFromHostFunction(rt, jsi::PropNameID::forAscii(rt, name), count, std::move(function)));
}

// JSI may destroy a native function's state on any thread. This destroys it on a new thread right away.
jsi::Value destroyOnBackgroundThread(jsi::Runtime &rt, const jsi::Value &, const jsi::Value *args, size_t count) {
  if (count != 1 || !args[0].isObject() || !args[0].getObject(rt).isFunction(rt)) {
    throw jsi::JSError(rt, "destroyOnBackgroundThread(...) expects a function");
  }
  jsi::Function function = args[0].getObject(rt).getFunction(rt);
  if (!function.isHostFunction(rt)) throw jsi::JSError(rt, "destroyOnBackgroundThread(...) expects a native function");
  jsi::HostFunctionType state = std::move(function.getHostFunction(rt));
  std::thread([state = std::move(state)]() mutable { state = nullptr; }).join();
  return jsi::Value::undefined();
}

} // namespace

@interface TestGlobalsListener : NSObject <LynxRuntimeLifecycleListener>
@end

@implementation TestGlobalsListener

- (void)onRuntimeAttach:(void *)rawEnv runtimeType:(const char *)runtimeType {
  auto env = static_cast<napi_env>(rawEnv);
  auto &rt = lynxnitro::EnvHost::find(env)->runtime();
  jsi::Scope scope(rt);
  rt.global().setProperty(rt, "__nitroTestPlatform", "apple");
  define(rt, "destroyOnBackgroundThread", 1, destroyOnBackgroundThread);
  const bool jsc = std::string_view(runtimeType) == "jsc";
  define(rt, "gc", 0, [env, jsc](jsi::Runtime &, const jsi::Value &, const jsi::Value *, size_t) {
    if (jsc) {
      JSSynchronousGarbageCollectForDebugging(napi_get_env_context_jsc(env));
    } else {
      LEPUS_RunGC(LEPUS_GetRuntime(napi_get_env_context_quickjs(env)));
    }
    return jsi::Value::undefined();
  });
}

- (void)onRuntimeDetach {
}

@end

@implementation TestGlobals

+ (void)installOnRuntime:(LynxBackgroundRuntime *)runtime {
  [runtime addRuntimeLifecycleListener:[TestGlobalsListener new]];
}

@end
