# Platform-independent host core. Callers set PATCHED (patched nitro-core/node-api-jsi copies) and JSI_ROOT.
add_library(lynx_nitro_core STATIC
  ${CMAKE_CURRENT_LIST_DIR}/src/EnvHost.cpp
  ${CMAKE_CURRENT_LIST_DIR}/src/HostDispatcher.cpp
  ${CMAKE_CURRENT_LIST_DIR}/src/JscNodeApiAdapter.cpp
  ${CMAKE_CURRENT_LIST_DIR}/src/MicrotaskCheckpoint.cpp
  ${JSI_ROOT}/jsi/jsi.cpp
  ${PATCHED}/node-api-jsi/src/NodeApiJsiRuntime.cpp
  ${PATCHED}/node-api-jsi/src/ApiLoaders/NodeApi.cpp
  ${PATCHED}/node-api-jsi/src/ApiLoaders/JSRuntimeApi.cpp)
file(GLOB NITRO_CORE_SOURCES ${PATCHED}/nitro-core/native/cpp/src/*.cpp)
target_sources(lynx_nitro_core PRIVATE ${NITRO_CORE_SOURCES})
target_include_directories(lynx_nitro_core PUBLIC
  ${CMAKE_CURRENT_LIST_DIR}/include
  ${JSI_ROOT}
  ${PATCHED}/node-api-jsi/src
  ${NODE_API_HEADERS}
  ${PATCHED}/nitro-core/native/cpp/include)
# node-api-jsi treats a missing JSI_VERSION as 10; the pinned Hermes JSI has no version macro.
target_compile_definitions(lynx_nitro_core PUBLIC JSI_VERSION=21)
