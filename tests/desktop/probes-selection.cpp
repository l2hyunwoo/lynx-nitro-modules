// node-api-jsi picks the Node-API table from thread-local JSRuntimeApi::current(), not from the table
// it was called through. Two tables A and B over the same env tag their calls so a wrong selection is visible.
#include "addon.hpp"

#include <NodeApiJsiRuntime.h>
#include <dlfcn.h>

namespace lynxnitro::desktop {
namespace {

using Microsoft::NodeApiJsi::JSRuntimeApi;
using namespace facebook;

thread_local std::string tags; // one letter per tagged call

template <char Tag>
napi_status taggedTypeof(napi_env env, napi_value value, napi_valuetype* result) {
  tags.push_back(Tag);
  return napi_typeof(env, value, result);
}
template <char Tag>
napi_status taggedCbInfo(napi_env env, napi_callback_info info, size_t* argc, napi_value* argv, napi_value* thisArg, void** data) {
  tags.push_back(Tag);
  return napi_get_cb_info(env, info, argc, argv, thisArg, data);
}

template <char Tag>
struct TaggedResolver final : Microsoft::NodeApiJsi::IFuncResolver {
  FuncPtr getFuncPtr(const char* name) override {
    if (!std::strcmp(name, "napi_typeof")) return reinterpret_cast<FuncPtr>(&taggedTypeof<Tag>);
    if (!std::strcmp(name, "napi_get_cb_info")) return reinterpret_cast<FuncPtr>(&taggedCbInfo<Tag>);
    return resolver().getFuncPtr(name);
  }
};

// apiSelection(wrongCurrent): runs the three checks; with wrongCurrent the callback runs while B is current.
napi_value apiSelection(napi_env env, napi_callback_info info) {
  bool wrong = false;
  check(napi_get_value_bool(env, args(env, info, 1)[0], &wrong), "flag");
  static TaggedResolver<'A'> resolverA;
  static TaggedResolver<'B'> resolverB;
  auto* a = new JSRuntimeApi(&resolverA); // shortcut: tables live for the process, because callbacks can read them after teardown
  auto* b = new JSRuntimeApi(&resolverB);
  auto* previous = JSRuntimeApi::current();
  napi_value undefinedValue;
  napi_get_undefined(env, &undefinedValue);
  napi_valuetype type;
  std::string firstCall, nested, callback;

  // 1. First, unresolved call through table A while A is current.
  JSRuntimeApi::setCurrent(a);
  tags.clear();
  a->napi_typeof(env, undefinedValue, &type);
  firstCall = tags;
  // 2. A -> B -> A: B's first call inside a B scope, then A again after the scope ends.
  tags.clear();
  {
    JSRuntimeApi::Scope scope(b);
    b->napi_typeof(env, undefinedValue, &type);
  }
  a->napi_typeof(env, undefinedValue, &type);
  nested = tags;
  // 3. A JS call into a host function of a runtime built on table A.
  {
    auto runtime = Microsoft::NodeApiJsi::makeNodeApiJsiRuntime(env, a, [] {});
    auto& rt = *runtime;
    auto host = jsi::Function::createFromHostFunction(rt, jsi::PropNameID::forAscii(rt, "probe"), 0,
                                                      [](jsi::Runtime&, const jsi::Value&, const jsi::Value*, size_t) { return jsi::Value(1); });
    auto caller = rt.global().getPropertyAsFunction(rt, "Function").callAsConstructor(rt, jsi::String::createFromAscii(rt, "f"), jsi::String::createFromAscii(rt, "return f()")).asObject(rt).asFunction(rt);
    if (wrong) JSRuntimeApi::setCurrent(b);
    tags.clear();
    caller.call(rt, host);
    callback = tags;
    JSRuntimeApi::setCurrent(a);
  }
  JSRuntimeApi::setCurrent(previous);

  napi_value out;
  napi_create_object(env, &out);
  auto text = [&](const char* key, const std::string& value) {
    napi_value v;
    napi_create_string_utf8(env, value.c_str(), value.size(), &v);
    napi_set_named_property(env, out, key, v);
  };
  text("firstCall", firstCall);
  text("nested", nested);
  text("callback", callback);
  return out;
}

ExportRegistrar r1("apiSelection", apiSelection);

} // namespace
} // namespace lynxnitro::desktop
