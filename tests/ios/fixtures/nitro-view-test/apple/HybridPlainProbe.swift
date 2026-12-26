import NitroModules
import UIKit

final class HybridPlainProbe: HybridPlainProbeSpec, @unchecked Sendable {
  private let name = ViewLog.name("plain")
  let view: UILabel
  var label = "" { didSet { MainActor.assumeIsolated { view.text = label } } }

  override init() throws {
    view = MainActor.assumeIsolated { UILabel() }
    try super.init()
    ViewLog.add("\(name).init")
  }

  func onDropView() { ViewLog.add("\(name).onDropView") }
}
