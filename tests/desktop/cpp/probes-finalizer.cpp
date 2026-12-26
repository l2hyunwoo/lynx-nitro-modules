// Per-site holder counts for node-api-jsi finalizers.
// Created holders are the pointers node-api-jsi hands to napi_wrap (NativeState) and to
// napi_create_external_arraybuffer (ArrayBuffer); freed holders are those pointers reaching this addon's operator delete.
#include "addon.hpp"

#include <dlfcn.h>

#include <atomic>
#include <cstdlib>
#include <new>
#include <unordered_map>

namespace lynxnitro::desktop {
namespace {

using namespace facebook;

enum Site { kArrayBuffer = 0, kNativeState = 1 };
std::atomic<bool> tracking{false};
std::atomic<long> created[2], freed[2];
std::mutex trackedMutex;
thread_local bool inTracker = false;

std::unordered_map<void*, Site>& tracked() {
  static auto* value = new std::unordered_map<void*, Site>();
  return *value;
}

void track(void* holder, Site site) {
  if (!tracking.load(std::memory_order_relaxed) || !holder) return;
  inTracker = true;
  {
    std::lock_guard lock(trackedMutex);
    tracked()[holder] = site;
  }
  inTracker = false;
  ++created[site];
}

void untrack(void* pointer) {
  if (!tracking.load(std::memory_order_relaxed) || inTracker || !pointer) return;
  inTracker = true;
  {
    std::lock_guard lock(trackedMutex);
    auto found = tracked().find(pointer);
    if (found != tracked().end()) {
      ++freed[found->second];
      tracked().erase(found);
    }
  }
  inTracker = false;
}

template <typename Fn>
Fn real(const char* name) {
  return reinterpret_cast<Fn>(dlsym(RTLD_DEFAULT, name));
}

napi_status hookWrap(napi_env env, napi_value object, void* native, node_api_basic_finalize finalize, void* hint, napi_ref* result) {
  static auto original = real<decltype(&napi_wrap)>("napi_wrap");
  track(native, kNativeState);
  return original(env, object, native, finalize, hint, result);
}

napi_status hookExternalArrayBuffer(napi_env env, void* data, size_t length, node_api_basic_finalize finalize, void* hint, napi_value* result) {
  static auto original = real<decltype(&napi_create_external_arraybuffer)>("napi_create_external_arraybuffer");
  track(hint, kArrayBuffer);
  return original(env, data, length, finalize, hint, result);
}

// Installed before any env resolves these functions.
const bool hooksInstalled = [] {
  DesktopResolver::hook("napi_wrap", reinterpret_cast<FuncPtr>(&hookWrap));
  DesktopResolver::hook("napi_create_external_arraybuffer", reinterpret_cast<FuncPtr>(&hookExternalArrayBuffer));
  return true;
}();

class Buffer final : public jsi::MutableBuffer {
 public:
  size_t size() const override { return sizeof(bytes_); }
  uint8_t* data() override { return bytes_; }

 private:
  uint8_t bytes_[16] = {};
};
std::atomic<long> statesCreated, statesDestroyed;
class State final : public jsi::NativeState {
 public:
  State() { ++statesCreated; }
  ~State() override { ++statesDestroyed; }
};

// holderScenario(kind, n): one allocation pattern per call, on the JS thread. JS drops the objects and runs GC.
napi_value holderScenario(napi_env env, napi_callback_info info) {
  auto values = args(env, info, 2);
  auto kind = string(env, values[0]);
  int32_t n = 0;
  check(napi_get_value_int32(env, values[1], &n), "n");
  auto& rt = EnvHost::find(env)->runtime();
  // node-api-jsi frees dropped references when a pointer-value scope closes, so the last value is not kept alive.
  jsi::Scope scope(rt);
  if (kind == "arraybuffer") {
    for (int i = 0; i < n; i++) jsi::ArrayBuffer buffer(rt, std::make_shared<Buffer>());
  } else if (kind == "nativestate-gc") {
    for (int i = 0; i < n; i++) jsi::Object(rt).setNativeState(rt, std::make_shared<State>());
  } else if (kind == "nativestate-replace") {
    jsi::Object object(rt);
    object.setNativeState(rt, std::make_shared<State>());
    for (int i = 0; i < n; i++) object.setNativeState(rt, std::make_shared<State>());
  } else if (kind == "nativestate-remove") {
    for (int i = 0; i < n; i++) {
      jsi::Object object(rt);
      object.setNativeState(rt, std::make_shared<State>());
      object.setNativeState(rt, nullptr);
    }
  } else {
    throw std::invalid_argument("unknown holder scenario: " + kind);
  }
  return undefined(env);
}

napi_value holderTrack(napi_env env, napi_callback_info info) {
  bool on = false;
  check(napi_get_value_bool(env, args(env, info, 1)[0], &on), "on");
  tracking = false;
  {
    std::lock_guard lock(trackedMutex);
    tracked().clear(); // holders of an earlier scenario no longer count
  }
  for (auto& c : created) c = 0;
  for (auto& f : freed) f = 0;
  statesCreated = statesDestroyed = 0;
  tracking = on;
  return undefined(env);
}

napi_value holderCounts(napi_env env, napi_callback_info) {
  napi_value out;
  napi_create_object(env, &out);
  const char* names[] = {"arraybuffer", "nativestate"};
  for (int site = 0; site < 2; site++) {
    napi_value item;
    napi_create_object(env, &item);
    napi_set_named_property(env, item, "created", number(env, created[site]));
    napi_set_named_property(env, item, "freed", number(env, freed[site]));
    napi_set_named_property(env, out, names[site], item);
  }
  napi_set_named_property(env, out, "statesCreated", number(env, statesCreated));
  napi_set_named_property(env, out, "statesDestroyed", number(env, statesDestroyed));
  return out;
}

ExportRegistrar r1("holderScenario", holderScenario);
ExportRegistrar r2("holderTrack", holderTrack);
ExportRegistrar r3("holderCounts", holderCounts);

} // namespace
} // namespace lynxnitro::desktop

#if !(defined(__has_feature) && (__has_feature(address_sanitizer) || __has_feature(thread_sanitizer)))
// Deletes inside this addon (including node-api-jsi's finalizers) come here; sanitizer builds keep their own allocator.
void operator delete(void* pointer) noexcept {
  lynxnitro::desktop::untrack(pointer);
  std::free(pointer);
}
void operator delete(void* pointer, std::size_t) noexcept {
  lynxnitro::desktop::untrack(pointer);
  std::free(pointer);
}
#endif
