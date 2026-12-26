// The podspec asks for Swift 5, and the other test module uses the default.
#if swift(>=6.0)
#error("NitroTestExternal is not compiled in Swift 5 mode")
#endif
