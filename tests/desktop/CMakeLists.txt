cmake_minimum_required(VERSION 3.20)
project(lynx_nitro_desktop LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_POSITION_INDEPENDENT_CODE ON)

set(REPO ${CMAKE_CURRENT_LIST_DIR}/../..)
set(PATCHED "" CACHE PATH "Directory with patched nitro-core and node-api-jsi copies")
set(JSI_ROOT ${REPO}/third_party/jsi CACHE PATH "JSI headers and jsi.cpp")
set(NODE_API_HEADERS ${REPO}/third_party/node-api-jsi/node-api)
set(STUBS_CPP "" CACHE FILEPATH "Generated desktop stubs")
set(NODE_EXECUTABLE "" CACHE FILEPATH "Node executable used as the bundle loader")
option(ASAN "Build with AddressSanitizer" OFF)
if(ASAN)
  add_compile_options(-fsanitize=address -fno-omit-frame-pointer)
  add_link_options(-fsanitize=address)
endif()

include(${REPO}/packages/lynx-nitro-modules/cpp/CMakeLists.txt)
# Nitro enables its debug-only argument checks under DEBUG, as Xcode debug builds do (NitroDefines.hpp).
if(NOT CMAKE_BUILD_TYPE STREQUAL "Release")
  target_compile_definitions(lynx_nitro_core PUBLIC DEBUG=1)
endif()
# The desktop build reuses Nitro's Apple logger and thread helpers (macOS).
target_sources(lynx_nitro_core PRIVATE
  ${PATCHED}/nitro-core/native/apple/src/NitroLogger.cpp
  ${PATCHED}/nitro-core/native/apple/src/ThreadUtils.cpp
  ${PATCHED}/nitro-core/native/apple/src/UIThreadDispatcher.cpp)
target_include_directories(lynx_nitro_core PUBLIC ${PATCHED}/nitro-core/native/apple/include)
target_compile_options(lynx_nitro_core PRIVATE -fblocks)

set(UP ${REPO}/tests/upstream)
set(FIXTURE_SOURCES
  ${UP}/nitro-test/cpp/HybridTestObjectCpp.cpp
  ${UP}/nitro-test-external/cpp/HybridSharedSpecializationsCpp.cpp)
foreach(module nitro-test nitro-test-external)
  file(GLOB shared ${UP}/${module}/nitrogen/generated/shared/c++/*.cpp)
  # Only the C++ class descriptors; Swift bridge sources stay out of the desktop host.
  file(GLOB classes ${UP}/${module}/nitrogen/generated/apple/c++/*SpecClass.cpp)
  list(APPEND FIXTURE_SOURCES ${shared} ${classes})
endforeach()

add_library(lynx_nitro_desktop MODULE
  cpp/addon.cpp
  cpp/probes.cpp
  cpp/probes-cancel.cpp
  cpp/probes-graceful.cpp
  cpp/probes-teardown.cpp
  cpp/probes-finalizer.cpp
  cpp/probes-memory.cpp
  cpp/probes-adapter.cpp
  cpp/probes-selection.cpp
  cpp/probes-two-envs.cpp
  cpp/probes-shared-env.cpp
  cpp/probes-microtasks.cpp
  cpp/probes-engine.cpp
  ../shared/engine-checks.cpp
  cpp/desktop-adapters.cpp
  cpp/upstream-globals.cpp
  ${STUBS_CPP} ${FIXTURE_SOURCES} ${EXTRA_SOURCES})
target_include_directories(lynx_nitro_desktop PRIVATE
  ${CMAKE_CURRENT_LIST_DIR}/cpp ${CMAKE_CURRENT_LIST_DIR}/../shared
  ${UP}/nitro-test/cpp ${UP}/nitro-test/nitrogen/generated/shared/c++/include
  ${UP}/nitro-test-external/cpp ${UP}/nitro-test-external/nitrogen/generated/shared/c++/include)
target_link_libraries(lynx_nitro_desktop PRIVATE lynx_nitro_core)
set_target_properties(lynx_nitro_desktop PROPERTIES PREFIX "" SUFFIX ".node")
# Strict link: unresolved symbols fail the link instead of being looked up at load time.
target_link_options(lynx_nitro_desktop PRIVATE -undefined error -bundle_loader ${NODE_EXECUTABLE})
