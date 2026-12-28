// Runs the real code under random thread schedules. Usage: check <rounds> <seed> <[posted-]graceful|[posted-]detach> <seconds before a hang>
#include "engine.hpp"
#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <random>
#include <vector>
using namespace lynxnitro;
using Clock = std::chrono::steady_clock;

static std::atomic<unsigned> gRound{0};
static std::atomic<const char*> gMode{""};
static bool gSmall = false; // see closureOf
static bool gPosted = false; // the host has a TaskPoster
void fail(const std::string& what) {
  std::fprintf(stderr, "BROKEN %s (mode %s%s, round %u)\n", what.c_str(), gPosted ? "posted-" : "", gMode.load(), gRound.load());
  std::_Exit(1);
}
namespace lynxnitro { void stepPoint(const char*) {} }

static void jitter(std::mt19937& rng) {
  switch (rng() % 4) {
    case 0: std::this_thread::yield(); break;
    case 1: std::this_thread::sleep_for(std::chrono::microseconds(rng() % 60)); break;
    default: break;
  }
}

enum Mode { Graceful, DrainOnly, DetachOther, DetachInTask, DetachLifecycle, DrainEarly, LynxDetach, EnvEnds, EnvTerminates, ModeCount };
static const char* kNames[] = {"graceful", "detach-gracefully-direct", "detach-other-thread", "detach-in-task", "detach-lifecycle",
                               "detach-gracefully-with-producers", "lynx-detach-then-env-end", "env-ends", "env-terminates"};

struct Round {
  std::atomic<int> submitted{0}, ran{0}, cancelled{0}, live{0};
  std::atomic<int> plain{0}, plainRan{0}; // runAsync has no cancel listener, so only its closure tells what happened
  std::atomic<bool> endStarted{false};
  std::mutex earlyMutex;
  std::vector<std::shared_ptr<std::atomic<bool>>> early; // submitted before the end began
};

