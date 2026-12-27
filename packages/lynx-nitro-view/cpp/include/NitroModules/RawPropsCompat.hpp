#pragma once

#include <LynxNitro/view/Fabric.hpp>

namespace margelo::nitro::RawPropsCompat {

// React Native reads the base view props here. Lynx applies its own to the element.
inline void initializeDynamicProps(react::Props&, const react::Props&, const react::RawProps&, bool (*)(const std::string&)) {}

} // namespace margelo::nitro::RawPropsCompat
