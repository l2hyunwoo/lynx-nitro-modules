package = Pod::Executable.execute_command('node', ['-p', 'require.resolve("lynx-nitro-modules/package.json", { paths: [process.argv[1]] })', __dir__]).strip
require File.join(File.dirname(package), 'ios/nitro_module')

Pod::Spec.new do |s|
  s.name = 'NitroTest'
  s.version = '0.0.0'
  s.summary = "A test module of Nitro's own test suite."
  s.homepage = 'https://github.com/margelo/nitro'
  s.license = 'MIT'
  s.author = 'Marc Rousavy'
  s.source = { :path => '.' }
  LynxNitroPods.nitro_module(s, root: __dir__, dependencies: ['NitroTestExternal'])
end
