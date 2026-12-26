#import "NitroCxx.h"

#include <NitroModules/HybridClassRegistry.hpp>
#include <NitroModules/JSIConverter+SwiftString.hpp>

@implementation NitroCxx
+ (BOOL)hasHybridClass:(NSString*)name {
  return margelo::nitro::HybridClassRegistry::hasHybridClass(name.UTF8String);
}
@end
