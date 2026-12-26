// Native threads deliver Promise results and callbacks to JS while the environment shuts down, detaches or ends.
// Every awaitable must settle exactly once, whatever happens to the runtime in the meantime.
#include "addon.hpp"

#include <NitroModules/JSIConverter+Callback.hpp>
#include <NitroModules/JSIConverter+Promise.hpp>

#include <random>
#include <thread>

namespace lynxnitro::desktop {
namespace {
using namespace margelo::nitro;
using namespace facebook;

struct Call {
  std::atomic<int> resolved{0}, closed{0}, failed{0}; // closed: rejected because the dispatcher is closed or gone
};
// Leaked on purpose: listeners and threads outlive the env.
struct Round {
  explicit Round(size_t calls) : calls(calls) {}
  std::vector<Call> calls;
  std::vector<std::thread> threads;
};
std::atomic<Round*> current{nullptr};

void watch(const Promise<double>& promise, Call& call) {
  promise.addOnResolvedListener([&call](const double&) { ++call.resolved; });
  promise.addOnRejectedListener([&call](const std::exception_ptr& error) {
    try {
      std::rethrow_exception(error);
    } catch (const std::exception& e) {
      const std::string_view what = e.what();
      ++(what == "DispatcherClosed" || what.ends_with("has already been destroyed!") ? call.closed : call.failed);
    }
  });
}

// deliveryStart(threads, perThread, seed): uses the global function __deliver(id) and fills the global array __deliveries
// with one Promise per id, which resolves with the id if it is even and rejects if it is odd.
napi_value deliveryStart(napi_env env, napi_callback_info info) {
  uint32_t options[3];
  auto values = args(env, info, 3);
  for (int i = 0; i < 3; ++i) check(napi_get_value_uint32(env, values[i], &options[i]), "number");
  const auto [threads, perThread, seed] = options;
  auto& host = *EnvHost::find(env);
  auto& rt = host.runtime();
  auto* round = new Round(threads * perThread);
  current = round;
  auto deliver = JSIConverter<Callback<double(double)>>::fromJSI(rt, rt.global().getProperty(rt, "__deliver"));
  auto notify = JSIConverter<Callback<void(double)>>::fromJSI(rt, rt.global().getProperty(rt, "__notify"));
  jsi::Array promises(rt, threads * perThread);
  for (uint32_t t = 0; t < threads; ++t) {
    std::vector<Promise<double>> results;
    for (uint32_t i = 0; i < perThread; ++i) {
      results.push_back(Promise<double>::pending());
      promises.setValueAtIndex(rt, t * perThread + i, JSIConverter<Promise<double>>::toJSI(rt, results.back()));
    }
    round->threads.emplace_back([=, lease = host.beginRequest(), results = std::move(results), rng = std::mt19937(seed + t)]() mutable {
      for (uint32_t i = 0; i < perThread; ++i) {
        const uint32_t id = t * perThread + i;
        if (rng() % 2) std::this_thread::sleep_for(std::chrono::microseconds(rng() % 1000));
        watch(deliver.callAsync(id), round->calls[id]);
        notify.callAndForget(id);
        if (id % 2) results[i].reject(std::make_exception_ptr(std::runtime_error("odd")));
        else results[i].resolve(double(id));
      }
      // The lease ends after the last submission and after the JSI references of this thread are gone.
      results.clear();
      { auto dropped = std::move(deliver); }
      { auto dropped = std::move(notify); }
      lease.reset();
    });
  }
  rt.global().setProperty(rt, "__deliveries", std::move(promises));
  return undefined(env);
}

// deliveryDetachLifecycle(): detaches from a host event with no JS on the stack, as Lynx's onRuntimeDetach does.
napi_value deliveryDetachLifecycle(napi_env env, napi_callback_info) {
  static thread_local napi_async_work work;
  napi_value name;
  check(napi_create_string_utf8(env, "detach", NAPI_AUTO_LENGTH, &name), "napi_create_string_utf8");
  auto complete = [](napi_env env, napi_status, void*) {
    EnvHost::find(env)->detach(DetachSite::Lifecycle);
    napi_delete_async_work(env, work);
  };
  check(napi_create_async_work(env, nullptr, name, [](napi_env, void*) {}, complete, nullptr, &work), "napi_create_async_work");
  check(napi_queue_async_work(env, work), "napi_queue_async_work");
  return undefined(env);
}

// deliveryResult(): waits for the native threads of the last round. Any env of the process may call it.
napi_value deliveryResult(napi_env env, napi_callback_info) {
  auto* round = current.exchange(nullptr);
  for (auto& thread : round->threads) thread.join();
  napi_value out;
  check(napi_create_array(env, &out), "napi_create_array");
  for (size_t i = 0; i < round->calls.size(); ++i) {
    auto& call = round->calls[i];
    const int settled = call.resolved + call.closed + call.failed;
    const char* text = settled == 0 ? "pending" : settled > 1 ? "settled twice" : call.resolved ? "resolved" : call.closed ? "closed" : "failed";
    napi_value value;
    check(napi_create_string_utf8(env, text, NAPI_AUTO_LENGTH, &value), "napi_create_string_utf8");
    check(napi_set_element(env, out, i, value), "napi_set_element");
  }
  return out;
}

ExportRegistrar r1("deliveryStart", deliveryStart);
ExportRegistrar r2("deliveryDetachLifecycle", deliveryDetachLifecycle);
ExportRegistrar r3("deliveryResult", deliveryResult);
} // namespace
} // namespace lynxnitro::desktop
