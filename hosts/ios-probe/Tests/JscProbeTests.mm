// M0 A5: values that PrimJS JSC converts wrongly round-trip correctly through JSI once the R5 adapter is on.
// Run with TEST_RUNNER_LNM_JSC_ADAPTER=0 for the negative control: the NUL and negative BigInt checks must fail.
#import <XCTest/XCTest.h>

#include <LynxNitro/JscNodeApiAdapter.hpp>
#include <NitroModules/JSIConverter+ArrayBuffer.hpp>
#include <NitroModules/JSIConverter.hpp>
#include <NodeApiJsiRuntime.h>

#include <dlfcn.h>

#include <cstdlib>
#include <cstring>
#include <atomic>
#include <limits>

using namespace facebook;
using Microsoft::NodeApiJsi::FuncPtr;
using Microsoft::NodeApiJsi::IFuncResolver;
using Microsoft::NodeApiJsi::JSRuntimeApi;

namespace Microsoft::NodeApiJsi {
LibHandle LibLoader::loadLib(const char* name) {
  return reinterpret_cast<LibHandle>(dlopen(name, RTLD_LAZY));
}
FuncPtr LibLoader::getFuncPtr(LibHandle handle, const char* name) {
  return reinterpret_cast<FuncPtr>(dlsym(reinterpret_cast<void*>(handle), name));
}
} // namespace Microsoft::NodeApiJsi

extern "C" void* LNMCreateJscEnv(void);

// Standard napi_* symbols come from LynxWeakNodeAPI, which forwards to the injected PrimJS table.
struct WeakNodeApiResolver final : IFuncResolver {
  FuncPtr getFuncPtr(const char* name) override { return reinterpret_cast<FuncPtr>(dlsym(RTLD_DEFAULT, name)); }
};

// Counts napi_adjust_external_memory calls that reach the engine through the node-api-jsi table (M0 R6).
static std::atomic<int> coreAdjustCalls{0};
static napi_status (*originalAdjust)(napi_env, int64_t, int64_t*) = nullptr;
static napi_status countingAdjust(napi_env env, int64_t change, int64_t* result) {
  ++coreAdjustCalls;
  return originalAdjust(env, change, result);
}
struct CountingResolver final : IFuncResolver {
  IFuncResolver& inner;
  explicit CountingResolver(IFuncResolver& resolver) : inner(resolver) {}
  FuncPtr getFuncPtr(const char* name) override {
    if (std::strcmp(name, "napi_adjust_external_memory") == 0) {
      originalAdjust = reinterpret_cast<decltype(originalAdjust)>(inner.getFuncPtr(name));
      return reinterpret_cast<FuncPtr>(&countingAdjust);
    }
    return inner.getFuncPtr(name);
  }
};

@interface JscProbeTests : XCTestCase
@end

@implementation JscProbeTests {
  napi_env _env;
  JSRuntimeApi* _api;
  std::unique_ptr<jsi::Runtime> _runtime;
}

- (void)setUp {
  static WeakNodeApiResolver base;
  static lynxnitro::JscNodeApiAdapter adapter(base);
  const char* flag = std::getenv("LNM_JSC_ADAPTER");
  bool adapterOn = flag == nullptr || std::strcmp(flag, "0") != 0;
  NSLog(@"[lnm] JSC adapter %s", adapterOn ? "on" : "off");
  XCTAssertNotEqual(dlsym(RTLD_DEFAULT, "napi_create_string_utf16"), nullptr, @"weak Node-API symbols resolve");
  _env = static_cast<napi_env>(LNMCreateJscEnv());
  static CountingResolver counted(adapter), countedBase(base);
  _api = new JSRuntimeApi(adapterOn ? &counted : &countedBase);
  JSRuntimeApi::setCurrent(_api);
  _runtime = Microsoft::NodeApiJsi::makeNodeApiJsiRuntime(_env, _api, [] {});
}

// Kept in the result bundle (contract R0: XCTAttachment, lifetime keepAlways).
- (void)record:(NSString*)text {
  XCTAttachment* attachment = [XCTAttachment attachmentWithString:text];
  attachment.name = self.name;
  attachment.lifetime = XCTAttachmentLifetimeKeepAlways;
  [self addAttachment:attachment];
}

