#include "engine.hpp"
#include <NitroModules/InstallNitro.hpp>
#include <NodeApiJsiRuntime.h>

namespace lynxnitro { void stepPoint(const char* where); } // parks a replayed thread, does nothing in check.cpp

static Engine& of(napi_env env) { return *reinterpret_cast<Engine*>(env); }
static Engine& of(napi_threadsafe_function function) { return *reinterpret_cast<Engine*>(function); }
static Engine& js(napi_env env, const char* what) {
  auto& engine = of(env);
  if (!engine.onJs()) fail(std::string(what) + " called off the JS thread");
  if (engine.state == Engine::Dead) fail(std::string(what) + " called after the environment ended");
  return engine;
}
static Engine& value(napi_env env, const char* what) {
  auto& engine = js(env, what);
  if (!engine.scopes) fail(std::string(what) + " made a value without a handle scope");
  return engine;
}
template <typename Handle>
static Handle handle() { return reinterpret_cast<Handle>(0x10); }

Engine::Engine(bool posted) : posted(posted) {
  static Microsoft::NodeApiJsi::IFuncResolver resolver;
  ++scopes;
  if (posted) {
    host = &lynxnitro::EnvHost::attach(env(), resolver, [this](std::function<void()> turn) {
      std::lock_guard lock(mutex);
      turns.push_back(std::move(turn));
      ++calls;
      called.notify_one();
    });
  } else {
    host = &lynxnitro::EnvHost::attach(env(), resolver);
  }
  --scopes;
  dispatcher = host->dispatcher();
}

std::function<void()> Engine::takeCall() {
  std::lock_guard lock(mutex);
  if (!calls) return {};
  --calls;
  if (!posted) return [this] { callJs(env(), nullptr, context, nullptr); };
  auto turn = std::move(turns.front());
  turns.pop_front();
  return turn;
}

void Engine::runCall(const std::function<void()>& call) {
  // Node opens a handle scope for a threadsafe function. Nobody does it for a posted turn.
  const int around = posted ? 0 : 1;
  scopes = around;
  call();
  if (scopes != around) fail("a turn left a handle scope open");
  scopes = 0;
  if (microtasksQueued && state == Alive) fail("microtasks of a task did not run before the next task");
}

void Engine::finalizeFunction() {
  if (references && !runtimeAlive) fail("the microtask function was never disposed");
  if (auto* run = std::exchange(finalize, nullptr)) run(env(), finalizeData, nullptr);
}

void Engine::end() {
  ending = true;
  if (auto* hook = std::exchange(cleanupHook, nullptr)) hook(cleanupData);
  host = nullptr;
  {
    std::lock_guard lock(mutex);
    state = Dead;
    if (!posted) calls = 0; // posted turns belong to the poster, which may still run them
  }
  finalizeFunction();
}

Capture::~Capture() {
  --live;
  *destroyed = true;
  if (afterEnd || refused) return;
  if (!engine.runtimeAlive) return;
  if (!engine.onJs()) {
    // Once the environment ends without a release, nothing collects closures any more.
    if (engine.usable()) fail("closure destroyed off the JS thread while the runtime is alive");
  } else if (!engine.usable()) {
    fail("a closure was destroyed although its environment ended without a release");
  }
}

std::function<void()> closureOf(std::shared_ptr<Capture> capture, std::function<void()> run, bool small) {
  if (!small) return [capture = std::move(capture), run = std::move(run)] { run(); };
  capture->run = std::move(run);
  return [capture = std::move(capture)] { capture->run(); };
}

namespace {
struct PlainRuntime final : facebook::jsi::Runtime {
  PlainRuntime(napi_env env, std::function<void()> onDelete) : env(env), onDelete(std::move(onDelete)) {}
  ~PlainRuntime() override {
    auto& engine = js(env, "the runtime destructor");
    if (engine.state != Engine::Alive || lynxnitro::inCleanupHook()) fail("the runtime was destroyed while its environment ends");
    lynxnitro::stepPoint("runtime");
    if (engine.onRuntimeDestroy) engine.onRuntimeDestroy();
    if (!engine.runtimeAlive.exchange(false)) fail("the runtime was destroyed twice");
    onDelete();
  }
  napi_env env;
  std::function<void()> onDelete;
};
} // namespace

std::unique_ptr<facebook::jsi::Runtime> Microsoft::NodeApiJsi::makeNodeApiJsiRuntime(napi_env env, JSRuntimeApi*, std::function<void()> onDelete) {
  return std::make_unique<PlainRuntime>(env, std::move(onDelete));
}
void margelo::nitro::install(facebook::jsi::Runtime& runtime, std::shared_ptr<Dispatcher> dispatcher) {
  runtime.put(1, new std::shared_ptr<Dispatcher>(std::move(dispatcher)), [](const void* data) { delete static_cast<const std::shared_ptr<Dispatcher>*>(data); });
}

