// Runs one PrimJS env with Nitro installed through EnvHost, as an app does.
// Usage: host <engine> check <name>      one check of tests/shared/engine-checks.cpp
//        host <engine> repeat <count> <name>   runs one check in <count> engines, one after another, and prints how many C++
//                                        allocations are alive after each engine ended
//        host <engine> run <script>...   evaluates the scripts in order, then runs timers and native tasks until JS calls exit(code)
#include "engine-checks.hpp"
#include "engine.hpp"

#include <LynxNitro/EnvHost.hpp>
#include <LynxNitro/JscNodeApiAdapter.hpp>

#include <dlfcn.h>

#include <algorithm>
#include <atomic>
#include <chrono>
#include <condition_variable>
#include <cstdio>
#include <cstdlib>
#include <deque>
#include <fstream>
#include <map>
#include <mutex>
#include <new>
#include <optional>
#include <sstream>
#include <stdexcept>
#include <string>
#include <vector>

using Microsoft::NodeApiJsi::FuncPtr;
using Microsoft::NodeApiJsi::LibHandle;

namespace {
std::atomic<long> liveAllocations{0};
}
void* operator new(std::size_t size) {
  void* pointer = std::malloc(size);
  if (pointer == nullptr) throw std::bad_alloc();
  ++liveAllocations;
  return pointer;
}
void operator delete(void* pointer) noexcept {
  if (pointer != nullptr) --liveAllocations;
  std::free(pointer);
}
void operator delete(void* pointer, std::size_t) noexcept { operator delete(pointer); }

namespace Microsoft::NodeApiJsi {
LibHandle LibLoader::loadLib(const char*) { return nullptr; }
FuncPtr LibLoader::getFuncPtr(LibHandle, const char*) { return nullptr; }
} // namespace Microsoft::NodeApiJsi

namespace {

// PrimJS's adapter names its standard Node-API functions `<name>_primjs`.
FuncPtr find(const char* name) {
  return reinterpret_cast<FuncPtr>(dlsym(RTLD_DEFAULT, (std::string(name) + "_primjs").c_str()));
}

template <typename Function>
Function* required(const char* name) {
  auto* function = reinterpret_cast<Function*>(find(name));
  if (function == nullptr) throw std::runtime_error(std::string("PrimJS has no ") + name);
  return function;
}

struct Resolver final : Microsoft::NodeApiJsi::IFuncResolver {
  FuncPtr getFuncPtr(const char* name) override { return find(name); }
};

} // namespace

