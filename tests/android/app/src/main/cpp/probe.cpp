// PrimJS QuickJS under Lynx: validate napi_adjust_external_memory(0) as an observation counter with a direct
// 64 MiB report, then measure a 64 MiB Nitro native ArrayBuffer and count what the core reported.
#include "adapter.hpp"

#include <NitroModules/ArrayBuffer.hpp>
#include <NitroModules/JSIConverter+ArrayBuffer.hpp>
#include <NodeApiJsiRuntime.h>

#include <dlfcn.h>
#include <jni.h>

#include <atomic>
#include <cstring>
#include <sstream>

using namespace facebook;
using Microsoft::NodeApiJsi::FuncPtr;

namespace Microsoft::NodeApiJsi {
LibHandle LibLoader::loadLib(const char* name) {
  return reinterpret_cast<LibHandle>(dlopen(name, RTLD_NOW));
}
FuncPtr LibLoader::getFuncPtr(LibHandle handle, const char* name) {
  return reinterpret_cast<FuncPtr>(dlsym(reinterpret_cast<void*>(handle), name));
}
} // namespace Microsoft::NodeApiJsi

namespace {

using Adjust = napi_status (*)(napi_env, int64_t, int64_t*);
std::atomic<int> coreAdjustCalls{0};
Adjust originalAdjust = nullptr;
napi_status countingAdjust(napi_env env, int64_t change, int64_t* result) {
  ++coreAdjustCalls;
  return originalAdjust(env, change, result);
}

struct AdapterResolver final : Microsoft::NodeApiJsi::IFuncResolver {
  void* library = dlopen("libnapi_adapter.so", RTLD_NOW);
  FuncPtr getFuncPtr(const char* name) override {
    auto function = reinterpret_cast<FuncPtr>(dlsym(library, name));
    if (std::strcmp(name, "napi_adjust_external_memory") == 0) {
      originalAdjust = reinterpret_cast<Adjust>(function);
      return reinterpret_cast<FuncPtr>(&countingAdjust);
    }
    return function;
  }
};

AdapterResolver& adapterResolver() {
  static AdapterResolver resolver;
  return resolver;
}

} // namespace

Microsoft::NodeApiJsi::IFuncResolver& adapter() {
  return adapterResolver();
}

extern "C" JNIEXPORT jstring JNICALL Java_io_github_l2hyunwoo_lynx_nitro_probe_NativeProbe_measureMemory(JNIEnv* jni, jclass, jlong napiEnv, jstring runtimeType) {
  auto& resolver = adapterResolver();
  auto env = reinterpret_cast<napi_env>(napiEnv);
  auto adjust = reinterpret_cast<Adjust>(dlsym(resolver.library, "napi_adjust_external_memory"));
  constexpr int64_t size = int64_t{64} << 20;
  std::ostringstream out;
  const char* type = jni->GetStringUTFChars(runtimeType, nullptr);
  out << "{\"runtimeType\":\"" << type << "\",\"adapterLoaded\":" << (resolver.library != nullptr);
  jni->ReleaseStringUTFChars(runtimeType, type);

  // Sensitivity control: a direct report that bypasses the core.
  int64_t before = 0, reported = 0, after = 0;
  napi_status s1 = adjust(env, 0, &before);
  napi_status s2 = adjust(env, size, &reported);
  napi_status s3 = adjust(env, 0, &after);
  int64_t restored = 0;
  adjust(env, -size, &restored);
  out << ",\"status\":[" << s1 << "," << s2 << "," << s3 << "],\"before\":" << before << ",\"reported\":" << reported
      << ",\"after\":" << after << ",\"sensitivity\":" << (after - before);
  bool valid = (after - before) >= size * 9 / 10 && (after - before) <= size * 11 / 10;
  out << ",\"valid\":" << (valid ? "true" : "false");

  // Nitro native ArrayBuffer through node-api-jsi on this env.
  {
    auto* api = new Microsoft::NodeApiJsi::JSRuntimeApi(&resolver); // shortcut: lives for the process
    Microsoft::NodeApiJsi::JSRuntimeApi::setCurrent(api);
    auto runtime = Microsoft::NodeApiJsi::makeNodeApiJsiRuntime(env, api, [] {});
    int64_t bufferBefore = 0, bufferAfter = 0;
    int calls = coreAdjustCalls;
    adjust(env, 0, &bufferBefore);
    {
      auto buffer = margelo::nitro::JSIConverter<margelo::nitro::ArrayBuffer>::toJSI(*runtime, margelo::nitro::ArrayBuffer::allocate(size));
      adjust(env, 0, &bufferAfter);
      out << ",\"bufferIsArrayBuffer\":" << (buffer.isObject() && buffer.getObject(*runtime).isArrayBuffer(*runtime) ? "true" : "false");
    }
    out << ",\"bufferIncrease\":" << (bufferAfter - bufferBefore) << ",\"bufferRatio\":" << double(bufferAfter - bufferBefore) / double(size)
        << ",\"coreAdjustCallsForBuffer\":" << (coreAdjustCalls - calls);
  }
  out << "}";
  return jni->NewStringUTF(out.str().c_str());
}
