require 'json'
require_relative 'ios/pods'

package = JSON.parse(File.read(File.join(__dir__, 'package.json')))

# Connects the NitroModules pod to Lynx. Its public header is plain Objective-C, so apps do not need C++ interoperability.
Pod::Spec.new do |s|
  s.name = 'LynxNitro'
  s.version = package['version']
  s.summary = 'Runs Nitro Modules in Lynx apps.'
  s.homepage = 'https://github.com/l2hyunwoo/lynx-nitro-modules'
  s.license = package['license']
  s.author = 'lynx-nitro-modules contributors'
  s.source = { :git => 'https://github.com/l2hyunwoo/lynx-nitro-modules.git', :tag => s.version.to_s }
  s.ios.deployment_target = LynxNitroPods::DEPLOYMENT_TARGET

  LynxNitroPods.require_vendored_sources!
  node_api_jsi = 'ios/vendor/node-api-jsi'
  s.source_files = [
    'ios/src/*.{h,mm}',
    'cpp/src/*.cpp',
    "#{node_api_jsi}/src/NodeApiJsiRuntime.cpp",
    "#{node_api_jsi}/src/ApiLoaders/{NodeApi,JSRuntimeApi}.cpp",
  ]
  s.public_header_files = 'ios/src/LynxNitro.h'
  s.preserve_paths = ['ios/pods.rb', 'cpp/include', 'ios/vendor/node-api-jsi']

  s.dependency 'NitroModules', package['version']
  s.dependency 'Lynx'
  s.dependency 'PrimJS/quickjs'
  s.dependency 'PrimJS/napi'
  s.dependency 'LynxWeakNodeAPI/core'
  s.dependency 'LynxWeakNodeAPI/primjs_bridge'

  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
    'CLANG_CXX_LANGUAGE_STANDARD' => 'c++20',
    'CLANG_ENABLE_MODULES' => 'NO',
    'USE_HEADERMAP' => 'NO',
    # CocoaPods puts the headers of PrimJS and LynxWeakNodeAPI first in HEADER_SEARCH_PATHS. Only this setting comes
    # earlier, so <node_api.h> stays the one that node-api-jsi was written for.
    'ALWAYS_SEARCH_USER_PATHS' => 'YES',
    'USER_HEADER_SEARCH_PATHS' => LynxNitroPods.quoted(
      ["${PODS_TARGET_SRCROOT}/#{node_api_jsi}/node-api", "${PODS_TARGET_SRCROOT}/#{node_api_jsi}/src",
       '${PODS_TARGET_SRCROOT}/cpp/include'] + LynxNitroPods.nitro_header_paths('${PODS_TARGET_SRCROOT}')
    ),
    'GCC_PREPROCESSOR_DEFINITIONS' => '$(inherited) JSI_VERSION=21',
  }
end
