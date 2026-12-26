// Globals that Nitro's own test host gives the upstream bundle (tests/standalone/test-runner/cpp/TestRuntime.cpp).
#include "addon.hpp"

#include <jsi/jsi.h>

#include <thread>
#include <utility>

namespace lynxnitro::desktop {
namespace {

using namespace facebook;

// JSI may destroy a native function's state on any thread. This destroys it on a new thread right away.
jsi::Value destroyOnBackgroundThread(jsi::Runtime& rt, const jsi::Value&, const jsi::Value* args, size_t count) {
  if (count != 1 || !args[0].isObject() || !args[0].getObject(rt).isFunction(rt)) {
    throw jsi::JSError(rt, "destroyOnBackgroundThread(...) expects a function");
  }
  jsi::Function function = args[0].getObject(rt).getFunction(rt);
  if (!function.isHostFunction(rt)) throw jsi::JSError(rt, "destroyOnBackgroundThread(...) expects a native function");
  jsi::HostFunctionType state = std::move(function.getHostFunction(rt));
  std::thread([state = std::move(state)]() mutable { state = nullptr; }).join();
  return jsi::Value::undefined();
}

napi_value installUpstreamGlobals(napi_env env, napi_callback_info) {
  auto& rt = EnvHost::find(env)->runtime();
  jsi::Scope scope(rt);
  auto name = jsi::PropNameID::forAscii(rt, "destroyOnBackgroundThread");
  rt.global().setProperty(rt, "destroyOnBackgroundThread", jsi::Function::createFromHostFunction(rt, name, 1, destroyOnBackgroundThread));
  return undefined(env);
}

// holdJobs(hold): keeps dispatched jobs queued, and later wakes the dispatcher once for each of them.
napi_value holdJobs(napi_env env, napi_callback_info info) {
  bool hold = false;
  check(napi_get_value_bool(env, args(env, info, 1)[0], &hold), "hold");
  auto& dispatcher = *EnvHost::find(env)->dispatcher();
  size_t jobs = dispatcher.pending();
  dispatcher.setHold(hold);
  for (size_t i = 1; !hold && i < jobs; i++) dispatcher.setHold(false);
  return undefined(env);
}
ExportRegistrar r1("installUpstreamGlobals", installUpstreamGlobals);
ExportRegistrar r2("holdJobs", holdJobs);

} // namespace
} // namespace lynxnitro::desktop
