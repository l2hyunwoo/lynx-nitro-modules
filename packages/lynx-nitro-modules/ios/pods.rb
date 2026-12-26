# Build settings shared by the podspecs of this package and of Nitro modules.
module LynxNitroPods
  DEPLOYMENT_TARGET = '16.0'
  PACKAGE_ROOT = File.expand_path('..', __dir__)

  module_function

  # An app calls this in `post_install` of its Podfile. It compiles Lynx with RTTI: without it, Lynx brings incomplete
  # type information for std::exception, which a static link uses for the whole app. Nitro then cannot catch errors of
  # the C++ library, and JS gets them without their message.
  def post_install(installer)
    installer.generated_projects.flat_map(&:targets).flat_map(&:build_phases).flat_map(&:files).each do |file|
      flags = file.settings && file.settings['COMPILER_FLAGS']
      file.settings['COMPILER_FLAGS'] = flags.gsub('-fno-rtti', '-frtti') if flags.is_a?(String)
    end
  end

  def quoted(paths)
    (['$(inherited)'] + paths.map { |path| "\"#{path}\"" }).join(' ')
  end

  # Settings of every target that compiles headers of Nitro or JSI. In a release configuration, Nitro leaves out its
  # type checks, and an assertion of JSI would then stop the app instead. Xcode does not define NDEBUG by itself.
  # CocoaPods sets ENABLE_NS_ASSERTIONS=NO in every release configuration, whatever its name is.
  def cxx_definitions(*definitions)
    {
      'LYNX_NITRO_DEFINITIONS_NO' => 'NDEBUG=1',
      'GCC_PREPROCESSOR_DEFINITIONS' =>
        (['$(inherited)', '$(LYNX_NITRO_DEFINITIONS_$(ENABLE_NS_ASSERTIONS))'] + definitions).join(' '),
    }
  end

  # Header directories of the NitroModules pod whose sources are at `root`.
  def nitro_header_paths(root)
    clang_module_paths(root) + ["#{root}/ios/vendor/nitro-core/native/apple/swift-bridge/include"]
  end

  # Directories with the Clang modules that NitroModules' Swift code imports.
  def clang_module_paths(root)
    native = "#{root}/ios/vendor/nitro-core/native"
    ["#{native}/cpp/include", "#{native}/apple/include", "#{root}/ios/vendor/jsi", "#{root}/ios/modules/SimdUTF"]
  end

  # Directory where `publish_swift_header` puts <Module>-Swift.h.
  SWIFT_HEADERS = '${PODS_CONFIGURATION_BUILD_DIR}/LynxNitroSwiftHeaders'

  # C++ code includes <Module>-Swift.h after the C++ declarations that it uses, so the header does not compile on
  # its own. Xcode and CocoaPods would add it to the module map, where every Swift importer compiles it on its own.
  # This keeps it out of the module map and publishes it at one path for static libraries and frameworks.
  def publish_swift_header
    {
      :name => '[LynxNitro] Publish Swift header',
      :execution_position => :after_compile,
      :always_out_of_date => '1',
      :input_files => ['${DERIVED_FILE_DIR}/${PRODUCT_MODULE_NAME}-Swift.h'],
      :output_files => ["#{SWIFT_HEADERS}/${PRODUCT_MODULE_NAME}-Swift.h"],
      :script => <<~'SH',
        set -e
        map="${BUILT_PRODUCTS_DIR}/${PRODUCT_MODULE_NAME}.modulemap"
        if [ -f "$map" ] && grep -q "^module ${PRODUCT_MODULE_NAME}\.Swift " "$map"; then
          sed -i '' "/^module ${PRODUCT_MODULE_NAME}\.Swift /,/^}/d" "$map"
        fi
        if ! cmp -s "$SCRIPT_INPUT_FILE_0" "$SCRIPT_OUTPUT_FILE_0"; then
          mkdir -p "$(dirname "$SCRIPT_OUTPUT_FILE_0")"
          cp "$SCRIPT_INPUT_FILE_0" "$SCRIPT_OUTPUT_FILE_0"
        fi
      SH
    }
  end

  # Settings of a Swift module that uses C++ interoperability, as in Nitro's own Package.swift.
  def swift_module_settings
    {
      'DEFINES_MODULE' => 'YES',
      'CLANG_CXX_LANGUAGE_STANDARD' => 'c++20',
      # C++ sources include Swift's generated header textually, after the C++ declarations it uses.
      'CLANG_ENABLE_MODULES' => 'NO',
      # PrimJS and LynxWeakNodeAPI have headers with the same names; a header map would mix them into this target.
      'USE_HEADERMAP' => 'NO',
      'SWIFT_VERSION' => '6.0',
      'SWIFT_INSTALL_OBJC_HEADER' => 'NO',
      'SWIFT_OBJC_INTEROP_MODE' => 'objcxx',
      'OTHER_SWIFT_FLAGS' => '$(inherited) -Xfrontend -clang-header-expose-decls=has-expose-attr-or-stdlib',
    }
  end

  def require_vendored_sources!
    return if File.directory?(File.join(PACKAGE_ROOT, 'ios/vendor'))

    raise "lynx-nitro-modules: ios/vendor is missing. In a repository checkout, run `node #{PACKAGE_ROOT}/ios/stage-sources.mjs` first."
  end
end
