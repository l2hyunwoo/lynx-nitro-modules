// The part of JSI that EnvHost.cpp uses: a runtime that owns data.
#pragma once
#include <cstddef>
#include <cstdint>
#include <functional>
#include <memory>
namespace facebook::jsi {
class UUID {
 public:
  constexpr UUID(uint64_t value = 0) : value_(value) {}
  constexpr bool operator==(const UUID& other) const { return value_ == other.value_; }
  struct Hash { size_t operator()(const UUID& id) const noexcept { return std::hash<uint64_t>{}(id.value_); } };
 private:
  uint64_t value_;
};
class Runtime {
 public:
  virtual ~Runtime() = default;
  // Test access; the real setRuntimeData wraps these two.
  void put(const UUID& key, const void* value, void (*deleter)(const void*)) { setRuntimeDataImpl(key, value, deleter); }
 protected:
  virtual void setRuntimeDataImpl(const UUID&, const void*, void (*)(const void*)) {}
  virtual const void* getRuntimeDataImpl(const UUID&) { return nullptr; }
};
} // namespace facebook::jsi
