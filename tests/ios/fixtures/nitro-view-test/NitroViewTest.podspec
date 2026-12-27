package = Pod::Executable.execute_command('node', ['-p', 'require.resolve("lynx-nitro-modules/package.json", { paths: [process.argv[1]] })', __dir__]).strip
require File.join(File.dirname(package), 'ios/nitro_module')

Pod::Spec.new do |s|
  s.name = 'NitroViewTest'
  s.version = '0.0.0'
  s.summary = "The views that the tests render."
  s.homepage = 'https://github.com/l2hyunwoo/lynx-nitro-modules'
  s.license = 'MIT'
  s.author = 'lynx-nitro-modules contributors'
  s.source = { :path => '.' }
  LynxNitroPods.nitro_module(s, root: __dir__)
end
