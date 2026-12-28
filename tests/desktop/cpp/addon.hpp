#pragma once

#include <LynxNitro/EnvHost.hpp>
#include <dlfcn.h>
#include <node_api.h>

#include <mutex>
#include <stdexcept>
#include <string>
#include <unordered_map>
#include <vector>

#ifndef RTLD_MAIN_ONLY
// On Linux the default search starts at the executable, and Node loads addons outside of it.
#define RTLD_MAIN_ONLY RTLD_DEFAULT
#endif

namespace lynxnitro::desktop {

using Microsoft::NodeApiJsi::FuncPtr;

// Resolves Node-API from the Node executable. Tests may replace single functions before the first env attaches.
class DesktopResolver final : public Microsoft::NodeApiJsi::IFuncResolver {
 public:
  FuncPtr getFuncPtr(const char* name) override;
  static void hook(const std::string& name, FuncPtr function) {
    std::lock_guard lock(hooksMutex());
    hooks()[name] = function;
  }

 private:
  static std::mutex& hooksMutex();
  static std::unordered_map<std::string, FuncPtr>& hooks();
};
DesktopResolver& resolver();

// The next addon load on this thread attaches its env with this resolver instead of resolver().
void attachNextEnvWith(Microsoft::NodeApiJsi::IFuncResolver* next);

// A poster if the env asked for one with the global `__usePoster`, else empty.
TaskPoster posterFor(napi_env env);

const char* buildProbe();

struct Export {
  const char* name;
  napi_callback callback;
};
std::vector<Export>& exports();
// Adds a function to the addon exports from any translation unit.
struct ExportRegistrar {
  ExportRegistrar(const char* name, napi_callback callback);
};

inline void check(napi_status status, const char* what) {
  if (status != napi_ok) throw std::runtime_error(what);
}
inline std::vector<napi_value> args(napi_env env, napi_callback_info info, size_t count) {
  std::vector<napi_value> values(count);
  check(napi_get_cb_info(env, info, &count, values.data(), nullptr, nullptr), "napi_get_cb_info");
  return values;
}
inline napi_value number(napi_env env, double value) {
  napi_value result;
  check(napi_create_double(env, value, &result), "napi_create_double");
  return result;
}
inline napi_value undefined(napi_env env) {
  napi_value result;
  napi_get_undefined(env, &result);
  return result;
}
inline std::string string(napi_env env, napi_value value) {
  size_t length = 0;
  check(napi_get_value_string_utf8(env, value, nullptr, 0, &length), "napi_get_value_string_utf8");
  std::string result(length, '\0');
  check(napi_get_value_string_utf8(env, value, result.data(), length + 1, &length), "napi_get_value_string_utf8");
  return result;
}
// Milliseconds on the steady clock, comparable across threads and with the host timestamps.
inline double millis(Clock::time_point point) {
  return std::chrono::duration<double, std::milli>(point.time_since_epoch()).count();
}

} // namespace lynxnitro::desktop
