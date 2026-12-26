#pragma once
#include <node_api.h>
#define NODE_API_JSI_ENV_TABLES 1
namespace Microsoft::NodeApiJsi {
using FuncPtr = void (*)();
struct IFuncResolver {
  virtual FuncPtr getFuncPtr(const char*) { return nullptr; }
};
struct JSRuntimeApi {
  explicit JSRuntimeApi(IFuncResolver*) {}
  static void setForEnv(napi_env, JSRuntimeApi*) {}
};
} // namespace Microsoft::NodeApiJsi