- (void)tearDown {
  _runtime.reset();
}

- (void)testStringWithInnerNulKeepsLength {
  jsi::Runtime& rt = *_runtime;
  const std::string input("a\0b", 3);
  auto string = jsi::String::createFromUtf8(rt, reinterpret_cast<const uint8_t*>(input.data()), input.size());
  // Length as JS sees it: String(value).length through the String wrapper object.
  auto wrapper = rt.global().getPropertyAsFunction(rt, "Object").call(rt, string).asObject(rt);
  XCTAssertEqual(wrapper.getProperty(rt, "length").asNumber(), 3.0);
  XCTAssertTrue(margelo::nitro::JSIConverter<std::string>::fromJSI(rt, jsi::Value(rt, string)) == input);
}

- (void)testNegativeBigIntIsNotLosslessUint64 {
  jsi::Runtime& rt = *_runtime;
  auto negative = jsi::Value(rt, jsi::BigInt::fromInt64(rt, -7362572367826385));
  XCTAssertFalse(negative.getBigInt(rt).isUint64(rt));
  XCTAssertThrows(margelo::nitro::JSIConverter<uint64_t>::fromJSI(rt, negative), @"Nitro's uint64 setter rejects a negative BigInt");
}

- (void)testInt64AndUint64BoundsRoundTrip {
  jsi::Runtime& rt = *_runtime;
  using margelo::nitro::JSIConverter;
  constexpr auto int64Max = std::numeric_limits<int64_t>::max();
  constexpr auto int64Min = std::numeric_limits<int64_t>::min();
  constexpr auto uint64Max = std::numeric_limits<uint64_t>::max();
  XCTAssertEqual(JSIConverter<int64_t>::fromJSI(rt, JSIConverter<int64_t>::toJSI(rt, int64Max)), int64Max);
  XCTAssertEqual(JSIConverter<int64_t>::fromJSI(rt, JSIConverter<int64_t>::toJSI(rt, int64Min)), int64Min);
  XCTAssertEqual(JSIConverter<uint64_t>::fromJSI(rt, JSIConverter<uint64_t>::toJSI(rt, uint64Max)), uint64Max);
  XCTAssertTrue(JSIConverter<int64_t>::canConvert(rt, JSIConverter<int64_t>::toJSI(rt, int64Min)));
  XCTAssertTrue(JSIConverter<uint64_t>::canConvert(rt, JSIConverter<uint64_t>::toJSI(rt, uint64Max)));
}

// M0 A6 (JSC): napi_adjust_external_memory is a no-op that returns its input (PrimJS
// src/napi/jsc/js_native_api_JavaScriptCore.cc:2991-2996), so there is no total to observe: "not measurable".
// What is checked is the core side: creating a 64 MiB native ArrayBuffer through Nitro reports nothing to the engine.
- (void)testJscExternalMemoryIsNotMeasurableAndArrayBufferIsNotReported {
  jsi::Runtime& rt = *_runtime;
  auto adjust = reinterpret_cast<napi_status (*)(napi_env, int64_t, int64_t*)>(dlsym(RTLD_DEFAULT, "napi_adjust_external_memory"));
  int64_t before = -1, reported = -1, after = -1;
  adjust(_env, 0, &before);
  adjust(_env, 64 << 20, &reported);
  adjust(_env, 0, &after);
  [self record:[NSString stringWithFormat:@"jsc adjust(0) before=%lld; adjust(+64 MiB) returned %lld; adjust(0) after=%lld", before, reported, after]];
  XCTAssertEqual(after - before, 0, @"no engine total moves with a direct report: not measurable");
  int calls = coreAdjustCalls;
  auto buffer = margelo::nitro::JSIConverter<margelo::nitro::ArrayBuffer>::toJSI(rt, margelo::nitro::ArrayBuffer::allocate(64 << 20));
  XCTAssertTrue(buffer.isObject());
  [self record:[NSString stringWithFormat:@"core napi_adjust_external_memory calls for a 64 MiB Nitro ArrayBuffer: %d", coreAdjustCalls - calls]];
  XCTAssertEqual(coreAdjustCalls - calls, 0);
}

@end
