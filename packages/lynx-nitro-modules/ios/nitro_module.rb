require 'json'
require_relative 'pods'

module LynxNitroPods
  # Header directories and Clang modules of each Nitro module, for the module itself and for modules that depend on it.
  MODULES = '${PODS_CONFIGURATION_BUILD_DIR}/LynxNitroModules'

  module_function

  # Completes the podspec of a Nitro module: the sources that Nitrogen generated in `root`, and the settings to
  # compile them. The pod's own Swift and C++ sources are `sources`; `cxx_headers` are directories with headers that
  # the generated C++ includes. `dependencies` are Nitro modules whose types the specs use. `swift_version` is the
  # language mode of the module; '5.0' is for code that does not pass the concurrency checks of Swift 6.
  def nitro_module(spec, root:, sources: ['apple/**/*.swift', 'cpp/**/*.{hpp,cpp}'], cxx_headers: ['cpp'], dependencies: [],
                   swift_version: '6.0')
    name = JSON.parse(File.read(File.join(root, 'nitro.json'))).fetch('apple').fetch('moduleName')
    raise "The pod #{spec.name} must be named #{name}, the apple.moduleName of nitro.json." unless spec.name == name

    generated = 'nitrogen/generated'
    raise "#{name}: #{generated} is missing. Run Nitrogen first." unless File.directory?(File.join(root, generated))

    has_views = File.directory?(File.join(root, generated, 'apple/c++/views'))
    spec.ios.deployment_target = DEPLOYMENT_TARGET
    spec.swift_versions = [swift_version]
    spec.source_files = sources + [
      "#{generated}/shared/c++/*.cpp",
      "#{generated}/apple/*.{cpp,mm}",
      "#{generated}/apple/swift/**/*.swift",
      "#{generated}/apple/c++/*.cpp",
      *("#{generated}/apple/c++/views/*.{cpp,mm}" if has_views),
    ]
    spec.private_header_files = sources.map { |source| source.sub('{hpp,cpp}', 'hpp') }.grep(/hpp/)
    spec.preserve_paths = ['nitro.json', generated]
    # Tells LynxNitro which modules the app was built with; see unlinkedModules in LynxNitro.mm.
    spec.resource_bundles = { "LynxNitroModule_#{name}" => ["#{generated}/hybrid-classes.json"] }
    spec.dependency 'NitroModules'
    dependencies.each { |dependency| spec.dependency dependency }
    spec.dependency 'LynxNitroView' if has_views

    modules = [name] + dependencies
    header_paths = modules.flat_map { |mod| %w[cxx apple-cxx swift-bridge].map { |dir| "#{MODULES}/#{mod}/#{dir}" } }
    spec.pod_target_xcconfig = swift_module_settings.merge(
      'HEADER_SEARCH_PATHS' => quoted(
        header_paths + cxx_headers.map { |dir| "${PODS_TARGET_SRCROOT}/#{dir}" } + nitro_header_paths(PACKAGE_ROOT) +
          (has_views ? view_header_paths(name) : []) +
          # The module's own <Module>-Swift.h comes from here: the published one is still that of the previous build.
          ['${DERIVED_FILE_DIR}', SWIFT_HEADERS]
      ),
      'SWIFT_INCLUDE_PATHS' => quoted(modules.map { |mod| "#{MODULES}/#{mod}" } + clang_module_paths(PACKAGE_ROOT)),
      'SWIFT_VERSION' => swift_version,
      **cxx_definitions('NITRO_JSI_HAS_FAST_UTF16=false'),
      'OTHER_SWIFT_FLAGS' => ([swift_module_settings['OTHER_SWIFT_FLAGS'], '-enable-upcoming-feature InternalImportsByDefault'] +
        (['NitroModules'] + dependencies).map { |mod| "-Xfrontend -clang-header-expose-module -Xfrontend #{mod}=#{mod}-Swift.h" }).join(' ')
    )
    # The class registers the module's HybridObjects when it is loaded, and no other code refers to it. A linker
    # leaves such a class out of a static library unless it is told to keep it.
    spec.user_target_xcconfig = { 'OTHER_LDFLAGS' => "$(inherited) -Wl,-u,_OBJC_CLASS_$_#{name}Autolinking" }
    spec.script_phases = [publish_headers(name, generated), publish_swift_header]
  end

  # Header directories of lynx-nitro-view. Lynx's autolinking looks for its pod in the same places.
  def view_header_paths(name)
    package = Pod::Config.instance.installation_root.ascend.first(6).map { |dir| dir + 'node_modules/lynx-nitro-view' }.find(&:directory?)
    raise "#{name} has native views. Add `lynx-nitro-view` to the dependencies of the app itself." unless package

    %w[cpp/include ios/include].map { |dir| (package.realpath + dir).to_s }
  end

  # Nitrogen leaves these module maps to SwiftPM, which generates the same ones.
  def publish_headers(name, generated)
    directory = "#{MODULES}/#{name}"
    {
      :name => '[LynxNitro] Publish C++ headers',
      :execution_position => :before_compile,
      :always_out_of_date => '1',
      :output_files => ["#{directory}/module.modulemap"],
      :script => <<~SH,
        set -e
        directory="#{directory}"
        generated="${PODS_TARGET_SRCROOT}/#{generated}"
        mkdir -p "$directory"
        ln -sfn "$generated/shared/c++/include" "$directory/cxx"
        ln -sfn "$generated/apple/#{name}AppleCxx/include" "$directory/apple-cxx"
        ln -sfn "$generated/apple/c++/include" "$directory/swift-bridge"
        cat > "$directory/module.modulemap.new" <<MAP
        module #{name}Cxx {
          requires cplusplus
          umbrella "cxx"
          export *
        }
        module #{name}AppleCxx {
          requires cplusplus
          umbrella header "apple-cxx/#{name}AppleCxx/#{name}AppleCxx.h"
          export *
        }
        MAP
        if cmp -s "$directory/module.modulemap.new" "$directory/module.modulemap"; then
          rm "$directory/module.modulemap.new"
        else
          mv "$directory/module.modulemap.new" "$directory/module.modulemap"
        fi
      SH
    }
  end
end
