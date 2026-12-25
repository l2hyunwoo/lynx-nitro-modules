// Probe-only stand-ins for Nitro's Android platform sources, which need fbjni and Nitro's Kotlin classes.
#include <NitroModules/NitroLogger.hpp>
#include <NitroModules/ThreadUtils.hpp>

#include <android/log.h>
#include <pthread.h>
#include <sys/prctl.h>

namespace margelo::nitro {

void Logger::nativeLog(LogLevel level, const char* tag, const std::string& message) {
  static constexpr int priorities[] = {ANDROID_LOG_DEBUG, ANDROID_LOG_INFO, ANDROID_LOG_WARN, ANDROID_LOG_ERROR};
  __android_log_print(priorities[static_cast<int>(level)], tag, "%s", message.c_str());
}

std::string ThreadUtils::getThreadName() {
  char name[17] = {};
  prctl(PR_GET_NAME, name);
  return name;
}
void ThreadUtils::setThreadName(const std::string& name) {
  prctl(PR_SET_NAME, name.substr(0, 15).c_str());
}
bool ThreadUtils::isUIThread() {
  return false;
}
std::shared_ptr<Dispatcher> ThreadUtils::createUIThreadDispatcher() {
  throw std::runtime_error("no UI thread dispatcher in the Android probe");
}

} // namespace margelo::nitro
