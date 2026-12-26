// Nitro's own runtime tests (tests/upstream/test-runner) against the Swift and C++ HybridObjects of its test modules.
import XCTest

final class UpstreamTests: XCTestCase {
  private struct KnownFailure: Decodable {
    let kind: String, error: String, reason: String
    let engines: [String]?
  }

  func testJSC() throws { try run(.jsc) }
  func testQuickJS() throws { try run(.quickjs) }

  private func run(_ engine: TestRuntime.Engine) throws {
    let decoder = JSONDecoder()
    var manifest = try decoder.decode([String: [String]].self, from: Data(TestRuntime.resource("runtime-tests.json").utf8))
    #if !DEBUG
    // Upstream's own list of the cases that need the checks of a debug build. Some of them crash without the checks.
    let debugOnly = try decoder.decode([String: [String: String]].self, from: Data(TestRuntime.resource("runtime-test-skips.json").utf8))
      .filter { $0.value["release"] != nil }
    manifest = manifest.mapValues { $0.filter { debugOnly[$0] == nil } }
    print("upstream \(engine): \(debugOnly.count) cases need a debug build")
    #endif
    let known = try decoder.decode([String: KnownFailure].self, from: Data(TestRuntime.resource("known-failures.json").utf8))
      .filter { $0.value.engines?.contains(engine.rawValue) ?? true }
    // A string for eval, because Lynx does not report a script that the engine cannot parse.
    let bundle = String(decoding: try JSONEncoder().encode(TestRuntime.resource("runtime-tests.js")), as: UTF8.self)
    var passed = 0, failed = 0

    // As in Nitro's own test host, each test file runs in a new runtime.
    for (file, ids) in manifest.sorted(by: { $0.key < $1.key }) {
      try autoreleasepool {
        let runtime = TestRuntime(engine)
        TestGlobals.install(on: runtime.lynx!)
        let list = String(decoding: try JSONEncoder().encode(ids), as: UTF8.self)
        runtime.run("""
          // PrimJS's QuickJS has no ES2022 library, which the tests themselves use.
          Object.hasOwn = Object.hasOwn || function (object, key) { return Object.prototype.hasOwnProperty.call(object, key); };
          Array.prototype.at = Array.prototype.at || function (index) { return this[index < 0 ? this.length + index : index]; };
          (0, eval)(\(bundle));
          (async function () {
            for (const id of \(list)) {
              report(['started', id]);
              try {
                await runNitroTest(id);
                report(['passed', id]);
              } catch (error) {
                report(['failed', id, String(error && error.message || error)]);
              }
            }
            report('done');
          })();
          """)
        var current = "loading \(file)"
        while true {
          guard let message = try? runtime.next(timeout: 60) else { return XCTFail("\(engine): no answer from \(current) \(runtime.errorMessages)") }
          guard let event = message as? [String] else {
            XCTAssertEqual(message as? String, "done", "\(engine): \(current) \(message)")
            break
          }
          current = event[1]
          switch event[0] {
          case "passed":
            passed += 1
            if known[current]?.kind == "fails" { XCTFail("\(engine): a known failure passes now, remove it from the list: \(current)") }
          case "failed":
            failed += 1
            let expected = known[current]?.error
            if expected == nil || !event[2].contains(expected!) { XCTFail("\(engine): \(current): \(event[2])") }
          default: break
          }
        }
        runtime.close()
      }
    }
    print("upstream \(engine): \(passed) passed, \(failed) failed as listed in known-failures.json")
    XCTAssertEqual(passed + failed, manifest.values.map(\.count).reduce(0, +), "\(engine): cases that ran")
  }
}
