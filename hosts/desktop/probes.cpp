// Test hooks shared by all desktop suites.
#include "addon.hpp"

namespace lynxnitro::desktop {
namespace {

DetachSite parseSite(const std::string& site) {
  if (site == "lifecycle") return DetachSite::Lifecycle;
  if (site == "task") return DetachSite::InTask;
  throw std::invalid_argument("detach site must be lifecycle or task: " + site);
}

// detach(site): starts detach on the JS thread at a lifecycle point or inside the current JS task.
napi_value detach(napi_env env, napi_callback_info info) {
  auto values = args(env, info, 1);
  EnvHost::find(env)->detach(parseSite(string(env, values[0])));
  return undefined(env);
}

napi_value stats(napi_env env, napi_callback_info) {
  napi_value result;
  napi_create_object(env, &result);
  auto set = [&](const char* name, double value) { napi_set_named_property(env, result, name, number(env, value)); };
  auto& c = counters();
  set("attaches", c.attaches);
  set("releases", c.releases);
  set("leaks", c.leaks);
  set("cleanups", c.cleanups);
  set("jsiEntriesInCleanup", c.jsiEntriesInCleanup);
  if (auto* host = EnvHost::find(env)) {
    set("released", host->released());
    set("detachStartedAt", millis(host->detachStartedAt));
    set("dataClearedAt", millis(host->dataClearedAt));
    set("runtimeDestroyedAt", millis(host->runtimeDestroyedAt));
  }
  return result;
}

napi_value now(napi_env env, napi_callback_info) {
  return number(env, millis(Clock::now()));
}

napi_value shutdown(napi_env env, napi_callback_info) {
  EnvHost::find(env)->shutdown();
  return undefined(env);
}
ExportRegistrar shutdownExport("shutdown", shutdown);

ExportRegistrar r1("detach", detach);
ExportRegistrar r2("stats", stats);
ExportRegistrar r3("now", now);

} // namespace
} // namespace lynxnitro::desktop
