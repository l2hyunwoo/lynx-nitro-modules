// Mirrors EnvHost::shutdown/detach/detachGracefully (packages/lynx-nitro-modules/cpp/src/EnvHost.cpp) without a JSI runtime.
#pragma once
#include <LynxNitro/HostDispatcher.hpp>
#include <atomic>
namespace lynxnitro {
struct HostCounters { std::atomic<int> jsiEntriesInCleanup{0}; };
inline HostCounters& counters() { static HostCounters value; return value; }
inline bool inCleanupHook() { return false; }
class EnvHost {
 public:
  explicit EnvHost(std::shared_ptr<HostDispatcher> d) : dispatcher(std::move(d)) {}
  void detach(DetachSite site) {
    if (!dispatcher->isOnDispatcher()) site = DetachSite::OtherThread;
    const bool first = !detached_.exchange(true);
    if (!first && site != DetachSite::Lifecycle) return;
    dispatcher->close(site);
  }
  void shutdown() { dispatcher->stopRequests([this] { detachGracefully(); }); }
  void detachGracefully() {
    if (detached_.exchange(true)) return;
    dispatcher->drain();
  }
  std::shared_ptr<HostDispatcher> dispatcher;
 private:
  std::atomic<bool> detached_{false};
};
} // namespace lynxnitro
