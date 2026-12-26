#pragma once

#import <React/RCTViewComponentView.h>

NS_ASSUME_NONNULL_BEGIN

/** The views of all modules. Generated code registers them while the app is loaded. */
@interface RCTComponentViewFactory : NSObject

+ (RCTComponentViewFactory *)currentComponentViewFactory;
- (void)registerComponentViewClass:(Class)viewClass;
- (nullable Class)viewClassForName:(const std::string &)name;

@end

NS_ASSUME_NONNULL_END
