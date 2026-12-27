import NitroModules
import UIKit

final class HybridProbe: HybridProbeSpec, RecyclableView, @unchecked Sendable {
  private let name = ViewLog.name("probe")
  let view: UIButton

  var label = "" { didSet { ViewLog.add("\(name).label=\(label)") } }
  var color: String? { didSet { ViewLog.add("\(name).color=\(color ?? "null")") } }
  var token: (any HybridTokenSpec)? { didSet { ViewLog.add("\(name).token=\(token?.name ?? "null")") } }
  var onPress: (any Callback<String, Void>)? { didSet { ViewLog.add("\(name).onPress=\(onPress == nil ? "null" : "set")") } }

  override init() throws {
    view = MainActor.assumeIsolated { UIButton(type: .system) }
    try super.init()
    ViewLog.count(1)
    ViewLog.add("\(name).init")
    MainActor.assumeIsolated {
      view.accessibilityIdentifier = "probe"
      view.addAction(UIAction { [weak self] _ in
        guard let self else { return }
        self.onPress?.callAndForget(self.label)
      }, for: .touchUpInside)
    }
  }

  deinit { ViewLog.count(-1) }

  func describe() throws -> String { "\(name) \(label)" }
  func beforeUpdate() { ViewLog.add("\(name).beforeUpdate") }
  func afterUpdate() {
    MainActor.assumeIsolated {
      view.setTitle([label, token?.name].compactMap { $0 }.joined(separator: " "), for: .normal)
      view.backgroundColor = color == nil ? .lightGray : .red
    }
    ViewLog.add("\(name).afterUpdate")
  }
  func onDropView() { ViewLog.add("\(name).onDropView") }
  func prepareForRecycle() { ViewLog.add("\(name).prepareForRecycle") }
}
