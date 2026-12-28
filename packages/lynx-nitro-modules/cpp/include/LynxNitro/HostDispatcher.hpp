#pragma once

#include <LynxNitro/MicrotaskCheckpoint.hpp>
#include <NitroModules/Dispatcher.hpp>
#include <node_api.h>

#include <deque>
#include <functional>
#include <future>
#include <memory>
#include <mutex>
#include <thread>

namespace lynxnitro {

// Where a detach starts. A JS-thread caller must say whether it is inside a JS task.
enum class DetachSite { OtherThread, Lifecycle, InTask };

// Runs `turn` once on the JS thread, later and in a turn of its own. Any thread calls it, and a call can still arrive
// just after the env ended, so the poster must own or outlive everything it uses. After the env ended, a turn may run on
// any thread or be dropped.
using TaskPoster = std::function<void(std::function<void()> turn)>;

// Nitro Dispatcher for one napi_env: the core's own queue, pumped on the JS thread by a threadsafe function or a
// TaskPoster.
// Cancellation is decided by this queue, never by threadsafe-function abort/finalize.
class HostDispatcher final : public margelo::nitro::Dispatcher, public std::enable_shared_from_this<HostDispatcher> {
 public:
  // `onRelease` runs on the JS thread after cancelled closures are destroyed.
  static std::shared_ptr<HostDispatcher> create(napi_env env, std::function<void()> onRelease);
  // For an env whose host never runs threadsafe functions, such as Lynx's main-thread env.
  static std::shared_ptr<HostDispatcher> create(napi_env env, std::function<void()> onRelease, TaskPoster post);

  // A producer keeps this lease until it has queued its final completion and dropped its JSI captures.
  class Request {
    struct Key {};
   public:
    Request(Key, std::shared_ptr<HostDispatcher> owner) : owner_(std::move(owner)) {}
    ~Request();
    Request(const Request&) = delete;
    Request& operator=(const Request&) = delete;
   private:
    friend class HostDispatcher;
    std::shared_ptr<HostDispatcher> owner_;
  };
  std::shared_ptr<Request> beginRequest();

  void runSync(std::function<void()>&& function) override;
  void runAsync(std::function<void()>&& function) override;
#ifdef NITRO_DISPATCHER_CANCELLABLE
  void runAsyncCancellable(std::function<void()>&& function, std::function<void()>&& onCancel) override;
#else
  // Without the vendored nitro-core patch nothing calls this; awaitables queued at close then stay pending.
  void runAsyncCancellable(std::function<void()>&& function, std::function<void()>&& onCancel);
#endif
  bool isOnDispatcher() override;
  // Nitro calls this after a synchronous callback, also while its error unwinds.
  void leaveJS(facebook::jsi::Runtime& runtime) noexcept override;

  // Close phase: rejects queued work and returns without waiting for the running task.
  // Release then runs now (Lifecycle, also when already closed) or on a later JS-thread turn (OtherThread, InTask).
  void close(DetachSite site);
  // Producers must be quiescent; queued calls and their immediate reactions finish before release.
  void drain();
  // Forced env end: no JS is possible, so waiters get errors and queued closures are leaked.
  void abandon();
  bool released();

  // Test hooks.
  size_t pending();
  void setHold(bool hold);

 private:
  friend class EnvHost;
  // Closes admission immediately; invokes onQuiescent on the JS thread after all leases end.
  void stopRequests(std::function<void()> onQuiescent);
  struct Job {
    std::function<void()> run;
    std::function<void()> onCancel;
    std::shared_ptr<std::promise<void>> waiter;
  };
  HostDispatcher(napi_env env, std::function<void()> onRelease, TaskPoster post);
  static void pump(napi_env env, napi_value, void* context, void*);
  void postedTurn();
  void turn();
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
  size_t requests_ = 0;
  bool acceptingRequests_ = true;
  std::function<void()> onQuiescent_;
  bool closed_ = false;
  bool draining_ = false;
  bool released_ = false;    // no more wakes; set before onRelease_ runs
  bool runtimeGone_ = false; // set after onRelease_ returned, or when the env ended without release
  bool hold_ = false;
  const napi_env env_;
  const TaskPoster post_;
  napi_threadsafe_function tsfn_ = nullptr; // null with a TaskPoster
  MicrotaskCheckpoint microtasks_;
  std::thread::id js_ = std::this_thread::get_id();
  std::function<void()> onRelease_;
};

} // namespace lynxnitro
