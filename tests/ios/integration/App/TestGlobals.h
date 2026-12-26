#import <Foundation/Foundation.h>
#import <Lynx/LynxBackgroundRuntime.h>

/// Adds the globals that Nitro's own test host gives its test bundle: `gc`, `destroyOnBackgroundThread` and
/// `__nitroTestPlatform`. Call it after LynxNitro installs on the runtime.
@interface TestGlobals : NSObject
+ (void)installOnRuntime:(LynxBackgroundRuntime *)runtime;
@end
