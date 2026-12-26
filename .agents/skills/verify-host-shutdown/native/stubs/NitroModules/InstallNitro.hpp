#pragma once
#include <NitroModules/Dispatcher.hpp>
#include <jsi/jsi.h>
#include <memory>
namespace margelo::nitro {
void install(facebook::jsi::Runtime&, std::shared_ptr<Dispatcher>);
}
