#import <Foundation/Foundation.h>

// Process-wide counters of the native host, read by the tests.
@interface HostCounters : NSObject
@property(class, readonly) NSInteger installs;
@property(class, readonly) NSInteger releases;
// Environments that were destroyed before Nitro was released.
@property(class, readonly) NSInteger leaks;
@end
