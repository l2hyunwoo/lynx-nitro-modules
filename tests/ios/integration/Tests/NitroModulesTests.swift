// The NitroModules pod is a Swift module with C++ interoperability, usable the way Nitrogen's Swift code uses it.
import NitroModules
import XCTest

final class NitroModulesTests: XCTestCase {
  func testStringConversionKeepsNulAndRepairsInvalidUTF8() {
    let bytes: [UInt8] = [0x61, 0x00, 0xED, 0x95, 0x9C, 0xFF]
    XCTAssertEqual(StringUtils.fromUTF8(bytes: bytes, count: bytes.count), "a\0한\u{FFFD}")
  }

  func testUTF16GoesThroughSimdUTF() {
    let units = Array("한\0글 𝄞".utf16) + [0xD800]
    var result = ""
    StringUtils.appendUTF16(to: &result, units: units, count: units.count)
    XCTAssertEqual(result, "한\0글 𝄞\u{FFFD}")
  }

  func testRuntimeClassesAreRegistered() {
    XCTAssertTrue(NitroCxx.hasHybridClass("HybridObject"))
    XCTAssertTrue(NitroCxx.hasHybridClass("NitroModulesProxy"))
    XCTAssertFalse(NitroCxx.hasHybridClass("test.Missing"))
  }
}
