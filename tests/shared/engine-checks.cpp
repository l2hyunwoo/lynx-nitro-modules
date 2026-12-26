// Checks of the patched JSI runtime and Nitro core that every engine must pass. PrimJS's Node-API differs from Node's:
// functions are not constructors, and napi_wrap data and weak references are found through the prototype chain.
#include "engine-checks.hpp"

#include <NitroModules/HybridClassRegistry.hpp>
#include <NitroModules/HybridObject.hpp>
#include <NitroModules/JSIConverter.hpp>

#include <algorithm>
#include <array>
#include <functional>
#include <map>
#include <memory>
#include <stdexcept>
#include <string>
#include <vector>

using namespace facebook;
using namespace margelo::nitro;

namespace {

class HybridCounter : public virtual HybridObject {
 public:
  explicit HybridCounter(double value) : value_(value) {}
  static std::shared_ptr<HybridCounter> create(double value) { return std::make_shared<HybridCounter>(value); }
  static double twice(double value) { return value * 2; }
  static double read(const std::shared_ptr<HybridCounter>& counter) { return counter->value_; }
  double value() { return value_; }
  void setValue(double value) { value_ = value; }

  struct Class {
    using Base = HybridObject::Class;
    static constexpr const char* name = "Counter";
    static const std::shared_ptr<const HybridClass>& get() {
      static const auto hybridClass = HybridClass::create<Class>([](HybridClass& clazz) {
        clazz.registerHybridConstructor(&HybridCounter::create);
        clazz.registerStaticHybridMethod("twice", &HybridCounter::twice);
        clazz.registerStaticHybridMethod("read", &HybridCounter::read);
        clazz.registerHybridMethod("value", &HybridCounter::value);
        clazz.registerHybridProperty("count", &HybridCounter::value, &HybridCounter::setValue);
      });
      return hybridClass;
    }
  };
  const std::shared_ptr<const HybridClass>& getHybridClass() override { return Class::get(); }

 private:
  double value_;
};

// Nitro checks the type of a final class differently.
class HybridLabel final : public virtual HybridObject {
 public:
  static std::shared_ptr<HybridLabel> create() { return std::make_shared<HybridLabel>(); }
  std::string text() { return text_; }
  void setText(const std::string& text) { text_ = text; }

  struct Class {
    using Base = HybridObject::Class;
    static constexpr const char* name = "Label";
    static const std::shared_ptr<const HybridClass>& get() {
      static const auto hybridClass = HybridClass::create<Class>([](HybridClass& clazz) {
        clazz.registerHybridConstructor(&HybridLabel::create);
        clazz.registerHybridMethod("read", &HybridLabel::text);
        clazz.registerHybridProperty("text", &HybridLabel::text, &HybridLabel::setText);
      });
      return hybridClass;
    }
  };
  const std::shared_ptr<const HybridClass>& getHybridClass() override { return Class::get(); }

