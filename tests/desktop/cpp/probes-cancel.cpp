// Awaitables cancelled by detach must reject with DispatcherClosed within 1 s,
// while their JSI-holding closures die on the JS thread after the running task.
#include "addon.hpp"

#include <NitroModules/JSIConverter+Promise.hpp>
#include <NitroModules/Promise.hpp>

#include <thread>

namespace lynxnitro::desktop {
namespace {

using namespace std::chrono_literals;
using margelo::nitro::Promise;
using namespace facebook;

struct Result {
  std::mutex mutex;
  std::atomic<bool> done{false};
  std::atomic<double> t0{0}, detachReturned{0}, jobStarted{0}, jobEnded{0};
  std::vector<std::pair<std::string, double>> rejects; // (label, steady ms)
  std::string rejectMessage;
  int resolves = 0, trackersDestroyed = 0, trackersOffJs = 0, trackersAfterRelease = 0;
  double lastTrackerDestroyed = 0;
  std::atomic<bool> syncResult{false};
  // The native side keeps every awaitable it created, so only a cancel notice can settle them.
  std::vector<Promise<int>> held;
};
Result* result = nullptr;
std::vector<std::thread> threads;

double nowMs() {
  return millis(Clock::now());
}

// A queued closure owns this JSI value; its destructor checks the thread and that the runtime still lives.
struct Tracker {
  jsi::String value;
  std::thread::id js = std::this_thread::get_id();
  EnvHost* host;
  Result* out = result;
  Tracker(EnvHost& owner) : value(jsi::String::createFromAscii(owner.runtime(), "queued resource")), host(&owner) {}
  ~Tracker() {
    std::lock_guard lock(out->mutex);
    out->trackersDestroyed++;
    if (std::this_thread::get_id() != js) out->trackersOffJs++;
    if (host->released()) out->trackersAfterRelease++;
    out->lastTrackerDestroyed = nowMs();
  }
};

void watch(const Promise<int>& promise, std::string label) {
  Result* out = result;
  {
    std::lock_guard lock(out->mutex);
    out->held.push_back(promise);
  }
  promise.addOnResolvedListener([out](const int&) {
    std::lock_guard lock(out->mutex);
    out->resolves++;
  });
  promise.addOnRejectedListener([out, label](const std::exception_ptr& error) {
    auto at = nowMs();
    std::string message;
    try {
      std::rethrow_exception(error);
    } catch (const std::exception& e) {
      message = e.what();
    }
    std::lock_guard lock(out->mutex);
    out->rejects.emplace_back(label, at);
    out->rejectMessage = message;
  });
}

void waitPending(HostDispatcher& dispatcher, size_t count) {
  while (dispatcher.pending() < count) std::this_thread::yield();
}

void detachFrom(EnvHost& host) {
  result->t0 = nowMs();
  host.detach(DetachSite::OtherThread); // called off the JS thread, so it is the other-thread case
  result->detachReturned = nowMs();
}

// cancelStart(name): "queued", "after-close", "combined".
napi_value cancelStart(napi_env env, napi_callback_info info) {
  auto name = string(env, args(env, info, 1)[0]);
  for (auto& thread : threads) thread.join();
  threads.clear();
  result = new Result(); // previous results stay alive: their held promises may still settle
  auto& host = *EnvHost::find(env);
  auto dispatcher = host.dispatcher();

  if (name == "queued") {
    dispatcher->setHold(true); // the JS thread does not start queued work, as if it were busy
    auto tracker = std::make_shared<Tracker>(host);
    threads.emplace_back([&host, dispatcher, tracker]() mutable {
      watch(dispatcher->runAsyncAwaitable([tracker]() { return 1; }), "queued");
      tracker.reset();
      waitPending(*dispatcher, 1);
      detachFrom(host);
      result->done = true;
    });
  } else if (name == "after-close") {
    auto tracker = std::make_shared<Tracker>(host);
    // The closure must hold the last reference, so that its death is the one the tracker records.
    threads.emplace_back([&host, dispatcher, tracker = std::move(tracker)]() mutable {
      detachFrom(host);
      watch(dispatcher->runAsyncAwaitable([tracker = std::move(tracker)]() { return 1; }), "after-close");
      result->done = true;
    });
    // Keep the JS thread here until the work is submitted. Otherwise it could release the runtime first, and then
    // the closure is allowed to die on the submitting thread.
    threads.back().join();
    threads.pop_back();
  } else if (name == "combined") {
    // W0's 2 s runSync task is queued first and will be running when detach starts.
    threads.emplace_back([dispatcher] {
      dispatcher->runSync([] {
        result->jobStarted = nowMs();
        std::this_thread::sleep_for(2s);
        result->jobEnded = nowMs();
      });
      result->syncResult = true;
    });
    waitPending(*dispatcher, 1);
    // A: queued behind W0 and handed to JS, so JS can observe its own reaction separately.
    auto trackerA = std::make_shared<Tracker>(host);
    auto a = dispatcher->runAsyncAwaitable([trackerA]() { return 1; });
    trackerA.reset();
    watch(a, "js-held");
    auto& runtime = host.runtime();
    runtime.global().setProperty(runtime, "__cancelJsPromise", margelo::nitro::JSIConverter<Promise<int>>::toJSI(runtime, a));
    auto trackerB = std::make_shared<Tracker>(host);
    threads.emplace_back([&host, dispatcher, trackerB]() mutable {
      while (result->jobStarted == 0) std::this_thread::yield();
      // B: created and held by a native thread while the JS thread runs W0.
      watch(dispatcher->runAsyncAwaitable([trackerB]() { return 2; }), "native-held");
      trackerB.reset();
      waitPending(*dispatcher, 2);
      detachFrom(host);
      result->done = true;
    });
  } else {
    throw std::invalid_argument("unknown cancel case: " + name);
  }
  return undefined(env);
}

napi_value cancelResult(napi_env env, napi_callback_info) {
  if (!result || !result->done) return undefined(env);
  std::lock_guard lock(result->mutex);
  napi_value out, rejects;
  napi_create_object(env, &out);
  auto set = [&](const char* key, double value) { napi_set_named_property(env, out, key, number(env, value)); };
  set("t0", result->t0);
  set("detachReturned", result->detachReturned);
  set("jobStarted", result->jobStarted);
  set("jobEnded", result->jobEnded);
  set("resolves", result->resolves);
  set("trackersDestroyed", result->trackersDestroyed);
  set("trackersOffJs", result->trackersOffJs);
  set("trackersAfterRelease", result->trackersAfterRelease);
  set("lastTrackerDestroyed", result->lastTrackerDestroyed);
  set("syncResult", result->syncResult);
  napi_create_object(env, &rejects);
  for (const auto& [label, at] : result->rejects) napi_set_named_property(env, rejects, label.c_str(), number(env, at));
  napi_set_named_property(env, out, "rejects", rejects);
  napi_value message;
  napi_create_string_utf8(env, result->rejectMessage.c_str(), NAPI_AUTO_LENGTH, &message);
  napi_set_named_property(env, out, "rejectMessage", message);
  return out;
}

napi_value cancelJoin(napi_env env, napi_callback_info) {
  for (auto& thread : threads) thread.join();
  threads.clear();
  return undefined(env);
}

ExportRegistrar r1("cancelStart", cancelStart);
ExportRegistrar r3("cancelJoin", cancelJoin);
ExportRegistrar r2("cancelResult", cancelResult);

} // namespace
} // namespace lynxnitro::desktop
