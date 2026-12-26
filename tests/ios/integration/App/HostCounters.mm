#import "HostCounters.h"

#include <LynxNitro/EnvHost.hpp>

@implementation HostCounters
+ (NSInteger)installs { return lynxnitro::counters().attaches; }
+ (NSInteger)releases { return lynxnitro::counters().releases; }
+ (NSInteger)leaks { return lynxnitro::counters().leaks; }
@end
