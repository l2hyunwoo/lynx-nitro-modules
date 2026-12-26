#import <Foundation/Foundation.h>

// Nitro's C++ as linked into the app, for tests that cannot link the pods again.
@interface NitroCxx : NSObject
+ (BOOL)hasHybridClass:(NSString*)name;
@end
