#pragma once

#include <NitroExample/HybridCalculatorSpec.hpp>

namespace margelo::nitro::example {

class HybridCalculator : public HybridCalculatorSpec {
public:
  double add(double a, double b) override;
  double divide(double a, double b) override;
  Promise<double> sum(const std::vector<double>& values) override;
  Promise<void> countDown(double from, const Callback<void(double)>& onTick) override;
};

} // namespace margelo::nitro::example
