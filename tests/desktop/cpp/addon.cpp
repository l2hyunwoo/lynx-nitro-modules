// Desktop Node addon: the test host for the core. Each Node env (main thread or worker) gets its own host.
#include "addon.hpp"
#include "stub-object.hpp"

#include <dlfcn.h>

#include <mutex>
#include <string>
#include <unordered_map>
#include <utility>

namespace Microsoft::NodeApiJsi {
LibHandle LibLoader::loadLib(const char* name) {
  return reinterpret_cast<LibHandle>(dlopen(name, RTLD_LAZY));
}
FuncPtr LibLoader::getFuncPtr(LibHandle handle, const char* name) {
  return reinterpret_cast<FuncPtr>(dlsym(reinterpret_cast<void*>(handle), name));
}
} // namespace Microsoft::NodeApiJsi

namespace lynxnitro::desktop {

const char* buildProbe() {
#if defined(__has_feature)
#if __has_feature(address_sanitizer)
  return "asan";
#elif __has_feature(thread_sanitizer)
  return "tsan";
#endif
#endif
#ifdef NDEBUG
  return "release";
#else
  return "debug";
#endif
}

FuncPtr DesktopResolver::getFuncPtr(const char* name) {
  {
    std::lock_guard lock(hooksMutex());
    auto found = hooks().find(name);
    if (found != hooks().end()) return found->second;
  }
  return reinterpret_cast<FuncPtr>(dlsym(RTLD_DEFAULT, name));
}

std::mutex& DesktopResolver::hooksMutex() {
  static std::mutex value;
  return value;
}
std::unordered_map<std::string, FuncPtr>& DesktopResolver::hooks() {
  static std::unordered_map<std::string, FuncPtr> value;
  return value;
}

DesktopResolver& resolver() {
  static DesktopResolver value;
  return value;
}

namespace {
thread_local Microsoft::NodeApiJsi::IFuncResolver* nextResolver = nullptr;
}
void attachNextEnvWith(Microsoft::NodeApiJsi::IFuncResolver* next) {
  nextResolver = next;
}

std::vector<Export>& exports() {
  static std::vector<Export> value;
  return value;
}

ExportRegistrar::ExportRegistrar(const char* name, napi_callback callback) {
  exports().push_back({name, callback});
}

namespace {
std::once_flag registered;

napi_value init(napi_env env, napi_value exportsObject) {
  std::call_once(registered, [] {
    registerCppFixtures();
    registerStubs();
  });
  auto* chosen = std::exchange(nextResolver, nullptr);
  try {
    EnvHost::attach(env, chosen ? *chosen : resolver(), posterFor(env));
  } catch (const std::exception& error) {
    napi_throw_error(env, nullptr, error.what());
    return nullptr;
  }
  std::vector<napi_property_descriptor> properties;
  for (const auto& item : exports()) {
    properties.push_back({item.name, nullptr, item.callback, nullptr, nullptr, nullptr, napi_default, nullptr});
  }
  napi_value probe;
  napi_create_string_utf8(env, buildProbe(), NAPI_AUTO_LENGTH, &probe);
  properties.push_back({"buildProbe", nullptr, nullptr, nullptr, nullptr, probe, napi_default, nullptr});
  napi_define_properties(env, exportsObject, properties.size(), properties.data());
  return exportsObject;
}
} // namespace

} // namespace lynxnitro::desktop

NAPI_MODULE_INIT() {
  return lynxnitro::desktop::init(env, exports);
}