 private:
  std::string text_ = "label";
};

struct State final : jsi::NativeState {
  State(int id, int& destroyed) : id(id), destroyed(destroyed) {}
  ~State() override { ++destroyed; }
  int id;
  int& destroyed;
};

void expect(bool condition, const char* what) {
  if (!condition) throw std::runtime_error(std::string("expected: ") + what);
}

jsi::Value run(jsi::Runtime& rt, const std::string& body, jsi::Value argument = jsi::Value::undefined()) {
  return rt.global().getPropertyAsFunction(rt, "Function").call(rt, "arg", body).getObject(rt).getFunction(rt).call(rt, argument);
}

jsi::Object childOf(jsi::Runtime& rt, const jsi::Object& prototype) {
  return jsi::Object::create(rt, jsi::Value(rt, prototype));
}

// JS cannot start a GC here, so allocate until the engine runs one.
bool collectUntil(jsi::Runtime& rt, const std::function<bool()>& done) {
  for (int i = 0; i < 400 && !done(); ++i) {
    jsi::Scope scope(rt);
    run(rt, "for (var i = 0; i < 20000; i++) { var a = { b: { c: [i] } }; a.b.a = a; }");
  }
  return done();
}

void scripts(jsi::Runtime& rt) {
  auto evaluate = [&](const char* source) { return rt.evaluateJavaScript(std::make_shared<jsi::StringBuffer>(source), "check.js"); };
  expect(evaluate("(12)").asNumber() == 12, "a script that ends with a parenthesis");
  expect(evaluate("12").asNumber() == 12, "a script that ends with a digit");
  expect(evaluate("12 // comment").asNumber() == 12, "a script that ends with a comment");
}

void classes(jsi::Runtime& rt) {
  jsi::Object holder(rt);
  holder.setProperty(rt, "Counter", HybridCounter::Class::get()->getOrCreateJSClass(rt).constructor);
  holder.setProperty(rt, "Base", HybridObject::Class::get()->getOrCreateJSClass(rt).constructor);
  auto failed = run(rt, R"(
    var Counter = arg.Counter, Base = arg.Base;
    var counter = new Counter(3);
    function message(f) { try { f(); return 'no error'; } catch (error) { return error.message; } }
    class Derived extends Counter { constructor() { super(8); } }
    var results = {
      'new': counter.value() === 3,
      'instanceof': counter instanceof Counter && counter instanceof Base && !({} instanceof Counter),
      'constructor': counter.constructor === Counter && Object.getPrototypeOf(counter) === Counter.prototype,
      'static method': Counter.twice(4) === 8,
      'inherited statics': Object.getPrototypeOf(Counter) === Base,
      'name and length': Counter.name === 'Counter' && Counter.length === 1,
      'super()': new Derived().value() === 8,
      'without new': Counter(5).value() === 5,
      'wrong arguments': /Counter/.test(message(function () { new Counter(); })),
      'object as an argument': Counter.read(counter) === 3,
      'argument without native state': /Cannot convert/.test(message(function () { Counter.read({}); })),
      'disposed argument': message(function () { var c = new Counter(1); c.dispose(); Counter.read(c); }) !== 'no error',
      'method without native state': message(function () { Counter.prototype.value.call({}); }) !== 'no error',
      'method after dispose()': message(function () { var c = new Counter(1); c.dispose(); c.value(); }) !== 'no error',
      'no constructor': /has no public constructor/.test(message(function () { new Base(); })),
    };
    return Object.keys(results).filter(function (name) { return !results[name]; }).join(', ');
  )", std::move(holder));
  auto names = failed.getString(rt).utf8(rt);
  if (!names.empty()) throw std::runtime_error("failed: " + names);
}

// Nitro must reject a wrong `this` in release builds too, where it would otherwise use a null pointer.
void membersCheckThis(jsi::Runtime& rt) {
  int destroyed = 0;
  jsi::Object other(rt);
  other.setNativeState(rt, std::make_shared<State>(1, destroyed));
  jsi::Object holder(rt);
  holder.setProperty(rt, "Counter", HybridCounter::Class::get()->getOrCreateJSClass(rt).constructor);
  holder.setProperty(rt, "Label", HybridLabel::Class::get()->getOrCreateJSClass(rt).constructor);
  holder.setProperty(rt, "other", other);
  auto failed = run(rt, R"(
    var counter = new arg.Counter(3), label = new arg.Label(), disposed = new arg.Counter(1);
    disposed.dispose();
    function accessor(object, name) { return Object.getOwnPropertyDescriptor(Object.getPrototypeOf(object), name); }
    var members = {
      'Counter method': [counter.value, counter, label],
      'Counter getter': [accessor(counter, 'count').get, counter, label],
      'Counter setter': [accessor(counter, 'count').set, counter, label, 4],
      'Label method': [label.read, label, counter],
      'Label getter': [accessor(label, 'text').get, label, counter],
      'Label setter': [accessor(label, 'text').set, label, counter, 'new'],
      'inherited method': [counter.toString, counter, arg.other],
    };
    var failed = [];
    Object.keys(members).forEach(function (name) {
      var member = members[name][0], own = members[name][1], wrong = members[name][2], args = members[name].slice(3);
      var receivers = {
        'undefined': undefined, 'null': null, 'a number': 5, 'a string': 'text', 'a plain object': {},
        'the prototype': Object.getPrototypeOf(own), 'an inheriting object': Object.create(own), 'a disposed object': disposed,
        'another class': wrong, 'another native state': arg.other,
      };
      Object.keys(receivers).forEach(function (receiver) {
        try {
          member.apply(receivers[receiver], args);
          failed.push(name + ' on ' + receiver + ': no error');
        } catch (error) {
          if (!(error instanceof TypeError)) failed.push(name + ' on ' + receiver + ': ' + error);
        }
      });
      try {
        args.length ? member(args[0]) : member();
        failed.push(name + ' without an object: no error');
      } catch (error) {
        if (!(error instanceof TypeError)) failed.push(name + ' without an object: ' + error);
      }
      member.apply(own, args);
    });
    if (counter.count !== 4 || label.text !== 'new') failed.push('the right object');
    return failed.join('; ');
  )", std::move(holder));
  other.setNativeState(rt, nullptr); // It refers to `destroyed`.
  auto names = failed.getString(rt).utf8(rt);
  if (!names.empty()) throw std::runtime_error("failed: " + names);
}

// A host function can store its argument and then fail. The runtime makes the stored reference while the exception is
// already pending.
void objectsKeptByAFailingFunction(jsi::Runtime& rt) {
  std::shared_ptr<jsi::Object> kept;
  auto keep = jsi::Function::createFromHostFunction(rt, jsi::PropNameID::forAscii(rt, "keep"), 1,
                                                    [&kept](jsi::Runtime& rt, const jsi::Value&, const jsi::Value* args, size_t) -> jsi::Value {
                                                      kept = std::make_shared<jsi::Object>(args[0].getObject(rt));
                                                      throw std::runtime_error("kept");
                                                    });
  auto message = run(rt, "try { arg({ x: 7 }); } catch (error) { return error.message; }", std::move(keep));
  expect(message.getString(rt).utf8(rt).find("kept") != std::string::npos, "the error of the host function");
  expect(kept->getProperty(rt, "x").asNumber() == 7, "the kept object");
}

void nativeStateIsPerObject(jsi::Runtime& rt) {
  int destroyed = 0;
  jsi::Object prototype(rt);
  jsi::Object first = childOf(rt, prototype);
  jsi::Object second = childOf(rt, prototype);
  first.setNativeState(rt, std::make_shared<State>(1, destroyed));
  expect(!second.hasNativeState(rt), "a sibling has no native state");
  second.setNativeState(rt, std::make_shared<State>(2, destroyed));
  expect(first.getNativeState<State>(rt)->id == 1, "the first object keeps its native state");
  expect(second.getNativeState<State>(rt)->id == 2, "the second object has its own native state");
  expect(destroyed == 0, "no native state was destroyed");
  jsi::Object child = childOf(rt, first);
  expect(!child.hasNativeState(rt), "native state is not inherited");
  child.setNativeState(rt, std::make_shared<State>(3, destroyed));
  expect(first.getNativeState<State>(rt)->id == 1, "a child does not replace the native state of its prototype");
  first.setNativeState(rt, nullptr);
  second.setNativeState(rt, nullptr);
  child.setNativeState(rt, nullptr);
  expect(destroyed == 3, "every native state was destroyed once");
}

void hostObjectsDoNotSeeNativeState(jsi::Runtime& rt) {
  struct Host final : jsi::HostObject {
    int gets = 0;
    jsi::Value get(jsi::Runtime&, const jsi::PropNameID&) override {
      ++gets;
      return 1;
    }
  };
  int destroyed = 0;
  auto host = std::make_shared<Host>();
  jsi::Object object = jsi::Object::createFromHostObject(rt, host);
  expect(!object.hasNativeState(rt), "a host object has no native state");
  object.setNativeState(rt, std::make_shared<State>(1, destroyed));
  expect(object.hasNativeState(rt) && object.getNativeState<State>(rt)->id == 1, "a host object can get a native state");
  object.setNativeState(rt, nullptr);
  expect(destroyed == 1 && !object.hasNativeState(rt), "the native state was removed");
  expect(host->gets == 0, "the host object was not asked for the native state");
}

void nativeStateIsReleasedOnce(jsi::Runtime& rt) {
  // One counter per object, because some engines free the previous object while the next one is in use.
  static std::array<int, 10> destroyed;
  destroyed = {};
  {
    jsi::Scope scope(rt);
    jsi::Object prototype(rt);
    for (int i = 0; i < 10; ++i) {
      jsi::Object object = childOf(rt, prototype);
      object.setNativeState(rt, std::make_shared<State>(i, destroyed[i]));
      expect(destroyed[i] == 0, "setting does not destroy the new native state");
      object.setNativeState(rt, std::make_shared<State>(i, destroyed[i]));
      expect(destroyed[i] == 1, "replacing destroys the old native state");
    }
  }
  auto all = [](int count) { return std::ranges::all_of(destroyed, [count](int value) { return value == count; }); };
  expect(collectUntil(rt, [&] { return all(2); }), "GC destroys the native state of collected objects");
  collectUntil(rt, [] { return false; });
  expect(all(2), "no native state is destroyed twice");
}

void weakObjectsOfOnePrototype(jsi::Runtime& rt) {
  static int destroyed;
  destroyed = 0;
  // Used in two scopes, so the runtime holds the prototype with a Node-API reference.
  auto prototype = std::make_unique<jsi::Object>(rt);
  std::vector<jsi::WeakObject> weak;
  jsi::Object kept = [&] {
    jsi::Scope scope(rt);
    return jsi::Object(rt);
  }();
  {
    jsi::Scope scope(rt);
    for (int i = 0; i < 10; ++i) {
      jsi::Object object = childOf(rt, *prototype);
      object.setNativeState(rt, std::make_shared<State>(i, destroyed));
      weak.emplace_back(rt, object);
      if (i == 0) kept.setProperty(rt, "object", object);
    }
  }
  expect(collectUntil(rt, [] { return destroyed == 9; }), "GC destroys nine of ten objects");
  {
    jsi::Scope scope(rt);
    for (int i = 0; i < 10; ++i) {
      jsi::Value value = weak[i].lock(rt);
      if (i == 0) {
        expect(value.isObject() && value.getObject(rt).getNativeState<State>(rt)->id == 0, "the live object can be locked");
      } else {
        expect(value.isUndefined(), "a collected object cannot be locked");
      }
    }
  }
}

const std::map<std::string, void (*)(jsi::Runtime&)> kChecks = {
    {"scripts", scripts},
    {"classes", classes},
    {"membersCheckThis", membersCheckThis},
    {"objectsKeptByAFailingFunction", objectsKeptByAFailingFunction},
    {"nativeStateIsPerObject", nativeStateIsPerObject},
    {"hostObjectsDoNotSeeNativeState", hostObjectsDoNotSeeNativeState},
    {"nativeStateIsReleasedOnce", nativeStateIsReleasedOnce},
    {"weakObjectsOfOnePrototype", weakObjectsOfOnePrototype},
};

} // namespace

void lynxnitro::runEngineCheck(jsi::Runtime& rt, const std::string& name) {
  jsi::Scope scope(rt);
  kChecks.at(name)(rt);
}
