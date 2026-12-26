// Detach scenarios on the real dispatcher: three start sites, host-run JS with next-turn release, and
// cooperative vs forced worker termination.
#include "addon.hpp"

#include <NitroModules/HybridObject.hpp>
#include <NitroModules/Promise.hpp>

#include <thread>

namespace lynxnitro::desktop {
namespace {

using namespace std::chrono_literals;
using namespace facebook;

double nowMs() {
  return millis(Clock::now());
}

// One scenario per env; results stay valid after the env is gone (forced termination).
struct Scenario {
  std::mutex mutex;
  std::atomic<bool> done{false};
  std::atomic<double> t0{0}, detachReturned{0}, w0Started{0}, w0Ended{0}, w0WokeAt{0}, lateSyncErrorMs{-1};
  std::string w0Outcome;
  std::vector<std::pair<std::string, double>> waiters; // outcome, steady ms
  bool releasedBeforeReturn = false;
  // Re-entrant detach inside a HybridObject method.
  bool releasedInMethod = true, syncThrewInMethod = false, callbackRan = false;
  double methodSyncErrorMs = -1;
  // Forced termination.
  std::atomic<double> awaitableRejectedAt{0};
  std::string awaitableError;
  std::vector<margelo::nitro::Promise<int>> held;
  std::mutex threadsMutex;
  std::vector<std::thread> threads;

  template <typename F>
  void start(F&& body) {
    std::lock_guard lock(threadsMutex);
    threads.emplace_back(std::forward<F>(body));
  }
};
Scenario* current = nullptr;

void addWaiter(Scenario* s, std::shared_ptr<HostDispatcher> dispatcher) {
  s->start([s, dispatcher] {
    std::string outcome = "result";
    try {
      dispatcher->runSync([] {});
    } catch (const std::exception& error) {
      outcome = std::string("error: ") + error.what();
    }
    std::lock_guard lock(s->mutex);
    s->waiters.emplace_back(outcome, nowMs());
  });
}

void waitPending(HostDispatcher& dispatcher, size_t count) {
  while (dispatcher.pending() < count) std::this_thread::yield();
}

void lateSync(Scenario* s, HostDispatcher& dispatcher) {
  auto start = Clock::now();
  try {
    dispatcher.runSync([] {});
  } catch (const std::exception&) {
    s->lateSyncErrorMs = std::chrono::duration<double, std::milli>(Clock::now() - start).count();
  }
}

// Lifecycle stand-in: a threadsafe-function callback runs between event-loop tasks with no JS on the stack.
struct Control {
  napi_threadsafe_function tsfn;
  std::function<void(napi_env)> run;
};
void controlCall(napi_env env, napi_value, void* context, void*) {
  if (!env) return;
  auto* control = static_cast<Control*>(context);
  control->run(env);
  napi_release_threadsafe_function(control->tsfn, napi_tsfn_release);
}
void scheduleControl(napi_env env, std::function<void(napi_env)> run) {
  auto* control = new Control{nullptr, std::move(run)}; // shortcut: one-shot control, freed with the process
  napi_value name;
  check(napi_create_string_utf8(env, "lifecycle-control", NAPI_AUTO_LENGTH, &name), "name");
  check(napi_create_threadsafe_function(env, nullptr, nullptr, name, 0, 1, nullptr, nullptr, control, controlCall, &control->tsfn), "tsfn");
  check(napi_call_threadsafe_function(control->tsfn, nullptr, napi_tsfn_nonblocking), "call");
}

// HybridObject whose method starts a detach from inside a JS task.
class DetachHybrid final : public margelo::nitro::HybridObject {
 public:
  struct Class {
    using Base = HybridObject::Class;
    static constexpr const char* name = "DetachHybrid";
    static const std::shared_ptr<const margelo::nitro::HybridClass>& get() {
      static auto descriptor = margelo::nitro::HybridClass::create<Class>([](margelo::nitro::HybridClass& c) {
        c.registerRawHybridMethod("detach", 1, &DetachHybrid::detach);
        c.registerRawHybridMethod("ping", 0, &DetachHybrid::ping);
      });
      return descriptor;
    }
  };
  explicit DetachHybrid(EnvHost& host) : host_(host) {}
  const std::shared_ptr<const margelo::nitro::HybridClass>& getHybridClass() override { return Class::get(); }

