// A Lynx background runtime whose scripts report values back to the test.
import Lynx
import LynxNitro
import XCTest

/// `NativeModules.TestReporter.report(json)` in JS.
final class TestReporter: NSObject, LynxModule {
  final class Inbox: NSObject {
    private let lock = NSCondition()
    private var values: [Any] = []

    func add(_ json: String) {
      let value = try! JSONSerialization.jsonObject(with: Data(json.utf8), options: .fragmentsAllowed)
      lock.withLock {
        values.append(value)
        lock.broadcast()
      }
    }

    func next(timeout: TimeInterval) -> Any? {
      let deadline = Date(timeIntervalSinceNow: timeout)
      lock.lock()
      defer { lock.unlock() }
      while values.isEmpty { if !lock.wait(until: deadline) { return nil } }
      return values.removeFirst()
    }
  }

  @objc static var name: String { "TestReporter" }
  @objc static var methodLookup: [String: String] { ["report": NSStringFromSelector(#selector(report(_:)))] }

  private let inbox: Inbox

  // The protocol requires it; Lynx uses init(param:).
  override required init() {
    inbox = Inbox()
  }

  @objc required init(param: Any) {
    inbox = param as! Inbox
  }

  @objc func report(_ json: String) {
    inbox.add(json)
  }
}

final class TestRuntime {
  enum Engine: String, CaseIterable {
    case jsc, quickjs
  }

  private(set) var lynx: LynxBackgroundRuntime?
  private let inbox = TestReporter.Inbox()
  private let errors = Errors()

  /// Messages of the errors that Lynx reported for this runtime.
  var errorMessages: [String] { errors.messages }

  private final class Errors: NSObject, LynxBackgroundRuntimeLifecycle {
    private let lock = NSLock()
    private var values: [String] = []
    var messages: [String] { lock.withLock { values } }

    func runtime(_ runtime: LynxBackgroundRuntime, didReceiveError error: Error) {
      lock.withLock { values.append("\(error)") }
    }
  }

  private final class Provider: NSObject, LynxTemplateProvider {
    func loadTemplate(withUrl url: String!, onComplete callback: LynxTemplateLoadBlock!) {
      callback(nil, NSError(domain: "LynxTests", code: 1))
    }
  }

  /// The counters include the release of an environment whose installation failed, but not its installation.
  static var failedInstalls = 0

  /// Runtimes of earlier tests may still end on Lynx's JS thread.
  static func waitForReleases(_ test: XCTestCase) {
    test.waitUntil("the environments of earlier tests are released") { HostCounters.releases == HostCounters.installs + failedInstalls }
  }

  private static let prepareLynx: Void = {
    let config = LynxConfig(provider: Provider())
    LynxGeneratedLibraryRegistry().setup(config) // calls LynxNitro.setup()
    LynxEnv.sharedInstance().prepareConfig(config)
  }()

  init(_ engine: Engine, group: LynxGroup? = nil, install: Bool = true) {
    Self.prepareLynx
    let options = LynxBackgroundRuntimeOptions()
    options.backgroundJsRuntimeType = engine == .jsc ? .JSC : .quickjs
    options.group = group
    options.register(TestReporter.self, param: inbox)
    let runtime = LynxBackgroundRuntime(options: options)
    runtime.addLifecycleClient(errors)
    if install { LynxNitro.install(on: runtime) }
    lynx = runtime
  }

  static func resource(_ name: String) throws -> String {
    try String(contentsOf: Bundle(for: TestReporter.self).bundleURL.appendingPathComponent(name), encoding: .utf8)
  }

  /// Runs `body` as a script. It can use `report(value)`, `tt` and `NitroModulesProxy`; an exception is reported as
  /// `{ thrown: message }`.
  func run(_ body: String) {
    lynx!.evaluateJavaScript("/\(UUID().uuidString).js", withSources: """
      (function () {
        return { init: function (options) {
          var tt = options.tt;
          function report(value) { tt.NativeModules.TestReporter.report(JSON.stringify(value === undefined ? null : value)); }
          try { \(body) } catch (error) { report({ thrown: String(error) }); }
        } };
      })();
      """)
  }

  func next(timeout: TimeInterval = 20, file: StaticString = #filePath, line: UInt = #line) throws -> Any {
    try XCTUnwrap(inbox.next(timeout: timeout), "the script reported nothing", file: file, line: line)
  }

  func evaluate(_ expression: String, file: StaticString = #filePath, line: UInt = #line) throws -> Any {
    run("report(\(expression));")
    return try next(file: file, line: line)
  }

  /// Ends the runtime. Lynx releases it on its JS thread afterwards.
  func close() {
    lynx = nil
  }
}

extension XCTestCase {
  func waitUntil(_ what: String, timeout: TimeInterval = 20, file: StaticString = #filePath, line: UInt = #line, _ condition: () -> Bool) {
    let deadline = Date(timeIntervalSinceNow: timeout)
    while !condition() {
      guard Date() < deadline else { return XCTFail("timed out waiting until \(what)", file: file, line: line) }
      RunLoop.current.run(until: Date(timeIntervalSinceNow: 0.01))
    }
  }
}
