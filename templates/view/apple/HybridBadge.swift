import NitroModules
import UIKit

/// JS sets the props on the main thread, and calls methods on its own thread.
final class HybridBadge: HybridBadgeSpec, RecyclableView, @unchecked Sendable {
  let view: UIButton
  private var count = 0

  var label = ""
  /// `#rrggbb`
  var color: String?
  var onPress: (any Callback<Double, Void>)?

  override init() throws {
    view = MainActor.assumeIsolated { UIButton(type: .system) }
    try super.init()
    MainActor.assumeIsolated {
      view.addAction(UIAction { [weak self] _ in self?.press() }, for: .touchUpInside)
    }
  }

  private func press() {
    count += 1
    update()
    onPress?.callAndForget(Double(count))
  }

  func afterUpdate() {
    update()
  }

  func reset() {
    DispatchQueue.main.async {
      self.count = 0
      self.update()
    }
  }

  /// The view is about to show another component.
  func prepareForRecycle() {
    count = 0
    color = nil
    onPress = nil
  }

  private func update() {
    let rgb = Int(color?.dropFirst() ?? "dddddd", radix: 16) ?? 0
    MainActor.assumeIsolated {
      view.setTitle("\(label): \(count)", for: .normal)
      view.backgroundColor = UIColor(
        red: CGFloat(rgb >> 16 & 0xff) / 255, green: CGFloat(rgb >> 8 & 0xff) / 255, blue: CGFloat(rgb & 0xff) / 255, alpha: 1)
    }
  }
}