static void playRound(Mode mode, std::mt19937& rng, std::chrono::seconds patience) {
  Round r;
  Engine e(gPosted);
  e.scopesFail = rng() % 2;
  auto dispatcher = e.dispatcher;
  auto& host = *e.host;
  const bool graceful = mode == Graceful || mode == DrainOnly;
  // Some rounds submit exactly while the runtime is being destroyed. That is legal unless the shutdown is graceful.
  const bool submitDuringRelease = !graceful && rng() % 2;
  std::atomic<bool> stopped{false};
  std::atomic<int> threadsLeft{0}, producersLeft{0};

  auto settleOnce = [](const std::shared_ptr<std::atomic<int>>& settled) {
    if (settled->fetch_add(1)) fail("task settled twice");
  };
  // A listener may use the dispatcher again: everything is refused, and nothing deadlocks.
  auto listener = [&r, &e, dispatcher, settleOnce](std::shared_ptr<std::atomic<int>> settled, bool reenter) {
    settleOnce(settled);
    ++r.cancelled;
    if (!reenter) return;
    auto again = std::make_shared<std::atomic<int>>(0);
    ++r.submitted;
    dispatcher->runAsyncCancellable(closureOf(std::make_shared<Capture>(e, r.live), [] { fail("a task submitted by a cancel listener ran"); }, gSmall),
                                    [&r, again, settleOnce] { settleOnce(again); ++r.cancelled; });
    if (!again->load()) fail("a task submitted by a cancel listener was not refused at once");
    try {
      dispatcher->runSync([] {});
      fail("runSync in a cancel listener returned");
    } catch (const std::runtime_error&) {
    }
    dispatcher->beginRequest(); // throws, and the listener lets the error escape
    fail("a request was admitted in a cancel listener");
  };

  auto submit = [&](std::mt19937& local) {
    if (local() % 3 == 0) {
      auto taskRan = std::make_shared<std::atomic<bool>>(false);
      std::function<void()> function = closureOf(std::make_shared<Capture>(e, r.live), [&r, &e, taskRan] {
        if (!e.usable() || !e.onJs()) fail("a task ran after release or off the JS thread");
        if (taskRan->exchange(true)) fail("task settled twice");
        e.microtasksQueued = true;
        ++r.plainRan;
      }, gSmall);
      ++r.plain;
      dispatcher->runAsync(std::move(function));
      // A caller may keep its function object for longer than the task lives. Nothing of the closure may be left in it.
      for (int i = 0; i < 20 && !*taskRan; ++i) std::this_thread::sleep_for(std::chrono::microseconds(20));
      jitter(local);
      return;
    }
    ++r.submitted;
    auto settled = std::make_shared<std::atomic<int>>(0);
    auto run = [&r, &e, settled, settleOnce] {
      if (!e.usable()) fail("task ran after release");
      if (!e.onJs()) fail("task ran off the JS thread");
      settleOnce(settled);
      e.microtasksQueued = true;
      ++r.ran;
    };
    if (local() % 3 == 0) {
      auto capture = std::make_shared<Capture>(e, r.live);
      auto& refused = capture->refused;
      auto function = closureOf(std::move(capture), run, gSmall);
      try {
        dispatcher->runSync(std::move(function));
      } catch (const std::runtime_error&) {
        settleOnce(settled);
        ++r.cancelled;
        // The dispatcher clears the closures it takes. One that is left was refused, and it dies here.
        if (function) refused = true;
      }
      if (*settled != 1) fail("runSync returned before its task was settled");
      jitter(local); // the JS thread drops its closure after it wakes this one
      return;
    }
    // The closure must be the only owner; a local copy would die on this thread.
    auto capture = std::make_shared<Capture>(e, r.live);
    auto destroyed = capture->destroyed;
    dispatcher->runAsyncCancellable(closureOf(std::move(capture), run, gSmall),
                                    [listener, settled, reenter = local() % 2 == 0] { listener(settled, reenter); });
    std::lock_guard lock(r.earlyMutex);
    if (!r.endStarted) r.early.push_back(destroyed);
  };

  e.onRuntimeDestroy = [&] {
    {
      std::lock_guard lock(r.earlyMutex);
      for (auto& destroyed : r.early) if (!*destroyed) fail("a closure queued before the end outlived the runtime");
    }
    if (submitDuringRelease) std::thread([&, seed = rng()] { std::mt19937 local(seed); submit(local); }).join();
  };

  std::vector<std::thread> threads;
  const int producers = 1 + rng() % 3;
  for (int i = 0; i < producers; ++i) {
    ++threadsLeft;
    ++producersLeft;
    threads.emplace_back([&, seed = rng()] {
      std::mt19937 local(seed);
      jitter(local);
      const bool late = stopped;
      std::shared_ptr<HostDispatcher::Request> lease;
      try {
        lease = dispatcher->beginRequest();
      } catch (const std::runtime_error&) {
        --producersLeft;
        --threadsLeft;
        return;
      }
      if (late) fail("request admitted after shutdown returned");
      for (int n = 1 + local() % 2; n > 0; --n) { jitter(local); submit(local); }
      jitter(local);
      lease.reset();
      --producersLeft;
      --threadsLeft;
    });
  }
  // The environment owns the host, so it may end only after every call on the host returned.
  std::atomic<bool> hostCallsReturned{false};
  ++threadsLeft;
  threads.emplace_back([&, seed = rng()] {
    std::mt19937 local(seed);
    const bool forced = mode == LynxDetach || mode == EnvEnds || mode == EnvTerminates;
    if (mode == DrainOnly) {
      while (producersLeft) std::this_thread::yield(); // without shutdown(), only quiescent producers are safe from cancellation
      r.endStarted = true;
      host.detachGracefully();
    } else if (mode == DrainEarly) {
      jitter(local);
      r.endStarted = true;
      host.detachGracefully();
      if (local() % 2) host.shutdown();
    } else if (!forced || local() % 2) {
      jitter(local);
      if (mode == Graceful || forced) r.endStarted = true;
      host.shutdown();
      stopped = true;
      if (mode == DetachOther || mode == DetachInTask) r.endStarted = true;
      if (mode == DetachOther) { jitter(local); host.detach(DetachSite::OtherThread); }
      if (mode == DetachInTask) dispatcher->runAsync([&host] { host.detach(DetachSite::InTask); });
    }
    hostCallsReturned = true;
    --threadsLeft;
  });

  // JS thread event loop.
  const auto deadline = Clock::now() + patience;
  bool endPending = mode == DetachLifecycle || mode == LynxDetach || mode == EnvEnds || mode == EnvTerminates;
  while (true) {
    if (endPending && hostCallsReturned && rng() % 4 == 0) {
      endPending = false;
      r.endStarted = true;
      if (mode == DetachLifecycle || mode == LynxDetach) {
        if (rng() % 2) host.detach(DetachSite::InTask); // a detach that has not released yet
        host.detach(DetachSite::Lifecycle);
        if (e.runtimeAlive || !e.handedBack()) fail("a lifecycle detach returned before the release");
      } else if (mode == EnvTerminates) {
        e.state = Engine::Terminating;
        if (auto call = e.takeCall()) e.runCall(call);
      }
      if (mode != DetachLifecycle) e.end();
    }
    bool done = false;
    {
      std::unique_lock lock(e.mutex);
      e.called.wait_for(lock, std::chrono::microseconds(200), [&] { return e.calls || e.handedBack(); });
      done = !e.calls && (e.handedBack() || e.state == Engine::Dead) && threadsLeft == 0;
    }
    auto call = e.takeCall();
    if (call && e.state == Engine::Dead) {
      if (rng() % 2) threads.emplace_back(std::move(call)); // a late turn; the others are dropped
    } else if (call) {
      const int before = r.ran + r.plainRan;
      e.runCall(call);
      if (r.ran + r.plainRan > before + 1) fail("two tasks ran in one call of the threadsafe function");
    }
    if (done) break;
    if (Clock::now() > deadline) fail(dispatcher->released() ? "a producer never finished" : "shutdown never reached release");
  }
  for (auto& t : threads) t.join();
  if (e.handedBack()) e.finalizeFunction();
  const bool abandoned = e.runtimeAlive;
  if (abandoned && mode != EnvEnds && mode != EnvTerminates) fail("the runtime was never released");
  if (e.state != Engine::Dead) e.end();
  if (r.ran + r.cancelled != r.submitted) fail("a submission was neither run nor cancelled");
  if (graceful && r.plainRan != r.plain) fail("graceful shutdown dropped an admitted task");
  if (graceful && r.cancelled) fail("graceful shutdown cancelled an admitted completion");
  if (r.live && !abandoned) fail("a closure was never destroyed");
  if (counters().jsiEntriesInCleanup) fail("JSI was entered in an environment cleanup hook");
}

int main(int argc, char** argv) {
  if (argc < 5) { std::fprintf(stderr, "usage: check <rounds> <seed> <[posted-]graceful|[posted-]detach> <seconds>\n"); return 2; }
  const unsigned rounds = std::atoi(argv[1]);
  std::mt19937 rng(std::atoi(argv[2]));
  const std::string modes = argv[3];
  gPosted = modes.starts_with("posted-");
  const int first = modes.ends_with("graceful") ? 0 : DetachOther;
  const int count = first ? ModeCount - first : DetachOther;
  const std::chrono::seconds patience(std::atoi(argv[4]));
  // The JS thread reports a missing release itself, unless it is the one that is stuck.
  std::thread([patience] {
    while (true) {
      const unsigned round = gRound;
      std::this_thread::sleep_for(2 * patience);
      if (gRound == round) fail("the JS thread is deadlocked");
    }
  }).detach();
  for (; gRound < rounds; ++gRound) {
    const auto mode = static_cast<Mode>(first + gRound % count);
    gMode = kNames[mode];
    gSmall = rng() % 2;
    playRound(mode, rng, patience);
  }
  std::printf("OK %u rounds\n", rounds);
  std::fflush(stdout);
}
