cmake_minimum_required(VERSION 3.22.1)
project(NitroExample LANGUAGES C CXX)

add_library(NitroExample SHARED
  ../cpp/HybridCalculator.cpp
  src/main/cpp/JNIOnLoad.cpp)
include("${CMAKE_CURRENT_LIST_DIR}/../nitrogen/generated/android/NitroExample+autolinking.cmake")
target_compile_options(NitroExample PRIVATE -frtti -fexceptions -Wall -Wextra)
target_include_directories(NitroExample PRIVATE ../cpp)
target_link_libraries(NitroExample android log)
