#include <LynxNitro/view/HybridViewState.hpp>

#include <NitroModules/HybridClass.hpp>

#include <map>
#include <stdexcept>

namespace lynxnitro {
namespace {

// Never destroyed, because other threads can still use it while the process exits.
struct Registry {
  std::mutex mutex;
  int lastId = 0;
  std::map<std::string, react::ComponentDescriptorProvider> components;
  std::map<int, std::weak_ptr<HybridViewState>> states;
};

Registry& registry() {
  static auto& value = *new Registry;
  return value;
}

int nextId() {
  std::lock_guard lock(registry().mutex);
  return ++registry().lastId;
}

} // namespace

const std::shared_ptr<const margelo::nitro::HybridClass>& HybridViewState::Class::get() {
  static const auto value = margelo::nitro::HybridClass::create<Class>([](margelo::nitro::HybridClass& hybridClass) {
    hybridClass.registerHybridConstructor(&HybridViewState::create);
    hybridClass.registerRawHybridMethod("setProps", 1, &HybridViewState::setProps);
  });
  return value;
}

void HybridViewState::registerComponent(react::ComponentDescriptorProvider component) {
  std::lock_guard lock(registry().mutex);
  // A second registration must not replace the first one, which states refer to.
  registry().components.try_emplace(component.name, component);
}

std::shared_ptr<HybridViewState> HybridViewState::create(const std::string& name) {
  const react::ComponentDescriptorProvider* component = nullptr;
  {
    std::lock_guard lock(registry().mutex);
    auto it = registry().components.find(name);
    if (it == registry().components.end()) {
      throw std::runtime_error("The view \"" + name + "\" is not registered. Is the native code of its module in the app?");
    }
    component = &it->second;
  }
  auto state = std::make_shared<HybridViewState>(*component);
  std::lock_guard lock(registry().mutex);
  registry().states.emplace(state->id_, state);
  return state;
}

HybridViewState::HybridViewState(const react::ComponentDescriptorProvider& component) : component_(component), id_(nextId()) {}

HybridViewState::~HybridViewState() {
  dispose();
}

std::optional<HybridViewState::Snapshot> HybridViewState::find(int id) {
  std::shared_ptr<HybridViewState> state;
  {
    std::lock_guard lock(registry().mutex);
    auto it = registry().states.find(id);
    if (it == registry().states.end()) return std::nullopt;
    state = it->second.lock();
  }
  if (state == nullptr) return std::nullopt;
  std::lock_guard lock(state->mutex_);
  if (state->props_ == nullptr) return std::nullopt;
  return Snapshot{.component = &state->component_, .props = state->props_};
}

jsi::Value HybridViewState::setProps(jsi::Runtime& runtime, const jsi::Value&, const jsi::Value* args, size_t) {
  jsi::Object object = args[0].asObject(runtime);
  // A prop that cannot be converted throws. Then nothing was applied, so the next call must compare with the old names.
  auto present = present_;
  auto props = component_.createProps(props_.get(), react::RawProps(runtime, object, present));
  present_ = std::move(present);
  if (props_ == nullptr || !component_.hasSameProps(*props, *props_)) {
    std::lock_guard lock(mutex_);
    std::swap(props_, props);
    version_++;
  }
  return jsi::String::createFromAscii(runtime, std::to_string(id_) + ":" + std::to_string(version_));
}

void HybridViewState::dispose() {
  {
    std::lock_guard lock(registry().mutex);
    if (registry().states.erase(id_) == 0) return;
  }
  // Destroying props can run other code, so do it without the lock.
  std::shared_ptr<const react::Props> props;
  {
    std::lock_guard lock(mutex_);
    std::swap(props, props_);
  }
  dropHybridView(id_);
}

} // namespace lynxnitro
