// Desktop definitions of platform wrappers that nitrogen only declares (M0 R1 (b)). Test host only.
#include "stub-object.hpp"
#include <NitroTest/HybridBaseSpecCxx.hpp>
#include <NitroTest/HybridChildSpecCxx.hpp>
#include <NitroTest/HybridGrandchildSpecCxx.hpp>
#include <NitroTest/HybridPlatformObjectSpecCxx.hpp>
#include <NitroTest/HybridSomeExternalObjectSpecCxx+NitroTestExternal.hpp>
#include <NitroTest/Size.hpp>
#include <NitroTest/Car.hpp>
#include <NitroTest/OptionalPrimitivesHolder.hpp>
namespace margelo::nitro {
using lynxnitro::desktop::makeStubByRegistry;
[[noreturn]] static void unavailable() { throw std::runtime_error("platform fixture unavailable on desktop"); }
test::HybridBaseSpecCxx test::HybridBaseSpecCxx::fromNative(const std::shared_ptr<HybridObject>& value) {
  if (!value) throw std::invalid_argument("null desktop fixture");
  return test::HybridBaseSpecCxx(value);
}
test::HybridBaseSpecCxx JSIConverter<test::HybridBaseSpecCxx>::fromJSI(jsi::Runtime& rt, const jsi::Value& value) {
  unavailable();
}
jsi::Value JSIConverter<test::HybridBaseSpecCxx>::toJSI(jsi::Runtime& rt, const test::HybridBaseSpecCxx& value) { return value.getNativeObject()->toObject(rt); }
bool JSIConverter<test::HybridBaseSpecCxx>::canConvert(jsi::Runtime&, const jsi::Value&) { return false; }
test::HybridChildSpecCxx test::HybridChildSpecCxx::fromNative(const std::shared_ptr<HybridObject>& value) {
  if (!value) throw std::invalid_argument("null desktop fixture");
  return test::HybridChildSpecCxx(value);
}
test::HybridChildSpecCxx JSIConverter<test::HybridChildSpecCxx>::fromJSI(jsi::Runtime& rt, const jsi::Value& value) {
  unavailable();
}
jsi::Value JSIConverter<test::HybridChildSpecCxx>::toJSI(jsi::Runtime& rt, const test::HybridChildSpecCxx& value) { return value.getNativeObject()->toObject(rt); }
bool JSIConverter<test::HybridChildSpecCxx>::canConvert(jsi::Runtime&, const jsi::Value&) { return false; }
test::HybridGrandchildSpecCxx test::HybridGrandchildSpecCxx::fromNative(const std::shared_ptr<HybridObject>& value) {
  if (!value) throw std::invalid_argument("null desktop fixture");
  return test::HybridGrandchildSpecCxx(value);
}
test::HybridGrandchildSpecCxx JSIConverter<test::HybridGrandchildSpecCxx>::fromJSI(jsi::Runtime& rt, const jsi::Value& value) {
  unavailable();
}
jsi::Value JSIConverter<test::HybridGrandchildSpecCxx>::toJSI(jsi::Runtime& rt, const test::HybridGrandchildSpecCxx& value) { return value.getNativeObject()->toObject(rt); }
bool JSIConverter<test::HybridGrandchildSpecCxx>::canConvert(jsi::Runtime&, const jsi::Value&) { return false; }
test::HybridPlatformObjectSpecCxx test::HybridPlatformObjectSpecCxx::fromNative(const std::shared_ptr<HybridObject>& value) {
  if (!value) throw std::invalid_argument("null desktop fixture");
  return test::HybridPlatformObjectSpecCxx(value);
}
test::HybridPlatformObjectSpecCxx JSIConverter<test::HybridPlatformObjectSpecCxx>::fromJSI(jsi::Runtime& rt, const jsi::Value& value) {
  unavailable();
}
jsi::Value JSIConverter<test::HybridPlatformObjectSpecCxx>::toJSI(jsi::Runtime& rt, const test::HybridPlatformObjectSpecCxx& value) { return value.getNativeObject()->toObject(rt); }
bool JSIConverter<test::HybridPlatformObjectSpecCxx>::canConvert(jsi::Runtime&, const jsi::Value&) { return false; }
test::adapters::NitroTestExternal::HybridSomeExternalObjectSpecCxx test::adapters::NitroTestExternal::HybridSomeExternalObjectSpecCxx::fromNative(const std::shared_ptr<HybridObject>& value) {
  if (!value) throw std::invalid_argument("null desktop fixture");
  return test::adapters::NitroTestExternal::HybridSomeExternalObjectSpecCxx(value);
}
test::adapters::NitroTestExternal::HybridSomeExternalObjectSpecCxx JSIConverter<test::adapters::NitroTestExternal::HybridSomeExternalObjectSpecCxx>::fromJSI(jsi::Runtime& rt, const jsi::Value& value) {
  unavailable();
}
jsi::Value JSIConverter<test::adapters::NitroTestExternal::HybridSomeExternalObjectSpecCxx>::toJSI(jsi::Runtime& rt, const test::adapters::NitroTestExternal::HybridSomeExternalObjectSpecCxx& value) { return value.getNativeObject()->toObject(rt); }
bool JSIConverter<test::adapters::NitroTestExternal::HybridSomeExternalObjectSpecCxx>::canConvert(jsi::Runtime&, const jsi::Value&) { return false; }
namespace test {
HybridPlatformObjectSpecCxx HybridPlatformObjectSpecCxx::create() { return fromNative(makeStubByRegistry("test.PlatformObject")); }
HybridGrandchildSpecCxx HybridGrandchildSpecCxx::create() { return fromNative(makeStubByRegistry("test.Grandchild")); }
double HybridBaseSpecCxx::getBaseValue() const { unavailable(); }
Size HybridBaseSpecCxx::bounceSize(const Size&) const { unavailable(); }
SizeUnit HybridBaseSpecCxx::bounceSizeUnit(SizeUnit) const { unavailable(); }
Promise<Size> HybridBaseSpecCxx::mapSize(const Size&, const Callback<Size(const Size&)>&) const { unavailable(); }
double HybridChildSpecCxx::getChildValue() const { unavailable(); }
std::variant<std::string, Car> HybridChildSpecCxx::bounceVariant(const std::variant<std::string, Car>&) const { unavailable(); }
double HybridGrandchildSpecCxx::getGrandchildValue() const { unavailable(); }
std::string HybridPlatformObjectSpecCxx::getOSVersion() const { unavailable(); }
HybridBaseSpecCxx HybridPlatformObjectSpecCxx::createBase() const { unavailable(); }
HybridChildSpecCxx HybridPlatformObjectSpecCxx::createChild() const { unavailable(); }
HybridBaseSpecCxx HybridPlatformObjectSpecCxx::createAlternativeBase() const { unavailable(); }
adapters::NitroTestExternal::HybridSomeExternalObjectSpecCxx HybridPlatformObjectSpecCxx::createInternalObject() const { unavailable(); }
namespace adapters::NitroTestExternal {
Callback<void(double)> HybridSomeExternalObjectSpecCxx::getNumberCallback() const { unavailable(); }
void HybridSomeExternalObjectSpecCxx::setNumberCallback(const Callback<void(double)>&) const { unavailable(); }
std::string HybridSomeExternalObjectSpecCxx::getValue() const { unavailable(); }
OptionalPrimitivesHolder HybridSomeExternalObjectSpecCxx::createOptionalPrimitivesHolder(const std::optional<double>&, const std::optional<bool>&, const std::optional<uint64_t>&, const std::optional<int64_t>&) const { unavailable(); }
}
}
}
