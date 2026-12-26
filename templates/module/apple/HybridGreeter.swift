import NitroModules

final class HybridGreeter: HybridGreeterSpec {
  let language = "Swift"

  func greet(name: String) throws -> String {
    return "Hello \(name), from \(language)"
  }
}
