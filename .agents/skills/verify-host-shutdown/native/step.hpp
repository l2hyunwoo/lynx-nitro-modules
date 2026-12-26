// Turns the lock and the atomic flag of a patched HostDispatcher.hpp and EnvHost.hpp into points where replay.cpp
// decides which thread goes on. run.py replaces their declarations; the .cpp files stay unchanged.
#pragma once
#include <atomic>
#include <mutex>
namespace lynxnitro {
struct ReplayAccess;
void stepPoint(const char* where);
void stepUnlocked();
class StepMutex {
 public:
  void lock() { stepPoint("lock"); mutex_.lock(); }
  void unlock() { mutex_.unlock(); stepUnlocked(); }
 private:
  std::mutex mutex_;
};
class StepFlag {
 public:
  StepFlag(bool value) : value_(value) {}
  bool exchange(bool value) { stepPoint("exchange"); return value_.exchange(value); }
  operator bool() const { return value_; }
 private:
  std::atomic<bool> value_;
};
} // namespace lynxnitro
