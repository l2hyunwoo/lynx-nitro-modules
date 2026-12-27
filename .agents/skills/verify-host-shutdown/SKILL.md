---
name: verify-host-shutdown
description: Check how a host ends - shutdown, detach and environment end. Use after changes to HostDispatcher, EnvHost, MicrotaskCheckpoint or the request lease.
---

# A host settles every submission, then releases once

- A graceful shutdown runs every completion that a lease holder submits, and then releases the runtime.
- Every other end runs or cancels each submission exactly once. This includes an environment that ends without a detach.
- A closure passed to `runAsync` dies on the JS thread before the runtime is released. If it is submitted during the release, it must not die on the producer thread while the runtime still exists. If the environment ends without a detach, queued closures leak instead.
- A lifecycle detach returns only when the runtime, the microtask function and the threadsafe function are released, even when another detach started first. The environment can end right after it.
- No thread calls the threadsafe function after its release or after the environment ended.
- A host with a `TaskPoster` keeps the same promises, except that the poster itself can still be called just after the environment ended. A turn that runs after that, on any thread, does nothing.

## 커버

| 파일 | 심볼 | 성질 |
|---|---|---|
| packages/lynx-nitro-modules/cpp/src/HostDispatcher.cpp | beginRequest, stopRequests, enqueue, runSync, close, drain, wake, postedTurn, turn, step, release, abandon | Queue, lease, release and leak order |
| packages/lynx-nitro-modules/cpp/include/LynxNitro/HostDispatcher.hpp | HostDispatcher, Request, TaskPoster | State behind one mutex, and what a poster may do |
| packages/lynx-nitro-modules/cpp/src/EnvHost.cpp | detach, shutdown, detachGracefully, releaseRuntime, onEnvCleanup | Entry points, runtime release and environment end |
| packages/lynx-nitro-modules/cpp/include/LynxNitro/EnvHost.hpp | EnvHost | `detached_` |
| packages/lynx-nitro-modules/cpp/src/MicrotaskCheckpoint.cpp | run, dispose | Runs after each task, disposed once before the threadsafe function |
| README.md | Shutdown | The contract this check follows |

- sync: aacc144

## Run

Prerequisites: Python 3, Java 11+, clang++ with C++20, AddressSanitizer and ThreadSanitizer, and TLC 1.7.4. On Linux also libc++.
Put the jar at `~/.cache/tlaplus/tla2tools-1.7.4.jar`, or set `TLA2TOOLS` to its path. The runner checks its SHA-256.

- URL: https://github.com/tlaplus/tlaplus/releases/download/v1.7.4/tla2tools.jar
- SHA-256: `936a262061c914694dfd669a543be24573c45d5aa0ff20a8b96b23d01e050e88`

From the repository root:

```sh
python3 .agents/skills/verify-host-shutdown/run.py              # current code, a few minutes
python3 .agents/skills/verify-host-shutdown/run.py --self-test  # every injected defect must be found
python3 .agents/skills/verify-host-shutdown/run.py --wide       # larger models and more paths, for changes to the model or the locks
```

They exit 0. The runner uses at most 4 threads. No node_modules, submodule or desktop build is needed.
CI runs the first two when a covered source file, this folder or the workflow changes.

Each run has three parts:

- `model`: TLC explores every order of the steps in `HostShutdown.tla`.
- `replay`: `native/replay.cpp` runs the real `HostDispatcher.cpp`, `EnvHost.cpp` and `MicrotaskCheckpoint.cpp` along paths that cover every transition of the smaller models. After each step it compares the state of the real objects with the model. For this, `run.py` replaces the mutex and the `detached_` flag in copies of the two headers with ones that stop at each use (`native/step.hpp`).
- `race`: `native/check.cpp` runs the unchanged code with real threads and random timing under ThreadSanitizer. Use `--rounds` and `--seed` to try more schedules.

Every model, replay and race mode also exists as `posted-…`: the same calls on a host with a `TaskPoster` and no threadsafe function.

`native/engine.cpp` stands in for Node-API, the poster and the JSI runtime, and fails when they are used on the wrong thread or too late, or when a turn makes a value without a handle scope.

