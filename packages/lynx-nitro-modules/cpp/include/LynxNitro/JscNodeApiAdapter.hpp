#pragma once

#include <ApiLoaders/JSRuntimeApi.h>

namespace lynxnitro {

// Node-API resolver for PrimJS JSC envs. It forwards every function to `base`, except:
// - napi_create_string_utf8: PrimJS JSC builds a C string and drops everything after an inner NUL, so the text
//   goes through UTF-16 with its length kept.
// - napi_get_value_bigint_uint64/int64: PrimJS JSC decides `lossless` from strtoull/strtoll ERANGE only (or always
//   true on iOS 18+ targets), so negative values pass as unsigned. `lossless` is recomputed from the decimal value.
// - napi_define_properties: PrimJS JSC converts the name to a string even if it is a symbol. The exception makes JSC
//   collect a symbolized stack trace for each property, which is slow.
// Use it only when the runtime type is jsc. shortcut: the originals are process-wide, which holds while one
// Node-API provider serves every JSC env of the process; key them by env if a second provider appears.
class JscNodeApiAdapter final : public Microsoft::NodeApiJsi::IFuncResolver {
 public:
  explicit JscNodeApiAdapter(Microsoft::NodeApiJsi::IFuncResolver& base);
  Microsoft::NodeApiJsi::FuncPtr getFuncPtr(const char* name) override;

 private:
  Microsoft::NodeApiJsi::IFuncResolver& base_;
};

} // namespace lynxnitro
