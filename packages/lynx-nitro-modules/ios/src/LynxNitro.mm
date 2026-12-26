#import "LynxNitro.h"

#import <Lynx/LynxRuntimeLifecycleListener.h>

#include <LynxNitro/EnvHost.hpp>
#include <LynxNitro/JscNodeApiAdapter.hpp>

#include <cstring>
#include <exception>
#include <stdexcept>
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

// PrimJS's QuickJS reports every BigInt as lossless. The checks that JSC needs work there too, because both engines
// are called through the same functions.
class QuickJsNodeApiResolver final : public IFuncResolver {
 public:
  QuickJsNodeApiResolver(IFuncResolver &linked, IFuncResolver &jsc) : linked_(linked), jsc_(jsc) {}
  FuncPtr getFuncPtr(const char *name) override {
    return (std::string_view(name).starts_with("napi_get_value_bigint_") ? jsc_ : linked_).getFuncPtr(name);
  }

 private:
  IFuncResolver &linked_, &jsc_;
};

IFuncResolver &resolverFor(std::string_view runtimeType) {
  static LinkedNodeApiResolver linked;
  static lynxnitro::JscNodeApiAdapter jsc(linked);
  static QuickJsNodeApiResolver quickjs(linked, jsc);
  if (runtimeType == "jsc") return jsc;
  return quickjs;
}

// Lynx is compiled without RTTI. Linked statically, its incomplete type information for std::exception replaces that
// of the C++ library in the whole app, and `catch (const std::exception &)` misses errors of the C++ library.
bool standardErrorsAreCaught() {
  try {
    throw std::invalid_argument("");
  } catch (const std::exception &) {
    return true;
  } catch (...) {
    return false;
  }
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

// Nitro modules whose HybridObjects are not registered although the app was built with them. A module's
// <Module>Autolinking class registers them when it is loaded; without it, JS would only see an unknown class name.
// nitro_module in nitro_module.rb adds a resource bundle for every module.
NSArray<NSString *> *unlinkedModules() {
  NSString *prefix = @"LynxNitroModule_";
  NSMutableArray<NSString *> *modules = [NSMutableArray new];
  for (NSString *file in [NSFileManager.defaultManager contentsOfDirectoryAtPath:NSBundle.mainBundle.resourcePath error:nil]) {
    if (![file hasPrefix:prefix]) continue;
    NSString *name = file.stringByDeletingPathExtension;
    NSString *module = [name substringFromIndex:prefix.length];
    if (NSClassFromString([module stringByAppendingString:@"Autolinking"]) == nil) [modules addObject:module];
  }
  return modules;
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

  NSArray<NSString *> *unlinked = unlinkedModules();
  if (unlinked.count > 0) {
    [NSException raise:@"LynxNitroException"
                format:@"The linker left the HybridObjects of these Nitro modules out of the app: %@. Use $(inherited) in "
                       @"OTHER_LDFLAGS of the app target, so that the linker flags of CocoaPods apply.",
                       [unlinked componentsJoinedByString:@", "]];
  }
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

// Lynx's library autolinking calls this in LynxGeneratedLibraryRegistry; lynx.lib.json has the name.
extern "C" void _napi_register_xx_LynxNitro(void) { [LynxNitro setup]; }

@implementation LynxNitro

+ (void)setup {
  static dispatch_once_t once;
  dispatch_once(&once, ^{
    PrimJSInstallWeakNodeApiRawPtrHostProvider(&PrimJSGetWeakNodeApiRawPtrHost);
    SetupWeakNodeApiEnv();
    if (!standardErrorsAreCaught()) {
      NSLog(@"LynxNitro: errors of HybridObjects lose their messages in this app. Call "
            @"LynxNitroPods.post_install(installer) in post_install of the Podfile.");
    }
  });
}

+ (void)installOnBackgroundRuntime:(LynxBackgroundRuntime *)runtime {
  [self setup];
  [runtime addRuntimeLifecycleListener:[LNLifecycleListener new]];
}

@end
