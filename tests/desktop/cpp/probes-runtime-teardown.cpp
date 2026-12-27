// Creates and destroys JSI runtimes in one env and measures the native memory that stays allocated.
#include "addon.hpp"

#include <NodeApiJsiRuntime.h>

#include <thread>
#include <unordered_set>
#if defined(__APPLE__)
#include <malloc/malloc.h>
#else
#include <malloc.h>
#endif

#if defined(__has_feature)
#if __has_feature(address_sanitizer) || __has_feature(thread_sanitizer)
#define LNM_SANITIZER_HEAP 1
extern "C" size_t __sanitizer_get_current_allocated_bytes();
#endif
#endif

namespace lynxnitro::desktop {
namespace {

using namespace facebook;

double allocatedBytes() {
#if defined(LNM_SANITIZER_HEAP)
  return static_cast<double>(__sanitizer_get_current_allocated_bytes());
#elif defined(__APPLE__)
  malloc_statistics_t stats;
  malloc_zone_statistics(nullptr, &stats);
  return static_cast<double>(stats.size_in_use);
#else
  auto info = mallinfo2();
  return static_cast<double>(info.uordblks + info.hblkhd);
#endif
}

// The env owns the references of a destroyed runtime. PrimJS frees them when the env ends, but Node keeps them, so the
// probe deletes them to measure only what node-api-jsi allocated.
std::unordered_set<napi_ref>& references() {
  static std::unordered_set<napi_ref> value;
  return value;
}
napi_status createReference(napi_env env, napi_value value, uint32_t count, napi_ref* result) {
  auto status = napi_create_reference(env, value, count, result);
  if (status == napi_ok) references().insert(*result);
  return status;
}
napi_status deleteReference(napi_env env, napi_ref reference) {
  references().erase(reference);
  return napi_delete_reference(env, reference);
}

class ReferenceTracker final : public Microsoft::NodeApiJsi::IFuncResolver {
 public:
  FuncPtr getFuncPtr(const char* name) override {
    std::string_view function = name;
    if (function == "napi_create_reference") return reinterpret_cast<FuncPtr>(&createReference);
    if (function == "napi_delete_reference") return reinterpret_cast<FuncPtr>(&deleteReference);
    return resolver().getFuncPtr(name);
  }
};

void runOnce(napi_env env, Microsoft::NodeApiJsi::JSRuntimeApi* api, const std::string& kind) {
  auto runtime = Microsoft::NodeApiJsi::makeNodeApiJsiRuntime(env, api, [] {});
  std::vector<jsi::Value> values;
  {
    auto& rt = *runtime;
    jsi::Scope scope(rt);
    jsi::Object object(rt);
    for (int i = 0; i < 20; i++) object.setProperty(rt, ("name" + std::to_string(i)).c_str(), i);
    for (int i = 0; i < 20; i++) values.push_back(jsi::Object(rt));
    values.emplace_back(rt, object);
    values.emplace_back(jsi::String::createFromAscii(rt, "text"));
  }
  if (kind == "before") {
    values.clear();
    runtime.reset();
  } else if (kind == "after") {
    runtime.reset();
    values.clear();
  } else if (kind == "other-thread") {
    std::thread thread([&] { values.clear(); });
    runtime.reset();
    thread.join();
  } else {
    throw std::invalid_argument("unknown teardown kind: " + kind);
  }
  for (auto reference : std::exchange(references(), {})) check(napi_delete_reference(env, reference), "napi_delete_reference");
}

// repeatRuntimes(kind, n): creates and destroys n runtimes. `kind` says when the last JSI values die: "before" or
// "after" the runtime, or on an "other-thread" at the same time.
napi_value repeatRuntimes(napi_env env, napi_callback_info info) {
  static ReferenceTracker tracker;
  static Microsoft::NodeApiJsi::JSRuntimeApi api(&tracker);
  auto values = args(env, info, 2);
  auto kind = string(env, values[0]);
  int32_t n = 0;
  check(napi_get_value_int32(env, values[1], &n), "n");
  for (int i = 0; i < n; i++) runOnce(env, &api, kind);
  return undefined(env);
}

napi_value heapBytes(napi_env env, napi_callback_info) {
  return number(env, allocatedBytes());
}

ExportRegistrar r1("repeatRuntimes", repeatRuntimes);
ExportRegistrar r2("heapBytes", heapBytes);

} // namespace
} // namespace lynxnitro::desktop
