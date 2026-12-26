#pragma once

#include <ApiLoaders/NodeApi.h>

namespace lynxnitro {

// Node-API of the engine that Lynx runs. Lynx ships it in libnapi_adapter.so and loads it before any JS runs, so
// it is looked up at run time and the app decides the Lynx version.
Microsoft::NodeApiJsi::IFuncResolver& lynxNodeApi();

} // namespace lynxnitro
