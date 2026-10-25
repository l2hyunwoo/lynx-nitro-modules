#pragma once
// Desktop-only base for registry stubs of Swift/Kotlin fixtures (M0 R1 (a)). Never part of the product library.
#include <NitroModules/HybridClassRegistry.hpp>
#include <NitroModules/HybridObject.hpp>
#include <NitroModules/JSIConverter.hpp>

#include <stdexcept>
#include <string>

namespace lynxnitro::desktop {

using namespace margelo::nitro;
using namespace facebook;

inline constexpr const char* kUnavailable = "platform fixture unavailable on desktop";

class StubObject : public HybridObject {
 public:
  [[noreturn]] static void fail() { throw std::runtime_error(kUnavailable); }
  jsi::Value unavailable(jsi::Runtime&, const jsi::Value&, const jsi::Value*, size_t) { fail(); }
  double unavailableGetter() { fail(); }
  // shortcut: setters take a number, so a non-number assignment fails in conversion first; no desktop case assigns one.
  void unavailableSetter(double) { fail(); }
  template <typename T>
  jsi::Value make(jsi::Runtime& runtime, const jsi::Value&, const jsi::Value*, size_t) {
    return T::constructor()->toObject(runtime);
  }
};

void registerStubs();
void registerCppFixtures();
std::shared_ptr<HybridObject> makeStubByRegistry(const std::string& id);

} // namespace lynxnitro::desktop
