cmake_minimum_required(VERSION 3.22.1)
project(NitroModules LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_POSITION_INDEPENDENT_CODE ON)

# SOURCES_ROOT comes from build.gradle: patched nitro-core and node-api-jsi, JSI and the Node-API headers.
set(PATCHED ${SOURCES_ROOT}/patched)
set(JSI_ROOT ${SOURCES_ROOT}/jsi)
set(NODE_API_HEADERS ${SOURCES_ROOT}/node-api)
find_package(fbjni REQUIRED CONFIG)

include(${CMAKE_CURRENT_LIST_DIR}/../cpp/CMakeLists.txt)
# Nitro's shared ThreadPool.cpp attaches its threads to the JVM through fbjni on Android.
target_link_libraries(lynx_nitro_core PUBLIC fbjni::fbjni)

set(NITRO_ANDROID ${PATCHED}/nitro-core/native/android/src/main/cpp)
file(GLOB NITRO_ANDROID_SOURCES ${NITRO_ANDROID}/src/*.cpp)
add_library(NitroModules SHARED
  ${NITRO_ANDROID_SOURCES}
  src/main/cpp/JNIOnLoad.cpp
  src/main/cpp/JNitroRuntimeListener.cpp
  src/main/cpp/LynxNodeApi.cpp)
# Keep the Node-API forwarders out of the exported symbols; other libraries must keep finding Lynx's own.
set_source_files_properties(src/main/cpp/LynxNodeApi.cpp PROPERTIES COMPILE_OPTIONS "-DNAPI_EXTERN=__attribute__((visibility(\"hidden\")))")
target_include_directories(NitroModules PRIVATE
  ${NITRO_ANDROID} ${NITRO_ANDROID}/core ${NITRO_ANDROID}/threading ${NITRO_ANDROID}/utils)
# Nitro modules resolve core symbols from this library at run time, including ones it does not use itself.
target_link_libraries(NitroModules PRIVATE
  -Wl,--whole-archive lynx_nitro_core -Wl,--no-whole-archive fbjni::fbjni android log)