The desktop suite `delivery` checks the same promise with the real Nitro `Promise` and `Callback`, node-api-jsi and Node: native threads deliver results while the runtime shuts down, detaches, or loses its environment between two tasks.

```sh
bun run test:desktop --suite delivery
```

## Read the result

Exit 0 holds, 1 breaks, 2 tool error or timeout. A timeout on a busy machine says nothing about the code; run it again.
A broken model prints its steps. A broken replay prints the path and both states. A broken race check prints the reason, mode, round and seed.
In `--self-test`, `BREAKS` lines are expected; read the last line and the exit code. `MISSED` means that a check did not find its defect, or found it for another reason.

State text of the replay: the flags `acceptingRequests_ onQuiescent_ closed_ draining_ released_ runtimeGone_`, then `L`eases, `Q`ueue, `K` = `cancelled_`, `T`hreadsafe-function calls or posted turns, `D`etached, `R`untime alive, `F`unction not released (of a posted host: the microtask function), `E`nvironment alive. For each producer: lease, running, ran, cancelled, closure alive. Threads are `I`dle, `P`aused in a call, or `W`aiting in `runSync`.

| Model step | Code |
|---|---|
| BeginRequest | `HostDispatcher::beginRequest` |
| Submit / SubmitWake / SyncReturns | `enqueue` or `runSync`; `wake`; the end of `runSync` |
| EndLease / EndLeaseWake | `Request::~Request`; `wake` |
| Shutdown / ShutdownWake | `EnvHost::shutdown` → `stopRequests`; `wake` |
| DetachClaim | `detached_.exchange` in `EnvHost::detach` or `detachGracefully` |
| DetachClose / DetachWake | `close`, with its notices; `wake` |
| DrainClose / DetachWake | `drain`; `wake` |
| PostedTurn | `postedTurn`, up to its `released()` check |
| Step | `pump` or the rest of `postedTurn`, and the first lock of `step` |
| QuiescentClaim / QuiescentDrain / JsWake | `onQuiescent` → `EnvHost::detachGracefully`; `drain`; `wake` |
| FinishTask / CheckDraining / JsWake | the job, its waiter and `microtasks_.run()`; the second lock of `step`; `wake` |
| Release | the first lock of `release`, and the closures in `garbage` |
| RuntimeDies | `onRelease_` → `EnvHost::releaseRuntime` |
| RuntimeGone | the second lock of `release`, late closures and `microtasks_.dispose()`; the end of `release` without a threadsafe function |
| ReleaseFunction | `napi_release_threadsafe_function` in `release` |
| PumpTerminating | `pump` or `postedTurn` when the environment can no longer run JS |
| LateTurn | `postedTurn` after the environment ended, on another thread |
| EnvCleanup / AbandonCheck / Abandon | `EnvHost::onEnvCleanup`; `released()` in `abandon`; the second lock of `abandon`, with its notices |

### The order inside `release()`

1. `released_` is set first, so that no thread wakes a released threadsafe function. The runtime still exists until `onRelease_()` returns, so `enqueue` keeps late closures until `runtimeGone_` is set, and `release()` destroys them on the JS thread.
2. `microtasks_.dispose()` comes after `onRelease_()`. Either order is safe: only the JS thread uses the function, and `run()` does nothing after `dispose()`.
3. `napi_release_threadsafe_function` comes last. Its finalizer drops the reference that keeps the dispatcher alive, and the environment may end when `release()` returns. The engine stand-in fails if the runtime or the microtask function still exists at that point.

### How Lynx ends a host

The lifecycle listeners call `detach(DetachSite::Lifecycle)` from `onRuntimeDetach`, without `shutdown()` before it. Runtimes that share an environment each call it, and then the environment ends. The model `lynx` covers this, also when producers are still at work.
A listener must call it on the JS thread. From another thread, `detach` returns before the release, and the environment must not end yet.

### Small closures on libc++

libc++ keeps a closure of up to 16 bytes, for example one captured `shared_ptr`, inside `std::function` and copies it when the function is moved. `enqueue` and `runSync` clear their source under the lock that publishes the job, and `runAsync` clears the function of its caller before that. So the last copy of a capture dies on the JS thread. Half of the replayed paths and half of the random rounds submit such closures. Some random callers keep their function object for a while after the task ran.

