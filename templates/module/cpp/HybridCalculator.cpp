#include "HybridCalculator.hpp"

#include <chrono>
#include <numeric>
#include <stdexcept>
#include <thread>

namespace margelo::nitro::example {

double HybridCalculator::add(double a, double b) {
  return a + b;
}

double HybridCalculator::divide(double a, double b) {
  if (b == 0) throw std::invalid_argument("Cannot divide by zero");
  return a / b;
}

Promise<double> HybridCalculator::sum(const std::vector<double>& values) {
  return Promise<double>::async([values] { return std::accumulate(values.begin(), values.end(), 0.0); });
}

Promise<void> HybridCalculator::countDown(double from, const Callback<void(double)>& onTick) {
  return Promise<void>::async([from, onTick] {
    for (double remaining = from; remaining > 0; remaining--) {
      onTick(remaining);
      std::this_thread::sleep_for(std::chrono::milliseconds(100));
    }
  });
}

} // namespace margelo::nitro::example
