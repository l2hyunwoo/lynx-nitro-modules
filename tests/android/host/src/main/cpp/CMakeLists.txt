cmake_minimum_required(VERSION 3.22.1)
project(HostCounters LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 20)
set(LIBRARY ${CMAKE_CURRENT_LIST_DIR}/../../../../../../packages/lynx-nitro-modules)
set(SOURCES ${LIBRARY}/android/build/generated/nitro-sources)

find_package(nitro-core REQUIRED CONFIG)
add_library(HostCounters SHARED host-counters.cpp)
# The core's own headers are not part of the published library.
target_include_directories(HostCounters PRIVATE
  ${LIBRARY}/cpp/include ${SOURCES}/patched/node-api-jsi/src ${SOURCES}/node-api)
target_link_libraries(HostCounters nitro-core::NitroModules)
