// The core calls these Node-API functions directly. The probe finds Lynx's adapter at run time, so it forwards them.
#include "adapter.hpp"

#include <node_api.h>

#define FORWARD(name, parameters, arguments)                                                          \
  napi_status name parameters {                                                                       \
    static auto* function = reinterpret_cast<decltype(&::name)>(adapter().getFuncPtr(#name));         \
    return function arguments;                                                                        \
  }

extern "C" {
FORWARD(napi_add_env_cleanup_hook, (node_api_basic_env env, napi_cleanup_hook hook, void* data), (env, hook, data))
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
        (env, function_, resource, name, queueSize, threads, finalizeData, finalize, context, callJs, result))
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
