#import <React/RCTComponentViewFactory.h>

#include <LynxNitro/view/HybridViewState.hpp>
#include <NitroModules/HybridClassRegistry.hpp>

using namespace facebook;

@implementation RCTViewComponentView

+ (react::ComponentDescriptorProvider)componentDescriptorProvider {
  return {};
}

+ (BOOL)shouldBeRecycled {
  return NO;
}

- (void)setContentView:(UIView *)contentView {
  [_contentView removeFromSuperview];
  _contentView = contentView;
  if (contentView != nil) [self addSubview:contentView];
}

- (void)layoutSubviews {
  [super layoutSubviews];
  _contentView.frame = self.bounds;
}

- (void)updateProps:(const std::shared_ptr<const react::Props> &)props
           oldProps:(const std::shared_ptr<const react::Props> &)oldProps {
  _props = props;
}

- (void)prepareForRecycle {
}

- (void)invalidate {
  _props = nullptr;
}

@end

@implementation RCTComponentViewFactory {
  NSMutableDictionary<NSString *, Class> *_classes;
}

+ (RCTComponentViewFactory *)currentComponentViewFactory {
  static RCTComponentViewFactory *factory;
  static dispatch_once_t once;
  dispatch_once(&once, ^{
    factory = [RCTComponentViewFactory new];
    factory->_classes = [NSMutableDictionary new];
    using lynxnitro::HybridViewState;
    margelo::nitro::HybridClassRegistry::registerHybridClass(HybridViewState::Class::name, HybridViewState::Class::get());
  });
  return factory;
}

- (void)registerComponentViewClass:(Class)viewClass {
  auto component = [viewClass componentDescriptorProvider];
  NSString *name = @(component.name.c_str());
  // Of two views with the same name, both tables must keep the first. Its props have another type.
  if (_classes[name] == nil) _classes[name] = viewClass;
  lynxnitro::HybridViewState::registerComponent(std::move(component));
}

- (Class)viewClassForName:(const std::string &)name {
  return _classes[@(name.c_str())];
}

@end
