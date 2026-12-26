// Touches the native views of templates/view on the screen of ../src/views.tsx.
import XCTest

final class ViewsTests: XCTestCase {
  func testTouchesNativeViews() {
    continueAfterFailure = false
    let app = XCUIApplication()
    app.launchArguments = ["-bundle", "views.lynx.bundle"]
    app.launch()

    func button(_ title: String) -> XCUIElement { app.buttons[title] }
    func tapRow(_ title: String) { app.descendants(matching: .any)[title].firstMatch.tap() }
    func capture(_ name: String) {
      let attachment = XCTAttachment(screenshot: app.screenshot())
      attachment.name = name
      attachment.lifetime = .keepAlways
      add(attachment)
    }

    XCTAssert(button("Presses: 0").waitForExistence(timeout: 30), app.debugDescription)
    button("Presses: 0").tap()
    XCTAssert(button("Presses: 1").waitForExistence(timeout: 5))
    button("Presses: 1").tap()
    XCTAssert(button("Presses: 2").waitForExistence(timeout: 5))
    // JS got both calls of onPress.
    XCTAssert(app.descendants(matching: .any)["last count from onPress: 2"].waitForExistence(timeout: 5), app.debugDescription)
    capture("pressed")

    tapRow("Change the color prop")
    XCTAssert(app.descendants(matching: .any)["#81c784"].waitForExistence(timeout: 5))
    capture("color")

    tapRow("Call reset() on the view")
    XCTAssert(button("Presses: 0").waitForExistence(timeout: 5))

    tapRow("Unmount the view")
    XCTAssert(button("Presses: 0").waitForNonExistence(timeout: 5))
    tapRow("Mount the view")
    XCTAssert(button("Presses: 0").waitForExistence(timeout: 5))

    XCTAssert(button("Row 1: 0").exists, app.debugDescription)
    app.swipeUp(velocity: .fast)
    XCTAssert(button("Row 1: 0").waitForNonExistence(timeout: 5))
    capture("list")
  }
}
