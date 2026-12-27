final class HybridToken: HybridTokenSpec, @unchecked Sendable {
  let name: String

  init(name: String) throws {
    self.name = name
    try super.init()
    ViewLog.count(1)
  }

  deinit { ViewLog.count(-1) }
}
