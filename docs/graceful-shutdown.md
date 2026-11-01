# Graceful host shutdown

Use `EnvHost::shutdown()` while the Node-API environment can still run JS. It stops admission immediately, waits asynchronously for admitted producers, and calls `detachGracefully()` on the JS thread. The dispatcher then runs queued work and immediate Promise reactions before releasing the runtime.

Every external producer must acquire `host.beginRequest()` before starting work. Keep the returned shared request lease until the last completion has been submitted to the dispatcher. Copies share one lease; the request ends when the last copy is destroyed. Acquisition after shutdown throws `HostClosing` before any runtime access.

```cpp
auto request = host.beginRequest();
auto dispatcher = host.dispatcher();
// Transfer request and dispatcher to the producer. Its completion does:
dispatcher->runAsync([] { /* deliver the result on the JS thread */ });
request.reset();
// The lifecycle owner calls this while the env is still running:
host.shutdown();
```

The completion callback must own its inputs. JSI values must be released on their owner thread while the runtime is alive. Do not wait synchronously on the JS thread for work that needs that thread. Allow the event loop to run until `host.released()` is true; poll that accessor only on the JS thread.

Internal dispatcher submissions remain available during the wait and drain so existing results can reach JS. They are not an external request entry point. All external admission paths must use the lease, including timers and delayed native work. An admitted request that starts another delayed operation must retain its lease until that operation has submitted its final completion.

The desktop addon exposes `shutdown`; its integration probe uses a delayed native thread and two request leases. This repository currently provides test hosts, not an application lifecycle owner. Mobile host integration remains separate.

Direct `detachGracefully()` retains its precondition that producers are already quiescent. Immediate `detach(site)` keeps its cancellation contract and does not wait for leases. Do not use it as an automatic timeout fallback for code that still touches the runtime. Forced environment termination keeps the existing abandon/leak behavior. A producer that never completes prevents graceful shutdown; no time bound is promised.

No React Native or Nitro source/spec change is required for this path. The default build still enables the existing Nitro cancellation patch for the immediate-detach path. Validate the graceful path without it:

```sh
node scripts/test-desktop.mjs --suite graceful-detach --disable-patch=nitro-core/0001-dispatcher-cancel-notify.patch
```
