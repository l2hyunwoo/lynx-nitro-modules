// Runs the real code along paths of the model and compares the state after every step. Usage: replay <paths file> <seconds before a hang>
// run.py writes the file: "path <a|s per producer> <function|posted>" starts a path, then one "<action> <argument> <state>" per line.
#include "engine.hpp"
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <map>
#include <sstream>
#include <vector>
using namespace lynxnitro;

static std::string gWhere = "setup";
static int gPatience = 60;
static bool gSmall = false; // see closureOf
void fail(const std::string& what) {
  std::fprintf(stderr, "BROKEN %s (%s)\n", what.c_str(), gWhere.c_str());
  std::_Exit(1);
}

// ---- threads that stop at every step point until the main thread lets them go on ----
static std::mutex gMutex;
static std::condition_variable gChanged;
static bool gFree = false; // end of a path: nobody stops any more
struct Actor {
  enum { Idle, Running, Parked, Quit } state = Idle;
  bool unlocked = false;
  std::condition_variable wake;
  std::function<void()> work;
  std::thread thread{[this] { loop(); }};
  ~Actor() {
    {
      std::lock_guard lock(gMutex);
      state = Quit;
      wake.notify_one();
    }
    thread.join();
  }
  void loop();
  void go(std::unique_lock<std::mutex>&) { state = Running; unlocked = false; wake.notify_one(); }
  bool wait(std::unique_lock<std::mutex>& lock, bool acceptBlocked = false) {
    return gChanged.wait_for(lock, std::chrono::seconds(gPatience), [&] { return state != Running || (acceptBlocked && unlocked); });
  }
  void settle(std::unique_lock<std::mutex>& lock, bool acceptBlocked = false) {
    if (!wait(lock, acceptBlocked)) fail("a thread is stuck");
  }
  void start(std::function<void()> next) { // runs up to the first step point
    std::unique_lock lock(gMutex);
    if (state != Idle) fail("the model starts a call while the previous one has not returned");
    work = std::move(next);
    go(lock);
    settle(lock);
  }
  void step(bool blocks = false) { // runs from one step point to the next, or to the end of the call
    std::unique_lock lock(gMutex);
    if (state != Parked) fail("the call returned earlier than in the model");
    go(lock);
    settle(lock, blocks);
  }
};
static thread_local Actor* self = nullptr;
void Actor::loop() {
  self = this;
  std::unique_lock lock(gMutex);
  while (true) {
    wake.wait(lock, [&] { return state == Running || state == Quit; });
    if (state == Quit) return;
    lock.unlock();
    std::exchange(work, {})();
    lock.lock();
    state = Idle;
    gChanged.notify_all();
  }
}
void lynxnitro::stepPoint(const char*) {
  std::unique_lock lock(gMutex);
  if (!self || gFree) return;
  self->state = Actor::Parked;
  gChanged.notify_all();
  self->wake.wait(lock, [] { return self->state == Actor::Running; });
}
void lynxnitro::stepUnlocked() {
  std::lock_guard lock(gMutex);
  if (!self) return;
  self->unlocked = true;
  gChanged.notify_all();
}

struct lynxnitro::ReplayAccess {
  static std::string flags(HostDispatcher& d) {
    std::string out;
    for (bool flag : {d.acceptingRequests_, bool(d.onQuiescent_), d.closed_, d.draining_, d.released_, d.runtimeGone_}) out += flag ? '1' : '0';
    return out + ",L" + std::to_string(d.requests_) + ",Q" + std::to_string(d.queue_.size()) + ",K" + std::to_string(d.cancelled_.size());
  }
  static bool released(HostDispatcher& d) { return d.released_; }
  static bool detached(EnvHost& host) { return host.detached_; }
  static void cleanup(EnvHost& host) { EnvHost::onEnvCleanup(&host); }
};

struct Producer {
  bool sync = false, waiting = false;
  std::shared_ptr<HostDispatcher::Request> lease;
  std::atomic<int> ran{0}, cancelled{0}, live{0};
  std::atomic<bool> running{false}, rejected{false};
};

