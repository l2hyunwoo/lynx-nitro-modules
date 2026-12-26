// Only what HostDispatcher.cpp uses. check.cpp implements it with Node's queue semantics.
#pragma once
#include <cstddef>
typedef struct napi_env__* napi_env;
typedef struct napi_value__* napi_value;
typedef struct napi_ref__* napi_ref;
typedef struct napi_threadsafe_function__* napi_threadsafe_function;
typedef enum { napi_ok, napi_generic_failure } napi_status;
typedef enum { napi_tsfn_release, napi_tsfn_abort } napi_threadsafe_function_release_mode;
typedef enum { napi_tsfn_nonblocking, napi_tsfn_blocking } napi_threadsafe_function_call_mode;
typedef void (*napi_finalize)(napi_env, void*, void*);
typedef void (*napi_threadsafe_function_call_js)(napi_env, napi_value, void*, void*);
#define NAPI_AUTO_LENGTH static_cast<size_t>(-1)
napi_status napi_create_string_utf8(napi_env, const char*, size_t, napi_value*);
napi_status napi_get_undefined(napi_env, napi_value*);
napi_status napi_strict_equals(napi_env, napi_value, napi_value, bool*);
napi_status napi_create_threadsafe_function(napi_env, napi_value, napi_value, napi_value, size_t, size_t, void*, napi_finalize, void*,
                                            napi_threadsafe_function_call_js, napi_threadsafe_function*);
napi_status napi_call_threadsafe_function(napi_threadsafe_function, void*, napi_threadsafe_function_call_mode);
napi_status napi_release_threadsafe_function(napi_threadsafe_function, napi_threadsafe_function_release_mode);
