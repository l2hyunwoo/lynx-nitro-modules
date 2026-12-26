// HybridObjects of Nitro modules that CocoaPods linked into the app, without the app referring to them.
import Lynx
import LynxNitro
import XCTest

final class ModuleTests: XCTestCase {
  func testClassesOfLinkedModulesAreRegistered() throws {
    let classes = [
      "test.TestObjectSwiftKotlin", "test.TestObjectCpp", "test.Base", "test.CppBase", "test.SomeExternalObjectChild",
      "test.external.SomeExternalObject",
    ]
    for engine in TestRuntime.Engine.allCases {
      let runtime = TestRuntime(engine)
      for name in classes {
        XCTAssertEqual(try runtime.evaluate("NitroModulesProxy.hasHybridClass('\(name)')") as? Bool, true, "\(engine) \(name)")
      }
      XCTAssertEqual(runtime.errorMessages, [])
      runtime.close()
    }
  }

  func testSwiftAndCppMethodsRun() throws {
    for engine in TestRuntime.Engine.allCases {
      let runtime = TestRuntime(engine)
      for name in ["test.TestObjectSwiftKotlin", "test.TestObjectCpp"] {
        let sum = try runtime.evaluate("new (NitroModulesProxy.getHybridClass('\(name)'))().addNumbers(5, 13)")
        XCTAssertEqual(sum as? Int, 18, "\(engine) \(name): \(sum)")
      }
      runtime.close()
    }
  }

  /// NitroTestExternal is compiled in Swift 5 mode, NitroTest in the default Swift 6 mode.
  func testModuleInSwift5ModeRuns() throws {
    for engine in TestRuntime.Engine.allCases {
      let runtime = TestRuntime(engine)
      let value = try runtime.evaluate("new (NitroModulesProxy.getHybridClass('test.external.Base'))().createExternalObject().getValue()")
      XCTAssertEqual(value as? String, "Hello world!", "\(engine): \(value)")
      runtime.close()
    }
  }

  /// Lynx's own type information would hide the message in a static link; see LynxNitroPods.post_install.
  func testErrorsOfTheCppLibraryKeepTheirMessage() throws {
    for engine in TestRuntime.Engine.allCases {
      let runtime = TestRuntime(engine)
      for name in ["test.TestObjectSwiftKotlin", "test.TestObjectCpp"] {
        let message = try runtime.evaluate("""
          (function () {
            try { new (NitroModulesProxy.getHybridClass('\(name)'))().bounceEnums(['diesel']); } catch (error) { return error.message; }
          })()
          """) as? String
        XCTAssert(message?.contains("Cannot convert \"diesel\" to enum Powertrain") == true, "\(engine) \(name): \(message ?? "no error")")
      }
      runtime.close()
    }
  }

  func testUnsignedValueRejectsNegativeBigInt() throws {
    for engine in TestRuntime.Engine.allCases {
      let runtime = TestRuntime(engine)
      let message = try runtime.evaluate("""
        (function () {
          try { new (NitroModulesProxy.getHybridClass('test.TestObjectCpp'))().uint64Value = -1n; } catch (error) { return error.message; }
        })()
        """) as? String
      XCTAssert(message?.contains("Lossy truncation") == true, "\(engine): \(message ?? "no error")")
      runtime.close()
    }
  }

  /// The bundle is what an app contains when the linker drops the module's registration.
  func testModuleWithoutItsRegistrationIsReported() throws {
    let marker = Bundle.main.bundleURL.appendingPathComponent("LynxNitroModule_Dropped.bundle")
    try FileManager.default.createDirectory(at: marker, withIntermediateDirectories: true)
    defer { try? FileManager.default.removeItem(at: marker) }

    let runtime = TestRuntime(.jsc)
    // Other modules still work.
    XCTAssertEqual(try runtime.evaluate("NitroModulesProxy.hasHybridClass('test.TestObjectCpp')") as? Bool, true)
    waitUntil("the error is reported") { !runtime.errorMessages.isEmpty }
    let message = runtime.errorMessages.joined()
    XCTAssert(message.contains("out of the app: Dropped."), message)
    XCTAssert(message.contains("OTHER_LDFLAGS"), message)
    runtime.close()
  }
}