// The core links to the standard names.
#define FORWARD(name, parameters, arguments)                \
  napi_status name parameters {                             \
    static auto* function = required<decltype(name)>(#name); \
    return function arguments;                              \
  }
extern "C" {
FORWARD(napi_add_env_cleanup_hook, (node_api_basic_env env, napi_cleanup_hook hook, void* data), (env, hook, data))
FORWARD(napi_call_function, (napi_env env, napi_value self, napi_value function_, size_t count, const napi_value* arguments, napi_value* result), (env, self, function_, count, arguments, result))
FORWARD(napi_call_threadsafe_function, (napi_threadsafe_function function_, void* data, napi_threadsafe_function_call_mode mode), (function_, data, mode))
FORWARD(napi_close_handle_scope, (napi_env env, napi_handle_scope scope), (env, scope))
FORWARD(napi_coerce_to_string, (napi_env env, napi_value value, napi_value* result), (env, value, result))
FORWARD(napi_create_function, (napi_env env, const char* name, size_t length, napi_callback callback, void* data, napi_value* result), (env, name, length, callback, data, result))
FORWARD(napi_create_int32, (napi_env env, int32_t value, napi_value* result), (env, value, result))
FORWARD(napi_create_reference, (napi_env env, napi_value value, uint32_t count, napi_ref* result), (env, value, count, result))
FORWARD(napi_create_string_utf8, (napi_env env, const char* text, size_t length, napi_value* result), (env, text, length, result))
FORWARD(napi_create_threadsafe_function,
        (napi_env env, napi_value function_, napi_value resource, napi_value name, size_t queueSize, size_t threads, void* finalizeData,
         napi_finalize finalize, void* context, napi_threadsafe_function_call_js callJs, napi_threadsafe_function* result),
        (env, function_, resource, name, queueSize, threads, finalizeData, finalize, context, callJs, result))
FORWARD(napi_delete_reference, (napi_env env, napi_ref reference), (env, reference))
FORWARD(napi_get_and_clear_last_exception, (napi_env env, napi_value* result), (env, result))
FORWARD(napi_get_cb_info, (napi_env env, napi_callback_info info, size_t* count, napi_value* arguments, napi_value* self, void** data), (env, info, count, arguments, self, data))
FORWARD(napi_get_global, (napi_env env, napi_value* result), (env, result))
FORWARD(napi_get_named_property, (napi_env env, napi_value object, const char* name, napi_value* result), (env, object, name, result))
FORWARD(napi_get_reference_value, (napi_env env, napi_ref reference, napi_value* result), (env, reference, result))
FORWARD(napi_get_undefined, (napi_env env, napi_value* result), (env, result))
FORWARD(napi_get_value_double, (napi_env env, napi_value value, double* result), (env, value, result))
FORWARD(napi_get_value_int32, (napi_env env, napi_value value, int32_t* result), (env, value, result))
FORWARD(napi_get_value_string_utf8, (napi_env env, napi_value value, char* buffer, size_t size, size_t* result), (env, value, buffer, size, result))
FORWARD(napi_is_exception_pending, (napi_env env, bool* result), (env, result))
FORWARD(napi_open_handle_scope, (napi_env env, napi_handle_scope* result), (env, result))
FORWARD(napi_release_threadsafe_function, (napi_threadsafe_function function_, napi_threadsafe_function_release_mode mode), (function_, mode))
FORWARD(napi_set_named_property, (napi_env env, napi_value object, const char* name, napi_value value), (env, object, name, value))
FORWARD(napi_strict_equals, (napi_env env, napi_value left, napi_value right, bool* result), (env, left, right, result))
}
#undef FORWARD

namespace {

using Clock = std::chrono::steady_clock;

napi_env env;

std::mutex mutex;
std::condition_variable wake;
std::deque<std::pair<engine::Task, void*>> tasks;

struct Timer {
  Clock::time_point at;
  std::optional<std::chrono::milliseconds> interval;
  napi_ref callback;
};
std::map<int32_t, Timer> timers;
int32_t lastTimer = 0;
std::optional<int> exitCode;

void check(napi_status status, const char* what) {
  if (status != napi_ok) throw std::runtime_error(std::string(what) + " failed");
}

class HandleScope {
 public:
  HandleScope() { check(napi_open_handle_scope(env, &scope_), "napi_open_handle_scope"); }
  ~HandleScope() { napi_close_handle_scope(env, scope_); }
  HandleScope(const HandleScope&) = delete;

 private:
  napi_handle_scope scope_;
};

std::string text(napi_value value) {
  napi_value string;
  size_t length = 0;
  check(napi_coerce_to_string(env, value, &string), "napi_coerce_to_string");
  check(napi_get_value_string_utf8(env, string, nullptr, 0, &length), "napi_get_value_string_utf8");
  std::string out(length, '\0');
  check(napi_get_value_string_utf8(env, string, out.data(), length + 1, &length), "napi_get_value_string_utf8");
  return out;
}

void throwPendingException() {
  bool pending = false;
  check(napi_is_exception_pending(env, &pending), "napi_is_exception_pending");
  if (!pending) return;
  napi_value error;
  check(napi_get_and_clear_last_exception(env, &error), "napi_get_and_clear_last_exception");
  napi_value stack;
  std::string message = text(error);
  if (napi_get_named_property(env, error, "stack", &stack) == napi_ok) message += "\n" + text(stack);
  throw std::runtime_error("uncaught " + message);
}

using Arguments = std::vector<napi_value>;

template <napi_value (*Function)(const Arguments&)>
void defineGlobal(const char* name) {
  auto callback = [](napi_env, napi_callback_info info) -> napi_value {
    size_t count = 2;
    Arguments arguments(count);
    check(napi_get_cb_info(env, info, &count, arguments.data(), nullptr, nullptr), "napi_get_cb_info");
    return Function(arguments);
  };
  napi_value global, function;
  check(napi_get_global(env, &global), "napi_get_global");
  check(napi_create_function(env, name, NAPI_AUTO_LENGTH, callback, nullptr, &function), "napi_create_function");
  check(napi_set_named_property(env, global, name, function), "napi_set_named_property");
}

napi_value print(const Arguments& arguments) {
  std::printf("%s\n", text(arguments[0]).c_str());
  return nullptr;
}

napi_value exitHost(const Arguments& arguments) {
  int32_t code = 0;
  check(napi_get_value_int32(env, arguments[0], &code), "exit(code)");
  exitCode = code;
  return nullptr;
}

template <bool Repeat>
napi_value addTimer(const Arguments& arguments) {
  double delay = 0;
  napi_get_value_double(env, arguments[1], &delay); // The delay is optional.
  auto interval = std::chrono::milliseconds(static_cast<int64_t>(std::max(delay, 0.0)));
  Timer timer{Clock::now() + interval, Repeat ? std::optional(interval) : std::nullopt, nullptr};
  check(napi_create_reference(env, arguments[0], 1, &timer.callback), "napi_create_reference");
  timers[++lastTimer] = timer;
  napi_value id;
  check(napi_create_int32(env, lastTimer, &id), "napi_create_int32");
  return id;
}

void removeTimer(std::map<int32_t, Timer>::iterator timer) {
  napi_delete_reference(env, timer->second.callback);
  timers.erase(timer);
}

napi_value clearTimer(const Arguments& arguments) {
  int32_t id = 0;
  if (napi_get_value_int32(env, arguments[0], &id) != napi_ok) return nullptr;
  if (auto timer = timers.find(id); timer != timers.end()) removeTimer(timer);
  return nullptr;
}

void runTimer(int32_t id) {
  auto timer = timers.find(id);
  if (timer == timers.end()) return; // An earlier timer cleared it.
  HandleScope scope;
  napi_value global, callback, result;
  check(napi_get_reference_value(env, timer->second.callback, &callback), "napi_get_reference_value");
  if (timer->second.interval) {
    timer->second.at = Clock::now() + *timer->second.interval;
  } else {
    removeTimer(timer);
  }
  check(napi_get_global(env, &global), "napi_get_global");
  napi_call_function(env, global, callback, 0, nullptr, &result);
  throwPendingException();
  engine::runPendingJobs();
}

void runLoop() {
  while (!exitCode) {
    std::deque<std::pair<engine::Task, void*>> ready;
    {
      std::unique_lock lock(mutex);
      auto next = Clock::now() + std::chrono::seconds(1);
      for (const auto& [id, timer] : timers) next = std::min(next, timer.at);
      wake.wait_until(lock, next, [] { return !tasks.empty(); });
      ready.swap(tasks);
    }
    for (auto [task, data] : ready) {
      HandleScope scope;
      task(data);
      throwPendingException();
    }
    std::vector<int32_t> due;
    for (const auto& [id, timer] : timers) {
      if (timer.at <= Clock::now()) due.push_back(id);
    }
    for (int32_t id : due) runTimer(id);
  }
}

void runScripts(char** begin, char** end) {
  {
    HandleScope scope;
    defineGlobal<print>("print");
    defineGlobal<exitHost>("exit");
    defineGlobal<addTimer<false>>("setTimeout");
    defineGlobal<addTimer<true>>("setInterval");
    defineGlobal<clearTimer>("clearTimeout");
    defineGlobal<clearTimer>("clearInterval");
  }
  for (char** path = begin; path != end; ++path) {
    std::ifstream file(*path);
    if (!file) throw std::runtime_error(std::string("cannot read ") + *path);
    std::stringstream source;
    source << file.rdbuf();
    HandleScope scope;
    std::string error;
    if (!engine::evaluate(source.str(), *path, error)) throw std::runtime_error(error);
    engine::runPendingJobs();
  }
  runLoop();
}

// Creates an engine with Nitro, runs `use` and ends both, as Lynx does when it closes a view.
template <typename Use>
void withEngine(const char* name, bool print, Use&& use) {
  env = static_cast<napi_env>(engine::create(name, [](engine::Task task, void* data) {
    std::lock_guard lock(mutex);
    tasks.emplace_back(task, data);
    wake.notify_one();
  }));
  if (print) std::printf("engine %s\n", engine::name().c_str());
  static Resolver primjs;
  static lynxnitro::JscNodeApiAdapter jsc(primjs);
  lynxnitro::EnvHost* host;
  {
    HandleScope scope;
    const bool isJsc = engine::name() == "jsc";
    host = &lynxnitro::EnvHost::attach(env, isJsc ? static_cast<Microsoft::NodeApiJsi::IFuncResolver&>(jsc) : primjs);
    throwPendingException();
  }
  use(*host);
  for (auto& [id, timer] : timers) napi_delete_reference(env, timer.callback);
  {
    HandleScope scope;
    host->detach(lynxnitro::DetachSite::Lifecycle);
    if (!host->released()) throw std::runtime_error("detach did not release the runtime");
  }
  engine::destroy();
  if (lynxnitro::counters().leaks != 0) throw std::runtime_error("the env ended with a leaked runtime");
}

int run(int argc, char** argv) {
  std::string mode = argc > 3 ? argv[2] : "";
  auto runCheck = [](const char* name) {
    return [name](lynxnitro::EnvHost& host) {
      HandleScope scope;
      lynxnitro::runEngineCheck(host.runtime(), name);
      throwPendingException();
    };
  };
  if (mode == "check") {
    withEngine(argv[1], true, runCheck(argv[3]));
  } else if (mode == "repeat" && argc > 4) {
    for (int i = 0; i < std::atoi(argv[3]); i++) {
      withEngine(argv[1], i == 0, runCheck(argv[4]));
      std::printf("alive %ld\n", liveAllocations.load());
    }
  } else if (mode == "run") {
    withEngine(argv[1], true, [&](lynxnitro::EnvHost&) { runScripts(argv + 3, argv + argc); });
  } else {
    throw std::runtime_error("usage: host <engine> check <name> | host <engine> repeat <count> <name> | host <engine> run <script>...");
  }
  return exitCode.value_or(0);
}

} // namespace

int main(int argc, char** argv) {
  int code = 1;
  try {
    code = run(argc, argv);
  } catch (const std::exception& error) {
    std::fprintf(stderr, "%s\n", error.what());
  }
  std::fflush(stdout);
  // Nitro's thread pool may still be running, so skip static destructors.
  std::_Exit(code);
}
