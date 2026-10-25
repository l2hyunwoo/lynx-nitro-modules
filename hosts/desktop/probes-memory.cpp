// M0 A6 (Node): the observation counter is napi_adjust_external_memory(0); calls the core routes to the engine
// through the node-api-jsi table are counted separately (M0 R6).
#include "addon.hpp"

#include <dlfcn.h>

#include <atomic>

namespace lynxnitro::desktop {
namespace {

std::atomic<long> coreCalls{0};
std::atomic<long long> coreBytes{0};

napi_status hookAdjust(node_api_basic_env env, int64_t change, int64_t* result) {
  static auto original = reinterpret_cast<decltype(&napi_adjust_external_memory)>(dlsym(RTLD_DEFAULT, "napi_adjust_external_memory"));
  ++coreCalls;
  coreBytes += change;
  return original(env, change, result);
}

const bool installed = [] {
  DesktopResolver::hook("napi_adjust_external_memory", reinterpret_cast<FuncPtr>(&hookAdjust));
  return true;
}();

// The probe calls Node directly, so its own reads and reports never appear in the core counts.
napi_value externalTotal(napi_env env, napi_callback_info) {
  int64_t total = 0;
  check(napi_adjust_external_memory(env, 0, &total), "napi_adjust_external_memory");
  return number(env, static_cast<double>(total));
}

napi_value reportExternal(napi_env env, napi_callback_info info) {
  double bytes = 0;
  check(napi_get_value_double(env, args(env, info, 1)[0], &bytes), "bytes");
  int64_t total = 0;
  check(napi_adjust_external_memory(env, static_cast<int64_t>(bytes), &total), "napi_adjust_external_memory");
  return number(env, static_cast<double>(total));
}

napi_value coreAdjustments(napi_env env, napi_callback_info) {
  napi_value out;
  napi_create_object(env, &out);
  napi_set_named_property(env, out, "calls", number(env, coreCalls));
  napi_set_named_property(env, out, "bytes", number(env, static_cast<double>(coreBytes)));
  return out;
}

ExportRegistrar r1("externalTotal", externalTotal);
ExportRegistrar r2("reportExternal", reportExternal);
ExportRegistrar r3("coreAdjustments", coreAdjustments);

} // namespace
} // namespace lynxnitro::desktop
