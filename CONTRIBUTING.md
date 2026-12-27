# Contributing

## Layout

| Path | Contents |
|---|---|
| `packages/lynx-nitro-modules/` | The library. `cpp/` holds the core: `EnvHost`, `HostDispatcher`, `JscNodeApiAdapter` |
| `tests/desktop/` | Most changes are tested here: a Node addon (`cpp/`), its test suites (`suites/`) and the runner (`scripts/`) |
| `tests/android/`, `tests/ios/` | Probe apps that run the core on PrimJS |
| `tests/primjs/` | macOS hosts that run Nitro on PrimJS |
| `tests/upstream/` | Nitro's own tests, copied by `sync:nitro`. Do not edit |
| `patches/` | Patches for `nitro-core` and `node-api-jsi`, applied to a copy at build time |
| `third_party/` | Hermes JSI (copied by `sync:nitro`) and the `node-api-jsi` submodule |
| `scripts/` | Nitro sync and patch tools |

Platform code for the library goes in its package too: `src/` for TypeScript, `android/` and `ios/` for native code.

Build output, logs and test reports go to `build/`, which is not committed.

## Setup

You need macOS or Linux, Node 22, [Bun](https://bun.sh) 1.4 or later, CMake and Ninja. On Linux you also need clang and libc++ (`clang`, `libclang-rt-dev`, `libc++-dev`, `libc++abi-dev`); set `CXX` to use a specific clang.

```sh
git submodule update --init
bun install
```

## Test

| Command | What it runs |
|---|---|
| `bun run test:desktop --selection full` | All desktop suites. Use `--suite <name>` for one suite |
| `bun run test:desktop:asan --selection full` | The same suites with AddressSanitizer |
| `bun run test:desktop:tsan --selection full` | The same suites with ThreadSanitizer. CI runs this on Linux |
| `bun run test:primjs` | Nitro and the example app on the engines Lynx ships: QuickJS in both memory modes and JavaScriptCore. Needs macOS. Downloads PrimJS's source on the first run |
| `python3 .agents/skills/verify-host-shutdown/run.py` | Checks every order of shutdown, detach and environment end. Run it after changes to `EnvHost` or `HostDispatcher`. Its `SKILL.md` lists the tools it needs |
| `bun run test:supervisor` | Checks that the runner reports crashes, timeouts and wrong builds as failures |
| `bun run test:fixture-table` | Checks which upstream tests are skipped on desktop |
| `bun run test:ios --device <simulator>` | iOS probe, Nitro modules with static and dynamic linking, and the example app. Needs Xcode, XcodeGen and CocoaPods |
| `bun run test:android` | Android probe on a connected device or emulator. Needs the Android SDK and NDK |
| `bun run test:packages` | Packs the npm packages into `build/packages/` and checks the files and manifests that an app gets |

Each desktop suite writes its report and logs to `build/runs/`. CI uploads that folder when a job fails.

## Patches

| Patch | Why |
|---|---|
| `nitro-core/0001-dispatcher-cancel-notify` | Rejects awaitables that `detach()` cancels. `shutdown()` does not need it |
| `nitro-core/0005-promise-references` | Keeps the outcome of a Kotlin `Promise` in the Java object. A JNI global reference for each one aborts the app after 51,200 |
| `node-api-jsi/0001-lifetime-token` | Stops callbacks from touching a runtime that is already destroyed |
| `node-api-jsi/0002-finalizer-holders` | Frees the holder that each finalizer allocates |
| `node-api-jsi/0006-runtime-teardown` | Frees the JSI values that a destroyed runtime left behind |

To test without a patch, pass `--disable-patch`:

```sh
bun run test:desktop --suite graceful-detach --disable-patch=nitro-core/0001-dispatcher-cancel-notify.patch
```

## Update Nitro

```sh
bun run sync:nitro
```

This pins the latest nightly of Nitro v1, checks the patches, copies the upstream tests, runs the desktop suites and commits the result. The working tree must be clean.

The `Update Nitro` workflow does this every Monday and opens a pull request. When a patch or a test fails, the pull request is a draft and shows which stage failed. When Nitro cannot be pinned, only the workflow run fails. It needs the repository setting that lets GitHub Actions create pull requests.

If the update adds code from another project, add its license to `THIRD_PARTY_NOTICES.md`.

## Release

The packages in `packages/` always have the same version. To change it, set `version` in each `package.json`, and the version of `lynx-nitro-modules` in the peer dependencies of the other packages. `bun run test:packages` fails when they differ. Before 1.0, a minor version can break apps.

The `Release` workflow runs only by hand, on `main`. It builds and checks the tarballs. With `stage` on, it also sends them to npm as staged versions. Nobody can install a staged version until a maintainer approves it with two-factor authentication, on npmjs.com or with `npm stage approve`. Approve `lynx-nitro-modules` first, because the other packages need it. Prereleases get the `next` tag.

Staging needs a trusted publisher on npm for each package (workflow `release.yml`, environment `npm`) and the repository variable `NPM_RELEASE_ENABLED` set to `true`.
