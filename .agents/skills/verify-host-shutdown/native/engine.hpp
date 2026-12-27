// A JS environment without an engine: Node's threadsafe-function queue, one JSI runtime, and rules about who may use them.
// The real HostDispatcher.cpp, MicrotaskCheckpoint.cpp and EnvHost.cpp run on it.
#pragma once
#include <LynxNitro/EnvHost.hpp>
#include <atomic>
#include <condition_variable>
#include <functional>
#include <memory>
#include <mutex>
#include <string>
#include <thread>

[[noreturn]] void fail(const std::string& what); // each program adds its own context

struct Engine {
  enum State { Alive, Terminating, Dead };

  // Attaches the host. The calling thread becomes the JS thread.
  Engine();
  Engine(const Engine&) = delete;

  napi_env env() { return reinterpret_cast<napi_env>(this); }
  bool onJs() const { return std::this_thread::get_id() == js; }
  // JSI values may still be destroyed, on the JS thread only.
  bool usable() const { return runtimeAlive && state == Alive && !ending; }

  // Takes one queued call of the threadsafe function; false if there is none.
  bool takeCall();
  // Runs a taken call on the JS thread, with the callback scope's rules.
  void runCall();
  // Runs the cleanup hook and ends the environment.
  void end();
  // The threadsafe function was released and its queue is empty, so its finalizer runs.
  void finalizeFunction();

  const std::thread::id js = std::this_thread::get_id();
  std::atomic<State> state{Alive};
  std::atomic<bool> runtimeAlive{true};
  std::atomic<bool> ending{false}; // the cleanup hook has started
  bool microtasksQueued = false; // PrimJS: only a call into JS runs them
  std::function<void()> onRuntimeDestroy;
  lynxnitro::EnvHost* host = nullptr; // owned by the environment
  std::shared_ptr<lynxnitro::HostDispatcher> dispatcher;

  // The threadsafe function.
  std::mutex mutex;
  std::condition_variable called;
  size_t calls = 0;
  bool functionReleased = false;
  void* context = nullptr;
  void* finalizeData = nullptr;
  napi_finalize finalize = nullptr;
  napi_threadsafe_function_call_js callJs = nullptr;

  int references = 0;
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
