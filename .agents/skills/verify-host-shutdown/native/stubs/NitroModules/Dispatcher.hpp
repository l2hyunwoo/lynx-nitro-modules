// The Dispatcher interface without JSI, including the vendored cancellable extension.
#pragma once
#include <functional>
#include <stdexcept>
#define NITRO_DISPATCHER_CANCELLABLE 1
namespace facebook::jsi {
class Runtime;
}
namespace margelo::nitro {
class Dispatcher {
 public:
  virtual ~Dispatcher() = default;
  virtual void runSync(std::function<void()>&&) = 0;
  virtual void runAsync(std::function<void()>&&) = 0;
  virtual void runAsyncCancellable(std::function<void()>&&, std::function<void()>&&) = 0;
  virtual bool isOnDispatcher() = 0;
  virtual void leaveJS(facebook::jsi::Runtime&) noexcept {}
};
} // namespace margelo::nitro
