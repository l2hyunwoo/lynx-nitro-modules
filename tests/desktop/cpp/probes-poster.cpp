// An env whose host does not run threadsafe functions, as Lynx's main-thread env: the core posts turns to this queue, and
// JS runs them with runPosted().
#include "addon.hpp"

#include <dlfcn.h>

#include <deque>
#include <memory>
#include <thread>

namespace lynxnitro::desktop {
namespace {

struct Turns {
  std::mutex mutex;
  std::deque<std::function<void()>> queue;
  size_t posted = 0;

  void push(std::function<void()> turn) {
    std::lock_guard lock(mutex);
    queue.push_back(std::move(turn));
    ++posted;
  }
  bool runOne() {
    std::function<void()> turn;
    {
      std::lock_guard lock(mutex);
      if (queue.empty()) return false;
      turn = std::move(queue.front());
      queue.pop_front();
    }
    turn();
    return true;
  }
};
thread_local std::shared_ptr<Turns> turns;
std::shared_ptr<Turns> latest; // survives its env; used by one test at a time
thread_local int threadsafeFunctions = 0;
std::vector<std::thread> threads; // joined by posterOutcome(), which may run after the env ended

napi_value boolean(napi_env env, bool value) {
  napi_value result;
  check(napi_get_boolean(env, value, &result), "napi_get_boolean");
  return result;
}

// Runs one turn of this env. Returns whether there was one.
napi_value runPosted(napi_env env, napi_callback_info) {
  return boolean(env, turns->runOne());
}

// Runs what the last env with a poster left behind, on a thread that is not its JS thread. Returns the number of turns.
napi_value runLeftovers(napi_env env, napi_callback_info) {
  int count = 0;
  std::thread([&] { while (latest->runOne()) ++count; }).join();
  return number(env, count);
}

napi_value posterStats(napi_env env, napi_callback_info) {
  napi_value out;
  napi_create_object(env, &out);
  napi_set_named_property(env, out, "posted", number(env, turns ? turns->posted : 0));
  napi_set_named_property(env, out, "threadsafeFunctions", number(env, threadsafeFunctions));
  return out;
}

struct Outcome {
  std::atomic<int> ran{0}, offThread{0}, syncReturned{0}, syncRejected{0};
};
std::shared_ptr<Outcome> outcome;

// posterSubmit(): one runAsync() and one runSync() from a native thread. Returns once both turns are posted.
napi_value posterSubmit(napi_env env, napi_callback_info) {
  auto dispatcher = EnvHost::find(env)->dispatcher();
  outcome = std::make_shared<Outcome>();
  auto job = [out = outcome, js = std::this_thread::get_id()] {
    ++out->ran;
    out->offThread += std::this_thread::get_id() != js;
  };
  const size_t before = turns->posted;
  threads.emplace_back([=, out = outcome] {
    dispatcher->runAsync(std::function<void()>(job));
    try {
      dispatcher->runSync(job);
      ++out->syncReturned;
    } catch (const std::runtime_error&) {
      ++out->syncRejected;
    }
  });
  for (;;) {
    std::lock_guard lock(turns->mutex);
    if (turns->posted == before + 2) break;
  }
  return undefined(env);
}

// posterDetachElsewhere(): a detach on another thread, which returns before the release.
napi_value posterDetachElsewhere(napi_env env, napi_callback_info) {
  auto* host = EnvHost::find(env);
  std::thread([host] { host->detach(DetachSite::OtherThread); }).join();
  return undefined(env);
}

napi_value posterDetachLifecycle(napi_env env, napi_callback_info) {
  EnvHost::find(env)->detach(DetachSite::Lifecycle);
  return undefined(env);
}

napi_value posterOutcome(napi_env env, napi_callback_info) {
  for (auto& thread : threads) thread.join();
  threads.clear();
  napi_value out;
  napi_create_object(env, &out);
  auto set = [&](const char* key, int value) { napi_set_named_property(env, out, key, number(env, value)); };
  set("ran", outcome->ran);
  set("offThread", outcome->offThread);
  set("syncReturned", outcome->syncReturned);
  set("syncRejected", outcome->syncRejected);
  return out;
}

ExportRegistrar r1("runPosted", runPosted);
ExportRegistrar r2("runLeftovers", runLeftovers);
ExportRegistrar r3("posterStats", posterStats);
ExportRegistrar r4("posterSubmit", posterSubmit);
ExportRegistrar r5("posterDetachElsewhere", posterDetachElsewhere);
ExportRegistrar r6("posterDetachLifecycle", posterDetachLifecycle);
ExportRegistrar r7("posterOutcome", posterOutcome);

} // namespace

TaskPoster posterFor(napi_env env) {
  napi_value global, flag;
  bool wanted = false;
  check(napi_get_global(env, &global), "napi_get_global");
  check(napi_get_named_property(env, global, "__usePoster", &flag), "napi_get_named_property");
  check(napi_coerce_to_bool(env, flag, &flag), "napi_coerce_to_bool");
  check(napi_get_value_bool(env, flag, &wanted), "napi_get_value_bool");
  if (!wanted) return nullptr;
  latest = turns = std::make_shared<Turns>();
  return [turns = turns](std::function<void()> turn) { turns->push(std::move(turn)); };
}

} // namespace lynxnitro::desktop

// Counts the threadsafe functions that the addon creates.
extern "C" napi_status NAPI_CDECL napi_create_threadsafe_function(napi_env env, napi_value func, napi_value resource, napi_value name, size_t maxQueue,
                                                                  size_t threads, void* finalizeData, napi_finalize finalize, void* context,
                                                                  napi_threadsafe_function_call_js callJs, napi_threadsafe_function* result) {
  static auto original = reinterpret_cast<decltype(&napi_create_threadsafe_function)>(dlsym(RTLD_MAIN_ONLY, "napi_create_threadsafe_function"));
  ++lynxnitro::desktop::threadsafeFunctions;
  return original(env, func, resource, name, maxQueue, threads, finalizeData, finalize, context, callJs, result);
}
