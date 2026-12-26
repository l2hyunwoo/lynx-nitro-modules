#include <LynxNitro/EnvHost.hpp>
#include <LynxNitro/HostDispatcher.hpp>

#include <cstdio>
#include <exception>
#include <stdexcept>
#include <utility>

namespace lynxnitro {

namespace {
std::exception_ptr closedError() {
  return std::make_exception_ptr(std::runtime_error("DispatcherClosed"));
}
} // namespace

HostDispatcher::HostDispatcher(napi_env env, std::function<void()> onRelease, TaskPoster post)
    : env_(env), post_(std::move(post)), microtasks_(env), onRelease_(std::move(onRelease)) {}

std::shared_ptr<HostDispatcher> HostDispatcher::create(napi_env env, std::function<void()> onRelease, TaskPoster post) {
  if (!post) return create(env, std::move(onRelease));
  return std::shared_ptr<HostDispatcher>(new HostDispatcher(env, std::move(onRelease), std::move(post)));
}

std::shared_ptr<HostDispatcher> HostDispatcher::create(napi_env env, std::function<void()> onRelease) {
  std::shared_ptr<HostDispatcher> self(new HostDispatcher(env, std::move(onRelease), nullptr));
  napi_value name;
  if (napi_create_string_utf8(env, "lynx-nitro-dispatcher", NAPI_AUTO_LENGTH, &name) != napi_ok) {
    throw std::runtime_error("napi_create_string_utf8 failed");
  }
  // The threadsafe function owns a reference so late pump calls never see a freed dispatcher.
  auto* keepAlive = new std::shared_ptr<HostDispatcher>(self);
  auto finalize = [](napi_env, void* data, void*) { delete static_cast<std::shared_ptr<HostDispatcher>*>(data); };
  if (napi_create_threadsafe_function(env, nullptr, nullptr, name, 0, 1, keepAlive, finalize, keepAlive, &HostDispatcher::pump,
                                      &self->tsfn_) != napi_ok) {
    delete keepAlive;
    throw std::runtime_error("napi_create_threadsafe_function failed");
  }
  return self;
}

std::shared_ptr<HostDispatcher::Request> HostDispatcher::beginRequest() {
  std::lock_guard lock(mutex_);
  if (!acceptingRequests_ || closed_ || draining_) throw std::runtime_error("HostClosing");
  auto request = std::make_shared<Request>(Request::Key{}, shared_from_this());
  ++requests_;
  return request;
}

HostDispatcher::Request::~Request() {
  {
    std::lock_guard lock(owner_->mutex_);
    --owner_->requests_;
  }
  owner_->wake();
}

void HostDispatcher::stopRequests(std::function<void()> onQuiescent) {
  {
    std::lock_guard lock(mutex_);
    if (!acceptingRequests_ || closed_ || draining_) return;
    acceptingRequests_ = false;
    onQuiescent_ = std::move(onQuiescent);
  }
  wake();
}

bool HostDispatcher::isOnDispatcher() {
  return std::this_thread::get_id() == js_;
}

void HostDispatcher::leaveJS(facebook::jsi::Runtime&) noexcept {
  // A callback that returned already ran its microtasks, so only a throwing one pays for the extra call.
  if (std::uncaught_exceptions() > 0) microtasks_.run();
}

void HostDispatcher::runAsync(std::function<void()>&& function) {
  Job job{std::move(function), nullptr, nullptr};
  function = nullptr; // see enqueue
  enqueue(std::move(job));
}

void HostDispatcher::runAsyncCancellable(std::function<void()>&& function, std::function<void()>&& onCancel) {
  Job job{std::move(function), std::move(onCancel), nullptr};
  function = nullptr; // see enqueue
  onCancel = nullptr;
  enqueue(std::move(job));
}

void HostDispatcher::runSync(std::function<void()>&& function) {
  if (isOnDispatcher()) {
    {
      std::lock_guard lock(mutex_);
      if (closed_) throw std::runtime_error("DispatcherClosed");
    }
    function();
    return;
  }
  auto waiter = std::make_shared<std::promise<void>>();
  auto future = waiter->get_future();
  {
    std::lock_guard lock(mutex_);
    if (closed_) throw std::runtime_error("DispatcherClosed");
    queue_.push_back({std::move(function), nullptr, waiter});
    function = nullptr; // see enqueue
  }
  wake();
  future.get();
}

void HostDispatcher::enqueue(Job&& job) {
  std::vector<Notice> notices;
  {
    std::lock_guard lock(mutex_);
    // Moving a std::function can copy a small closure. Clear the source before the JS thread can take the job, or the
    // last copy of a capture may die on this thread.
    if (!closed_) {
      queue_.push_back(std::move(job));
      job = {};
    } else {
      // Never run work submitted after close. Until the runtime is gone its closure waits to die on the JS thread;
      // after that its Nitro references are already invalidated, so it may die here.
      notices.push_back(takeNotice(job));
      if (!runtimeGone_) {
        cancelled_.push_back(std::move(job));
        job = {};
      }
    }
  }
  if (notices.empty()) {
    wake();
  } else {
    notify(notices);
  }
}

HostDispatcher::Notice HostDispatcher::takeNotice(Job& job) {
  Notice notice{std::move(job.onCancel), std::move(job.waiter)};
  job.onCancel = nullptr;
  job.waiter = nullptr;
  return notice;
}

void HostDispatcher::notify(std::vector<Notice>& notices) noexcept {
  for (auto& notice : notices) {
    if (notice.waiter) {
      try {
        notice.waiter->set_exception(closedError());
      } catch (...) {
      }
    }
    if (notice.onCancel) {
      // Each listener is isolated so one failure does not skip the remaining notifications.
      try {
        notice.onCancel();
      } catch (const std::exception& error) {
        std::fprintf(stderr, "[lynx-nitro] cancel listener threw: %s\n", error.what());
      } catch (...) {
        std::fprintf(stderr, "[lynx-nitro] cancel listener threw\n");
      }
    }
  }
}

void HostDispatcher::close(DetachSite site) {
  // A lifecycle detach can finish and the env can end while this call still notifies on another thread.
  auto self = shared_from_this();
  std::vector<Notice> notices;
  {
    std::lock_guard lock(mutex_);
    if (closed_ && site != DetachSite::Lifecycle) return;
    closed_ = true;
    // Closures move to cancelled_ under the same lock, so a release racing with this close still destroys them.
    for (auto& job : queue_) {
      notices.push_back(takeNotice(job));
      cancelled_.push_back(std::move(job));
    }
    queue_.clear();
  }
  // Notify outside the lock: reject listeners may re-enter this dispatcher.
  notify(notices);
  if (site == DetachSite::Lifecycle) {
    if (!isOnDispatcher()) throw std::logic_error("lifecycle detach must run on the JS thread");
    release();
  } else {
    // The release notice bypasses the closed user queue and runs after the current JS task and its microtasks.
    wake();
  }
}

void HostDispatcher::abandon() {
  std::vector<Notice> notices;
  if (released()) return;
  auto* leaked = new std::vector<Job>(); // the runtime is gone, so JSI values in these closures cannot die safely
  {
    std::lock_guard lock(mutex_);
    closed_ = true;
    released_ = true;
    runtimeGone_ = true;
    for (auto& job : queue_) leaked->push_back(std::move(job));
    for (auto& job : cancelled_) leaked->push_back(std::move(job));
    queue_.clear();
    cancelled_.clear();
    for (auto& job : *leaked) notices.push_back(takeNotice(job));
  }
  notify(notices);
}

void HostDispatcher::drain() {
  {
    std::lock_guard lock(mutex_);
    if (closed_ || draining_) return;
    draining_ = true;
  }
  wake();
}

bool HostDispatcher::released() {
  std::lock_guard lock(mutex_);
  return released_;
}

size_t HostDispatcher::pending() {
  std::lock_guard lock(mutex_);
  return queue_.size();
}

void HostDispatcher::setHold(bool hold) {
  {
    std::lock_guard lock(mutex_);
    hold_ = hold;
  }
  if (!hold) wake();
}

void HostDispatcher::wake() {
  if (post_) {
    // A turn owns the dispatcher, so it may run after the env and its EnvHost ended.
    if (!released()) post_([self = shared_from_this()] { self->postedTurn(); });
    return;
  }
  // release() sets released_ under this lock before it releases the threadsafe function, so no call can reach a
  // released one. A pump queued earlier may run release() before close() gets here.
  std::lock_guard lock(mutex_);
  if (!released_) napi_call_threadsafe_function(tsfn_, nullptr, napi_tsfn_nonblocking);
}

void HostDispatcher::postedTurn() {
  napi_handle_scope scope;
  if (released()) return; // the env may be gone
  if (napi_open_handle_scope(env_, &scope) != napi_ok) {
    abandon();
    return;
  }
  turn();
  napi_close_handle_scope(env_, scope);
}

void HostDispatcher::pump(napi_env env, napi_value, void* context, void*) {
  if (env == nullptr) return; // threadsafe function torn down with its env
  (*static_cast<std::shared_ptr<HostDispatcher>*>(context))->turn();
}

void HostDispatcher::turn() {
  // A terminating env (e.g. worker.terminate()) still drains threadsafe functions before its cleanup hooks, but
  // can no longer enter JS. napi_strict_equals runs no JS yet fails then, so queued work is abandoned.
  napi_value undefinedValue;
  bool same = false;
  if (napi_get_undefined(env_, &undefinedValue) != napi_ok || napi_strict_equals(env_, undefinedValue, undefinedValue, &same) != napi_ok) {
    abandon();
    return;
  }
  step();
}

// One job per turn, so Node runs its microtask checkpoint between jobs.
void HostDispatcher::step() {
  Job job;
  std::function<void()> onQuiescent;
  {
    std::lock_guard lock(mutex_);
    if (released_) return;
    if (!closed_ && onQuiescent_ && requests_ == 0) {
      onQuiescent = std::exchange(onQuiescent_, {});
    }
    if (!onQuiescent && !closed_ && !draining_ && (hold_ || queue_.empty())) return;
    if (!onQuiescent && !closed_ && !queue_.empty()) {
      job = std::move(queue_.front());
      queue_.pop_front();
    } else if (!onQuiescent && draining_) {
      closed_ = true;
    }
  }
  if (onQuiescent) {
    onQuiescent();
    return;
  }
  if (inCleanupHook()) ++counters().jsiEntriesInCleanup;
  if (!job.run) {
    release();
    return;
  }
  try {
    job.run();
    if (job.waiter) job.waiter->set_value();
  } catch (...) {
    if (job.waiter) {
      job.waiter->set_exception(std::current_exception());
    } else {
      try {
        throw;
      } catch (const std::exception& error) {
        std::fprintf(stderr, "[lynx-nitro] async task threw: %s\n", error.what());
      } catch (...) {
        std::fprintf(stderr, "[lynx-nitro] async task threw\n");
      }
    }
  }
  // Nitro reports a callback error inside the job, so the job cannot tell whether a callback threw.
  microtasks_.run();
  // A later pump observes the queue after this job's JS microtask checkpoint.
  bool draining;
  {
    std::lock_guard lock(mutex_);
    draining = draining_;
  }
  if (draining) wake();
}

void HostDispatcher::release() {
  std::vector<Job> garbage;
  {
    std::lock_guard lock(mutex_);
    if (released_) return;
    released_ = true;
    garbage.swap(cancelled_);
    if (inCleanupHook()) ++counters().jsiEntriesInCleanup;
  }
  garbage.clear(); // JSI values die on the JS thread while the runtime is alive.
  onRelease_();
  {
    std::lock_guard lock(mutex_);
    runtimeGone_ = true;
    garbage.swap(cancelled_);
  }
  garbage.clear(); // Submitted during onRelease_(), so no other thread may destroy them.
  microtasks_.dispose();
  if (tsfn_) napi_release_threadsafe_function(tsfn_, napi_tsfn_release);
}

} // namespace lynxnitro
