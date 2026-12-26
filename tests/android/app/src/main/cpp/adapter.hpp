#pragma once

#include <ApiLoaders/NodeApi.h>

// Lynx's Node-API lives in libnapi_adapter.so (primjs AAR); it is already loaded with Lynx.
Microsoft::NodeApiJsi::IFuncResolver& adapter();
