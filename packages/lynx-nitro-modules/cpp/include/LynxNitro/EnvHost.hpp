#pragma once

#include <LynxNitro/HostDispatcher.hpp>

#include <ApiLoaders/JSRuntimeApi.h>
#include <jsi/jsi.h>
#include <node_api.h>

#include <atomic>
#include <chrono>
#include <memory>

namespace lynxnitro {

using Clock = std::chrono::steady_clock;

// Process-wide counters. Hosts are freed at env cleanup, so tests read these afterwards.
struct HostCounters {
  std::atomic<int> attaches{0};
  std::atomic<int> releases{0};
  // Envs that ended without detach; their JSI wrappers were deliberately not destroyed.
  std::atomic<int> leaks{0};
  std::atomic<int> cleanups{0};
  // Core paths that touch JSI (runtime release, running or destroying queued work) entered inside a cleanup hook.
  std::atomic<int> jsiEntriesInCleanup{0};
};
// True while an env cleanup hook of this thread runs.
bool inCleanupHook();
HostCounters& counters();

// Owns the Nitro state of one napi_env: JSI runtime, Dispatcher and runtime data.
class EnvHost {
 public:
  // Installs Nitro on the first attach of `env` and returns the existing host afterwards, even if it is released.
  // `resolver` resolves Node-API functions for this env and must outlive the env.
  static EnvHost& attach(napi_env env, Microsoft::NodeApiJsi::IFuncResolver& resolver);
  // The same, but work for the JS thread goes through `post`. Use it when the host of `env` never runs threadsafe functions.
  static EnvHost& attach(napi_env env, Microsoft::NodeApiJsi::IFuncResolver& resolver, TaskPoster post);
  static EnvHost* find(napi_env env);

  // Starts the two-phase detach once. From another thread the site is OtherThread.
  // Later calls do nothing, except that a Lifecycle detach returns with the runtime released, unless the release itself
  // calls it. The env can end right after it, so it cancels what an unfinished detach still waits for. Runtimes that
  // share an env may each call it.
  // A detach on another thread must return before the env ends, because the env owns this host.
  // Cancels queued work and does not wait for leases, so it is not a timeout fallback for shutdown().
  void detach(DetachSite site);

  // Acquire before starting external work, timers included; keep the lease through its last dispatcher submission.
  // Copies share one lease. Throws std::runtime_error("HostClosing") once shutdown has started, before any runtime access.
  std::shared_ptr<HostDispatcher::Request> beginRequest() { return dispatcher_->beginRequest(); }
  // Stops new requests, asynchronously waits for admitted producers, then detaches on the JS thread.
  // The env must remain alive until released(); never block the JS thread waiting for a lease.
  // There is no time limit: a producer that never drops its lease prevents the release.
  void shutdown();

  // Stop external producers first. Runs queued work rather than cancelling it; no timeout guarantee.
  // Delayed async completions must be awaited before calling this method.
  void detachGracefully();

  facebook::jsi::Runtime& runtime() { return *runtime_; }
  // Read on the JS thread only.
  bool released() const { return released_; }
  const std::shared_ptr<HostDispatcher>& dispatcher() const { return dispatcher_; }

  // Release timestamps for teardown tests.
  Clock::time_point detachStartedAt, dataClearedAt, runtimeDestroyedAt;

 private:
  EnvHost(napi_env env, Microsoft::NodeApiJsi::IFuncResolver& resolver, TaskPoster post);
  void releaseRuntime();
  static void onEnvCleanup(void* data);

  napi_env env_;
  // Outlives the runtime: node-api-jsi callbacks read the table before checking the lifetime token.
  std::unique_ptr<Microsoft::NodeApiJsi::JSRuntimeApi> api_;
  std::unique_ptr<facebook::jsi::Runtime> plain_;
  std::unique_ptr<facebook::jsi::Runtime> runtime_;
  std::shared_ptr<HostDispatcher> dispatcher_;
  std::atomic<bool> detached_{false};
  bool released_ = false;
};

} // namespace lynxnitro
