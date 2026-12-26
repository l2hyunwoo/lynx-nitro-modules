// A bundle that uses the lynx-nitro-modules package calls Swift and C++ HybridObjects (../js/e2e.js).
import XCTest

final class EndToEndTests: XCTestCase {
  private static let expected: [String: NSObject] = [
    "syncReturn": [18, "ab", ["x", "한글", "😀"]] as NSArray,
    "properties": ["kept", -0.5] as NSArray,
    "stringWithNul": [true, 4, true] as NSArray,
    "bigint": [true, true, true, true] as NSArray,
    "unsignedBigint": [true, true] as NSArray,
    "promise": [55, "6765"] as NSArray,
    "callback": 42 as NSNumber,
    "asyncCallback": 40 as NSNumber,
    "callbackFromOtherThread": 7 as NSNumber,
    "resultFromOtherThread": "number" as NSString,
    "manyCallsFromOtherThreads": [50, true] as NSArray,
    "construct": [true, 3, true] as NSArray,
    "classLookupAfterCreating": [true, 3] as NSArray,
    "stateOfEachObject": ["first", "second"] as NSArray,
    "objects": [true, "Child"] as NSArray,
  ]
  private static let expectedErrors = [
    "syncError": "This function will only work after sacrificing seven lambs!",
    "wrongArgument": "TestObject.*addNumbers",
    "promiseRejection": "Promise throws :)",
  ]

  func testJSC() throws { try run(.jsc) }
  func testQuickJS() throws { try run(.quickjs) }

  /// Every round loads the bundle in a new runtime and closes it while late results may still arrive.
  func testRepeatedly() throws {
    TestRuntime.waitForReleases(self)
    let releases = HostCounters.releases, leaks = HostCounters.leaks
    for _ in 0..<5 { try TestRuntime.Engine.allCases.forEach(run) }
    waitUntil("every environment is released") { HostCounters.releases - releases >= 10 }
    XCTAssertEqual(HostCounters.leaks, leaks)
  }

  private func run(_ engine: TestRuntime.Engine) throws {
    try autoreleasepool {
      let runtime = TestRuntime(engine)
      runtime.run(try TestRuntime.resource("e2e.js") + "\nLynxNitroE2E.run(report);")
      var names = Set<String>()
      while let result = try runtime.next() as? [Any], result.count == 3 {
        let language = result[0] as! String, id = result[1] as! String
        let name = "\(engine) \(language) \(id)"
        names.insert("\(language) \(id)")
        if let error = Self.expectedErrors[id] {
          let message = result[2] as? String ?? "\(result[2])"
          XCTAssert(message.hasPrefix("true: "), "\(name): not an Error: \(message)")
          XCTAssertNotNil(message.range(of: error, options: id == "wrongArgument" ? .regularExpression : []), "\(name): \(message)")
        } else {
          XCTAssertEqual(result[2] as? NSObject, Self.expected[id], name)
        }
      }
      XCTAssertEqual(names.count, 2 * (Self.expected.count + Self.expectedErrors.count), "\(engine): cases that ran")
      runtime.close()
    }
  }
}
