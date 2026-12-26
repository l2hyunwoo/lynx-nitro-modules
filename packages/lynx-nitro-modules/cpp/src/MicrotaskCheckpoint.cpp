#include <LynxNitro/MicrotaskCheckpoint.hpp>

#include <cstdio>
#include <stdexcept>

namespace lynxnitro {

namespace {
thread_local unsigned entered = 0; // counts calls of the empty function, also from a nested run()

napi_value enter(napi_env, napi_callback_info) {
  ++entered;
  return nullptr;
}

void report(napi_env env, napi_value error) {
  char message[256] = "unknown error";
  napi_value text;
  if (napi_coerce_to_string(env, error, &text) == napi_ok) {
    napi_get_value_string_utf8(env, text, message, sizeof(message), nullptr);
  } else {
    napi_get_and_clear_last_exception(env, &text);
  }
  std::fprintf(stderr, "[lynx-nitro] microtask threw: %s\n", message);
}
} // namespace

MicrotaskCheckpoint::MicrotaskCheckpoint(napi_env env) : env_(env) {
  napi_value empty;
  if (napi_create_function(env, "", 0, enter, nullptr, &empty) != napi_ok || napi_create_reference(env, empty, 1, &empty_) != napi_ok) {
    throw std::runtime_error("microtask checkpoint setup failed");
  }
}

void MicrotaskCheckpoint::dispose() noexcept {
  if (empty_) napi_delete_reference(env_, empty_);
  empty_ = nullptr;
}

void MicrotaskCheckpoint::run() noexcept {
  napi_handle_scope scope;
  if (!empty_ || napi_open_handle_scope(env_, &scope) != napi_ok) return;
  napi_value empty, receiver, error;
  bool pending = false;
  // An exception that is already pending belongs to the caller.
  if (napi_is_exception_pending(env_, &pending) == napi_ok && !pending && napi_get_undefined(env_, &receiver) == napi_ok &&
      napi_get_reference_value(env_, empty_, &empty) == napi_ok) {
    // On PrimJS a microtask that throws fails this call and leaves the later ones queued, so call again. A call that never
    // reached the function, e.g. near the end of the stack, ran no microtask and would fail forever.
    for (;;) {
      unsigned before = entered;
      if (napi_call_function(env_, receiver, empty, 0, nullptr, nullptr) == napi_ok) break;
      bool reached = entered != before;
      if (napi_is_exception_pending(env_, &pending) != napi_ok || !pending) break;
      if (napi_get_and_clear_last_exception(env_, &error) != napi_ok || !reached) break;
      report(env_, error);
    }
  }
  napi_close_handle_scope(env_, scope);
}

} // namespace lynxnitro
