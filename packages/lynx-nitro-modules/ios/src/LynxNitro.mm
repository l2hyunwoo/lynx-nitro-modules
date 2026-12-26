#import "LynxNitro.h"

#import <Lynx/LynxRuntimeLifecycleListener.h>

#include <LynxNitro/EnvHost.hpp>
#include <LynxNitro/JscNodeApiAdapter.hpp>

#include <cstring>
#include <exception>
#include <string_view>

// Declared here because the headers of PrimJS and LynxWeakNodeAPI bring their own Node-API declarations.
extern "C" {
typedef const void *(*PrimJSWeakNodeApiRawPtrHostProvider)(void);
void PrimJSInstallWeakNodeApiRawPtrHostProvider(PrimJSWeakNodeApiRawPtrHostProvider provider);
void SetupWeakNodeApiEnv(void);
const void *PrimJSGetWeakNodeApiRawPtrHost(void);
}

// node-api-jsi's own implementation for POSIX is empty. Nothing here loads Node-API from a library file.
namespace Microsoft::NodeApiJsi {
LibHandle LibLoader::loadLib(const char *) { return nullptr; }
FuncPtr LibLoader::getFuncPtr(LibHandle, const char *) { return nullptr; }
} // namespace Microsoft::NodeApiJsi

namespace {

using Microsoft::NodeApiJsi::FuncPtr;
using Microsoft::NodeApiJsi::IFuncResolver;

// Refers to every function directly. A lookup with dlsym fails in a statically linked app, whose linker removes
// functions that nothing refers to.
class LinkedNodeApiResolver final : public IFuncResolver {
 public:
  FuncPtr getFuncPtr(const char *name) override {
#define NODE_API_FUNC(func) \
  if (std::strcmp(name, #func) == 0) return reinterpret_cast<FuncPtr>(&::func);
#include <ApiLoaders/NodeApi.inc>
    return nullptr; // the optional jsr_* functions
  }
};

IFuncResolver &resolverFor(std::string_view runtimeType) {
  static LinkedNodeApiResolver linked;
  static lynxnitro::JscNodeApiAdapter jsc(linked);
  if (runtimeType == "jsc") return jsc;
  return linked;
}

// Lynx catches NSExceptions of listeners and passes them to the runtime's error callback; a C++ exception would
// terminate the app.
template <typename Body>
void reportingErrors(NSString *action, Body &&body) {
  NSString *reason = nil;
  try {
    body();
  } catch (const std::exception &error) {
    reason = @(error.what());
  } catch (...) {
    reason = @"unknown error";
  }
  if (reason != nil) {
    [NSException raise:@"LynxNitroException" format:@"LynxNitro could not %@: %@", action, reason];
  }
}

} // namespace

@interface LNLifecycleListener : NSObject <LynxRuntimeLifecycleListener>
@end

@implementation LNLifecycleListener {
  napi_env _env;
}

- (void)onRuntimeAttach:(void *)env runtimeType:(const char *)runtimeType {
  _env = static_cast<napi_env>(env);
  reportingErrors(@"install Nitro", [&] { lynxnitro::EnvHost::attach(_env, resolverFor(runtimeType)); });
}

// Lynx destroys the environment after this returns. The listeners of a shared environment are all called then;
// the first one releases it.
- (void)onRuntimeDetach {
  auto *host = lynxnitro::EnvHost::find(_env);
  _env = nullptr;
  if (host == nullptr) return;
  reportingErrors(@"release Nitro", [&] { host->detach(lynxnitro::DetachSite::Lifecycle); });
}

@end

@implementation LynxNitro

+ (void)setup {
  static dispatch_once_t once;
  dispatch_once(&once, ^{
    PrimJSInstallWeakNodeApiRawPtrHostProvider(&PrimJSGetWeakNodeApiRawPtrHost);
    SetupWeakNodeApiEnv();
  });
}

+ (void)installOnBackgroundRuntime:(LynxBackgroundRuntime *)runtime {
  [self setup];
  [runtime addRuntimeLifecycleListener:[LNLifecycleListener new]];
}

@end