### Related limit: `runSync` after close

`runSync` throws when the dispatcher is closed, and its closure dies on the calling thread.
A caller must not capture JSI values in a `runSync` closure that can run after detach.
The random rounds check that only a refused closure dies there.

### Known limit: an environment that ends inside a task

`pump` checks once, before a task, whether the environment can still run JS. If JS is stopped while the task runs, the next Node-API call of the task fails, and node-api-jsi crashes the process on purpose. Its `CHECK_ELSE_CRASH` ends in `__builtin_trap()`, so a release build crashes too.
In Node, `worker.terminate()` from another thread can do this. `LNM_DELIVERY=terminate:0 bun run test:desktop --suite delivery` shows it in some runs.
The source of Lynx 4.3.0 and PrimJS 4.3.0 shows no way to do this in a normal session: Lynx destroys the runtime in a task of its own on the JS thread, sets no execution time limit, and its only interrupt handler never stops JS. A devtool session on V8 (`Runtime.terminateExecution`) was not checked.
A check in `HostDispatcher` cannot close the gap, because JS can stop between any two calls inside Nitro. The fix belongs in node-api-jsi: throw instead of crash.
The suite ends the environment only between two tasks.

### Bound and assumptions

- Model: two or three producers with one submission each, one of them synchronous. One `shutdown()`, and up to three calls that end the host (two lifecycle detaches, or one lifecycle, one from another thread and one `detachGracefully()`), at any time and in any order. The environment can end at any time when no call on the host is running.
- Replay: every transition of the models with one or two producers, and of a detach from another thread with an environment end before its release. `--wide` adds an environment end to the model with all calls.
- Race: one to three producers with one or two submissions each, 4000 rounds in 2 graceful modes and 4000 rounds in 7 other modes, and the same again with a poster. A cancel listener submits again, calls `runSync` and `beginRequest`, and throws. Random schedules are not exhaustive.
- Progress assumes that the JS thread keeps running, and that producers and started calls finish.
- `wake` hands a turn to the poster after it unlocked. Another thread can release the host or end the environment in between. The model posts at the unlock: a turn that arrives later is the same as one that waits in the poster.
- The poster keeps its contract: one call of each turn, never inside `post`, on the JS thread while the environment lives. A poster that drops a turn before that breaks progress, not safety.
- A detach inside a JS task takes the same steps as one from another thread while the JS thread is busy, so the model has no extra step for it. The race check runs it.
- A submission without a lease behaves like one with a lease after an immediate detach. On the graceful path the README forbids it.
- A cancel listener that uses the dispatcher again is only in the race check. The queue is already closed then, so the risk is a deadlock, not an order.

Not covered:

- An exception from `onRelease_()`. `EnvHost::releaseRuntime` only runs destructors and deleters, and an exception from a destructor ends the process.
- `setHold`. Only tests use it. `setHold(false)` wakes the JS thread once, so a test that held several jobs must call it once for each job.
- Plain `runAsync` jobs have no cancel listener. When they are cancelled, only their closures die, or leak if the environment ends without a detach. The random rounds submit them; the model does not tell them apart.
- An environment that ends inside a task, see above.
- A task, or the destructor of a closure, that calls the dispatcher again. Only cancel listeners do so here.
- Cancel notices that run or are destroyed on another thread while `release()` runs. The model treats a cancelled job as settled at the unlock, so it does not see this overlap. The random rounds can reach it, but no rule names it.
- `runSync` on the JS thread, a failing `EnvHost::attach`, real JSI values, and the threadsafe functions and environment end of PrimJS.

## Maintain

1. Read the diff of the covered files since sync.
2. Update `HostShutdown.tla` from the code. A new lock or a new atomic step needs its own action; without one the replay fails. Update `native/stubs` and `native/engine.cpp` if the Node-API calls change.
3. Run the check, `--self-test` and `--wide`. If an edit in `CODE_DEFECTS` no longer matches, rewrite it for the new code; do not delete it.
4. Do not weaken a rule or a bound to get a pass. Report product defects separately.
5. Move sync to the checked commit.
