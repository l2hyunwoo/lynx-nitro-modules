# lynx-nitro-modules

Run [Nitro Modules](https://nitro.margelo.com) on [Lynx](https://lynxjs.org).

Nitro talks to JavaScript through JSI, and Lynx exposes Node-API. This library puts [node-api-jsi](https://github.com/microsoft/node-api-jsi) between them and owns what a host must get right: one Nitro runtime per environment, a dispatcher for the JS thread, and a shutdown that never touches a dead runtime.

> [!WARNING]
> This is an early C++ core. There is no published package and no Lynx app integration yet. It tracks a nightly build of Nitro v1.

## Usage

Attach a host to a `napi_env` on its JS thread, and shut it down while the environment can still run JS.

```cpp
#include <LynxNitro/EnvHost.hpp>

auto& host = lynxnitro::EnvHost::attach(env, resolver); // resolver: finds Node-API functions for this env

auto request = host.beginRequest();  // hold while native work is running
// ... native work submits its last completion to host.dispatcher() ...
request.reset();

host.shutdown();                     // waits for requests, runs queued work, then releases the runtime
```

### Shutdown

`shutdown()` stops new requests, waits for the running ones without blocking, runs the queued work on the JS thread, and then releases the runtime. To make that safe:

- Call `beginRequest()` before you start any native work that answers later, including timers. Keep the request until the last completion is queued. After `shutdown()`, `beginRequest()` throws `std::runtime_error("HostClosing")`.
- Keep the environment alive and its event loop running until `host.released()` is true. Read it on the JS thread.
- Do not block the JS thread to wait for work that needs that thread.
- Release JSI values on the JS thread. A completion must own everything else it uses.

A request that never ends keeps the runtime alive, because `shutdown()` has no time limit. `detach()` releases without waiting and cancels queued work. Do not use it as a timeout for code that can still touch the runtime.

### Build

To build the core, include `packages/lynx-nitro-modules/cpp/CMakeLists.txt` and link `lynx_nitro_core`. `tests/desktop/CMakeLists.txt` is a complete example.

## Status

| Engine | Tested with | State |
|---|---|---|
| Node (V8) | Node addon on macOS and Linux with ASan, and with TSan on Linux | Nitro's C++ tests run, with up to 5 known failures |
| PrimJS JSC | iOS simulator, PrimJS 4.3.0 | Strings and BigInts convert correctly with `JscNodeApiAdapter` |
| PrimJS QuickJS | Android emulator, Lynx 4.3.0 | Attaches. The engine does not count the memory of native `ArrayBuffer`s |

Physical devices and iOS 18+ deployment targets are not tested.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the repository layout, builds and tests.

## License

[MIT](LICENSE). Code from other projects keeps its own license; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
