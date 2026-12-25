// Creates a PrimJS JSC env. PrimJS headers declare a Node-API of their own, so the two entry points
// (src/napi/env/napi_env.h, src/napi/jsc/napi_env_jsc.h) are declared here with an opaque env.
#include <JavaScriptCore/JavaScriptCore.h>
#include <dispatch/dispatch.h>

extern "C" {
void* napi_new_env(void);
void napi_attach_jsc(void* env, JSGlobalContextRef context);
typedef const void* (*PrimJSWeakNodeApiRawPtrHostProvider)(void);
void PrimJSInstallWeakNodeApiRawPtrHostProvider(PrimJSWeakNodeApiRawPtrHostProvider provider);
void SetupWeakNodeApiEnv(void);
const void* PrimJSGetWeakNodeApiRawPtrHost(void);
}

// Same order as Lynx explorer's AppDelegate: install the PrimJS provider, then set up weak Node-API once.
extern "C" void* LNMCreateJscEnv(void) {
  static dispatch_once_t once;
  dispatch_once(&once, ^{
    PrimJSInstallWeakNodeApiRawPtrHostProvider([] { return PrimJSGetWeakNodeApiRawPtrHost(); });
    SetupWeakNodeApiEnv();
  });
  void* env = napi_new_env();
  napi_attach_jsc(env, JSGlobalContextCreate(nullptr));
  return env;
}
