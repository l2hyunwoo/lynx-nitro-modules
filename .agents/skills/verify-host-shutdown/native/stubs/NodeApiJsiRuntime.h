#pragma once
#include <ApiLoaders/JSRuntimeApi.h>
#include <functional>
#include <jsi/jsi.h>
#include <memory>
namespace Microsoft::NodeApiJsi {
std::unique_ptr<facebook::jsi::Runtime> makeNodeApiJsiRuntime(napi_env, JSRuntimeApi*, std::function<void()> onDelete);
}
