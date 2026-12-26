require 'json'

lynx_nitro_modules = Pod::Executable.execute_command('node', ['-p', 'require.resolve("lynx-nitro-modules/package.json", { paths: [process.argv[1]] })', __dir__]).strip
require File.join(File.dirname(lynx_nitro_modules), 'ios/nitro_module')

package = JSON.parse(File.read(File.join(__dir__, 'package.json')))

Pod::Spec.new do |s|
  s.name = 'NitroExample' # apple.moduleName in nitro.json
  s.version = package['version']
  s.summary = package['description']
  s.homepage = 'https://example.com'
  s.license = package['license']
  s.author = 'The authors of this module'
  s.source = { :path => '.' }
  LynxNitroPods.nitro_module(s, root: __dir__)
end
