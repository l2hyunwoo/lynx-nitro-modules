// A JS environment without an engine: Node's threadsafe-function queue or a TaskPoster, one JSI runtime, and rules about who may use them.
// The real HostDispatcher.cpp, MicrotaskCheckpoint.cpp and EnvHost.cpp run on it.
#pragma once
#include <LynxNitro/EnvHost.hpp>
#include <atomic>
#include <condition_variable>
#include <deque>
#include <functional>
#include <memory>
#include <mutex>
#include <string>
#include <thread>

[[noreturn]] void fail(const std::string& what); // each program adds its own context

struct Engine {
  enum State { Alive, Terminating, Dead };

  // Attaches the host, with a TaskPoster if `posted`. The calling thread becomes the JS thread.
  explicit Engine(bool posted);
  Engine(const Engine&) = delete;

  napi_env env() { return reinterpret_cast<napi_env>(this); }
  bool onJs() const { return std::this_thread::get_id() == js; }
  // JSI values may still be destroyed, on the JS thread only.
  bool usable() const { return runtimeAlive && state == Alive && !ending; }

  // Takes one queued call of the threadsafe function, or one posted turn; empty if there is none.
  std::function<void()> takeCall();
  // Runs a taken call on the JS thread, with the callback scope's rules.
  void runCall(const std::function<void()>& call);
  // The host has given back everything it holds in the environment. A posted host holds only the microtask function.
  bool handedBack() const { return posted ? references == 0 : functionReleased; }
  // Runs the cleanup hook and ends the environment.
  void end();
  // The threadsafe function was released and its queue is empty, so its finalizer runs.
  void finalizeFunction();

  const bool posted;
  const std::thread::id js = std::this_thread::get_id();
  std::atomic<State> state{Alive};
  std::atomic<bool> runtimeAlive{true};
  std::atomic<bool> ending{false}; // the cleanup hook has started
  bool microtasksQueued = false; // PrimJS: only a call into JS runs them
  std::function<void()> onRuntimeDestroy;
  lynxnitro::EnvHost* host = nullptr; // owned by the environment
  std::shared_ptr<lynxnitro::HostDispatcher> dispatcher;

  // The threadsafe function, or the posted turns.
  std::mutex mutex;
  std::condition_variable called;
  size_t calls = 0;
  std::deque<std::function<void()>> turns;
  bool functionReleased = false;
  void* context = nullptr;
  void* finalizeData = nullptr;
  napi_finalize finalize = nullptr;
  napi_threadsafe_function_call_js callJs = nullptr;

  int references = 0;
  int scopes = 0; // open handle scopes
  bool scopesFail = false; // whether a terminating environment refuses a handle scope
  napi_callback emptyFunction = nullptr;
  napi_cleanup_hook cleanupHook = nullptr;
  void* cleanupData = nullptr;
};

// Stands for a JSI value in a closure.
struct Capture {
  Engine& engine;
  std::atomic<int>& live;
  std::function<void()> run;
  // Not a weak_ptr: libc++ counts those in its library, where ThreadSanitizer on Linux does not see the order.
  const std::shared_ptr<std::atomic<bool>> destroyed = std::make_shared<std::atomic<bool>>(false);
  // Submitted while the environment ends: abandon() leaks it or already ran, and then it dies at once.
  const bool afterEnd = !engine.usable();
  bool refused = false; // runSync threw before it took the closure, so the caller still owns it
  Capture(Engine& engine, std::atomic<int>& live) : engine(engine), live(live) { ++live; }
  Capture(const Capture&) = delete;
  ~Capture();
};
// Wraps `run` in a closure that is the only owner of `capture`. A small closure owns nothing else. libc++ keeps closures
// of up to 16 bytes inside std::function and copies them on a move, so a copy stays behind on the submitting thread.
std::function<void()> closureOf(std::shared_ptr<Capture> capture, std::function<void()> run, bool small);
