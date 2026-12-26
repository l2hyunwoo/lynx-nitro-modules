// Runs the real HostDispatcher.cpp under random thread schedules. Usage: check <rounds> <seed> <graceful|detach>
#include <LynxNitro/EnvHost.hpp>
#include <chrono>
#include <condition_variable>
#include <cstdio>
#include <cstdlib>
#include <random>
#include <string>
#include <vector>
using namespace lynxnitro;
using Clock = std::chrono::steady_clock;

static unsigned gRound = 0;
static const char* gMode = "";
[[noreturn]] static void fail(const std::string& what) {
  std::fprintf(stderr, "BROKEN %s (mode %s, round %u)\n", what.c_str(), gMode, gRound);
  std::_Exit(1);
}

// A threadsafe function like Node's: one call_js per call, queued calls still run after release, then finalize.
struct napi_threadsafe_function__ {
  std::mutex m;
  std::condition_variable cv;
  size_t calls = 0;
  bool releasedByOwner = false;
  void* context = nullptr;
  void* finalizeData = nullptr;
  napi_finalize finalize = nullptr;
  napi_threadsafe_function_call_js callJs = nullptr;
};
static napi_threadsafe_function gFunction = nullptr;
static napi_env fakeEnv() { return reinterpret_cast<napi_env>(0x10); }
napi_status napi_create_string_utf8(napi_env, const char*, size_t, napi_value* v) { *v = nullptr; return napi_ok; }
napi_status napi_get_undefined(napi_env, napi_value* v) { *v = nullptr; return napi_ok; }
napi_status napi_strict_equals(napi_env, napi_value, napi_value, bool* same) { *same = true; return napi_ok; }
napi_status napi_create_threadsafe_function(napi_env, napi_value, napi_value, napi_value, size_t, size_t, void* data, napi_finalize fin,
                                            void* context, napi_threadsafe_function_call_js cb, napi_threadsafe_function* out) {
  auto* f = new napi_threadsafe_function__();
  f->finalizeData = data; f->finalize = fin; f->context = context; f->callJs = cb;
  *out = f;
  gFunction = f;
  return napi_ok;
}
napi_status napi_call_threadsafe_function(napi_threadsafe_function f, void*, napi_threadsafe_function_call_mode) {
  std::lock_guard lock(f->m);
  if (f->releasedByOwner) fail("threadsafe function called after its release");
  ++f->calls;
  f->cv.notify_one();
  return napi_ok;
}
napi_status napi_release_threadsafe_function(napi_threadsafe_function f, napi_threadsafe_function_release_mode) {
  std::lock_guard lock(f->m);
  if (f->releasedByOwner) fail("threadsafe function released twice");
  f->releasedByOwner = true;
  f->cv.notify_one();
  return napi_ok;
}

// No JS engine here, so there are no microtasks to run.
MicrotaskCheckpoint::MicrotaskCheckpoint(napi_env env) : env_(env) {}
void MicrotaskCheckpoint::run() noexcept {}
void MicrotaskCheckpoint::dispose() noexcept {}

static void jitter(std::mt19937& rng) {
  switch (rng() % 4) {
    case 0: std::this_thread::yield(); break;
    case 1: std::this_thread::sleep_for(std::chrono::microseconds(rng() % 60)); break;
    default: break;
  }
}

enum Mode { Graceful, DrainOnly, DetachOther, DetachInTask, DetachLifecycle };
static const char* kNames[] = {"graceful", "detach-gracefully-direct", "detach-other-thread", "detach-in-task", "detach-lifecycle"};

struct Round {
  std::atomic<bool> runtimeAlive{true};
  std::atomic<int> submitted{0}, ran{0}, cancelled{0};
  std::thread::id js = std::this_thread::get_id();
  std::atomic<int> liveCaptures{0};
  std::atomic<bool> endStarted{false};
  std::mutex earlyMutex;
  std::vector<std::weak_ptr<struct Capture>> early; // submitted before the end began
};
// Stands for a JSI capture: it must die on the JS thread, or after the runtime is gone.
struct Capture {
  Round& r;
  explicit Capture(Round& round) : r(round) { ++r.liveCaptures; }
  ~Capture() {
    --r.liveCaptures;
    if (std::this_thread::get_id() != r.js && r.runtimeAlive) fail("closure destroyed off the JS thread while the runtime is alive");
  }
};