  jsi::Value detach(jsi::Runtime& rt, const jsi::Value&, const jsi::Value* args, size_t count) {
    auto* s = current;
    s->t0 = nowMs();
    host_.detach(DetachSite::InTask);
    s->detachReturned = nowMs();
    s->releasedInMethod = host_.released();
    auto start = Clock::now();
    try {
      host_.dispatcher()->runSync([] {});
    } catch (const std::exception&) {
      s->syncThrewInMethod = true;
      s->methodSyncErrorMs = std::chrono::duration<double, std::milli>(Clock::now() - start).count();
    }
    // The runtime must stay usable for the rest of this task: create a JSI value and call back into JS once.
    auto alive = jsi::String::createFromAscii(rt, "still alive");
    if (count && args[0].isObject()) {
      args[0].asObject(rt).asFunction(rt).call(rt, alive);
      s->callbackRan = true;
    }
    return jsi::Value(true);
  }
  jsi::Value ping(jsi::Runtime&, const jsi::Value&, const jsi::Value*, size_t) { return jsi::Value(1); }

 private:
  EnvHost& host_;
};

// teardownStart(name): "other-thread", "lifecycle", "reentrant", "host", "forced".
napi_value teardownStart(napi_env env, napi_callback_info info) {
  auto name = string(env, args(env, info, 1)[0]);
  auto* s = current = new Scenario(); // shortcut: scenarios are leaked so late callbacks never see freed state
  auto& host = *EnvHost::find(env);
  auto dispatcher = host.dispatcher();

  if (name == "other-thread") {
    // W0's 2 s task runs on the JS thread; W1-W3 wait in the queue; a native thread starts the detach.
    s->start([s, dispatcher] {
      std::string outcome = "result";
      try {
        dispatcher->runSync([s] {
          s->w0Started = nowMs();
          std::this_thread::sleep_for(2s);
          s->w0Ended = nowMs();
        });
      } catch (const std::exception& error) {
        outcome = std::string("error: ") + error.what();
      }
      {
        std::lock_guard lock(s->mutex);
        s->w0Outcome = outcome;
      }
      s->w0WokeAt = nowMs();
    });
    s->start([s, &host, dispatcher] {
      while (s->w0Started == 0) std::this_thread::yield();
      for (int i = 0; i < 3; i++) addWaiter(s, dispatcher);
      waitPending(*dispatcher, 3);
      s->t0 = nowMs();
      host.detach(DetachSite::OtherThread);
      s->detachReturned = nowMs();
      lateSync(s, *dispatcher);
      s->done = true;
    });
  } else if (name == "lifecycle") {
    dispatcher->setHold(true); // W1-W3 stay queued until the lifecycle point
    for (int i = 0; i < 3; i++) addWaiter(s, dispatcher);
    waitPending(*dispatcher, 3);
    scheduleControl(env, [s, &host](napi_env) {
      s->t0 = nowMs();
      host.detach(DetachSite::Lifecycle);
      s->detachReturned = nowMs();
      s->releasedBeforeReturn = host.released();
      s->done = true;
    });
  } else if (name == "reentrant" || name == "host") {
    auto& runtime = host.runtime();
    runtime.global().setProperty(runtime, "detachHybrid", std::make_shared<DetachHybrid>(host)->toObject(runtime));
    s->done = true;
  } else if (name == "forced") {
    // The worker's JS thread will spin forever; a runSync waiter and an awaitable held natively stay queued.
    addWaiter(s, dispatcher);
    s->start([s, dispatcher] {
      auto promise = dispatcher->runAsyncAwaitable([] { return 1; });
      promise.addOnRejectedListener([s](const std::exception_ptr& error) {
        try {
          std::rethrow_exception(error);
        } catch (const std::exception& e) {
          std::lock_guard lock(s->mutex);
          s->awaitableError = e.what();
        }
        s->awaitableRejectedAt = nowMs();
      });
      std::lock_guard lock(s->mutex);
      s->held.push_back(promise);
    });
    waitPending(*dispatcher, 1);
    while (dispatcher->pending() < 2) std::this_thread::yield();
    s->done = true;
  } else {
    throw std::invalid_argument("unknown teardown case: " + name);
  }
  return undefined(env);
}

// hostCall(fn): runs fn from a host event outside the dispatcher, like a Lynx event handler.
napi_value hostCall(napi_env env, napi_callback_info info) {
  napi_ref ref;
  check(napi_create_reference(env, args(env, info, 1)[0], 1, &ref), "ref");
  scheduleControl(env, [ref](napi_env env) {
    napi_value fn, global, result;
    napi_get_reference_value(env, ref, &fn);
    napi_get_global(env, &global);
    napi_call_function(env, global, fn, 0, nullptr, &result);
    napi_delete_reference(env, ref);
  });
  return undefined(env);
}

napi_value teardownJoin(napi_env env, napi_callback_info) {
  if (current) {
    for (auto& thread : current->threads) thread.join();
    current->threads.clear();
  }
  return undefined(env);
}

napi_value teardownResult(napi_env env, napi_callback_info) {
  auto* s = current;
  if (!s || !s->done) return undefined(env);
  std::lock_guard lock(s->mutex);
  napi_value out, waiters;
  napi_create_object(env, &out);
  auto set = [&](napi_value target, const char* key, double value) { napi_set_named_property(env, target, key, number(env, value)); };
  auto text = [&](const char* key, const std::string& value) {
    napi_value v;
    napi_create_string_utf8(env, value.c_str(), NAPI_AUTO_LENGTH, &v);
    napi_set_named_property(env, out, key, v);
  };
  set(out, "t0", s->t0);
  set(out, "detachReturned", s->detachReturned);
  set(out, "w0Started", s->w0Started);
  set(out, "w0Ended", s->w0Ended);
  set(out, "w0WokeAt", s->w0WokeAt);
  set(out, "lateSyncErrorMs", s->lateSyncErrorMs);
  set(out, "releasedBeforeReturn", s->releasedBeforeReturn);
  set(out, "releasedInMethod", s->releasedInMethod);
  set(out, "syncThrewInMethod", s->syncThrewInMethod);
  set(out, "methodSyncErrorMs", s->methodSyncErrorMs);
  set(out, "callbackRan", s->callbackRan);
  set(out, "awaitableRejectedAt", s->awaitableRejectedAt);
  text("w0Outcome", s->w0Outcome);
  text("awaitableError", s->awaitableError);
  napi_create_array(env, &waiters);
  for (size_t i = 0; i < s->waiters.size(); i++) {
    napi_value item;
    napi_create_object(env, &item);
    napi_value outcome;
    napi_create_string_utf8(env, s->waiters[i].first.c_str(), NAPI_AUTO_LENGTH, &outcome);
    napi_set_named_property(env, item, "outcome", outcome);
    set(item, "at", s->waiters[i].second);
    napi_set_element(env, waiters, i, item);
  }
  napi_set_named_property(env, out, "waiters", waiters);
  return out;
}

ExportRegistrar r1("teardownStart", teardownStart);
ExportRegistrar r2("teardownResult", teardownResult);
ExportRegistrar r3("teardownJoin", teardownJoin);
ExportRegistrar r4("hostCall", hostCall);

} // namespace
} // namespace lynxnitro::desktop
