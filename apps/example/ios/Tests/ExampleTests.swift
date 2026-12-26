// The app shows the result of every demo of ../src/demos.ts, from the Swift and C++ code of templates/module.
@testable import Example
import XCTest

final class ExampleTests: XCTestCase {
  func testEveryDemoShowsItsResult() {
    let expected = [
      "5 + 13 = 18", "Hello Lynx, from Swift", "sum = 10", "3, 2, 1, done", "Calculator.divide(...): Cannot divide by zero",
    ]
    let controller = UIApplication.shared.connectedScenes.compactMap { ($0 as? UIWindowScene)?.windows.first }.first!
      .rootViewController as! LynxViewController
    let deadline = Date(timeIntervalSinceNow: 30)
    var missing = expected
    while !missing.isEmpty, Date() < deadline {
      RunLoop.current.run(until: Date(timeIntervalSinceNow: 0.1))
      let texts = Self.texts(in: controller.lynxView)
      missing = expected.filter { text in !texts.contains { $0.contains(text) } }
    }
    XCTAssertEqual(missing, [], "shown: \(Self.texts(in: controller.lynxView))")
  }

  // Lynx draws text itself and exposes it to accessibility.
  private static func texts(in view: UIView) -> [String] {
    [view.accessibilityLabel].compactMap { $0 } + view.subviews.flatMap(texts)
  }
}
