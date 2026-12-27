#pragma once

#import <UIKit/UIKit.h>

#include <LynxNitro/view/Fabric.hpp>

NS_ASSUME_NONNULL_BEGIN

// The part of React Native's class that the Objective-C++ code Nitrogen generates for views uses.
@interface RCTViewComponentView : UIView {
 @protected
  std::shared_ptr<const facebook::react::Props> _props;
}

/** Fills this view. */
@property(nonatomic, strong, nullable) UIView *contentView;

+ (facebook::react::ComponentDescriptorProvider)componentDescriptorProvider;
+ (BOOL)shouldBeRecycled;

- (void)updateProps:(const std::shared_ptr<const facebook::react::Props> &)props
           oldProps:(const std::shared_ptr<const facebook::react::Props> &)oldProps;
- (void)prepareForRecycle;
- (void)invalidate;

@end

NS_ASSUME_NONNULL_END