napi_status napi_create_threadsafe_function(napi_env env, napi_value, napi_value, napi_value, size_t, size_t, void* data, napi_finalize finalize,
                                            void* context, napi_threadsafe_function_call_js callJs, napi_threadsafe_function* out) {
  auto& engine = js(env, "napi_create_threadsafe_function");
  if (engine.posted) fail("a posted host created a threadsafe function");
  engine.finalizeData = data;
  engine.finalize = finalize;
  engine.context = context;
  engine.callJs = callJs;
  *out = reinterpret_cast<napi_threadsafe_function>(&engine);
  return napi_ok;
}
napi_status napi_call_threadsafe_function(napi_threadsafe_function function, void*, napi_threadsafe_function_call_mode) {
  auto& engine = of(function);
  std::lock_guard lock(engine.mutex);
  if (engine.functionReleased) fail("threadsafe function called after its release");
  if (engine.state == Engine::Dead) fail("threadsafe function called after the environment ended");
  ++engine.calls;
  engine.called.notify_one();
  return napi_ok;
}
napi_status napi_release_threadsafe_function(napi_threadsafe_function function, napi_threadsafe_function_release_mode) {
  auto& engine = js(reinterpret_cast<napi_env>(function), "napi_release_threadsafe_function");
  lynxnitro::stepPoint("function");
  std::lock_guard lock(engine.mutex);
  if (engine.functionReleased) fail("threadsafe function released twice");
  if (engine.runtimeAlive) fail("threadsafe function released before the runtime");
  if (engine.references) fail("threadsafe function released before the microtask function");
  engine.functionReleased = true;
  engine.called.notify_one();
  return napi_ok;
}

napi_status napi_add_env_cleanup_hook(napi_env env, napi_cleanup_hook hook, void* data) {
  auto& engine = js(env, "napi_add_env_cleanup_hook");
  engine.cleanupHook = hook;
  engine.cleanupData = data;
  return napi_ok;
}
napi_status napi_strict_equals(napi_env env, napi_value, napi_value, bool* same) {
  *same = true;
  return js(env, "napi_strict_equals").state == Engine::Alive ? napi_ok : napi_generic_failure;
}
napi_status napi_create_function(napi_env env, const char*, size_t, napi_callback callback, void*, napi_value* out) {
  value(env, "napi_create_function").emptyFunction = callback;
  *out = handle<napi_value>();
  return napi_ok;
}
napi_status napi_create_reference(napi_env env, napi_value, uint32_t, napi_ref* out) {
  ++js(env, "napi_create_reference").references;
  *out = handle<napi_ref>();
  return napi_ok;
}
napi_status napi_delete_reference(napi_env env, napi_ref) {
  if (--js(env, "napi_delete_reference").references < 0) fail("the microtask function was disposed twice");
  return napi_ok;
}
napi_status napi_call_function(napi_env env, napi_value, napi_value, size_t, const napi_value*, napi_value*) {
  auto& engine = js(env, "napi_call_function");
  if (!engine.references) fail("the microtask function was called after it was disposed");
  if (engine.state != Engine::Alive) return napi_generic_failure;
  engine.emptyFunction(env, nullptr);
  engine.microtasksQueued = false;
  return napi_ok;
}
template <typename Out>
static napi_status give(napi_env env, const char* what, Out* out, Out value = {}) {
  ::value(env, what);
  *out = value;
  return napi_ok;
}
napi_status napi_create_string_utf8(napi_env env, const char*, size_t, napi_value* out) { return give(env, "napi_create_string_utf8", out); }
napi_status napi_get_undefined(napi_env env, napi_value* out) { return give(env, "napi_get_undefined", out); }
napi_status napi_open_handle_scope(napi_env env, napi_handle_scope* out) {
  auto& engine = js(env, "napi_open_handle_scope");
  if (engine.scopesFail && engine.state != Engine::Alive) return napi_generic_failure;
  ++engine.scopes;
  *out = handle<napi_handle_scope>();
  return napi_ok;
}
napi_status napi_close_handle_scope(napi_env env, napi_handle_scope) {
  if (--js(env, "napi_close_handle_scope").scopes < 0) fail("a handle scope was closed twice");
  return napi_ok;
}
napi_status napi_is_exception_pending(napi_env env, bool* out) {
  js(env, "napi_is_exception_pending");
  *out = false;
  return napi_ok;
}
napi_status napi_get_reference_value(napi_env env, napi_ref, napi_value* out) { return give(env, "napi_get_reference_value", out, handle<napi_value>()); }
napi_status napi_get_and_clear_last_exception(napi_env env, napi_value* out) { return give(env, "napi_get_and_clear_last_exception", out); }
napi_status napi_coerce_to_string(napi_env env, napi_value, napi_value* out) { return give(env, "napi_coerce_to_string", out); }
napi_status napi_get_value_string_utf8(napi_env env, napi_value, char* text, size_t size, size_t*) {
  js(env, "napi_get_value_string_utf8");
  if (size) *text = 0;
  return napi_ok;
}
