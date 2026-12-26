// Adds the C++ class of the template module to the desktop addon, and a stand-in for its Swift and Kotlin class.
#include <NitroExample/HybridCalculatorSpec.hpp>
#include <NitroModules/HybridClass.hpp>
#include <NitroModules/HybridClassRegistry.hpp>
#include <NitroModules/HybridObject.hpp>

#include <memory>
#include <string>

namespace margelo::nitro::example {

class DesktopGreeter : public virtual HybridObject {
public:
  struct Class {
    using Base = HybridObject::Class;
    static constexpr const char* name = "Greeter";
    static const std::shared_ptr<const HybridClass>& get() {
      static const auto hybridClass = HybridClass::create<Class>([](HybridClass& clazz) {
        clazz.registerHybridMethod("greet", &DesktopGreeter::greet);
        clazz.registerHybridConstructor(&DesktopGreeter::create);
      });
      return hybridClass;
    }
  };

  static std::shared_ptr<DesktopGreeter> create() {
    return std::make_shared<DesktopGreeter>();
  }
  std::string greet(const std::string& name) {
    return "Hello " + name + ", from the desktop stand-in";
  }

protected:
  const std::shared_ptr<const HybridClass>& getHybridClass() override {
    return Class::get();
  }
};

namespace {
const bool registered = [] {
  HybridClassRegistry::registerHybridClass("example.Calculator", HybridCalculatorSpec::Class::get());
  HybridClassRegistry::registerHybridClass("example.Greeter", DesktopGreeter::Class::get());
  return true;
}();
} // namespace

} // namespace margelo::nitro::example
