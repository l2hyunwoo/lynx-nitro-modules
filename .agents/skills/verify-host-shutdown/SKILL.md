---
name: verify-host-shutdown
description: Check host shutdown and detach ordering. Use after changes to HostDispatcher, EnvHost shutdown, detach or release, or the request lease.
---

# Shutdown runs admitted work, then releases once

A graceful shutdown runs every completion that a lease holder submits, and then releases the runtime.
An immediate detach runs or cancels each submission exactly once.
A closure passed to `runAsync` dies on the JS thread before the runtime is released. If it is submitted during or after
the release, it must not die on the producer thread while the runtime still exists.
A lifecycle detach returns only after the release, even when another detach started first.

## 커버

| 파일 | 심볼 | 성질 |
|---|---|---|
| packages/lynx-nitro-modules/cpp/src/HostDispatcher.cpp | beginRequest, stopRequests, enqueue, close, drain, wake, step, release | Queue, lease and release order |
| packages/lynx-nitro-modules/cpp/include/LynxNitro/HostDispatcher.hpp | HostDispatcher, Request | State behind one mutex |
| packages/lynx-nitro-modules/cpp/src/EnvHost.cpp | detach, shutdown, detachGracefully, releaseRuntime | Entry points and runtime release |
| README.md | Shutdown | The contract this check follows |

- sync: 7697cbe

## Run

Prerequisites: Python 3, Java 11+, clang++ with C++20 and ThreadSanitizer, and TLC 1.7.4.
Put the jar at `~/.cache/tlaplus/tla2tools-1.7.4.jar`, or set `TLA2TOOLS` to its path. The runner checks its SHA-256.

- URL: https://github.com/tlaplus/tlaplus/releases/download/v1.7.4/tla2tools.jar
- SHA-256: `936a262061c914694dfd669a543be24573c45d5aa0ff20a8b96b23d01e050e88`

From the repository root (each command takes about 10 seconds):

```sh
python3 .agents/skills/verify-host-shutdown/run.py              # current code
python3 .agents/skills/verify-host-shutdown/run.py --self-test  # every injected defect must be found
```

Both commands exit 0. `--self-test` injects each defect into a temporary copy of the source and requires every check to fail.
No node_modules, submodule or desktop build is needed.

Each run has two parts:

- `model`: TLC explores every order of the steps in `HostShutdown.tla`.
- `code`: `native/check.cpp` runs the real `HostDispatcher.cpp` with real threads under ThreadSanitizer. Node-API and `EnvHost` are small stand-ins in `native/stubs`. Use `--rounds` and `--seed` to try more schedules.

## Read the result

Exit 0 holds, 1 breaks, 2 tool error. A broken model prints its steps. A broken code check prints the reason, mode, round and seed.
In `--self-test`, `BREAKS` lines are expected; read the last line and the exit code.

| Model step | Code |
|---|---|
| BeginRequest | `HostDispatcher::beginRequest` |
| Submit / SubmitWake | `enqueue` (`runAsync`), `runSync` |
| EndLease / EndLeaseWake | `Request::~Request` |
| Shutdown / ShutdownWake | `EnvHost::shutdown`, `stopRequests` |
| DetachClaim / DetachClose / DetachWake | `EnvHost::detach`, `close`. A lifecycle detach also finishes an earlier one |
| Step / FinishTask / JsWake | `step` |
| DetachGracefully | `EnvHost::detachGracefully`, `drain` |
| Release | `release`, up to `released_ = true` |
| RuntimeGone | `release`, up to `runtimeGone_ = true` |

### Why `released_` and `runtimeGone_` are separate

`release()` sets `released_` first, so that no thread wakes a released threadsafe function. The runtime still exists until `onRelease_()` returns.
A producer that submits in that window after an immediate detach must not destroy its closure, because the closure can own JSI values.
`enqueue` therefore keeps late closures until `runtimeGone_` is set, and `release()` destroys them on the JS thread.
The code check submits inside the window in about half of the detach rounds. It uses no real JSI values.
The defect `late-closure-ignores-release-window` restores the old condition. The model and the code check must both find it.

### Related limit: `runSync` after close

`runSync` throws when the dispatcher is closed, and its closure dies on the calling thread.
A caller must not capture JSI values in a `runSync` closure that can run after detach.
The checks give `runSync` closures no such capture.

### Bound and assumptions

- Model: three producers with one submission each, one of them synchronous, one shutdown, at most one detach after it.
- Code: one to three producers, one or two submissions each, 4000 graceful rounds in two modes and 4000 detach rounds in three modes. Random schedules are not exhaustive.
- Progress assumes that the JS thread keeps running and that every producer finishes.
- Excluded: `abandon()` and forced environment end, `setHold`, detach inside a JS task and direct `detachGracefully()` in the model (the code check covers both), an exception from `onRelease_()`, a cancel listener that calls the dispatcher again, submissions without a lease on the graceful path, `runSync` on the JS thread, real JSI values and the real Node-API.
- A pass covers this model and these schedules only. For the real addon, run `node tests/desktop/scripts/run.mjs --suite graceful-detach`.

## Maintain

1. Read the diff of the covered files since sync.
2. Update `HostShutdown.tla` from the code. Update `native/stubs` if `EnvHost` or the Node-API calls change.
3. Run both commands. If an edit in `CODE_DEFECTS` no longer matches, rewrite it for the new code; do not delete it.
4. Do not weaken a rule or a bound to get a pass. Report product defects separately.
5. Move sync to the checked commit.
