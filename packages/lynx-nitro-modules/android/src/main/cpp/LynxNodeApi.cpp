#include "LynxNodeApi.hpp"

#include "JavaFrame.hpp"

#include <LynxNitro/JscNodeApiAdapter.hpp>
#include <dlfcn.h>
#include <node_api.h>

#include <stdexcept>
#include <string>
#include <string_view>

using Microsoft::NodeApiJsi::FuncPtr;
using Microsoft::NodeApiJsi::LibHandle;

namespace Microsoft::NodeApiJsi {
LibHandle LibLoader::loadLib(const char* name) {
  return reinterpret_cast<LibHandle>(dlopen(name, RTLD_NOW));
}
FuncPtr LibLoader::getFuncPtr(LibHandle handle, const char* name) {
  return reinterpret_cast<FuncPtr>(dlsym(reinterpret_cast<void*>(handle), name));
}
} // namespace Microsoft::NodeApiJsi

namespace lynxnitro {
namespace {

napi_status createFunction(napi_env env, const char* name, size_t length, napi_callback callback, void* data, napi_value* result);
napi_status createExternal(napi_env env, void* data, napi_finalize finalize, void* hint, napi_value* result);
napi_status createExternalArrayBuffer(napi_env env, void* data, size_t size, napi_finalize finalize, void* hint, napi_value* result);
napi_status wrapObject(napi_env env, napi_value object, void* data, napi_finalize finalize, void* hint, napi_ref* result);

class LynxNodeApiResolver final : public Microsoft::NodeApiJsi::IFuncResolver {
 public:
  LynxNodeApiResolver() : library_(open()) {}
  FuncPtr getFuncPtr(const char* name) override {
    if (std::string_view(name) == "napi_create_function") return reinterpret_cast<FuncPtr>(&createFunction);
    if (std::string_view(name) == "napi_create_external") return reinterpret_cast<FuncPtr>(&createExternal);
    if (std::string_view(name) == "napi_create_external_arraybuffer") return reinterpret_cast<FuncPtr>(&createExternalArrayBuffer);
    if (std::string_view(name) == "napi_wrap") return reinterpret_cast<FuncPtr>(&wrapObject);
    // PrimJS's QuickJS reports every BigInt as lossless. The adapter's own check works for every engine.
    if (std::string_view(name).starts_with("napi_get_value_bigint_")) return bigints_.getFuncPtr(name);
    return find(name);
  }
  FuncPtr find(const char* name) { return reinterpret_cast<FuncPtr>(dlsym(library_, name)); }

 private:
  static void* open() {
    void* library = dlopen("libnapi_adapter.so", RTLD_NOW);
    if (library == nullptr) {
      const char* reason = dlerror();
      throw std::runtime_error(std::string("Lynx's Node-API library is missing. Add org.lynxsdk.lynx:primjs to the app. ") + (reason ? reason : ""));
    }
    return library;
  }

  // Gives the adapter the unchanged functions.
  struct Library final : Microsoft::NodeApiJsi::IFuncResolver {
    explicit Library(void* library) : library(library) {}
    FuncPtr getFuncPtr(const char* name) override { return reinterpret_cast<FuncPtr>(dlsym(library, name)); }
    void* library;
  };