struct Path {
  std::map<std::string, std::unique_ptr<Actor>>& actors;
  std::vector<std::unique_ptr<Producer>> producers;
  std::unique_ptr<Engine> engine;
  Actor& js;

  Path(std::map<std::string, std::unique_ptr<Actor>>& actors, const std::string& kinds, bool posted) : actors(actors), js(actor("js")) {
    for (char kind : kinds) {
      producers.push_back(std::make_unique<Producer>());
      producers.back()->sync = kind == 's';
    }
    gFree = true;
    js.start([this, posted] { engine = std::make_unique<Engine>(posted); });
    engine->scopesFail = gSmall;
    gFree = false;
  }
  Actor& actor(const std::string& name) {
    auto& slot = actors[name];
    if (!slot) slot = std::make_unique<Actor>();
    return *slot;
  }

  void submit(Producer& p) {
    auto& d = *engine->dispatcher;
    auto run = [this, &p] {
      engine->microtasksQueued = true;
      p.running = true;
      stepPoint("task");
      p.running = false;
      ++p.ran;
    };
    if (p.sync) {
      // The caller keeps the closure of a refused runSync, so it carries no JSI value.
      try {
        d.runSync(run);
      } catch (const std::runtime_error&) {
        p.rejected = true;
      }
    } else {
      d.runAsyncCancellable(closureOf(std::make_shared<Capture>(*engine, p.live), run, gSmall), [&p] { ++p.cancelled; });
    }
  }
  static void settle(Producer& p) { if (p.rejected.exchange(false)) ++p.cancelled; }

  void act(const std::string& action, const std::string& arg) {
    const bool producer = arg[0] == 'p';
    auto& a = actor(arg == "-" || arg == "lifecycle" || arg == "shared" ? "js" : arg);
    auto* p = producer ? producers.at(arg[1] - '1').get() : nullptr;
    auto* e = engine.get();
    auto call = [&](std::function<void()> work) { a.start(std::move(work)); a.step(); };
    if (action == "BeginRequest") {
      call([e, p] { try { p->lease = e->dispatcher->beginRequest(); } catch (const std::runtime_error&) {} });
    } else if (action == "Submit") {
      call([this, p] { submit(*p); });
      settle(*p);
    } else if (action == "SubmitWake") {
      const size_t before = e->calls;
      a.step(p->sync);
      // runSync blocks after the wake, and a turn is posted only after the unlock that ends the step.
      if (p->sync && e->posted && !ReplayAccess::released(*e->dispatcher)) {
        std::unique_lock lock(e->mutex);
        e->called.wait_for(lock, std::chrono::seconds(gPatience), [&] { return e->calls > before; });
      }
      p->waiting = p->sync;
    } else if (action == "SyncReturns") {
      std::unique_lock lock(gMutex);
      a.settle(lock);
      p->waiting = false;
      settle(*p);
    } else if (action == "EndLease") {
      call([p] { p->lease.reset(); });
    } else if (action == "Shutdown") {
      actor("owner").start([e] { e->host->shutdown(); });
      actor("owner").step();
    } else if (action == "ShutdownWake") {
      actor("owner").step();
    } else if (action == "DetachClaim") {
      if (arg == "drain") call([e] { e->host->detachGracefully(); });
      else call([e, site = arg == "other" ? DetachSite::OtherThread : DetachSite::Lifecycle] { e->host->detach(site); });
    } else if (action == "PostedTurn" || (action == "Step" && !e->posted)) {
      js.start([e, turn = takeCall()] { e->runCall(turn); });
      js.step();
    } else if (action == "PumpTerminating") {
      e->state = Engine::Terminating;
      js.start([e, turn = takeCall()] { e->runCall(turn); });
      if (e->posted) js.step();
    } else if (action == "LateTurn") {
      actor("stray").start(takeCall());
      actor("stray").step();
    } else if (action == "EnvCleanup") {
      js.start([e] { e->end(); });
    } else { // every other action continues the call its thread is in
      a.step();
    }
  }

  std::function<void()> takeCall() {
    auto call = engine->takeCall();
    if (!call) fail("no call of the threadsafe function and no posted turn is queued");
    return call;
  }

