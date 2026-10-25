// Checks the JSC Node-API adapter against Node itself: on Node, every adapted function must give Node's answer.
#include "addon.hpp"

#include <LynxNitro/JscNodeApiAdapter.hpp>

namespace lynxnitro::desktop {
namespace {

JscNodeApiAdapter& adapter() {
  static JscNodeApiAdapter value(resolver());
  return value;
}

// jscAdapterString(bytes: ArrayBuffer): true when the adapter builds the same JS string as Node from these UTF-8 bytes.
napi_value jscAdapterString(napi_env env, napi_callback_info info) {
  void* data = nullptr;
  size_t length = 0;
  check(napi_get_arraybuffer_info(env, args(env, info, 1)[0], &data, &length), "arraybuffer");
  auto create = reinterpret_cast<decltype(&napi_create_string_utf8)>(adapter().getFuncPtr("napi_create_string_utf8"));
  napi_value adapted, native;
  check(create(env, static_cast<const char*>(data), length, &adapted), "adapted");
  check(napi_create_string_utf8(env, static_cast<const char*>(data), length, &native), "native");
  bool same = false;
  check(napi_strict_equals(env, adapted, native, &same), "equals");
  napi_value result;
  napi_get_boolean(env, same, &result);
  return result;
}

// jscAdapterBigInt(value): [adapted uint64 lossless, Node's, adapted int64 lossless, Node's].
napi_value jscAdapterBigInt(napi_env env, napi_callback_info info) {
  auto value = args(env, info, 1)[0];
  auto getU = reinterpret_cast<decltype(&napi_get_value_bigint_uint64)>(adapter().getFuncPtr("napi_get_value_bigint_uint64"));
  auto getI = reinterpret_cast<decltype(&napi_get_value_bigint_int64)>(adapter().getFuncPtr("napi_get_value_bigint_int64"));
  uint64_t u;
  int64_t i;
  bool flags[4];
  check(getU(env, value, &u, &flags[0]), "adapted uint64");
  check(napi_get_value_bigint_uint64(env, value, &u, &flags[1]), "uint64");
  check(getI(env, value, &i, &flags[2]), "adapted int64");
  check(napi_get_value_bigint_int64(env, value, &i, &flags[3]), "int64");
  napi_value out;
  napi_create_array_with_length(env, 4, &out);
  for (uint32_t k = 0; k < 4; k++) {
    napi_value flag;
    napi_get_boolean(env, flags[k], &flag);
    napi_set_element(env, out, k, flag);
  }
  return out;
}

ExportRegistrar r1("jscAdapterString", jscAdapterString);
ExportRegistrar r2("jscAdapterBigInt", jscAdapterBigInt);

} // namespace
} // namespace lynxnitro::desktop
