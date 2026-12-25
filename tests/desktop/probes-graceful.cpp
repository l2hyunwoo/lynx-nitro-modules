#include "addon.hpp"

#include <NitroModules/JSIConverter+Callback.hpp>
#include <NitroModules/JSIConverter+Promise.hpp>
#include <future>
#include <thread>

namespace lynxnitro::desktop {
namespace {
using namespace margelo::nitro;
using namespace facebook;

struct Result {
  std::vector<Promise<int>> held;
  std::vector<std::future<int>> waiters;
  int destroyed = 0, offThread = 0, afterRelease = 0, followups = 0;
};
// Keep baseline pending promises alive so destroying them cannot hide a dropped-task failure.
thread_local Result* result = nullptr;

struct Tracker {
  EnvHost& host;
  Result& out;
  std::thread::id owner = std::this_thread::get_id();
  jsi::String value;
  Tracker(EnvHost& h, Result& r) : host(h), out(r), value(jsi::String::createFromAscii(h.runtime(), "queued")) {}
  ~Tracker() {
    ++out.destroyed;
    out.offThread += owner != std::this_thread::get_id();
    out.afterRelease += host.released();
  }
};

napi_value gracefulStart(napi_env env, napi_callback_info info) {
  const auto site = string(env, args(env, info, 1)[0]);
  auto& host = *EnvHost::find(env);
  auto& rt = host.runtime();
  result = new Result();
  if (site == "empty-init") return undefined(env);
  if (site == "empty") {
    host.detachGracefully();
    host.detachGracefully();
    return undefined(env);
  }
  host.dispatcher()->setHold(true);
  if (site == "reentrant") host.dispatcher()->runAsync([&host] { host.detachGracefully(); });
  for (const auto* name : {"__gracefulOk", "__gracefulError"}) {
    auto cb = JSIConverter<Callback<int()>>::fromJSI(rt, rt.global().getProperty(rt, name));
    auto promise = cb.callAsync();
    result->held.push_back(promise);
    result->waiters.push_back(promise.await());
    rt.global().setProperty(rt, (std::string(name) + "Promise").c_str(), JSIConverter<Promise<int>>::toJSI(rt, promise));
  }
  auto tracker = std::make_shared<Tracker>(host, *result);
  host.dispatcher()->runAsync([tracker] {});
  tracker.reset();
  if (site == "reentrant") {
    host.dispatcher()->setHold(false);
  } else if (site == "other") {
    std::thread([&host] { host.detachGracefully(); }).join();
  } else {
    if (site == "mixed") host.shutdown();
    host.detachGracefully();
    host.detachGracefully();
  }
  return undefined(env);
}

napi_value gracefulFollowup(napi_env env, napi_callback_info) {
  auto& host = *EnvHost::find(env);
  if (host.released()) {
    napi_throw_error(env, nullptr, "runtime released before Promise reaction");
    return nullptr;
  }
  auto* out = result;
  host.dispatcher()->runAsync([out] { ++out->followups; });
  return undefined(env);
}

napi_value gracefulResult(napi_env env, napi_callback_info) {
  napi_value out;
  napi_create_object(env, &out);
  auto set = [&](const char* key, int value) { napi_set_named_property(env, out, key, number(env, value)); };
  int ready = 0;
  for (auto& f : result->waiters) ready += f.valid() && f.wait_for(std::chrono::seconds(0)) == std::future_status::ready;
  set("ready", ready);
  set("destroyed", result->destroyed);
  set("offThread", result->offThread);
  set("afterRelease", result->afterRelease);
  set("followups", result->followups);
  return out;
}

// The worker is a producer with a delayed completion; JS explicitly opens its gate.
struct Producer {
  std::promise<void> finish;
  std::thread worker;
  ~Producer() { if (worker.joinable()) worker.join(); }
};
thread_local std::unique_ptr<Producer> producer;
thread_local std::shared_ptr<HostDispatcher::Request> extraRequest;

napi_value requestStart(napi_env env, napi_callback_info) {
  auto& host = *EnvHost::find(env);
  try {
    auto lease = host.beginRequest();
    extraRequest = host.beginRequest();
    auto& rt = host.runtime();
    auto promise = Promise<int>::pending();
    result->held.push_back(promise);
    result->waiters.push_back(promise.await());
    auto jsPromise = JSIConverter<Promise<int>>::toJSI(rt, promise);
    rt.global().setProperty(rt, "__requestPromise", std::move(jsPromise));
    producer = std::make_unique<Producer>();
    auto ready = producer->finish.get_future();
    auto dispatcher = host.dispatcher();
    producer->worker = std::thread([lease = std::move(lease), promise, dispatcher, ready = std::move(ready)]() mutable {
      ready.wait();
      dispatcher->runAsync([promise] { promise.resolve(73); });
      lease.reset();
    });
  } catch (const std::exception& e) {
    napi_throw_error(env, nullptr, e.what());
    return nullptr;
  }
  return undefined(env);
}

napi_value requestFinish(napi_env env, napi_callback_info) {
  producer->finish.set_value();
  producer->worker.join();
  producer.reset();
  return undefined(env);
}
napi_value requestRelease(napi_env env, napi_callback_info) {
  extraRequest.reset();
  return undefined(env);
}
ExportRegistrar requestReleaseExport("requestRelease", requestRelease);
ExportRegistrar requestStartExport("requestStart", requestStart);
ExportRegistrar requestFinishExport("requestFinish", requestFinish);

ExportRegistrar r1("gracefulStart", gracefulStart);
ExportRegistrar r2("gracefulFollowup", gracefulFollowup);
ExportRegistrar r3("gracefulResult", gracefulResult);
} // namespace
} // namespace lynxnitro::desktop
