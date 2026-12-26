// Gives napi_call_function the microtask rule of PrimJS: an outermost call that returns normally runs the queue, and one
// that throws leaves it. The suite keeps its microtasks in a vm context queue that Node never runs by itself.
#include "addon.hpp"

#include <NitroModules/JSIConverter+Callback.hpp>
#include <dlfcn.h>

#include <memory>

namespace lynxnitro::desktop {
namespace {
using margelo::nitro::Callback;
using margelo::nitro::JSIConverter;

thread_local napi_ref drain = nullptr;
thread_local int depth = 0;
thread_local int refusals = 0; // calls of the core that fail before they reach JS

decltype(&napi_call_function) original() {
  static auto value = reinterpret_cast<decltype(&napi_call_function)>(dlsym(RTLD_MAIN_ONLY, "napi_call_function"));
  return value;
}

// microtasksDrainWith(fn): fn runs the queue once and throws the error of a failing microtask.
napi_value microtasksDrainWith(napi_env env, napi_callback_info info) {
  check(napi_create_reference(env, args(env, info, 1)[0], 1, &drain), "napi_create_reference");
  return undefined(env);
}

// microtasksRefuseCalls(count): the next calls made by the core throw without entering JS, as at the end of the stack.
// Returns how many earlier refusals were not used.
napi_value microtasksRefuseCalls(napi_env env, napi_callback_info info) {
  napi_value unused;
  check(napi_create_int32(env, refusals, &unused), "napi_create_int32");
  check(napi_get_value_int32(env, args(env, info, 1)[0], &refusals), "napi_get_value_int32");
  return unused;
}

napi_status NAPI_CDECL call(napi_env env, napi_value receiver, napi_value function, size_t count, const napi_value* values,
                            napi_value* result) {
  ++depth;
  napi_status status = original()(env, receiver, function, count, values, result);
  if (status == napi_ok && depth == 1 && drain) {
    napi_value run;
    status = napi_get_reference_value(env, drain, &run);
    if (status == napi_ok) status = original()(env, receiver, run, 0, nullptr, nullptr);
  }
  --depth;
  return status;
}

Callback<void()> callbackNamed(facebook::jsi::Runtime& rt, const std::string& name) {
  return JSIConverter<Callback<void()>>::fromJSI(rt, rt.global().getProperty(rt, name.c_str()));
}

// microtasksCallAsync(name): Nitro calls the global function `name` in a dispatched job.
napi_value microtasksCallAsync(napi_env env, napi_callback_info info) {
  callbackNamed(EnvHost::find(env)->runtime(), string(env, args(env, info, 1)[0]))();
  return undefined(env);
}

// microtasksCallSync(name): calls the global function `name` synchronously from native code that no JS called.
struct SyncCall {
  Callback<void()> callback;
  napi_async_work work = nullptr;
};
napi_value microtasksCallSync(napi_env env, napi_callback_info info) {
  auto* call = new SyncCall{callbackNamed(EnvHost::find(env)->runtime(), string(env, args(env, info, 1)[0]))};
  napi_value name;
  check(napi_create_string_utf8(env, "microtasks", NAPI_AUTO_LENGTH, &name), "napi_create_string_utf8");
  auto complete = [](napi_env env, napi_status, void* data) {
    std::unique_ptr<SyncCall> call(static_cast<SyncCall*>(data));
    try {
      call->callback.callSync();
    } catch (const std::exception&) {
    }
    napi_delete_async_work(env, call->work);
  };
  check(napi_create_async_work(env, nullptr, name, [](napi_env, void*) {}, complete, call, &call->work), "napi_create_async_work");
  check(napi_queue_async_work(env, call->work), "napi_queue_async_work");
  return undefined(env);
}

// The core links to the definition below; node-api-jsi looks its functions up through the resolver.
const bool hooked = [] {
  DesktopResolver::hook("napi_call_function", reinterpret_cast<FuncPtr>(&call));
  return true;
}();

ExportRegistrar r1("microtasksDrainWith", microtasksDrainWith);
ExportRegistrar r2("microtasksCallAsync", microtasksCallAsync);
ExportRegistrar r3("microtasksCallSync", microtasksCallSync);
ExportRegistrar r4("microtasksRefuseCalls", microtasksRefuseCalls);

} // namespace
} // namespace lynxnitro::desktop

extern "C" napi_status NAPI_CDECL napi_call_function(napi_env env, napi_value receiver, napi_value function, size_t count,
                                                     const napi_value* values, napi_value* result) {
  using namespace lynxnitro::desktop;
  if (refusals > 0) {
    --refusals;
    napi_throw_range_error(env, nullptr, "Maximum call stack size exceeded");
    return napi_pending_exception;
  }
  return call(env, receiver, function, count, values, result);
}
