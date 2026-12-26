// Only what HostDispatcher.cpp, MicrotaskCheckpoint.cpp and EnvHost.cpp use. engine.cpp implements it.
#pragma once
#include <cstddef>
#include <cstdint>
typedef struct napi_env__* napi_env;
typedef struct napi_value__* napi_value;
typedef struct napi_ref__* napi_ref;
typedef struct napi_handle_scope__* napi_handle_scope;
typedef struct napi_callback_info__* napi_callback_info;
typedef struct napi_threadsafe_function__* napi_threadsafe_function;
typedef enum { napi_ok, napi_generic_failure } napi_status;
typedef enum { napi_tsfn_release, napi_tsfn_abort } napi_threadsafe_function_release_mode;
typedef enum { napi_tsfn_nonblocking, napi_tsfn_blocking } napi_threadsafe_function_call_mode;
typedef napi_value (*napi_callback)(napi_env, napi_callback_info);
typedef void (*napi_cleanup_hook)(void*);
typedef void (*napi_finalize)(napi_env, void*, void*);
typedef void (*napi_threadsafe_function_call_js)(napi_env, napi_value, void*, void*);
#define NAPI_AUTO_LENGTH static_cast<size_t>(-1)
extern "C" {
napi_status napi_add_env_cleanup_hook(napi_env, napi_cleanup_hook, void*);
napi_status napi_call_function(napi_env, napi_value, napi_value, size_t, const napi_value*, napi_value*);
napi_status napi_call_threadsafe_function(napi_threadsafe_function, void*, napi_threadsafe_function_call_mode);
napi_status napi_close_handle_scope(napi_env, napi_handle_scope);
napi_status napi_coerce_to_string(napi_env, napi_value, napi_value*);
napi_status napi_create_function(napi_env, const char*, size_t, napi_callback, void*, napi_value*);
napi_status napi_create_reference(napi_env, napi_value, uint32_t, napi_ref*);
napi_status napi_create_string_utf8(napi_env, const char*, size_t, napi_value*);
napi_status napi_create_threadsafe_function(napi_env, napi_value, napi_value, napi_value, size_t, size_t, void*, napi_finalize, void*,
                                            napi_threadsafe_function_call_js, napi_threadsafe_function*);
napi_status napi_delete_reference(napi_env, napi_ref);
napi_status napi_get_and_clear_last_exception(napi_env, napi_value*);
napi_status napi_get_reference_value(napi_env, napi_ref, napi_value*);
napi_status napi_get_undefined(napi_env, napi_value*);
napi_status napi_get_value_string_utf8(napi_env, napi_value, char*, size_t, size_t*);
napi_status napi_is_exception_pending(napi_env, bool*);
napi_status napi_open_handle_scope(napi_env, napi_handle_scope*);
napi_status napi_release_threadsafe_function(napi_threadsafe_function, napi_threadsafe_function_release_mode);
napi_status napi_strict_equals(napi_env, napi_value, napi_value, bool*);
}
