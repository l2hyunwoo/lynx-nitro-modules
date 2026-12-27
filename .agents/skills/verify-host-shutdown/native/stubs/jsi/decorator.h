#pragma once
#include <jsi/jsi.h>
namespace facebook::jsi {
template <typename Plain>
class RuntimeDecorator : public Plain {
 protected:
  explicit RuntimeDecorator(Plain&) {}
};
} // namespace facebook::jsi
