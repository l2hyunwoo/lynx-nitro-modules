#pragma once

#include <jsi/jsi.h>

#include <string>

namespace lynxnitro {

// Runs one check of engine-checks.cpp and throws the reason when it fails. The checks that wait for a GC need an engine
// that runs finalizers during the GC, so they do not work in Node.
void runEngineCheck(facebook::jsi::Runtime& rt, const std::string& name);

} // namespace lynxnitro
