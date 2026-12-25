# Contributing

## Layout

| Path | Contents |
|---|---|
| `cpp/` | The library: `EnvHost`, `HostDispatcher`, `JscNodeApiAdapter` |
| `tests/desktop/` | Node addon and test suites. Most changes are tested here |
| `tests/android/`, `tests/ios/` | Probe apps that run the core on PrimJS |
| `tests/upstream/` | Nitro's own tests, copied by `sync:nitro`. Do not edit |
| `patches/` | Patches for `nitro-core` and `node-api-jsi`, applied to a copy at build time |
| `third_party/` | Hermes JSI (copied by `sync:nitro`) and the `node-api-jsi` submodule |
| `docs/` | Guides |

Build output, logs and test reports go to `build/`, which is not committed.

## Setup

You need macOS, Node 22, [Bun](https://bun.sh), CMake and Ninja.

```sh
git submodule update --init
bun install
```

## Test

| Command | What it runs |
|---|---|
| `bun run test:desktop --selection full` | All desktop suites. Use `--suite <name>` for one suite |
| `bun run test:desktop:asan --selection full` | The same suites with AddressSanitizer |
| `bun run test:supervisor` | Checks that the runner reports crashes, timeouts and wrong builds as failures |
| `bun run test:fixture-table` | Checks which upstream tests are skipped on desktop |
| `bun run test:ios` | iOS probe on a simulator. Needs Xcode, XcodeGen and CocoaPods |
| `bun run test:android` | Android probe on a connected device or emulator. Needs the Android SDK and NDK |

Each desktop suite writes its report and logs to `build/runs/`.

## Update Nitro

```sh
bun run sync:nitro
```

This pins the latest nightly of Nitro v1, checks the patches, copies the upstream tests, runs the desktop suites and commits the result. The working tree must be clean.
