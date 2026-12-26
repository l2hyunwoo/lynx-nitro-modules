import Foundation

/// What happened to the views, in order. The tests read it through Objective-C.
@objc(LNMViewLog) public final class ViewLog: NSObject {
  private static let lock = NSLock()
  nonisolated(unsafe) private static var values: [String] = []
  nonisolated(unsafe) private static var alive = 0

  @objc public static var events: [String] { lock.withLock { values } }
  /// How many views and tokens exist.
  @objc public static var aliveObjects: Int { lock.withLock { alive } }
  @objc public static func clear() { lock.withLock { values = [] } }

  static func add(_ event: String) {
    let isMain = Thread.isMainThread
    lock.withLock { values.append(isMain ? event : "\(event) on another thread") }
  }

  static func count(_ change: Int) { lock.withLock { alive += change } }

  nonisolated(unsafe) private static var names: [String: Int] = [:]
  static func name(_ kind: String) -> String {
    lock.withLock {
      names[kind, default: 0] += 1
      return "\(kind)\(names[kind]!)"
    }
  }
}
