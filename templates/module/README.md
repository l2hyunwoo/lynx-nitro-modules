# Nitro module template for Lynx

Copy this folder to start a Nitro module. It has two HybridObjects:

| Object | Spec | Implementation |
|---|---|---|
| `Calculator` | `src/specs/Calculator.nitro.ts` | C++ on both platforms: `cpp/` |
| `Greeter` | `src/specs/Greeter.nitro.ts` | Swift: `apple/`, Kotlin: `android/src/main/java/` |

## Rename it

1. In `package.json`, change `name`.
2. In `nitro.json`, change `cxxNamespace`, `apple.moduleName`, `android.namespace` and `android.cxxLibName`.
3. Use the new names in `cpp/`, `apple/`, `android/` and `NitroExample.podspec`. Name the podspec after `apple.moduleName`. In `lynx.lib.json`, put the podspec's file name and the Kotlin package. The Kotlin folder must match `com.margelo.nitro.<android.namespace>`.

## Change a spec

Edit the `.nitro.ts` file, then run Nitrogen and update the implementations:

```sh
bun run specs
```

Nitrogen writes to `nitrogen/generated/`. Git ignores that folder, but the published package must contain it.

Keep `"environment": "bare"` in `nitro.json`. The generated code then imports `nitro-core`, which `pluginLynxNitro()` connects to Lynx.

## Native build

Lynx's autolinking finds `lynx.lib.json`. On Android it builds the module and loads it when `LynxEnv` starts, through `LynxLibraryProviderImpl` in the package that `lynx.lib.json` names. On iOS, Lynx's CocoaPods plugin adds the podspec to the app.
