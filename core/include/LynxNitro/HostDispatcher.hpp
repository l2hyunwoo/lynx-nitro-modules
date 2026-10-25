#pragma once

#include <NitroModules/Dispatcher.hpp>
#include <node_api.h>

#include <deque>
#include <functional>
#include <future>
#include <memory>
#include <mutex>
#include <thread>

namespace lynxnitro {

// Where a detach starts (spec R4 (e)). A JS-thread caller must say whether it is inside a JS task.
enum class DetachSite { OtherThread, Lifecycle, InTask };

// Nitro Dispatcher for one napi_env: the core's own queue, pumped on the JS thread by a threadsafe function.
// Cancellation is decided by this queue, never by threadsafe-function abort/finalize (spec R16).
class HostDispatcher final : public margelo::nitro::Dispatcher {
 public:
  // `onRelease` runs on the JS thread after cancelled closures are destroyed (spec R4 (b3)).
  static std::shared_ptr<HostDispatcher> create(napi_env env, std::function<void()> onRelease);

  void runSync(std::function<void()>&& function) override;
  void runAsync(std::function<void()>&& function) override;
#ifdef NITRO_DISPATCHER_CANCELLABLE
  void runAsyncCancellable(std::function<void()>&& function, std::function<void()>&& onCancel) override;
#else
  // Without the vendored nitro-core patch nothing calls this; awaitables queued at close then stay pending.
  void runAsyncCancellable(std::function<void()>&& function, std::function<void()>&& onCancel);
#endif
  bool isOnDispatcher() override;

  // Close phase: rejects queued work and returns without waiting for the running task.
  // Release then runs now (Lifecycle) or on a later JS-thread turn (OtherThread, InTask).
  void close(DetachSite site);
  // Forced env end: no JS is possible, so waiters get errors and queued closures are leaked.
  void abandon();
  bool released();

  // Test hooks.
  size_t pending();
  void setHold(bool hold);

 private:
  struct Job {
    std::function<void()> run;
    std::function<void()> onCancel;
    std::shared_ptr<std::promise<void>> waiter;
  };
  explicit HostDispatcher(std::function<void()> onRelease);
  static void pump(napi_env env, napi_value, void* context, void*);
  void enqueue(Job&& job);
  void step();
  void release();
  void wake();
  // The parts of a cancelled job that run on the cancelling thread; the closure itself stays queued for release.
  struct Notice {
    std::function<void()> onCancel;
    std::shared_ptr<std::promise<void>> waiter;
  };
  static Notice takeNotice(Job& job);
  static void notify(std::vector<Notice>& notices) noexcept;

  std::mutex mutex_;
  std::deque<Job> queue_;
  std::vector<Job> cancelled_;
  bool closed_ = false;
  bool released_ = false;
  bool hold_ = false;
  napi_threadsafe_function tsfn_ = nullptr;
  std::thread::id js_ = std::this_thread::get_id();
  std::function<void()> onRelease_;
};

} // namespace lynxnitro
