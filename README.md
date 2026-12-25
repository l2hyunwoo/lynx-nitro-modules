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

Read [Host shutdown](docs/graceful-shutdown.md) before you integrate a host.

To build the core, include `cpp/CMakeLists.txt` and link `lynx_nitro_core`. `tests/desktop/CMakeLists.txt` is a complete example.

## Status

| Engine | Tested with | State |
|---|---|---|
| Node (V8) | Node addon on macOS, debug and ASan | Nitro's C++ tests run, with up to 5 known failures |
| PrimJS JSC | iOS simulator | Strings and BigInts convert correctly with `JscNodeApiAdapter` |
| PrimJS QuickJS | Android emulator, Lynx 4.1.2 | Attaches. The engine does not count the memory of native `ArrayBuffer`s |

Linux, physical devices and iOS 18+ deployment targets are not tested.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the repository layout, builds and tests.
