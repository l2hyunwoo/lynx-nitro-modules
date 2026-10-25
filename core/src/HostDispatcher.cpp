#include <LynxNitro/HostDispatcher.hpp>

#include <cstdio>
#include <stdexcept>

namespace lynxnitro {

namespace {
std::exception_ptr closedError() {
  return std::make_exception_ptr(std::runtime_error("DispatcherClosed"));
}
} // namespace

HostDispatcher::HostDispatcher(std::function<void()> onRelease) : onRelease_(std::move(onRelease)) {}

std::shared_ptr<HostDispatcher> HostDispatcher::create(napi_env env, std::function<void()> onRelease) {
  std::shared_ptr<HostDispatcher> self(new HostDispatcher(std::move(onRelease)));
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

bool HostDispatcher::isOnDispatcher() {
  return std::this_thread::get_id() == js_;
}

void HostDispatcher::runAsync(std::function<void()>&& function) {
  enqueue({std::move(function), nullptr, nullptr});
}

void HostDispatcher::runAsyncCancellable(std::function<void()>&& function, std::function<void()>&& onCancel) {
  enqueue({std::move(function), std::move(onCancel), nullptr});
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
  }
  wake();
  future.get();
}

void HostDispatcher::enqueue(Job&& job) {
  std::vector<Job> late;
  {
    std::lock_guard lock(mutex_);
    if (!closed_) {
      queue_.push_back(std::move(job));
    } else {
      late.push_back(std::move(job));
    }
  }
  if (late.empty()) {
    wake();
    return;
  }
  // Spec R4 (a)/(b4): never run work submitted after t0. Its closure may hold Nitro references, so until the
  // release phase invalidates them it is kept for destruction on the JS thread; afterwards it is safe to drop here.
  notifyCancelled(late);
  std::lock_guard lock(mutex_);
  if (!released_) {
    for (auto& item : late) cancelled_.push_back(std::move(item));
  }
}

void HostDispatcher::notifyCancelled(std::vector<Job>& jobs) noexcept {
  for (auto& job : jobs) {
    if (job.waiter) {
      try {
        job.waiter->set_exception(closedError());
      } catch (...) {
      }
    }
    if (job.onCancel) {
      auto onCancel = std::move(job.onCancel);
      job.onCancel = nullptr;
      // Each listener is isolated so one failure does not skip the remaining notifications.
      try {
        onCancel();
      } catch (const std::exception& error) {
        std::fprintf(stderr, "[lynx-nitro] cancel listener threw: %s\n", error.what());
      } catch (...) {
        std::fprintf(stderr, "[lynx-nitro] cancel listener threw\n");
      }
    }
  }
}

void HostDispatcher::close(DetachSite site) {
  std::vector<Job> jobs;
  {
    std::lock_guard lock(mutex_);
    if (closed_) return;
    closed_ = true;
    for (auto& job : queue_) jobs.push_back(std::move(job));
    queue_.clear();
  }
  // Notify outside the lock: reject listeners may re-enter this dispatcher (M0 R3, RR1).
  notifyCancelled(jobs);
  {
    std::lock_guard lock(mutex_);
    for (auto& job : jobs) cancelled_.push_back(std::move(job));
  }
  if (site == DetachSite::Lifecycle) {
    if (!isOnDispatcher()) throw std::logic_error("lifecycle detach must run on the JS thread");
    release();
  } else {
    // The release notice bypasses the closed user queue and runs after the current JS task and its microtasks.
    wake();
  }
}

void HostDispatcher::abandon() {
  std::vector<Job> jobs;
  {
    std::lock_guard lock(mutex_);
    closed_ = true;
    released_ = true;
    for (auto& job : queue_) jobs.push_back(std::move(job));
    for (auto& job : cancelled_) jobs.push_back(std::move(job));
    queue_.clear();
    cancelled_.clear();
  }
  notifyCancelled(jobs);
  // The runtime is gone, so JSI values in these closures cannot be destroyed safely (M0 R4).
  new std::vector<Job>(std::move(jobs));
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
  // Fails only once the threadsafe function is released, when nothing is left to pump.
  napi_call_threadsafe_function(tsfn_, nullptr, napi_tsfn_nonblocking);
}

void HostDispatcher::pump(napi_env env, napi_value, void* context, void*) {
  if (env == nullptr) return; // threadsafe function torn down with its env
  (*static_cast<std::shared_ptr<HostDispatcher>*>(context))->step();
}

// One job per threadsafe-function call, so Node runs its microtask checkpoint between jobs.
void HostDispatcher::step() {
  Job job;
  {
    std::lock_guard lock(mutex_);
    if (released_) return;
    if (!closed_ && (hold_ || queue_.empty())) return;
    if (!closed_) {
      job = std::move(queue_.front());
      queue_.pop_front();
    }
  }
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
}

void HostDispatcher::release() {
  std::vector<Job> garbage;
  {
    std::lock_guard lock(mutex_);
    if (released_) return;
    released_ = true;
    garbage.swap(cancelled_);
  }
  garbage.clear(); // JSI values die on the JS thread while the runtime is alive (spec R4 (b3)).
  onRelease_();
  napi_release_threadsafe_function(tsfn_, napi_tsfn_release);
}

} // namespace lynxnitro
