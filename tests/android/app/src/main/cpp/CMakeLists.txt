cmake_minimum_required(VERSION 3.22)
project(lynx_nitro_probe LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 20)
set(SRC ${REPO}/build/android/src)
set(CORE ${REPO}/packages/lynx-nitro-modules/cpp)
file(GLOB NITRO_CORE ${SRC}/nitro-core/native/cpp/src/*.cpp)
find_package(fbjni REQUIRED CONFIG)
add_library(lynx_nitro_probe SHARED probe.cpp primjs-checks.cpp node-api-forward.cpp android-shims.cpp
  ${CORE}/src/EnvHost.cpp ${CORE}/src/HostDispatcher.cpp ${CORE}/src/MicrotaskCheckpoint.cpp
  ${REPO}/tests/shared/engine-checks.cpp
  ${REPO}/third_party/jsi/jsi/jsi.cpp
  ${SRC}/node-api-jsi/src/NodeApiJsiRuntime.cpp
  ${SRC}/node-api-jsi/src/ApiLoaders/NodeApi.cpp
  ${SRC}/node-api-jsi/src/ApiLoaders/JSRuntimeApi.cpp
  ${NITRO_CORE})
target_include_directories(lynx_nitro_probe PRIVATE ${REPO}/tests/shared ${CORE}/include ${REPO}/third_party/jsi ${SRC}/node-api-jsi/src
  ${REPO}/third_party/node-api-jsi/node-api ${SRC}/nitro-core/native/cpp/include)
target_compile_definitions(lynx_nitro_probe PRIVATE JSI_VERSION=21)
# Node-API comes from Lynx's libnapi_adapter.so at run time (dlopen), so nothing Lynx is linked here.
target_link_libraries(lynx_nitro_probe log fbjni::fbjni)
