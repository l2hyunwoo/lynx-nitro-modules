cmake_minimum_required(VERSION 3.22.1)
project(NitroTestExternal LANGUAGES CXX)

set(UPSTREAM ${CMAKE_CURRENT_LIST_DIR}/../../upstream/nitro-test-external)
add_library(NitroTestExternal SHARED ${UPSTREAM}/cpp/HybridSharedSpecializationsCpp.cpp src/main/cpp/JNIOnLoad.cpp)
include(${UPSTREAM}/nitrogen/generated/android/NitroTestExternal+autolinking.cmake)
target_include_directories(NitroTestExternal PRIVATE ${UPSTREAM}/cpp)
