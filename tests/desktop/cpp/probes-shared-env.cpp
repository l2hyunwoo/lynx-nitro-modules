// Runtimes that share an env each report attach and detach for it, as Lynx does for a shared LynxGroup.
#include "addon.hpp"

#include <NitroModules/Promise.hpp>

#include <atomic>
#include <thread>
#include <utility>

namespace lynxnitro::desktop {
namespace {

// attachAgain(): one more attach of an env that already has a host. Returns whether it got the same host.
napi_value attachAgain(napi_env env, napi_callback_info) {
  auto* before = EnvHost::find(env);
  auto& host = EnvHost::attach(env, resolver());
  return number(env, &host == before);
}

struct DetachRun {
  napi_threadsafe_function tsfn = nullptr;
  int times = 0;
  std::string pending;
  bool queuedJobCancelled = false;
  std::vector<std::pair<bool, int>> steps; // released, process-wide releases: read right after each detach returned
};
thread_local DetachRun detachRun;

// A detach on another thread that is still notifying a cancel listener.
struct Notifying {
  std::atomic<bool> entered{false}, finish{false};
  std::thread thread;
} notifying;

void runDetaches(napi_env env, napi_value, void*, void*) {
  if (!env) return;
  auto* host = EnvHost::find(env);
  if (detachRun.pending == "notifying") {
    host->dispatcher()->setHold(true);
    host->dispatcher()->runAsyncCancellable([] {}, [] {
      notifying.entered = true;
      while (!notifying.finish) std::this_thread::yield();
    });
    notifying.thread = std::thread([host] { host->detach(DetachSite::OtherThread); });
    while (!notifying.entered) std::this_thread::yield();
  } else if (!detachRun.pending.empty()) {
    // The JS thread stays in this turn, so the detach started here cannot finish before the lifecycle ones.
    host->dispatcher()->setHold(true);
    auto promise = host->dispatcher()->runAsyncAwaitable([] { return 1; });
    promise.addOnRejectedListener([](const std::exception_ptr&) { detachRun.queuedJobCancelled = true; });
    if (detachRun.pending == "in-task") {
      host->detach(DetachSite::InTask);
    } else {
      host->detachGracefully();
    }
  }
  for (int i = 0; i < detachRun.times; i++) {
    host = EnvHost::find(env);
    host->detach(DetachSite::Lifecycle);
    detachRun.steps.emplace_back(host->released(), counters().releases);
  }
  napi_release_threadsafe_function(detachRun.tsfn, napi_tsfn_release);
}

// lifecycleDetach(times, pending): on a later turn with no JS on the stack, detaches the env `times` times in a row.
// `pending` ("", "in-task", "graceful" or "notifying") first starts that detach with one job queued.
napi_value lifecycleDetach(napi_env env, napi_callback_info info) {
  auto values = args(env, info, 2);
  double times = 0;
  check(napi_get_value_double(env, values[0], &times), "times");
  detachRun.times = static_cast<int>(times);
  detachRun.pending = string(env, values[1]);
  napi_value name;
  check(napi_create_string_utf8(env, "shared-env", NAPI_AUTO_LENGTH, &name), "name");
  check(napi_create_threadsafe_function(env, nullptr, nullptr, name, 0, 1, nullptr, nullptr, nullptr, runDetaches, &detachRun.tsfn), "tsfn");
  check(napi_call_threadsafe_function(detachRun.tsfn, nullptr, napi_tsfn_nonblocking), "call");
  return undefined(env);
}

napi_value detachResult(napi_env env, napi_callback_info) {
  napi_value out, steps;
  napi_create_object(env, &out);
  napi_create_array(env, &steps);
  for (uint32_t i = 0; i < detachRun.steps.size(); i++) {
    napi_value item;
    napi_create_object(env, &item);
    napi_set_named_property(env, item, "released", number(env, detachRun.steps[i].first));
    napi_set_named_property(env, item, "releases", number(env, detachRun.steps[i].second));
    napi_set_element(env, steps, i, item);
  }
  napi_set_named_property(env, out, "steps", steps);
  napi_set_named_property(env, out, "queuedJobCancelled", number(env, detachRun.queuedJobCancelled));
  return out;
}

// finishNotifying(): lets the other thread's detach go on, and waits until it returned.
napi_value finishNotifying(napi_env env, napi_callback_info) {
  notifying.finish = true;
  notifying.thread.join();
  return undefined(env);
}

ExportRegistrar r1("attachAgain", attachAgain);
ExportRegistrar r2("lifecycleDetach", lifecycleDetach);
ExportRegistrar r3("detachResult", detachResult);
ExportRegistrar r4("finishNotifying", finishNotifying);

} // namespace
} // namespace lynxnitro::desktop
