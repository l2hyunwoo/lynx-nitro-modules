#pragma once

#include <fbjni/fbjni.h>

#include <array>
#include <atomic>
#include <cstddef>
#include <functional>
#include <stdexcept>
#include <type_traits>
#include <utility>

namespace lynxnitro {

// Lynx's JS thread calls native code, finalizers included, with no Java frame of the app below it. JNI's FindClass then
// sees only system classes, and nothing frees leftover local references. Generated Nitro code needs app classes.
// wrap() returns a function that runs `callback` inside a Java frame of this library's class loader.
//
// Node-API gives a callback only its user data, which already belongs to the caller. Each distinct callback therefore
// gets its own trampoline; callers pass a few static functions, not one per JS function.
template <typename Callback>
class JavaFrame;

template <typename Result, typename... Args>
class JavaFrame<Result (*)(Args...)> {
 public:
  using Callback = Result (*)(Args...);

  static Callback wrap(Callback callback) {
    if (callback == nullptr) return nullptr;
    for (size_t i = 0; i < kSlots; ++i) {
      Callback current = nullptr;
      if (callbacks_[i].compare_exchange_strong(current, callback) || current == callback) return kTrampolines[i];
    }
    throw std::runtime_error("Too many distinct Node-API callbacks");
  }

 private:
  static constexpr size_t kSlots = 32;

  template <size_t Slot>
  static Result trampoline(Args... args) {
    Callback callback = callbacks_[Slot].load(std::memory_order_acquire);
    if constexpr (std::is_void_v<Result>) {
      auto run = [&] { callback(args...); };
      facebook::jni::ThreadScope::WithClassLoader(std::ref(run));
    } else {
      Result result{};
      auto run = [&] { result = callback(args...); };
      facebook::jni::ThreadScope::WithClassLoader(std::ref(run));
      return result;
    }
  }

  template <size_t... Slots>
  static constexpr std::array<Callback, kSlots> trampolines(std::index_sequence<Slots...>) {
    return {&trampoline<Slots>...};
  }

  static inline std::array<std::atomic<Callback>, kSlots> callbacks_{};
  static inline const std::array<Callback, kSlots> kTrampolines = trampolines(std::make_index_sequence<kSlots>{});
};

} // namespace lynxnitro
