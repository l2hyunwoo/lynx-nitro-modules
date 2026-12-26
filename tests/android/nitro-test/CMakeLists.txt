cmake_minimum_required(VERSION 3.22.1)
project(NitroTest LANGUAGES CXX)

set(UPSTREAM ${CMAKE_CURRENT_LIST_DIR}/../../upstream/nitro-test)
add_library(NitroTest SHARED ${UPSTREAM}/cpp/HybridTestObjectCpp.cpp src/main/cpp/JNIOnLoad.cpp)
include(${UPSTREAM}/nitrogen/generated/android/NitroTest+autolinking.cmake)
target_include_directories(NitroTest PRIVATE ${UPSTREAM}/cpp)
find_package(nitro-test-external REQUIRED CONFIG)
target_link_libraries(NitroTest nitro-test-external::NitroTestExternal)
