#include <LynxNitro/JscNodeApiAdapter.hpp>

#include <cstring>
#include <string>

namespace lynxnitro {

namespace {

using Microsoft::NodeApiJsi::FuncPtr;

struct Originals {
  decltype(&napi_create_string_utf16) createUtf16 = nullptr;
  decltype(&napi_coerce_to_string) coerceToString = nullptr;
  decltype(&napi_get_value_string_utf8) getUtf8 = nullptr;
  decltype(&napi_get_value_bigint_uint64) getUint64 = nullptr;
  decltype(&napi_get_value_bigint_int64) getInt64 = nullptr;
};
Originals originals;

// Decodes UTF-8 into UTF-16 with the WHATWG decoder rules, which V8 also uses: each maximal invalid
// subsequence becomes one U+FFFD.
std::u16string toUtf16(const char* text, size_t length) {
  std::u16string out;
  out.reserve(length);
  auto emit = [&](char32_t code) {
    if (code >= 0x10000) {
      code -= 0x10000;
      out.push_back(static_cast<char16_t>(0xD800 + (code >> 10)));
      out.push_back(static_cast<char16_t>(0xDC00 + (code & 0x3FF)));
    } else {
      out.push_back(static_cast<char16_t>(code));
    }
  };
  char32_t code = 0;
  int needed = 0, seen = 0;
  unsigned char lower = 0x80, upper = 0xBF;
  for (size_t i = 0; i < length;) {
    auto byte = static_cast<unsigned char>(text[i]);
    if (needed == 0) {
      i++;
      if (byte <= 0x7F) {
        emit(byte);
      } else if (byte >= 0xC2 && byte <= 0xDF) {
        needed = 1;
        code = byte & 0x1F;
      } else if (byte >= 0xE0 && byte <= 0xEF) {
        if (byte == 0xE0) lower = 0xA0;
        if (byte == 0xED) upper = 0x9F;
        needed = 2;
        code = byte & 0x0F;
      } else if (byte >= 0xF0 && byte <= 0xF4) {
        if (byte == 0xF0) lower = 0x90;
        if (byte == 0xF4) upper = 0x8F;
        needed = 3;
        code = byte & 0x07;
      } else {
        emit(0xFFFD);
      }
      continue;
    }
    if (byte < lower || byte > upper) {
      // The byte that ended an invalid sequence is decoded again as a lead byte.
      code = 0;
      needed = seen = 0;
      lower = 0x80;
      upper = 0xBF;
      emit(0xFFFD);
      continue;
    }
    i++;
    lower = 0x80;
    upper = 0xBF;
    code = (code << 6) | (byte & 0x3F);
    if (++seen == needed) {
      emit(code);
      code = 0;
      needed = seen = 0;
    }
  }
  if (needed != 0) emit(0xFFFD);
  return out;
}

napi_status createStringUtf8(napi_env env, const char* text, size_t length, napi_value* result) {
  if (text == nullptr && length != 0) return napi_invalid_arg;
  if (length == NAPI_AUTO_LENGTH) length = std::strlen(text);
  auto utf16 = toUtf16(text, length);
  return originals.createUtf16(env, utf16.data(), utf16.size(), result);
}

// Decimal text of a BigInt, read back through Node-API so it uses the engine's own conversion.
napi_status decimal(napi_env env, napi_value value, std::string& out) {
  napi_value text;
  napi_status status = originals.coerceToString(env, value, &text);
  if (status != napi_ok) return status;
  size_t length = 0;
  if ((status = originals.getUtf8(env, text, nullptr, 0, &length)) != napi_ok) return status;
  out.resize(length);
  return originals.getUtf8(env, text, out.data(), length + 1, &length);
}

// Whether |value| (decimal digits, no sign) is at most `limit` (decimal digits).
bool atMost(const std::string& digits, const char* limit) {
  size_t limitLength = std::strlen(limit);
  return digits.size() < limitLength || (digits.size() == limitLength && digits <= limit);
}

std::string magnitude(const std::string& text) {
  auto digits = text[0] == '-' ? text.substr(1) : text;
  auto first = digits.find_first_not_of('0');
  return first == std::string::npos ? "0" : digits.substr(first);
}

napi_status getUint64(napi_env env, napi_value value, uint64_t* result, bool* lossless) {
  napi_status status = originals.getUint64(env, value, result, lossless);
  if (status != napi_ok || lossless == nullptr) return status;
  std::string text;
  if ((status = decimal(env, value, text)) != napi_ok) return status;
  bool negative = text[0] == '-' && magnitude(text) != "0";
  *lossless = !negative && atMost(magnitude(text), "18446744073709551615");
  return napi_ok;
}

napi_status getInt64(napi_env env, napi_value value, int64_t* result, bool* lossless) {
  napi_status status = originals.getInt64(env, value, result, lossless);
  if (status != napi_ok || lossless == nullptr) return status;
  std::string text;
  if ((status = decimal(env, value, text)) != napi_ok) return status;
  *lossless = atMost(magnitude(text), text[0] == '-' ? "9223372036854775808" : "9223372036854775807");
  return napi_ok;
}

} // namespace

JscNodeApiAdapter::JscNodeApiAdapter(Microsoft::NodeApiJsi::IFuncResolver& base) : base_(base) {
  originals.createUtf16 = reinterpret_cast<decltype(originals.createUtf16)>(base.getFuncPtr("napi_create_string_utf16"));
  originals.coerceToString = reinterpret_cast<decltype(originals.coerceToString)>(base.getFuncPtr("napi_coerce_to_string"));
  originals.getUtf8 = reinterpret_cast<decltype(originals.getUtf8)>(base.getFuncPtr("napi_get_value_string_utf8"));
  originals.getUint64 = reinterpret_cast<decltype(originals.getUint64)>(base.getFuncPtr("napi_get_value_bigint_uint64"));
  originals.getInt64 = reinterpret_cast<decltype(originals.getInt64)>(base.getFuncPtr("napi_get_value_bigint_int64"));
}

FuncPtr JscNodeApiAdapter::getFuncPtr(const char* name) {
  if (std::strcmp(name, "napi_create_string_utf8") == 0) return reinterpret_cast<FuncPtr>(&createStringUtf8);
  if (std::strcmp(name, "napi_get_value_bigint_uint64") == 0) return reinterpret_cast<FuncPtr>(&getUint64);
  if (std::strcmp(name, "napi_get_value_bigint_int64") == 0) return reinterpret_cast<FuncPtr>(&getInt64);
  return base_.getFuncPtr(name);
}

} // namespace lynxnitro
