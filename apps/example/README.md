# Example app

A ReactLynx app that calls the module in [`templates/module`](../../templates/module): a synchronous call, a promise, a callback and an error.

From the repository root:

```sh
bun run build:example   # writes apps/example/dist/main.lynx.bundle
bun run test:example    # runs the bundle in Node with the module's C++ code
```

## iOS

`ios/` runs the bundle in an app, with the Swift and C++ code of the module. It needs [XcodeGen](https://github.com/yonaskolb/XcodeGen), CocoaPods and `gem install cocoapods-lynx-library`.

```sh
node packages/lynx-nitro-modules/ios/stage-sources.mjs
bun run build:example
cd apps/example/ios
xcodegen generate
pod install
open Example.xcworkspace
```