  std::string state() {
    std::lock_guard lock(gMutex);
    auto& e = *engine;
    const bool dead = e.state == Engine::Dead;
    std::ostringstream out;
    out << ReplayAccess::flags(*e.dispatcher) << ",T" << (dead && !e.posted ? "-" : std::to_string(e.calls)) << ",D"
        << (dead ? "-" : ReplayAccess::detached(*e.host) ? "1" : "0") << ",R" << e.runtimeAlive << ",F"
        << (dead ? "-" : e.handedBack() ? "0" : "1") << ",E" << !dead;
    for (size_t i = 0; i < producers.size(); ++i) {
      auto& p = *producers[i];
      out << ",p" << i + 1 << ":" << bool(p.lease) << p.running << p.ran << p.cancelled << p.live << letter("p" + std::to_string(i + 1), p.waiting);
    }
    out << ",js:" << letter("js", false);
    for (const char* name : {"owner", "other", "drain"}) out << "," << name << ":" << letter(name, false);
    return out.str();
  }
  char letter(const std::string& name, bool waiting) {
    if (waiting) return 'W';
    auto found = actors.find(name);
    return found == actors.end() || found->second->state == Actor::Idle ? 'I' : 'P';
  }

  // Ends the path without step points and checks what is left.
  void finish() {
    {
      std::unique_lock lock(gMutex);
      gFree = true;
      for (auto& [name, a] : actors) if (a->state == Actor::Parked) a->go(lock);
      js.settle(lock);
    }
    auto* e = engine.get();
    if (e->state == Engine::Alive) js.start([e] { e->host->detach(DetachSite::Lifecycle); });
    for (auto& [name, a] : actors) {
      std::unique_lock lock(gMutex);
      a->settle(lock);
    }
    for (auto& p : producers) p->lease.reset();
    if (e->state != Engine::Dead) js.start([e] { e->end(); });
    // The turns that are left must keep the dispatcher alive themselves.
    const std::weak_ptr<HostDispatcher> dispatcher = std::exchange(e->dispatcher, {});
    while (auto turn = e->takeCall()) {
      if (dispatcher.expired()) fail("the dispatcher died before a posted turn");
      actor("stray").start(std::move(turn));
    }
    const bool abandoned = e->runtimeAlive;
    for (auto& p : producers) {
      settle(*p);
      if (p->ran + p->cancelled > 1) fail("a submission was settled twice");
      if (p->live && !abandoned) fail("a closure was never destroyed");
    }
    if (counters().jsiEntriesInCleanup) fail("JSI was entered in an environment cleanup hook");
    if (abandoned) (void)engine.release(); // leaked closures refer to it
    if (abandoned) for (auto& p : producers) (void)p.release();
  }
};

int main(int argc, char** argv) {
  std::ifstream file(argc > 2 ? argv[1] : "");
  if (!file) { std::fprintf(stderr, "usage: replay <paths file> <seconds>\n"); return 2; }
  gPatience = std::atoi(argv[2]);
  std::map<std::string, std::unique_ptr<Actor>> actors;
  std::unique_ptr<Path> path;
  std::string line, trail;
  unsigned paths = 0, steps = 0;
  while (std::getline(file, line)) {
    std::istringstream words(line);
    std::string action, arg, expected;
    words >> action >> arg >> expected;
    if (action == "path") {
      gWhere = "at the end of path " + std::to_string(paths) + ":" + trail;
      if (path) path->finish();
      trail.clear();
      gWhere = "path " + std::to_string(++paths);
      gSmall = paths % 2;
      path = std::make_unique<Path>(actors, arg, expected == "posted");
      continue;
    }
    ++steps;
    trail += " " + action + (arg == "-" ? "" : "(" + arg + ")");
    gWhere = "path " + std::to_string(paths) + ":" + trail;
    path->act(action, arg);
    if (auto actual = path->state(); actual != expected) fail("the code differs from the model: expected " + expected + ", got " + actual);
  }
  gWhere = "at the end of path " + std::to_string(paths) + ":" + trail;
  if (path) path->finish();
  std::printf("OK %u paths %u steps\n", paths, steps);
}