  void* library_;
  Library unchanged_{library_};
  JscNodeApiAdapter bigints_{unchanged_};
};

LynxNodeApiResolver& resolver() {
  static LynxNodeApiResolver value;
  return value;
}

template <typename Function>
Function* required(const char* name) {
  auto* function = reinterpret_cast<Function*>(resolver().find(name));
  if (function == nullptr) throw std::runtime_error(std::string("Lynx's Node-API has no ") + name);
  return function;
}

// Every JSI host function and host object goes through here.
napi_status createFunction(napi_env env, const char* name, size_t length, napi_callback callback, void* data, napi_value* result) {
  static auto* function = required<decltype(napi_create_function)>("napi_create_function");
  return function(env, name, length, JavaFrame<napi_callback>::wrap(callback), data, result);
}

// The engine runs finalizers during garbage collection and when the env ends. They destroy native objects that may call
// Java, such as a JS Promise that Kotlin still awaits.
napi_status createExternal(napi_env env, void* data, napi_finalize finalize, void* hint, napi_value* result) {
  static auto* function = required<decltype(napi_create_external)>("napi_create_external");
  return function(env, data, JavaFrame<napi_finalize>::wrap(finalize), hint, result);
}
napi_status createExternalArrayBuffer(napi_env env, void* data, size_t size, napi_finalize finalize, void* hint, napi_value* result) {
  static auto* function = required<decltype(napi_create_external_arraybuffer)>("napi_create_external_arraybuffer");
  return function(env, data, size, JavaFrame<napi_finalize>::wrap(finalize), hint, result);
}
napi_status wrapObject(napi_env env, napi_value object, void* data, napi_finalize finalize, void* hint, napi_ref* result) {
  static auto* function = required<decltype(napi_wrap)>("napi_wrap");
  return function(env, object, data, JavaFrame<napi_finalize>::wrap(finalize), hint, result);
}

} // namespace

Microsoft::NodeApiJsi::IFuncResolver& lynxNodeApi() {
  return resolver();
}

} // namespace lynxnitro

// The core and the lifecycle listener call these directly. Linking libnapi_adapter.so would tie this library to one
// primjs version at build time, so forward them. A missing forwarder fails the link.
#define FORWARD(name, parameters, arguments)                             \
  napi_status name parameters {                                          \
    static auto* function = lynxnitro::required<decltype(name)>(#name);  \
    return function arguments;                                           \
  }

extern "C" {
FORWARD(napi_add_env_cleanup_hook, (node_api_basic_env env, napi_cleanup_hook hook, void* data), (env, lynxnitro::JavaFrame<napi_cleanup_hook>::wrap(hook), data))
FORWARD(napi_call_function, (napi_env env, napi_value receiver, napi_value function_, size_t count, const napi_value* values, napi_value* result), (env, receiver, function_, count, values, result))
FORWARD(napi_call_threadsafe_function, (napi_threadsafe_function function_, void* data, napi_threadsafe_function_call_mode mode), (function_, data, mode))
FORWARD(napi_close_handle_scope, (napi_env env, napi_handle_scope scope), (env, scope))
FORWARD(napi_coerce_to_string, (napi_env env, napi_value value, napi_value* result), (env, value, result))
FORWARD(napi_create_function, (napi_env env, const char* name, size_t length, napi_callback callback, void* data, napi_value* result), (env, name, length, callback, data, result))
FORWARD(napi_create_reference, (napi_env env, napi_value value, uint32_t count, napi_ref* result), (env, value, count, result))
FORWARD(napi_create_string_utf8, (napi_env env, const char* text, size_t length, napi_value* result), (env, text, length, result))
FORWARD(napi_create_threadsafe_function,
        (napi_env env, napi_value function_, napi_value resource, napi_value name, size_t queueSize, size_t threads, void* finalizeData,
         napi_finalize finalize, void* context, napi_threadsafe_function_call_js callJs, napi_threadsafe_function* result),
        (env, function_, resource, name, queueSize, threads, finalizeData, lynxnitro::JavaFrame<napi_finalize>::wrap(finalize), context,
         lynxnitro::JavaFrame<napi_threadsafe_function_call_js>::wrap(callJs), result))
FORWARD(napi_delete_reference, (napi_env env, napi_ref reference), (env, reference))
FORWARD(napi_get_and_clear_last_exception, (napi_env env, napi_value* result), (env, result))
FORWARD(napi_get_reference_value, (napi_env env, napi_ref reference, napi_value* result), (env, reference, result))
FORWARD(napi_get_undefined, (napi_env env, napi_value* result), (env, result))
FORWARD(napi_get_value_string_utf8, (napi_env env, napi_value value, char* text, size_t size, size_t* result), (env, value, text, size, result))
FORWARD(napi_is_exception_pending, (napi_env env, bool* result), (env, result))
FORWARD(napi_open_handle_scope, (napi_env env, napi_handle_scope* result), (env, result))
FORWARD(napi_release_threadsafe_function, (napi_threadsafe_function function_, napi_threadsafe_function_release_mode mode), (function_, mode))
FORWARD(napi_strict_equals, (napi_env env, napi_value left, napi_value right, bool* result), (env, left, right, result))
}
#undef FORWARD