static void playRound(Mode mode, std::mt19937& rng) {
  Round r;
  // Late producers are legal for an immediate detach. Some rounds submit exactly while the runtime is being destroyed.
  const bool graceful = mode == Graceful || mode == DrainOnly;
  const bool submitDuringRelease = !graceful && rng() % 2;
  std::function<void()> lateSubmit;
  auto dispatcher = HostDispatcher::create(fakeEnv(), [&r, &lateSubmit, submitDuringRelease] {
    {
      std::lock_guard lock(r.earlyMutex);
      for (auto& capture : r.early) if (!capture.expired()) fail("a closure queued before the end outlived the runtime");
    }
    if (submitDuringRelease) std::thread(lateSubmit).join();
    r.runtimeAlive = false;
  });
  EnvHost host(dispatcher);
  std::atomic<bool> stopped{false};
  std::atomic<int> live{0}, liveProducers{0};

  auto submit = [&](std::mt19937& local) {
    ++r.submitted;
    auto settled = std::make_shared<std::atomic<int>>(0);
    auto run = [&r, settled] {
      if (!r.runtimeAlive) fail("task ran after release");
      if (std::this_thread::get_id() != r.js) fail("task ran off the JS thread");
      if (settled->fetch_add(1)) fail("task settled twice");
      ++r.ran;
    };
    const bool sync = local() % 3 == 0;
    if (sync) {
      // runSync destroys its closure on the caller when closed, so it carries no Capture.
      try {
        dispatcher->runSync(run);
      } catch (const std::runtime_error&) {
        if (settled->fetch_add(1)) fail("task settled twice");
        ++r.cancelled;
      }
    } else {
      // The closure must be the only owner; a local copy would die on this thread.
      auto capture = std::make_shared<Capture>(r);
      std::weak_ptr<Capture> watch = capture;
      dispatcher->runAsyncCancellable([run, capture = std::move(capture)] { run(); }, [&r, settled] {
        if (settled->fetch_add(1)) fail("task settled twice");
        ++r.cancelled;
      });
      std::lock_guard lock(r.earlyMutex);
      if (!r.endStarted) r.early.push_back(watch);
    }
  };

  lateSubmit = [&r, &dispatcher] {
    ++r.submitted;
    dispatcher->runAsyncCancellable([capture = std::make_shared<Capture>(r)] { fail("task ran after release"); }, [&r] { ++r.cancelled; });
  };

  std::vector<std::thread> threads;
  const int producers = 1 + rng() % 3;
  for (int i = 0; i < producers; ++i) {
    ++live;
    ++liveProducers;
    threads.emplace_back([&, seed = rng()] {
      std::mt19937 local(seed);
      jitter(local);
      const bool late = stopped;
      std::shared_ptr<HostDispatcher::Request> lease;
      try {
        lease = dispatcher->beginRequest();
      } catch (const std::runtime_error&) {
        --liveProducers;
        --live;
        return;
      }
      if (late) fail("request admitted after shutdown returned");
      for (int n = 1 + local() % 2; n > 0; --n) { jitter(local); submit(local); }
      jitter(local);
      lease.reset();
      --liveProducers;
      --live;
    });
  }
  ++live;
  threads.emplace_back([&, seed = rng()] {
    std::mt19937 local(seed);
    if (mode == DrainOnly) {
      // detachGracefully() without shutdown() requires quiescent producers.
      while (liveProducers) std::this_thread::yield();
      r.endStarted = true;
      host.detachGracefully();
      --live;
      return;
    }
    jitter(local);
    if (mode == Graceful) r.endStarted = true;
    host.shutdown();
    stopped = true;
    if (mode != DetachLifecycle) r.endStarted = true;
    if (mode == DetachOther) { jitter(local); host.detach(DetachSite::OtherThread); }
    if (mode == DetachInTask) dispatcher->runAsync([&host] { host.detach(DetachSite::InTask); });
    --live;
  });

  // JS thread event loop.
  auto* f = gFunction;
  const auto deadline = Clock::now() + std::chrono::seconds(3);
  bool lifecycle = mode == DetachLifecycle;
  while (true) {
    if (lifecycle && stopped && rng() % 4 == 0) {
      lifecycle = false;
      r.endStarted = true;
      if (rng() % 2) host.detach(DetachSite::InTask); // a detach that has not released yet
      host.detach(DetachSite::Lifecycle);
      if (r.runtimeAlive) fail("a lifecycle detach returned before the release");
    }
    bool call = false, finalize = false;
    {
      std::unique_lock lock(f->m);
      f->cv.wait_for(lock, std::chrono::microseconds(200), [&] { return f->calls || f->releasedByOwner; });
      if (f->calls) { --f->calls; call = true; }
      else if (f->releasedByOwner && live == 0) finalize = true;
    }
    if (call) f->callJs(fakeEnv(), nullptr, f->context, nullptr);
    if (finalize) break;
    if (Clock::now() > deadline) fail(dispatcher->released() ? "a producer never finished" : "shutdown never reached release");
  }
  for (auto& t : threads) t.join();
  if (r.runtimeAlive) fail("threadsafe function released before the runtime");
  if (r.ran + r.cancelled != r.submitted) fail("a submission was neither run nor cancelled");
  if (graceful && r.cancelled) fail("graceful shutdown cancelled an admitted completion");
  if (r.liveCaptures) fail("a closure was never destroyed");
  f->finalize(fakeEnv(), f->finalizeData, nullptr);
  delete f;
}

int main(int argc, char** argv) {
  const unsigned rounds = argc > 1 ? std::atoi(argv[1]) : 500;
  std::mt19937 rng(argc > 2 ? std::atoi(argv[2]) : 1);
  const bool gracefulOnly = argc > 3 && std::string(argv[3]) == "graceful";
  for (gRound = 0; gRound < rounds; ++gRound) {
    const auto mode = static_cast<Mode>(gracefulOnly ? gRound % 2 : 2 + gRound % 3);
    gMode = kNames[mode];
    playRound(mode, rng);
  }
  std::printf("OK %u rounds\n", rounds);
}
