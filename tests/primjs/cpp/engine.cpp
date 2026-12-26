#include "engine.hpp"

#include <cstdio>
#include <stdexcept>
#ifdef USE_QUICKJS
extern "C" {
#include "quickjs/include/quickjs.h"
}
#include "napi/quickjs/napi_env_quickjs.h"
#else
#include "napi/jsc/napi_env_jsc.h"
#endif
#include "napi/env/napi_env.h"
#include "napi/env/napi_runtime.h"

namespace {

napi_env env;
void (*postTask)(engine::Task, void*);

napi_env createEnv() {
  napi_env created = napi_new_env();
  auto configuration = napi_create_runtime_configuration();
  napi_runtime_config_foreground_handler(
      configuration, [](napi_foreground_cb callback, void* data, void*) { postTask(callback, data); }, nullptr);
  napi_attach_runtime_with_configuration(created, configuration);
  napi_delete_runtime_configuration(configuration);
  return created;
}

} // namespace

#ifdef USE_QUICKJS

namespace {

LEPUSRuntime* runtime;
LEPUSContext* context;

// With the tracing GC, values are not reference counted and freeing them is an error.
void release(LEPUSValue value) {
  if (!LEPUS_IsGCMode(context)) LEPUS_FreeValue(context, value);
}

std::string text(LEPUSValue value) {
  const char* chars = LEPUS_ToCString(context, value);
  std::string out = chars != nullptr ? chars : "(no text)";
  if (chars != nullptr && !LEPUS_IsGCMode(context)) LEPUS_FreeCString(context, chars);
  return out;
}

std::string takeException() {
  LEPUSValue error = LEPUS_GetException(context);
  LEPUSValue stack = LEPUS_GetPropertyStr(context, error, "stack");
  std::string out = text(error) + "\n" + text(stack);
  release(stack);
  release(error);
  return out;
}

} // namespace

void* engine::create(const std::string& name, void (*post)(Task, void*)) {
  postTask = post;
  runtime = LEPUS_NewRuntimeWithMode(0);
  // Lynx chooses the memory mode with this name too.
  LEPUS_SetRuntimeInfo(runtime, name == "quickjs_rc" ? "Lynx_JS_RC" : "Lynx_JS");
  context = LEPUS_NewContext(runtime);
  LEPUS_SetMaxStackSize(context, static_cast<size_t>(-1));
  env = createEnv();
  napi_attach_quickjs(env, context);
  return env;
}

std::string engine::name() { return LEPUS_IsGCModeRT(runtime) ? "quickjs_gc" : "quickjs_rc"; }

bool engine::evaluate(const std::string& source, const std::string& name, std::string& error) {
  LEPUSValue result = LEPUS_Eval(context, source.c_str(), source.size(), name.c_str(), LEPUS_EVAL_TYPE_GLOBAL);
  if (LEPUS_IsException(result)) {
    error = takeException();
    return false;
  }
  release(result);
  return true;
}

void engine::runPendingJobs() {
  LEPUSContext* jobContext;
  while (int result = LEPUS_ExecutePendingJob(runtime, &jobContext)) {
    if (result < 0) throw std::runtime_error("a pending job threw " + takeException());
  }
}

void engine::destroy() {
  napi_detach_runtime(env);
  napi_detach_quickjs(env);
  napi_free_env(env);
  LEPUS_FreeContext(context);
  LEPUS_FreeRuntime(runtime);
}

#else

// PrimJS's Node-API asks the app for its settings.
int GetSettingsWithKey(const char*) { return 0; }

namespace {

JSGlobalContextRef context;

std::string text(JSValueRef value) {
  JSStringRef string = JSValueToStringCopy(context, value, nullptr);
  if (string == nullptr) return "(no text)";
  std::string out(JSStringGetMaximumUTF8CStringSize(string), '\0');
  out.resize(JSStringGetUTF8CString(string, out.data(), out.size()) - 1);
  JSStringRelease(string);
  return out;
}

} // namespace

void* engine::create(const std::string&, void (*post)(Task, void*)) {
  postTask = post;
  context = JSGlobalContextCreate(nullptr);
  env = createEnv();
  napi_attach_jsc(env, context);
  return env;
}

std::string engine::name() { return "jsc"; }

bool engine::evaluate(const std::string& source, const std::string& name, std::string& error) {
  JSStringRef script = JSStringCreateWithUTF8CString(source.c_str());
  JSStringRef url = JSStringCreateWithUTF8CString(name.c_str());
  JSValueRef exception = nullptr;
  JSEvaluateScript(context, script, nullptr, url, 0, &exception);
  JSStringRelease(script);
  JSStringRelease(url);
  if (exception == nullptr) return true;
  error = text(exception);
  if (JSValueIsObject(context, exception)) {
    JSStringRef key = JSStringCreateWithUTF8CString("stack");
    error += "\n" + text(JSObjectGetProperty(context, const_cast<JSObjectRef>(exception), key, nullptr));
    JSStringRelease(key);
  }
  return false;
}

// JavaScriptCore runs them by itself.
void engine::runPendingJobs() {}

void engine::destroy() {
  napi_detach_runtime(env);
  napi_detach_jsc(env);
  napi_free_env(env);
  JSGlobalContextRelease(context);
}

#endif
