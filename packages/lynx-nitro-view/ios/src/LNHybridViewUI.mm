#import <Lynx/LynxComponentRegistry.h>
#import <Lynx/LynxPropsProcessor.h>
#import <Lynx/LynxUI.h>
#import <React/RCTComponentViewFactory.h>

#include <LynxNitro/view/HybridViewState.hpp>

using namespace facebook;
using lynxnitro::HybridViewState;

/**
 * The element that shows the view of one component. Lists reuse an element for another component, and then a view is
 * dropped, and recycled or replaced, as React Native does it. Generated code calls `onDropView` once for each component
 * that the view showed, however often this class drops it.
 */
@interface LNHybridViewUI : LynxUI <UIView *>
@end

/** The elements that show a component, by its id. Only the main thread uses this. */
static NSMapTable<NSNumber *, LNHybridViewUI *> *elements() {
  static NSMapTable *table = [NSMapTable strongToWeakObjectsMapTable];
  return table;
}

@implementation LNHybridViewUI {
  int _componentId;
  RCTViewComponentView *_hybridView;
  std::shared_ptr<const react::Props> _shownProps;
}

+ (void)load {
  [LynxComponentRegistry registerUI:self withName:@"nitro-view"];
}

- (UIView *)createView {
  return [UIView new];
}

// The value is "<component id>:<version of its props>".
LYNX_PROP_SETTER("nitro-props", setNitroProps, NSString *) {
  int componentId = value.intValue;
  auto snapshot = HybridViewState::find(componentId);
  if (componentId != _componentId) {
    [self showComponent:componentId
              viewClass:snapshot ? [RCTComponentViewFactory.currentComponentViewFactory viewClassForName:snapshot->component->name] : nil];
  }
  if (!snapshot || _hybridView == nil) return;
  auto oldProps = std::exchange(_shownProps, snapshot->props);
  [_hybridView updateProps:snapshot->props oldProps:oldProps];
}

- (void)showComponent:(int)componentId viewClass:(Class)viewClass {
  [self drop];
  // A list can show a moved row in another element before it takes back the first one.
  [[elements() objectForKey:@(componentId)] drop];
  if (_hybridView != nil && _hybridView.class == viewClass && [viewClass shouldBeRecycled]) {
    [_hybridView prepareForRecycle];
  } else {
    [_hybridView removeFromSuperview];
    _hybridView = [viewClass new];
    _hybridView.frame = self.view.bounds;
    // This also follows layout animations, for which Lynx does not call layoutDidFinished.
    _hybridView.autoresizingMask = UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight;
    if (_hybridView != nil) [self.view addSubview:_hybridView];
  }
  _componentId = componentId;
  if (_hybridView != nil) [elements() setObject:self forKey:@(componentId)];
}

- (void)drop {
  [elements() removeObjectForKey:@(_componentId)];
  _componentId = 0;
  _shownProps = nullptr;
  [_hybridView invalidate];
}

- (void)dealloc {
  if (_hybridView == nil) return;
  if (NSThread.isMainThread) return [self drop];
  // Lynx can release the elements of a screen on another thread.
  RCTViewComponentView *view = _hybridView;
  dispatch_async(dispatch_get_main_queue(), ^{ [view invalidate]; });
}

@end

void lynxnitro::dropHybridView(int id) noexcept {
  dispatch_async(dispatch_get_main_queue(), ^{ [[elements() objectForKey:@(id)] drop]; });
}
