// Exposes the shared engine checks to suites/engine-checks.cjs.
#include "addon.hpp"
#include "engine-checks.hpp"

#include <cstring>

namespace lynxnitro::desktop {
namespace {

// engineCheck(name): returns why the check failed, or "".
napi_value engineCheck(napi_env env, napi_callback_info info) {
  auto name = string(env, args(env, info, 1)[0]);
  std::string failure;
  try {
    runEngineCheck(EnvHost::find(env)->runtime(), name);
  } catch (const std::exception& error) {
    failure = error.what();
  }
  napi_value result;
  check(napi_create_string_utf8(env, failure.c_str(), failure.size(), &result), "napi_create_string_utf8");
  return result;
}
ExportRegistrar registrar("engineCheck", engineCheck);

// As in PrimJS, functions made with Node-API are not constructors.
napi_status NAPI_CDECL createPlainFunction(napi_env env, const char* name, size_t length, napi_callback callback, void* data, napi_value* result) {
  napi_value function, source, wrap, undefinedValue;
  napi_status status = napi_create_function(env, name, length, callback, data, &function);
  if (status != napi_ok) return status;
  check(napi_create_string_utf8(env, "(f) => ({ plain(...args) { return Reflect.apply(f, this, args); } }).plain", NAPI_AUTO_LENGTH, &source), "source");
  check(napi_run_script(env, source, &wrap), "napi_run_script");
  check(napi_get_undefined(env, &undefinedValue), "undefined");
  return napi_call_function(env, undefinedValue, wrap, 1, &function, result);
}

// PrimJS shares wrap records through prototypes, so node-api-jsi does not use napi_wrap there.
napi_status NAPI_CDECL noWrap(napi_env, napi_value, void*, node_api_nogc_finalize, void*, napi_ref*) {
  return napi_invalid_arg;
}

// All envs of a Node thread share one global, but Nitro installs once per global.
napi_status NAPI_CDECL primJsLikeGlobal(napi_env env, napi_value* result) {
  napi_value real;
  napi_status status = napi_get_global(env, &real);
  return status == napi_ok ? napi_get_named_property(env, real, "__primJsGlobal", result) : status;
}

struct PrimJsLikeResolver final : Microsoft::NodeApiJsi::IFuncResolver {
  FuncPtr getFuncPtr(const char* name) override {
    if (!std::strcmp(name, "napi_create_function")) return reinterpret_cast<FuncPtr>(&createPlainFunction);
    if (!std::strcmp(name, "napi_wrap")) return reinterpret_cast<FuncPtr>(&noWrap);
    if (!std::strcmp(name, "napi_get_global")) return reinterpret_cast<FuncPtr>(&primJsLikeGlobal);
    return resolver().getFuncPtr(name);
  }
};

// usePrimJsLikeEnvForNextLoad(): the next addon load attaches an env whose Node-API behaves like PrimJS.
napi_value usePrimJsLikeEnvForNextLoad(napi_env env, napi_callback_info) {
  static PrimJsLikeResolver primJsLike;
  attachNextEnvWith(&primJsLike);
  return undefined(env);
}
ExportRegistrar primJsLikeRegistrar("usePrimJsLikeEnvForNextLoad", usePrimJsLikeEnvForNextLoad);

} // namespace
} // namespace lynxnitro::desktop
