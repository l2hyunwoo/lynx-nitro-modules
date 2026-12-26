#pragma once

#include <LynxNitro/view/Fabric.hpp>
#include <NitroModules/HybridObject.hpp>

#include <mutex>

namespace lynxnitro {

using namespace facebook;

/**
 * The props of one mounted component. JS owns it and converts the props on its own thread. The element gets only the id,
 * with which the UI thread finds the latest props.
 */
class HybridViewState final : public margelo::nitro::HybridObject {
 public:
  struct Snapshot {
    const react::ComponentDescriptorProvider* component;
    std::shared_ptr<const react::Props> props;
  };
  struct Class {
    using Base = margelo::nitro::HybridObject::Class;
    static constexpr const char* name = "LynxNitroViewState";
    static const std::shared_ptr<const margelo::nitro::HybridClass>& get();
  };

  static void registerComponent(react::ComponentDescriptorProvider component);
  /** Empty when the component is unmounted. */
  static std::optional<Snapshot> find(int id);

  static std::shared_ptr<HybridViewState> create(const std::string& name);
  explicit HybridViewState(const react::ComponentDescriptorProvider& component);
  ~HybridViewState() override;

  /** Returns the element's attribute for these props: "<id>:<version>". */
  jsi::Value setProps(jsi::Runtime& runtime, const jsi::Value&, const jsi::Value* args, size_t count);
  /** The component was unmounted. JS calls this; without it, the end of the object counts. */
  void dispose() override;

 protected:
  const std::shared_ptr<const margelo::nitro::HybridClass>& getHybridClass() override { return Class::get(); }

 private:
  const react::ComponentDescriptorProvider& component_;
  const int id_;
  int version_ = 0;
  std::set<std::string> present_; // the props that had a value in the last render
  std::mutex mutex_;
  std::shared_ptr<const react::Props> props_;
};

/** Implemented by each platform: tells the view that shows this component that it was unmounted. Any thread. */
void dropHybridView(int id) noexcept;

} // namespace lynxnitro
