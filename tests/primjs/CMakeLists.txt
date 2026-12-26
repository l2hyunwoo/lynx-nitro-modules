# Hosts that run Nitro on the engines Lynx ships. One executable per engine: host_quickjs, host_jsc.
cmake_minimum_required(VERSION 3.20)
# PrimJS's JavaScriptCore Node-API does not compile for macOS 15 and later. Older targets use the code that Lynx runs
# below iOS 18.
set(CMAKE_OSX_DEPLOYMENT_TARGET 14.0)
project(lynx_nitro_primjs LANGUAGES C CXX ASM)
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

set(REPO ${CMAKE_CURRENT_LIST_DIR}/../..)
set(PRIMJS "" CACHE PATH "PrimJS source tree")
set(PATCHED "" CACHE PATH "Directory with patched nitro-core and node-api-jsi copies")
set(JSI_ROOT ${REPO}/third_party/jsi)
set(NODE_API_HEADERS ${REPO}/third_party/node-api-jsi/node-api)

include(${REPO}/packages/lynx-nitro-modules/cpp/CMakeLists.txt)
target_compile_definitions(lynx_nitro_core PUBLIC $<$<CONFIG:Debug>:DEBUG=1>)
target_sources(lynx_nitro_core PRIVATE
  ${PATCHED}/nitro-core/native/apple/src/NitroLogger.cpp
  ${PATCHED}/nitro-core/native/apple/src/ThreadUtils.cpp
  ${PATCHED}/nitro-core/native/apple/src/UIThreadDispatcher.cpp)
target_include_directories(lynx_nitro_core PUBLIC ${PATCHED}/nitro-core/native/apple/include)
target_compile_options(lynx_nitro_core PRIVATE -fblocks)

set(MODULE ${REPO}/templates/module)
set(GENERATED ${MODULE}/nitrogen/generated)
add_library(host OBJECT
  cpp/host.cpp
  ${REPO}/tests/shared/engine-checks.cpp
  ${REPO}/apps/example/test/native.cpp
  ${MODULE}/cpp/HybridCalculator.cpp
  ${GENERATED}/shared/c++/HybridCalculatorSpec.cpp
  ${GENERATED}/apple/c++/HybridCalculatorSpecClass.cpp)
target_include_directories(host PRIVATE cpp ${REPO}/tests/shared ${MODULE}/cpp ${GENERATED}/shared/c++/include)
target_link_libraries(host PUBLIC lynx_nitro_core)

set(PRIMJS_INCLUDES ${PRIMJS}/src ${PRIMJS}/src/interpreter ${PRIMJS}/src/napi ${PRIMJS}/src/napi/adapter
  ${PRIMJS}/src/napi/common ${PRIMJS}/src/napi/env ${PRIMJS}/src/napi/internal ${PRIMJS}/src/napi/jsc ${PRIMJS}/src/napi/quickjs)
set(NAPI_SOURCES ${PRIMJS}/src/napi/napi.cc ${PRIMJS}/src/napi/napi_module.cc ${PRIMJS}/src/napi/env/napi_env.cc
  ${PRIMJS}/src/napi/env/napi_runtime.cc ${PRIMJS}/src/napi/adapter/js_native_api_adapter.cc)
file(GLOB QUICKJS_SOURCES ${PRIMJS}/src/gc/*.cc ${PRIMJS}/src/interpreter/quickjs/source/*.cc)
list(APPEND QUICKJS_SOURCES ${PRIMJS}/src/basic/log/logging.cc ${PRIMJS}/src/basic/log/primjs_logging.cc
  ${PRIMJS}/src/napi/quickjs/js_native_api_QuickJS.cc)

# PrimJS and Node have headers with the same names, so the host's own code is compiled apart from the engine.
function(add_host name)
  cmake_parse_arguments(ARG "" "" "SOURCES;DEFINITIONS" ${ARGN})
  add_library(engine_${name} OBJECT cpp/engine.cpp ${NAPI_SOURCES} ${ARG_SOURCES})
  set_target_properties(engine_${name} PROPERTIES CXX_STANDARD 17)
  target_compile_options(engine_${name} PRIVATE -O2 -w)
  target_compile_definitions(engine_${name} PRIVATE ENABLE_NAPI_ADAPTER_EXTERN ${ARG_DEFINITIONS})
  target_include_directories(engine_${name} PRIVATE ${PRIMJS_INCLUDES})
  add_executable(host_${name} $<TARGET_OBJECTS:host> $<TARGET_OBJECTS:engine_${name}>)
  target_link_libraries(host_${name} PRIVATE lynx_nitro_core)
  # The host looks the engine's Node-API up by name.
  target_link_options(host_${name} PRIVATE -Wl,-export_dynamic)
endfunction()

# PrimJS.podspec's definitions for the interpreter and its memory. This build has both memory modes.
add_host(quickjs
  SOURCES ${QUICKJS_SOURCES} ${PRIMJS}/src/interpreter/primjs/interp/call_stub.cc ${PRIMJS}/src/interpreter/primjs/interp/mac/embedded.S
  DEFINITIONS USE_QUICKJS ENABLE_LEPUSNG LYNX_SIMPLIFY=0 ENABLE_VIRTUAL_STACK=1 ENABLE_PRIMJS_SNAPSHOT ENABLE_COMPATIBLE_MM)
add_host(jsc SOURCES ${PRIMJS}/src/napi/jsc/js_native_api_JavaScriptCore.cc)
target_link_libraries(host_jsc PRIVATE "-framework JavaScriptCore")
