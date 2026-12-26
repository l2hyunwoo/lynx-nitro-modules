#import <Foundation/Foundation.h>
#import <Lynx/LynxBackgroundRuntime.h>

NS_ASSUME_NONNULL_BEGIN

/// Runs Nitro Modules in Lynx's background runtime.
@interface LynxNitro : NSObject

/// Connects LynxWeakNodeAPI to PrimJS. Call it once when the app starts, before Lynx creates a runtime.
/// Later calls do nothing.
+ (void)setup;

/// Installs Nitro in the JS environment of `runtime` as soon as it is ready, and releases it before the environment
/// is destroyed. Call it right after creating the runtime, before evaluating a script or building a LynxView with it.
/// Runtimes of one LynxGroup share an environment: it is installed once and released when the last runtime ends.
/// A failure to install is reported through the runtime's error callback.
/// A LynxView uses `runtime` only for its first template. When it loads another one, Lynx creates a new runtime without
/// Nitro. To open another page, create a new runtime and a new LynxView.
+ (void)installOnBackgroundRuntime:(LynxBackgroundRuntime *)runtime NS_SWIFT_NAME(install(on:));

- (instancetype)init NS_UNAVAILABLE;
+ (instancetype)new NS_UNAVAILABLE;

@end

NS_ASSUME_NONNULL_END
