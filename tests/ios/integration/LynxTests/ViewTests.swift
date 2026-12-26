// Nitro HybridViews in a LynxView. The screens are in tests/views/app.
import Lynx
import LynxNitro
import XCTest

final class ViewReporter: NSObject, LynxModule {
  static let inbox = TestReporter.Inbox()
  @objc static var name: String { "ViewTest" }
  @objc static var methodLookup: [String: String] { ["report": NSStringFromSelector(#selector(report(_:)))] }
  // The protocol requires it; Lynx uses init(param:).
  override required init() { super.init() }
  @objc required init(param: Any) { super.init() }
  @objc func report(_ json: String) { Self.inbox.add(json) }
}

/// `ViewLog` of the module under test. That module uses C++ interoperability, so these tests cannot import it.
private enum ViewLog {
  private static let log = NSClassFromString("LNMViewLog")! as AnyObject
  static var events: [String] { log.value(forKey: "events") as! [String] }
  static var aliveObjects: Int { log.value(forKey: "aliveObjects") as! Int }
  static func clear() { _ = log.perform(NSSelectorFromString("clear")) }
}

@MainActor
final class ViewTests: XCTestCase {
  private var window: UIWindow!
  private var lynxView: LynxView?

  override func setUp() async throws {
    TestRuntime.prepareLynx
    let scene = try XCTUnwrap(UIApplication.shared.connectedScenes.first as? UIWindowScene)
    window = UIWindow(windowScene: scene)
    window.rootViewController = UIViewController()
    window.makeKeyAndVisible()
  }

  override func tearDown() async throws {
    autoreleasepool { close() }
    window.isHidden = true
    window = nil
  }

  @discardableResult
  private func open(group: LynxGroup? = nil) throws -> LynxView {
    while ViewReporter.inbox.next(timeout: 0) != nil {}
    let options = LynxBackgroundRuntimeOptions()
    options.group = group
    options.register(ViewReporter.self)
    let runtime = LynxBackgroundRuntime(options: options)
    LynxNitro.install(on: runtime)
    let view = LynxView { $0.lynxBackgroundRuntime = runtime }
    view.frame = window.bounds
    view.layoutWidthMode = .exact
    view.layoutHeightMode = .exact
    view.preferredLayoutWidth = window.bounds.width
    view.preferredLayoutHeight = window.bounds.height
    window.rootViewController!.view.addSubview(view)
    lynxView = view
    let url = Bundle(for: ViewReporter.self).url(forResource: "views.lynx", withExtension: "bundle")!
    view.loadTemplate(try Data(contentsOf: url), withURL: "views.lynx.bundle")
    try expectReport("ready")
    ViewLog.clear()
    return view
  }

  private func close() {
    lynxView?.removeFromSuperview()
    lynxView = nil
  }

  @discardableResult
  private func expectReport(_ kind: String, file: StaticString = #filePath, line: UInt = #line) throws -> String {
    var report: [Any]?
    // JS answers while the main thread is free.
    waitUntil("JS reports \"\(kind)\"", file: file, line: line) {
      report = ViewReporter.inbox.next(timeout: 0) as? [Any]
      return report != nil
    }
    let values = try XCTUnwrap(report, file: file, line: line)
    XCTAssertEqual(values[0] as? String, kind, file: file, line: line)
    return "\(values[1])"
  }

  private func render(_ screen: String, in view: LynxView? = nil) {
    (view ?? lynxView)!.sendGlobalEvent("render", withParams: [screen])
  }

  private func settle(_ seconds: TimeInterval = 0.5) {
    RunLoop.current.run(until: Date(timeIntervalSinceNow: seconds))
  }

  private func withoutNumbers(_ events: [String]) -> [String] {
    events.map { $0.replacingOccurrences(of: "^(probe|plain)\\d+", with: "$1", options: .regularExpression) }
  }

  private func drops(_ events: [String] = ViewLog.events) -> [String] { events.filter { $0.contains(".onDropView") } }

  private func awaitEvent(_ last: String, timeout: TimeInterval = 20, file: StaticString = #filePath, line: UInt = #line) {
    waitUntil("\(last) happens; events: \(ViewLog.events)", timeout: timeout, file: file, line: line) {
      ViewLog.events.contains { $0.hasSuffix(".\(last)") }
    }
  }

  /// Renders `screen` and returns what the views did until `last`, with the view's number left out.
  private func events(until last: String, _ screen: String, file: StaticString = #filePath, line: UInt = #line) -> [String] {
    ViewLog.clear()
    render(screen)
    awaitEvent(last, file: file, line: line)
    return withoutNumbers(ViewLog.events)
  }

  private func button() throws -> UIButton {
    func find(_ view: UIView) -> UIButton? { view as? UIButton ?? view.subviews.lazy.compactMap(find).first }
    return try XCTUnwrap(find(lynxView!))
  }

  func testAppliesEachPropOnce() throws {
    try open()
    XCTAssertEqual(
      events(until: "afterUpdate", ##"{"probe":{"label":"one","color":"#ff0000","token":"T"}}"##),
      ["probe.init", "probe.beforeUpdate", "probe.label=one", "probe.color=#ff0000", "probe.token=T", "probe.afterUpdate"])
    XCTAssertEqual(try button().title(for: .normal), "one T")
    settle()
    XCTAssertEqual(try button().bounds.size, CGSize(width: window.bounds.width, height: 60))
    XCTAssertEqual(
      events(until: "afterUpdate", ##"{"probe":{"label":"two","color":"#ff0000","token":"T"}}"##),
      ["probe.beforeUpdate", "probe.label=two", "probe.afterUpdate"])
    // Same props, so nothing happens to the view.
    ViewLog.clear()
    render(##"{"probe":{"label":"two","color":"#ff0000","token":"T"}}"##)
    settle()
    XCTAssertEqual(ViewLog.events, [])
  }

  func testSetsRemovedPropsToNil() throws {
    try open()
    _ = events(until: "afterUpdate", ##"{"probe":{"label":"one","color":"#ff0000","token":"T","press":true}}"##)
    XCTAssertEqual(
      events(until: "afterUpdate", #"{"probe":{"label":"one"}}"#),
      ["probe.beforeUpdate", "probe.color=null", "probe.token=null", "probe.onPress=null", "probe.afterUpdate"])
  }

  func testCallsBackIntoJs() throws {
    try open()
    _ = events(until: "afterUpdate", #"{"probe":{"label":"one","press":true}}"#)
    try expectReport("ref")
    try button().sendActions(for: .touchUpInside)
    XCTAssertEqual(try expectReport("press"), "one")
  }

  func testCallsMethodsThroughHybridRef() throws {
    try open()
    render(#"{"probe":{"label":"one"}}"#)
    let answer = try expectReport("ref")
    XCTAssert(answer.hasPrefix("probe") && answer.hasSuffix(" one"), answer)
  }

  func testReportsAPropOfTheWrongTypeInJs() throws {
    try open()
    render(#"{"probe":{"label":1}}"#)
    let message = try expectReport("error")
    XCTAssert(message.contains("Probe.label: "), message)
  }

  func testForgetsARemovedPropAlsoAfterAFailedUpdate() throws {
    try open()
    XCTAssertEqual(
      events(until: "afterUpdate", #"{"silent":{"label":"one","retry":true}}"#),
      ["probe.init", "probe.beforeUpdate", "probe.label=one", "probe.color=null", "probe.afterUpdate"])
  }

  func testDropsAViewOnceWhenItsComponentUnmounts() throws {
    try open()
    _ = events(until: "afterUpdate", #"{"probe":{"label":"one"}}"#)
    ViewLog.clear()
    render("{}")
    awaitEvent("onDropView", timeout: 4)
    XCTAssertEqual(withoutNumbers(ViewLog.events), ["probe.onDropView"])
    autoreleasepool { close() }
    settle(2)
    XCTAssertEqual(drops().count, 1)
  }

  func testDropsAViewOnceWhenItsElementGoesBeforeJsCanUnmount() throws {
    try autoreleasepool {
      try open()
      _ = events(until: "afterUpdate", #"{"probe":{"label":"one"}}"#)
      ViewLog.clear()
      render(#"{"probe":{"label":"one"},"block":4000}"#)
      settle(0.2)
      close()
    }
    // JS is still blocked.
    awaitEvent("onDropView", timeout: 2)
    settle(5)
    XCTAssertEqual(drops().count, 1)
  }

  func testDropsAViewOnceWhenJsNeverUnmountsIt() throws {
    try autoreleasepool {
      try open()
      _ = events(until: "afterUpdate", #"{"silent":{"label":"one"}}"#)
      ViewLog.clear()
      close()
    }
    awaitEvent("onDropView")
    settle()
    XCTAssertEqual(drops().count, 1)
  }

  func testDropsTheFirstViewWhenAnotherElementShowsTheComponent() throws {
    try autoreleasepool {
      try open()
      _ = events(until: "afterUpdate", #"{"silent":{"label":"one"}}"#)
      render(#"{"silent":{"label":"one","twice":true}}"#)
      awaitEvent("onDropView")
      settle()
      XCTAssertEqual(drops().count, 1)
      close()
    }
    waitUntil("the second view is dropped") { drops().count > 1 }
    settle()
    XCTAssertEqual(Set(drops()).count, 2)
    XCTAssertEqual(drops().count, 2)
  }

  func testDropsAViewOnceWhenJsOutlivesTheScreen() throws {
    let group = LynxGroup(name: "views")
    weak var first: LynxView?
    try autoreleasepool {
      first = try open(group: group)
      let second = try open(group: group)
      render(#"{"probe":{"label":"one"}}"#, in: first)
      awaitEvent("afterUpdate")
      first!.removeFromSuperview()
      lynxView = second
    }
    waitUntil("the first screen is released") { first == nil }
    awaitEvent("onDropView")
    render(#"{"probe":{"label":"two"}}"#)
    awaitEvent("label=two")
    settle()
    XCTAssertEqual(drops().count, 1)
  }

  private func scrollThroughList(_ kind: String) {
    for position in [20, 40, 60, 80, 99, 50, 0] {
      render(#"{"list":{"kind":"\#(kind)","count":100,"position":\#(position)}}"#)
      settle()
    }
  }

  /// A view is used by one component at a time, and recycled only after it was dropped.
  private func checkLifecycle(_ events: [String]) {
    var state = "new"
    for event in events {
      switch event {
      case "init": state = "init"
      case "onDropView":
        XCTAssertEqual(state, "used", "dropped: \(events)")
        state = "dropped"
      case "prepareForRecycle":
        XCTAssertEqual(state, "dropped", "recycled: \(events)")
        state = "init"
      case "beforeUpdate":
        XCTAssertNotEqual(state, "dropped", "updated: \(events)")
        state = "used"
      default: break
      }
    }
  }

  func testRecyclesTheViewsOfAList() throws {
    try open()
    render(#"{"list":{"kind":"recyclable","count":100}}"#)
    awaitEvent("label=row 0")
    scrollThroughList("recyclable")
    let events = ViewLog.events
    let views = events.filter { $0.hasSuffix(".init") }.count
    let shown = events.filter { $0.contains(".label=row ") }.count
    XCTAssert(events.contains { $0.hasSuffix(".prepareForRecycle") } && views < shown, "\(shown) rows were shown by \(views) views")
    for (_, events) in Dictionary(grouping: events.map { $0.split(separator: ".", maxSplits: 1).map(String.init) }, by: { $0[0] }) {
      checkLifecycle(events.map { $0[1] })
    }
  }

  func testReplacesViewsThatCannotBeRecycled() throws {
    try open()
    render(#"{"list":{"kind":"plain","count":100}}"#)
    awaitEvent("init")
    scrollThroughList("plain")
    XCTAssertFalse(drops().isEmpty)
    XCTAssertEqual(drops().count, Set(drops()).count)
    let sizes = labels(in: lynxView!).filter { $0.text?.hasPrefix("row ") == true }.map(\.bounds.size)
    XCTAssert(sizes.count >= 4 && sizes.allSatisfy { $0.width > 0 && $0.height > 0 }, "sizes of the rows: \(sizes)")
  }

  private func labels(in view: UIView) -> [UILabel] {
    [view as? UILabel].compactMap { $0 } + view.subviews.flatMap(labels)
  }

  func testClosedScreensLeaveNothingBehind() throws {
    waitUntil("the views of earlier tests are gone") { ViewLog.aliveObjects == 0 }
    for _ in 0..<20 {
      try autoreleasepool {
        try open()
        render(#"{"probe":{"label":"one","token":"T","press":true},"list":{"kind":"recyclable","count":5}}"#)
        awaitEvent("label=row 4")
        XCTAssertGreaterThanOrEqual(ViewLog.aliveObjects, 7)
        close()
      }
    }
    waitUntil("every view and token is released; \(ViewLog.aliveObjects) are left") { ViewLog.aliveObjects == 0 }
  }
}
