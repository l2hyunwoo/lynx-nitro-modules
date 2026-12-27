#pragma once

// The part of React Native's Fabric API that the C++ code Nitrogen generates for views uses. The names have to be React
// Native's, so an app cannot link this library and React Native together.

#include <jsi/jsi.h>

#include <memory>
#include <optional>
#include <set>
#include <string>
#include <utility>

namespace facebook::react {

struct PropsParserContext {};

class RawValue final {
 public:
  RawValue(jsi::Runtime& runtime, jsi::Value&& value) : runtime_(&runtime), value_(std::move(value)) {}
  explicit operator std::pair<jsi::Runtime*, jsi::Value>() const { return {runtime_, jsi::Value(*runtime_, value_)}; }

 private:
  jsi::Runtime* runtime_;
  jsi::Value value_;
};

class RawProps final {
 public:
  // `present` keeps the names of the props that had a value in the last render.
  RawProps(jsi::Runtime& runtime, const jsi::Object& props, std::set<std::string>& present)
      : runtime_(runtime), props_(props), present_(present) {}

  // Like Fabric, returns null once for a prop that was removed, and nothing for a prop that was not there before.
  const RawValue* at(const char* name) const {
    jsi::Value value = props_.getProperty(runtime_, name);
    if (value.isUndefined()) {
      if (present_.erase(name) == 0) return nullptr;
      value = jsi::Value::null();
    } else {
      present_.insert(name);
    }
    return &current_.emplace(runtime_, std::move(value));
  }

 private:
  jsi::Runtime& runtime_;
  const jsi::Object& props_;
  std::set<std::string>& present_;
  mutable std::optional<RawValue> current_;
};

class Props {
 public:
  virtual ~Props() = default;
};

class ViewProps : public Props {
 public:
  ViewProps() = default;
  ViewProps(const PropsParserContext&, const ViewProps&, const RawProps&, bool (*)(const std::string&)) {}
};

class ViewEventEmitter {};

class State {
 public:
  virtual ~State() = default;
};

template <typename Data>
class ConcreteState final : public State {
 public:
  explicit ConcreteState(Data data) : data_(std::move(data)) {}
  const Data& getData() const { return data_; }

 private:
  Data data_;
};

template <const char* name, typename TProps, typename TEventEmitter, typename TState>
struct ConcreteViewShadowNode {
  using ConcreteProps = TProps;
  using ConcreteStateData = TState;
  static const char* Name() { return name; }
  static std::shared_ptr<const TProps> defaultSharedProps() {
    static const auto props = std::make_shared<const TProps>();
    return props;
  }
};

struct ComponentDescriptorProvider {
  std::string name;
  std::shared_ptr<const Props> (*createProps)(const Props* previous, const RawProps&);
  std::shared_ptr<const State> (*createState)(const std::shared_ptr<const Props>&);
  bool (*hasSameProps)(const Props&, const Props&);
};

template <typename TDescriptor>
ComponentDescriptorProvider concreteComponentDescriptorProvider() {
  using Node = typename TDescriptor::ShadowNode;
  using ConcreteProps = typename Node::ConcreteProps;
  using StateData = typename Node::ConcreteStateData;
  return {
      .name = Node::Name(),
      .createProps = [](const Props* previous, const RawProps& raw) -> std::shared_ptr<const Props> {
        const auto& source = previous ? static_cast<const ConcreteProps&>(*previous) : *Node::defaultSharedProps();
        return std::make_shared<const ConcreteProps>(PropsParserContext{}, source, raw);
      },
      .createState = [](const std::shared_ptr<const Props>& props) -> std::shared_ptr<const State> {
        return std::make_shared<const ConcreteState<StateData>>(StateData(std::static_pointer_cast<const ConcreteProps>(props)));
      },
      .hasSameProps =
          [](const Props& a, const Props& b) {
            return static_cast<const ConcreteProps&>(a).hasSameProps(static_cast<const ConcreteProps&>(b));
          },
  };
}

} // namespace facebook::react

namespace margelo::nitro {

using namespace facebook;

template <typename TShadowNode>
struct ViewComponentDescriptor {
  using ShadowNode = TShadowNode;
};

template <typename TProps>
class ViewPropsHolderState final {
 public:
  explicit ViewPropsHolderState(std::shared_ptr<const TProps> props) : props_(std::move(props)) {}
  const std::shared_ptr<const TProps>& getProps() const { return props_; }

 private:
  std::shared_ptr<const TProps> props_;
};

} // namespace margelo::nitro
