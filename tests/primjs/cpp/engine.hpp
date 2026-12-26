#pragma once

#include <cstddef>
#include <string>

// The JS engine, compiled with PrimJS's headers. They clash with Node's, so the rest of the host sees only this file.
namespace engine {

using Task = void (*)(void*);

// Creates the engine and its Node-API env as Lynx does, and returns the napi_env. `name` is "quickjs_gc", "quickjs_rc"
// or "jsc". `post` queues a task for the JS thread from any thread.
void* create(const std::string& name, void (*post)(Task, void* data));
// The engine and memory mode that really run.
std::string name();
bool evaluate(const std::string& source, const std::string& name, std::string& error);
void runPendingJobs();
void destroy();

} // namespace engine
