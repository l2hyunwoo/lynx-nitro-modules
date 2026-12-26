require 'json'

lynx_nitro_modules = Pod::Executable.execute_command('node', ['-p', 'require.resolve("lynx-nitro-modules/package.json", { paths: [process.argv[1]] })', __dir__]).strip
require File.join(File.dirname(lynx_nitro_modules), 'ios/pods')

package = JSON.parse(File.read(File.join(__dir__, 'package.json')))

# Shows Nitro's HybridViews in Lynx. It defines classes with React Native's names, so an app cannot also link React Native.
Pod::Spec.new do |s|
  s.name = 'LynxNitroView'
  s.version = package['version']
  s.summary = package['description']
  s.homepage = 'https://github.com/l2hyunwoo/lynx-nitro-modules'
  s.license = package['license']
  s.author = 'lynx-nitro-modules contributors'
  s.source = { :git => 'https://github.com/l2hyunwoo/lynx-nitro-modules.git', :tag => s.version.to_s }
  s.ios.deployment_target = LynxNitroPods::DEPLOYMENT_TARGET

  s.source_files = ['ios/src/*.{h,mm}', 'cpp/src/*.cpp']
  s.private_header_files = 'ios/src/*.h'
  # Headers with React Native's names must not reach other pods. Modules with views add these directories themselves.
  s.preserve_paths = ['ios/include', 'cpp/include']

  s.dependency 'NitroModules', package['version']
  s.dependency 'Lynx'

  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
    'CLANG_CXX_LANGUAGE_STANDARD' => 'c++20',
    'CLANG_ENABLE_MODULES' => 'NO',
    'USE_HEADERMAP' => 'NO',
    'HEADER_SEARCH_PATHS' => LynxNitroPods.quoted(
      ['${PODS_TARGET_SRCROOT}/cpp/include', '${PODS_TARGET_SRCROOT}/ios/include'] +
        LynxNitroPods.nitro_header_paths(LynxNitroPods::PACKAGE_ROOT)
    ),
    **LynxNitroPods.cxx_definitions,
  }
end
