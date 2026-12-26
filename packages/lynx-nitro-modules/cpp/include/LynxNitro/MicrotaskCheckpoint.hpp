#pragma once

#include <node_api.h>

namespace lynxnitro {

// Runs pending microtasks after native code entered JS. PrimJS QuickJS does not run them after an outermost
// napi_call_function that throws, so they would wait for the next entry into JS. Calling an empty function covers that
// case. V8 and JavaScriptCore run microtasks on their own.
class MicrotaskCheckpoint {
 public:
  explicit MicrotaskCheckpoint(napi_env env);
  // Must run on the JS thread while the env is alive. An env that ends first frees the function itself.
  void dispose() noexcept;
  // Must run on the JS thread. Does nothing for microtasks while JS is on the stack.
  void run() noexcept;

 private:
  napi_env env_;
  napi_ref empty_ = nullptr;
};

} // namespace lynxnitro
