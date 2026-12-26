// Installing Nitro in a real Lynx runtime and releasing it before Lynx destroys the JS environment.
import Lynx
import LynxNitro
import XCTest

final class LifecycleTests: XCTestCase {
  private var installs = 0, releases = 0, leaks = 0

  override func setUp() {
    TestRuntime.waitForReleases(self)
    (installs, releases, leaks) = (HostCounters.installs, HostCounters.releases, HostCounters.leaks)
  }

  private func assertReleased(_ count: Int, file: StaticString = #filePath, line: UInt = #line) {
    waitUntil("\(count) environments are released", file: file, line: line) { HostCounters.releases - releases >= count }
    XCTAssertEqual(HostCounters.installs - installs, count, "installs", file: file, line: line)
    XCTAssertEqual(HostCounters.releases - releases, count, "releases", file: file, line: line)
    XCTAssertEqual(HostCounters.leaks - leaks, 0, "leaks", file: file, line: line)
  }

  func testScriptUsesNitroOnEachEngine() throws {
    for engine in TestRuntime.Engine.allCases {
      try autoreleasepool {
        let runtime = TestRuntime(engine)
        XCTAssertEqual(try runtime.evaluate("NitroModulesProxy.hasHybridClass('HybridObject')") as? Bool, true, engine.rawValue)
        XCTAssertEqual(try runtime.evaluate("NitroModulesProxy.hasHybridClass('test.Missing')") as? Bool, false, engine.rawValue)
        runtime.close()
      }
    }
    assertReleased(2)
  }

  func testRuntimeWithoutInstallHasNoNitro() throws {
    let runtime = TestRuntime(.jsc, install: false)
    XCTAssertEqual(try runtime.evaluate("typeof NitroModulesProxy") as? String, "undefined")
    runtime.close()
  }

  func testOpenAndCloseRepeatedly() throws {
    for index in 0..<20 {
      try autoreleasepool {
        let runtime = TestRuntime(index % 2 == 0 ? .jsc : .quickjs)
        XCTAssertEqual(try runtime.evaluate("NitroModulesProxy.hasHybridClass('HybridObject')") as? Bool, true)
        runtime.close()
      }
    }
    assertReleased(20)
  }

  func testCloseBeforeAnyScript() {
    for engine in TestRuntime.Engine.allCases { TestRuntime(engine).close() }
    assertReleased(2)
  }

  func testRuntimesOfAGroupShareOneInstallation() throws {
    for engine in TestRuntime.Engine.allCases {
      (installs, releases) = (HostCounters.installs, HostCounters.releases)
      let group = LynxGroup(name: "shared-\(engine)")
      let first = TestRuntime(engine, group: group), second = TestRuntime(engine, group: group)
      first.run("NitroModulesProxy.fromFirst = 1; report('ready');")
      XCTAssertEqual(try first.next() as? String, "ready")
      second.run("""
        report(NitroModulesProxy.fromFirst);
        tt.lynx.getJSModule('GlobalEventEmitter').addListener('ask', function () {
          report(NitroModulesProxy.hasHybridClass('HybridObject'));
        });
        """)
      XCTAssertEqual(try second.next() as? Int, 1, "both runtimes use one environment (\(engine))")

      autoreleasepool { first.close() }
      // The second runtime answers after the first one is gone.
      for _ in 0..<5 {
        second.lynx!.sendGlobalEvent("ask", withParams: [])
        XCTAssertEqual(try second.next() as? Bool, true)
      }
      XCTAssertEqual(HostCounters.releases - releases, 0)

      autoreleasepool { second.close() }
      assertReleased(1)
    }
  }

  func testLynxViewReleasesTheRuntimeItOwns() throws {
    try autoreleasepool {
      let runtime = TestRuntime(.jsc)
      runtime.run("""
        tt.lynx.getJSModule('GlobalEventEmitter').addListener('ask', function () {
          report(NitroModulesProxy.hasHybridClass('HybridObject'));
        });
        report('ready');
        """)
      XCTAssertEqual(try runtime.next() as? String, "ready")
      let view = LynxView { $0.lynxBackgroundRuntime = runtime.lynx }
      runtime.lynx!.sendGlobalEvent("ask", withParams: [])
      XCTAssertEqual(try runtime.next() as? Bool, true)

      // The view now ends the runtime, not the LynxBackgroundRuntime object.
      autoreleasepool { runtime.close() }
      RunLoop.current.run(until: Date(timeIntervalSinceNow: 0.5))
      XCTAssertEqual(HostCounters.releases - releases, 0)
      withExtendedLifetime(view) {}
    }
    assertReleased(1)
  }

  /// The Swift functions wait for promises that JS never settles. The engine destroys the promises with the environment.
  func testCloseWhileSwiftWaitsForAPromise() throws {
    for engine in TestRuntime.Engine.allCases {
      for _ in 0..<5 {
        try autoreleasepool {
          let runtime = TestRuntime(engine)
          runtime.run("""
            var object = new (NitroModulesProxy.getHybridClass('test.TestObjectSwiftKotlin'))();
            var never = function () { return new Promise(function () {}); };
            object.awaitAndGetPromise(never());
            object.awaitPromise(never());
            object.callbackAsyncPromise(function () { report('called back'); return never(); });
            """)
          XCTAssertEqual(try runtime.next() as? String, "called back", engine.rawValue)
          RunLoop.current.run(until: Date(timeIntervalSinceNow: 0.1))
          runtime.close()
        }
      }
    }
    assertReleased(10)
  }

  /// Nitro does not replace a global that exists already.
  func testFailedInstallationIsReported() throws {
    for engine in TestRuntime.Engine.allCases {
      try autoreleasepool {
        let runtime = TestRuntime(engine, install: false)
        // A debug build of Nitro refuses to replace the property. A release build sets it.
        runtime.run("""
          Object.defineProperty(Function('return this')(), 'NitroModulesProxy',
            { get: function () { return 7; }, set: function () { throw new TypeError('it is taken'); } });
          report('ready');
          """)
        XCTAssertEqual(try runtime.next() as? String, "ready")
        LynxNitro.install(on: runtime.lynx!)
        waitUntil("the error is reported (\(engine))") { !runtime.errorMessages.isEmpty }
        let message = runtime.errorMessages.joined()
        XCTAssert(message.contains("LynxNitro could not install Nitro: ") && !message.contains("unknown error"), message)
        XCTAssertEqual(try runtime.evaluate("NitroModulesProxy") as? Int, 7)
        TestRuntime.failedInstalls += 1
        runtime.close()
      }
    }
    try testScriptUsesNitroOnEachEngine()
  }

  /// JSC needs JscNodeApiAdapter for this.
  func testErrorMessageKeepsNul() throws {
    for engine in TestRuntime.Engine.allCases {
      let runtime = TestRuntime(engine)
      let message = try runtime.evaluate("""
        (function () { try { NitroModulesProxy.getHybridClass('a\\u0000bcd'); } catch (error) { return error.message; } })()
        """) as? String
      XCTAssert(message?.contains("a\0bcd") == true, "\(engine): \(message ?? "no error")")
      runtime.close()
    }
  }
}
