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
set(SANITIZER "" CACHE STRING "Sanitizer to build with: address or thread")
if(SANITIZER)
  add_compile_options(-fsanitize=${SANITIZER} -fno-omit-frame-pointer)
  add_link_options(-fsanitize=${SANITIZER})
endif()
if(NOT APPLE)
  # The library runs on libc++ on Android and iOS.
  add_compile_options(-stdlib=libc++)
  if(SANITIZER)
    add_link_options(-shared-libsan)
  endif()
endif()

include(${REPO}/packages/lynx-nitro-modules/cpp/CMakeLists.txt)
# Nitro enables its debug-only argument checks under DEBUG, as Xcode debug builds do (NitroDefines.hpp).
if(NOT CMAKE_BUILD_TYPE STREQUAL "Release")
  target_compile_definitions(lynx_nitro_core PUBLIC DEBUG=1)
endif()
if(APPLE)
  # The macOS build reuses Nitro's Apple logger and thread helpers.
  target_sources(lynx_nitro_core PRIVATE
    ${PATCHED}/nitro-core/native/apple/src/NitroLogger.cpp
    ${PATCHED}/nitro-core/native/apple/src/ThreadUtils.cpp
    ${PATCHED}/nitro-core/native/apple/src/UIThreadDispatcher.cpp)
  target_include_directories(lynx_nitro_core PUBLIC ${PATCHED}/nitro-core/native/apple/include)
  target_compile_options(lynx_nitro_core PRIVATE -fblocks)
else()
  target_sources(lynx_nitro_core PRIVATE ${CMAKE_CURRENT_LIST_DIR}/cpp/nitro-platform-linux.cpp)
endif()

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
  cpp/probes-delivery.cpp
  cpp/probes-poster.cpp
  cpp/probes-teardown.cpp
  cpp/probes-finalizer.cpp
  cpp/probes-runtime-teardown.cpp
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
if(APPLE)
  # Strict link: unresolved symbols fail the link instead of being looked up at load time.
  target_link_options(lynx_nitro_desktop PRIVATE -undefined error -bundle_loader ${NODE_EXECUTABLE})
else()
  # Node exports its own C++ library, and ELF would prefer it over the addon's. So the addon contains libc++ and binds
  # its symbols to itself. Undefined symbols cannot fail this link; the upstream-load suite checks them instead.
  target_link_options(lynx_nitro_desktop PRIVATE -nostdlib++ -Wl,-Bsymbolic-functions -Wl,--exclude-libs,ALL)
  target_link_libraries(lynx_nitro_desktop PRIVATE -Wl,-Bstatic c++ c++abi -Wl,-Bdynamic)
endif()
