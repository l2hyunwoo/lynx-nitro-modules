// The platform functions Nitro expects, for the Linux desktop host. Nitro ships them only for Apple and Android.
#include <NitroModules/NitroDefines.hpp>
#include <NitroModules/NitroLogger.hpp>
#include <NitroModules/ThreadUtils.hpp>

#include <pthread.h>
#include <sys/syscall.h>
#include <unistd.h>

#include <cstdio>
#include <stdexcept>

namespace margelo::nitro {

void Logger::nativeLog(LogLevel level, const char* NON_NULL tag, const std::string& message) {
  if (level < LogLevel::Warning) return;
  std::fprintf(stderr, "[Nitro.%s] %s\n", tag, message.c_str());
}

std::string ThreadUtils::getThreadName() {
  char name[16] = {};
  if (pthread_getname_np(pthread_self(), name, sizeof(name)) == 0 && name[0] != '\0') return name;
  return "Thread #" + std::to_string(syscall(SYS_gettid));
}

void ThreadUtils::setThreadName(const std::string& name) {
  // Linux rejects names longer than 15 characters.
  pthread_setname_np(pthread_self(), name.substr(0, 15).c_str());
}

bool ThreadUtils::isUIThread() {
  return syscall(SYS_gettid) == getpid();
}

std::shared_ptr<Dispatcher> ThreadUtils::createUIThreadDispatcher() {
  throw std::runtime_error("The Linux desktop host has no UI thread dispatcher");
}

} // namespace margelo::nitro
