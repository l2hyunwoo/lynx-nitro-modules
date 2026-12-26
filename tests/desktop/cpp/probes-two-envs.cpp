// Several napi_envs on one thread, each with its own resolver, as Lynx runtimes that share a JS thread have.
// Loading the addon again gives a new env. Every resolved function checks that it is called with its own env.
#include "addon.hpp"

#include <dlfcn.h>

#include <array>
#include <memory>

namespace lynxnitro::desktop {
namespace {

constexpr size_t kSlots = 2;
struct Slot {
  napi_env env = nullptr;
  int calls = 0;
  int foreign = 0; // calls that arrived with another slot's env
};
thread_local std::array<Slot, kSlots> slots;

template <size_t Index, auto Function>
struct Checked;
template <size_t Index, typename Env, typename... Args, napi_status(NAPI_CDECL* Function)(Env, Args...)>
struct Checked<Index, Function> {
  static napi_status NAPI_CDECL call(Env env, Args... args) {
    auto& slot = slots[Index];
    if (!slot.env) slot.env = const_cast<napi_env>(env); // the first call comes from the attach of this slot
    ++slot.calls;
    slot.foreign += slot.env != env;
    return Function(env, args...);
  }
};

// All envs of a Node thread share one global, but Nitro installs once per global. Each slot gets its own object.
template <size_t Index>
napi_status NAPI_CDECL slotGlobal(napi_env env, napi_value* result) {
  napi_value real;
  napi_status status = napi_get_global(env, &real);
  return status == napi_ok ? napi_get_named_property(env, real, Index == 0 ? "__global0" : "__global1", result) : status;
}

template <size_t Index>
struct SlotResolver final : Microsoft::NodeApiJsi::IFuncResolver {
  FuncPtr getFuncPtr(const char* name) override {
#define CHECKED(function) \
  if (!std::strcmp(name, #function)) return reinterpret_cast<FuncPtr>(&Checked<Index, &function>::call);
    CHECKED(napi_get_cb_info)
    CHECKED(napi_throw)
    CHECKED(napi_throw_error)
    CHECKED(napi_typeof)
    CHECKED(napi_create_reference)
    CHECKED(napi_get_reference_value)
    CHECKED(napi_delete_reference)
    CHECKED(napi_open_handle_scope)
    CHECKED(napi_close_handle_scope)
    CHECKED(napi_create_object)
    CHECKED(napi_get_property)
    CHECKED(napi_set_property)
    CHECKED(napi_get_named_property)
    CHECKED(napi_set_named_property)
    CHECKED(napi_call_function)
    CHECKED(napi_create_function)
    CHECKED(napi_create_string_utf8)
#undef CHECKED
    if (!std::strcmp(name, "napi_get_global")) return reinterpret_cast<FuncPtr>(&slotGlobal<Index>);
    return resolver().getFuncPtr(name);
  }
};

// useSlotForNextLoad(index)
napi_value useSlotForNextLoad(napi_env env, napi_callback_info info) {
  static SlotResolver<0> first;
  static SlotResolver<1> second;
  double index = 0;
  check(napi_get_value_double(env, args(env, info, 1)[0], &index), "slot index");
  if (index == 0) {
    attachNextEnvWith(&first);
  } else {
    attachNextEnvWith(&second);
  }
  return undefined(env);
}

napi_value slotStats(napi_env env, napi_callback_info) {
  napi_value out;
  napi_create_array(env, &out);
  for (uint32_t i = 0; i < kSlots; i++) {
    napi_value item;
    napi_create_object(env, &item);
    napi_set_named_property(env, item, "calls", number(env, slots[i].calls));
    napi_set_named_property(env, item, "foreign", number(env, slots[i].foreign));
    napi_set_element(env, out, i, item);
  }
  return out;
}

// Defines `hostObject` on the env's global. Reads go through a node-api-jsi proxy trap.
struct Answer final : facebook::jsi::HostObject {
  facebook::jsi::Value get(facebook::jsi::Runtime&, const facebook::jsi::PropNameID&) override { return 42; }
};
napi_value installHostObject(napi_env env, napi_callback_info) {
  auto& rt = EnvHost::find(env)->runtime();
  facebook::jsi::Scope scope(rt);
  rt.global().setProperty(rt, "hostObject", facebook::jsi::Object::createFromHostObject(rt, std::make_shared<Answer>()));
  return undefined(env);
}

// The core registers its env cleanup through this definition, so a test can end one env while the thread goes on.
struct Hook {
  napi_env env;
  void (*function)(void*);
  void* data;
};
thread_local std::vector<Hook> hooks;

napi_value endEnv(napi_env env, napi_callback_info) {
  for (auto it = hooks.begin(); it != hooks.end(); ++it) {
    if (it->env != env) continue;
    Hook hook = *it;
    hooks.erase(it);
    check(napi_remove_env_cleanup_hook(env, hook.function, hook.data), "napi_remove_env_cleanup_hook");
    hook.function(hook.data);
    break;
  }
  return undefined(env);
}

ExportRegistrar r1("useSlotForNextLoad", useSlotForNextLoad);
ExportRegistrar r2("slotStats", slotStats);
ExportRegistrar r3("installHostObject", installHostObject);
ExportRegistrar r4("endEnv", endEnv);

} // namespace
} // namespace lynxnitro::desktop

extern "C" napi_status NAPI_CDECL napi_add_env_cleanup_hook(node_api_basic_env env, void(NAPI_CDECL* function)(void*), void* data) {
  static auto original = reinterpret_cast<decltype(&napi_add_env_cleanup_hook)>(dlsym(RTLD_MAIN_ONLY, "napi_add_env_cleanup_hook"));
  lynxnitro::desktop::hooks.push_back({const_cast<napi_env>(env), function, data});
  return original(env, function, data);
}
