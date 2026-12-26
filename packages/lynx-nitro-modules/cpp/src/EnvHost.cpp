#include <LynxNitro/EnvHost.hpp>

#include <NitroModules/InstallNitro.hpp>
#include <NodeApiJsiRuntime.h>
#include <jsi/decorator.h>

#include <cstdio>
#include <mutex>
#include <unordered_map>

namespace lynxnitro {

using namespace facebook;

HostCounters& counters() {
  static HostCounters value;
  return value;
}

namespace {
thread_local bool cleanupHookActive = false;
}
bool inCleanupHook() {
  return cleanupHookActive;
}

namespace {

// Keeps runtime data (Nitro JSICache etc.) out of the JSI default global map, whose cleanup depends on GC,
// so the release phase can clear it on the JS thread before the runtime dies.
class OwnedDataRuntime final : public jsi::RuntimeDecorator<jsi::Runtime> {
 public:
  explicit OwnedDataRuntime(jsi::Runtime& plain) : RuntimeDecorator(plain) {}
  ~OwnedDataRuntime() override { clearData(); }

  void clearData() {
    // Deleters may read runtime data again, so detach the map before running them.
    auto entries = std::move(data_);
    data_.clear();
    for (const auto& [key, entry] : entries) entry.second(entry.first);
  }

 protected:
  void setRuntimeDataImpl(const jsi::UUID& key, const void* value, void (*deleter)(const void*)) override {
    auto found = data_.find(key);
    if (found != data_.end()) found->second.second(found->second.first);
    data_[key] = {value, deleter};
  }
  const void* getRuntimeDataImpl(const jsi::UUID& key) override {
    auto found = data_.find(key);
    return found == data_.end() ? nullptr : found->second.first;
  }

 private:
  std::unordered_map<jsi::UUID, std::pair<const void*, void (*)(const void*)>, jsi::UUID::Hash> data_;
};

std::mutex& registryMutex() {
  static std::mutex value;
  return value;
}
std::unordered_map<napi_env, EnvHost*>& registry() {
  static std::unordered_map<napi_env, EnvHost*> value;
  return value;
}

} // namespace

EnvHost& EnvHost::attach(napi_env env, Microsoft::NodeApiJsi::IFuncResolver& resolver) {
  return attach(env, resolver, nullptr);
}

EnvHost& EnvHost::attach(napi_env env, Microsoft::NodeApiJsi::IFuncResolver& resolver, TaskPoster post) {
  {
    std::lock_guard lock(registryMutex());
    auto found = registry().find(env);
    if (found != registry().end()) return *found->second;
  }
  auto* host = new EnvHost(env, resolver, std::move(post));
  std::lock_guard lock(registryMutex());
  registry()[env] = host;
  return *host;
}

EnvHost* EnvHost::find(napi_env env) {
  std::lock_guard lock(registryMutex());
  auto found = registry().find(env);
  return found == registry().end() ? nullptr : found->second;
}

EnvHost::EnvHost(napi_env env, Microsoft::NodeApiJsi::IFuncResolver& resolver, TaskPoster post)
    : env_(env), api_(std::make_unique<Microsoft::NodeApiJsi::JSRuntimeApi>(&resolver)) {
  // Installing Nitro can already run JS, and node-api-jsi's callbacks look the table up.
#ifdef NODE_API_JSI_ENV_TABLES
  Microsoft::NodeApiJsi::JSRuntimeApi::setForEnv(env, api_.get());
#else
  Microsoft::NodeApiJsi::JSRuntimeApi::setCurrent(api_.get());
#endif
  try {
    plain_ = Microsoft::NodeApiJsi::makeNodeApiJsiRuntime(env, api_.get(), [] {});
    runtime_ = std::make_unique<OwnedDataRuntime>(*plain_);
    dispatcher_ = HostDispatcher::create(env, [this] { releaseRuntime(); }, std::move(post));
    margelo::nitro::install(*runtime_, dispatcher_);
    if (napi_add_env_cleanup_hook(env, &EnvHost::onEnvCleanup, this) != napi_ok) {
      throw std::runtime_error("napi_add_env_cleanup_hook failed");
    }
  } catch (...) {
    if (dispatcher_) dispatcher_->close(DetachSite::Lifecycle);
    // The env can still call or finalize the JS functions made so far, and that reads the table.
    (void)api_.release();
    throw;
  }
  ++counters().attaches;
}

void EnvHost::detach(DetachSite site) {
  if (!dispatcher_->isOnDispatcher()) site = DetachSite::OtherThread;
  const bool first = !detached_.exchange(true);
  if (!first && site != DetachSite::Lifecycle) return;
  if (first) detachStartedAt = Clock::now();
  dispatcher_->close(site);
}

void EnvHost::shutdown() {
  dispatcher_->stopRequests([this] { detachGracefully(); });
}

void EnvHost::detachGracefully() {
  if (detached_.exchange(true)) return;
  detachStartedAt = Clock::now();
  dispatcher_->drain();
}

// Runs on the JS thread with no active JSI call, after the dispatcher destroyed cancelled closures.
void EnvHost::releaseRuntime() {
  if (inCleanupHook()) ++counters().jsiEntriesInCleanup;
  static_cast<OwnedDataRuntime&>(*runtime_).clearData();
  dataClearedAt = Clock::now();
  runtime_.reset();
  plain_.reset(); // flips the node-api-jsi lifetime token, so late callbacks throw instead of touching it
  runtimeDestroyedAt = Clock::now();
  released_ = true;
  ++counters().releases;
}

// A late hook is never a cleanup start point: it makes no JSI call and only frees native residue.
void EnvHost::onEnvCleanup(void* data) {
  auto* host = static_cast<EnvHost*>(data);
  cleanupHookActive = true;
  {
    std::lock_guard lock(registryMutex());
    registry().erase(host->env_);
  }
  ++counters().cleanups;
  // The pump may already have abandoned the queue of a terminating env; the runtime itself is never released there.
  if (!host->released_) {
    host->dispatcher_->abandon();
    (void)host->runtime_.release();
    (void)host->plain_.release();
    ++counters().leaks;
    std::fprintf(stderr, "[lynx-nitro] env ended without detach; JSI runtime leaked\n");
  }
#ifdef NODE_API_JSI_ENV_TABLES
  Microsoft::NodeApiJsi::JSRuntimeApi::setForEnv(host->env_, nullptr);
#else
  if (Microsoft::NodeApiJsi::JSRuntimeApi::current() == host->api_.get()) {
    Microsoft::NodeApiJsi::JSRuntimeApi::setCurrent(nullptr);
  }
#endif
  delete host;
  cleanupHookActive = false;
}

} // namespace lynxnitro
