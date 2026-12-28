#!/usr/bin/env python3
"""Check host shutdown: a TLA+ model, the real code replayed along the model, and the real code under ThreadSanitizer."""
import argparse, hashlib, os, re, shutil, subprocess, sys, tempfile
from collections import defaultdict, deque
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
CORE = ROOT / 'packages/lynx-nitro-modules/cpp'
PRODUCT = ('HostDispatcher', 'EnvHost', 'MicrotaskCheckpoint')
# The library runs on libc++ on Android and iOS, so the check uses it on Linux too.
CXX = [os.environ.get('CXX', 'clang++'), '-std=c++20', '-pthread', *([] if sys.platform == 'darwin' else ['-stdlib=libc++'])]
SHA256 = '936a262061c914694dfd669a543be24573c45d5aa0ff20a8b96b23d01e050e88'
SAFE = ('NothingLeftQueued SettledOnce NoClosureDiesOffJs ClosuresDieWithRuntime NoTaskAfterRelease NoDeadFunctionCall '
        'NoTurnInDeadEnv LifecycleDetachReleases')
PROGRESS = 'EndsInRelease EverySubmissionSettles'
# name: (producers, of which synchronous, shutdown called, detach calls, env can end, extra invariants, progress properties)
MODELS = {
    'graceful': (3, 1, True, (), False, 'CompletionsRunBeforeRelease', PROGRESS),
    'lynx': (2, 1, False, ('lifecycle', 'shared'), True, '', PROGRESS),
    'env-ends': (2, 1, True, (), True, '', PROGRESS),
    'any-order': (2, 1, True, ('lifecycle', 'other', 'drain'), True, '', ''),
}
WIDE_MODELS = {
    'lynx-3': (3, 1, False, ('lifecycle', 'shared'), True, '', PROGRESS),
    'env-ends-3': (3, 1, True, (), True, '', PROGRESS),
    'any-order-progress': (2, 1, True, ('lifecycle', 'other', 'drain'), True, '', PROGRESS),
    'any-order-3': (3, 1, True, ('lifecycle', 'other', 'drain'), True, '', ''),
}
# Every transition of these models is replayed on the real code.
REPLAYS = {
    'graceful': (2, 1, True, (), False, '', ''),
    'lynx': (2, 1, False, ('lifecycle', 'shared'), True, '', ''),
    'env-ends': (2, 1, True, (), True, '', ''),
    'any-order': (1, 0, True, ('lifecycle', 'other', 'drain'), False, '', ''),
    # The environment ends after a detach from another thread and before its posted release.
    'env-ends-after-detach': (1, 0, False, ('other',), True, '', ''),
}
WIDE_REPLAYS = {
    'any-order-async': (1, 0, True, ('lifecycle', 'other', 'drain'), True, '', ''),
    'any-order-sync': (1, 1, True, ('lifecycle', 'other', 'drain'), True, '', ''),
}
# The same with a TaskPoster in place of the threadsafe function.
for specs in (MODELS, WIDE_MODELS, REPLAYS, WIDE_REPLAYS):
    specs |= {f'posted-{name}': (*spec, 'posted') for name, spec in specs.items()}
RACES = ('graceful', 'detach', 'posted-graceful', 'posted-detach')
# defect: (model that must break, rule that must break)
MODEL_DEFECTS = {
    'lease-end-no-wake': ('graceful', 'progress'),
    'ignore-leases': ('graceful', 'CompletionsRunBeforeRelease'),
    'lease-ends-before-submit': ('graceful', 'CompletionsRunBeforeRelease'),
    'late-closure-ignores-release-window': ('any-order', 'NoClosureDiesOffJs'),
    'second-detach-ignored': ('any-order', 'LifecycleDetachReleases'),
    'close-cancels-running': ('any-order', 'SettledOnce'),
    'released-set-late': ('any-order', 'NoDeadFunctionCall'),
    'abandon-forgets-queue': ('env-ends', 'NothingLeftQueued'),
    'abandon-keeps-waking': ('env-ends', 'NoDeadFunctionCall'),
    'posted-turn-skips-check': ('posted-env-ends', 'NoTurnInDeadEnv'),
}
DIFFERS = 'differs from the model|earlier than in the model|not returned'
# defect: (product file, text, replacement, {check that must fail: reason}). A check is a replay or a race mode.
CODE_DEFECTS = {
    'lease-end-no-wake': ('HostDispatcher', '    --owner_->requests_;\n  }\n  owner_->wake();', '    --owner_->requests_;\n  }',
                          {'replay graceful': DIFFERS, 'race graceful': 'never reached release'}),
    'ignore-leases': ('HostDispatcher', 'onQuiescent_ && requests_ == 0', 'onQuiescent_',
                      {'replay graceful': DIFFERS, 'race graceful': 'graceful shutdown (cancelled|dropped)'}),
    'late-closure-ignores-release-window': ('HostDispatcher', 'if (!runtimeGone_) {', 'if (!released_) {',
                                            {'replay lynx': DIFFERS + '|off the JS thread', 'race detach': 'off the JS thread'}),
    'late-job-dies-on-caller': ('HostDispatcher', '        cancelled_.push_back(std::move(job));\n        job = {};\n', '',
                                {'replay lynx': 'off the JS thread', 'race detach': 'off the JS thread'}),
    'closure-copy-stays': ('HostDispatcher', '      queue_.push_back(std::move(job));\n      job = {};\n', '      queue_.push_back(std::move(job));\n',
                           {'replay graceful': DIFFERS, 'race detach': 'off the JS thread'}),
    'runAsync-source-stays': ('HostDispatcher', 'Job job{std::move(function), nullptr, nullptr};\n  function = nullptr; // see enqueue\n', 'Job job{std::move(function), nullptr, nullptr};\n',
                              {'race detach': 'off the JS thread'}),
    'runAsyncCancellable-source-stays': ('HostDispatcher', 'std::move(onCancel), nullptr};\n  function = nullptr; // see enqueue\n', 'std::move(onCancel), nullptr};\n',
                                         {'replay graceful': DIFFERS + '|off the JS thread', 'race detach': 'off the JS thread'}),
    'runSync-source-stays': ('HostDispatcher', '    function = nullptr; // see enqueue\n', '', {'race graceful': 'off the JS thread', 'race detach': 'off the JS thread'}),
    'listener-stays-in-job': ('HostDispatcher', '  job.onCancel = nullptr;\n', '', {'replay env-ends-after-detach': DIFFERS + '|settled twice'}),
    'abandon-forgets-cancelled': ('HostDispatcher', '    for (auto& job : cancelled_) leaked->push_back(std::move(job));\n', '',
                                  {'replay env-ends-after-detach': 'ended without a release'}),
    'second-detach-ignored': ('HostDispatcher', 'if (closed_ && site != DetachSite::Lifecycle) return;', 'if (closed_) return;',
                              {'race detach': 'returned before the release'}),
    'second-host-detach-ignored': ('EnvHost', 'if (!first && site != DetachSite::Lifecycle) return;', 'if (!first) return;',
                                   {'replay lynx': DIFFERS, 'race detach': 'returned before the release'}),
    'unlocked-wake': ('HostDispatcher', '  std::lock_guard lock(mutex_);\n  if (!released_) napi_call', '  if (!released_) napi_call',
                      {'replay graceful': DIFFERS, 'race detach': 'data race|after its release|after the environment ended|never finished'}),
    'closures-outlive-runtime': ('HostDispatcher', '  garbage.clear(); // JSI values die', '  // JSI values die',
                                 {'replay lynx': DIFFERS, 'race detach': 'outlived the runtime|never destroyed'}),
    'late-closure-leaks': ('HostDispatcher', '    runtimeGone_ = true;\n    garbage.swap(cancelled_);\n', '    runtimeGone_ = true;\n',
                           {'replay lynx': DIFFERS, 'race detach': 'never destroyed'}),
    'close-forgets-notice': ('HostDispatcher', '      notices.push_back(takeNotice(job));\n      cancelled_.push_back(std::move(job));\n    }',
                             '      cancelled_.push_back(std::move(job));\n    }',
                             {'replay lynx': DIFFERS + '|stuck', 'race detach': 'neither run nor cancelled|never finished'}),
    'notify-under-lock': ('HostDispatcher', '    queue_.clear();\n  }\n  // Notify outside the lock: reject listeners may re-enter this dispatcher.\n  notify(notices);',
                          '    queue_.clear();\n    notify(notices);\n  }',
                          {'race detach': 'double lock|never finished|deadlocked'}),
    'cancel-listener-error-escapes': ('HostDispatcher', '      } catch (const std::exception& error) {\n        std::fprintf(stderr, "[lynx-nitro] cancel listener threw: %s\\n", error.what());\n      } catch (...) {\n        std::fprintf(stderr, "[lynx-nitro] cancel listener threw\\n");\n      }',
                                      '      } catch (const std::bad_alloc&) {\n      }', {'race detach': 'exit -?6|exit 134|terminat'}),
    'abandon-forgets-notices': ('HostDispatcher', '    for (auto& job : *leaked) notices.push_back(takeNotice(job));\n', '',
                                {'replay env-ends': DIFFERS + '|stuck', 'race detach': 'neither run nor cancelled|never finished'}),
    'abandon-keeps-waking': ('HostDispatcher', '    closed_ = true;\n    released_ = true;\n    runtimeGone_ = true;', '    closed_ = true;\n    runtimeGone_ = true;',
                             {'replay env-ends': DIFFERS, 'race detach': 'after the environment ended'}),
    'abandon-destroys-closures': ('HostDispatcher', 'auto* leaked = new std::vector<Job>();', 'std::vector<Job> local; auto* leaked = &local;',
                                  {'replay env-ends': 'ended without a release', 'race detach': 'ended without a release'}),
    'abandon-keeps-late-closures': ('HostDispatcher', '    released_ = true;\n    runtimeGone_ = true;', '    released_ = true;', {'replay env-ends': DIFFERS}),
    'drain-forgets-wake': ('HostDispatcher', '    draining_ = true;\n  }\n  wake();', '    draining_ = true;\n  }',
                           {'replay graceful': DIFFERS, 'race graceful': 'never reached release'}),
    'drain-stops-after-task': ('HostDispatcher', '  if (draining) wake();', '', {'replay graceful': DIFFERS}),
    'checkpoint-skipped': ('HostDispatcher', '  microtasks_.run();\n  // A later pump', '  // A later pump',
                           {'replay graceful': 'microtasks of a task', 'race graceful': 'microtasks of a task'}),
    'microtask-function-leaks': ('HostDispatcher', '  microtasks_.dispose();\n', '',
                                 {'replay graceful': 'before the microtask function', 'race graceful': 'before the microtask function'}),
    'function-released-too-early': ('HostDispatcher', '  onRelease_();\n', '  napi_release_threadsafe_function(tsfn_, napi_tsfn_release);\n  onRelease_();\n',
                                    {'replay graceful': 'before the runtime', 'race graceful': 'before the runtime'}),
    'cleanup-destroys-runtime': ('EnvHost', '    (void)host->runtime_.release();\n    (void)host->plain_.release();\n', '',
                                 {'replay env-ends': 'while its environment ends', 'race detach': 'while its environment ends'}),
    'cleanup-skips-abandon': ('EnvHost', '    host->dispatcher_->abandon();\n', '',
                              {'replay env-ends': DIFFERS, 'race detach': 'after the environment ended|neither run nor cancelled|never finished|never reached release'}),
}

# Defects of the posted path.
CODE_DEFECTS |= {
    'posted-turn-skips-check': ('HostDispatcher', '  if (released()) return; // the env may be gone\n', '',
                                {'replay posted-lynx': DIFFERS + '|off the JS thread', 'race posted-detach': 'off the JS thread'}),
    'posted-wake-skips-check': ('HostDispatcher', 'if (!released()) post_(', 'if (released() || true) post_(', {'replay posted-lynx': DIFFERS}),
    'posted-turn-does-not-own': ('HostDispatcher', '[self = shared_from_this()] { self->postedTurn(); }', '[this] { postedTurn(); }',
                                 {'replay posted-lynx': 'died before a posted turn'}),
    'posted-turn-leaves-scope': ('HostDispatcher', '  turn();\n  napi_close_handle_scope(env_, scope);\n', '  turn();\n',
                                 {'replay posted-graceful': 'handle scope open', 'race posted-graceful': 'handle scope open'}),
    'posted-turn-ignores-refused-scope': ('HostDispatcher', '    abandon();\n    return;\n  }\n  turn();\n', '    return;\n  }\n  turn();\n',
                                          {'replay posted-env-ends': DIFFERS}),
}

def patched(path, edits):
    text = path.read_text()
    for old, new in edits:
        if text.count(old) != 1:
            raise ValueError(f'{path.name} changed: update the edits in run.py ({old.strip()[:50]!r})')
        text = text.replace(old, new)
    return text

# ---- model ----
def tlc(jar, out, name, spec, broken='none', dump=False):
    count, sync, shuts, detachers, env_ends, extra, progress = spec[:7]
    producers = [f'p{i + 1}' for i in range(count)]
    label = f'{name}-{broken}-{"dump" if dump else "check"}'
    work = out / label
    work.mkdir()
    shutil.copy(HERE / 'HostShutdown.tla', work)
    (work / 'HostShutdown.cfg').write_text(f'''SPECIFICATION Spec
CONSTANTS
  Producers = {{{', '.join(producers)}}}
  SyncProducers = {{{', '.join(producers[count - sync:])}}}
  Shuts = {str(shuts).upper()}
  Detachers = {{{', '.join(f'"{d}"' for d in detachers)}}}
  EnvEnds = {str(env_ends).upper()}
  Poster = {str('posted' in spec[7:]).upper()}
  Broken = "{broken}"
INVARIANTS {SAFE} {extra}
{"PROPERTIES " + progress if progress else ""}
''')
    # TLC unpacks its standard modules into the temp directory; parallel runs must not share it.
    (work / 'tmp').mkdir()
    run = subprocess.run([os.environ.get('JAVA', 'java'), '-Xmx2g', f'-Djava.io.tmpdir={work}/tmp', '-XX:+UseParallelGC', '-XX:ParallelGCThreads=2',
                          '-cp', str(jar), 'tlc2.TLC', '-deadlock', '-workers', '2', '-metadir', str(work / 'states'),
                          *(['-dump', 'dot,actionlabels', str(work / 'graph.dot')] if dump else []), 'HostShutdown.tla'],
                         cwd=work, capture_output=True, text=True)
    log = run.stdout + run.stderr
    (work / 'tlc.log').write_text(log)
    shutil.rmtree(work / 'states', ignore_errors=True)
    if run.returncode not in (0, 11, 12, 13):
        raise RuntimeError(f'TLC failed for {name}, see {work}/tlc.log')
    return run.returncode, log, work

def check_model(jar, out, name, spec, broken='none'):
    code, log, _ = tlc(jar, out, name, spec, broken)
    if code == 0:
        return 0, '', f'HOLDS  model {name} ({re.findall(r"([0-9,]+) distinct states found", log)[-1]} states)'
    rule = re.search(r'Invariant (\w+) is violated', log)
    rule = rule[1] if rule else 'progress'
    lines = [f'BREAKS model {name}{"" if broken == "none" else " with " + broken}: {rule}']
    lines += [f'    {int(n) - 1}. {action}' for n, action in re.findall(r'^State (\d+): <(\w+)', log, re.M) if action != 'Initial']
    if rule == 'progress':
        lines.append('    then nothing else happens, or the last steps repeat')
    return 1, rule, '\n'.join(lines)

# ---- paths of the model for native/replay.cpp ----
def parse_state(text):
    state = {}
    for name, value in re.findall(r'/\\ (\w+) = (.*?)(?=\n/\\|$)', text, re.S):
        if value.startswith('('):
            state[name] = dict(re.findall(r'(\w+) :> "(\w+)"', value))
        elif value.startswith('['):
            state[name] = dict(re.findall(r'(\w+) \|-> "(\w+)"', value))
        elif value[0] in '<{':
            state[name] = re.findall(r'\bp\d+', value) # also "<<>>" for a function without elements
        else:
            state[name] = {'TRUE': True, 'FALSE': False}.get(value, int(value) if value.isdigit() else value.strip('"'))
    if state['det'] == []:
        state['det'] = {}
    return state

# The same text that replay.cpp builds from the real objects.
def observable(s, sync, posted):
    bits = lambda *flags: ''.join('1' if flag else '0' for flag in flags)
    dead, abandoned = s['env'] == 'dead', s['gone'] and s['alive']
    out = [bits(*(s[k] for k in ('accepting', 'armed', 'closed', 'draining', 'released', 'gone'))),
           f'L{s["leases"]}', f'Q{len(s["queue"])}', f'K{0 if abandoned else len(s["kept"])}', f'T{"-" if dead and not posted else s["tokens"]}',
           f'D{"-" if dead else bits(s["detached"])}', f'R{bits(s["alive"])}', f'F{"-" if dead else bits(s["function"])}',
           f'E{bits(not dead)}']
    for p, at in s['prod'].items():
        job, waiting = s['job'][p], at == 'waiting'
        out.append(f'{p}:' + bits(at in ('working', 'submitted', 'waiting', 'ending'), job == 'running', job == 'ran', job == 'cancelled' and not (p in sync and at in ('submitted', 'waiting')),
                                  p not in sync and (p in s['queue'] or p in s['kept'] or p == s['current']))
                   + ('W' if waiting else 'P' if at in ('submitted', 'ended') else 'I'))
    parked = lambda name, on: f'{name}:' + ('P' if on else 'I')
    out += [parked('js', s['js'] != 'idle'), parked('owner', s['owner'] == 'stopped')]
    out += [parked(d, s['det'].get(d) in ('claimed', 'closed')) for d in ('other', 'drain')]
    return ','.join(out)

def write_paths(dot, spec, target):
    count, synchronous, posted = spec[0], spec[1], 'posted' in spec[7:]
    sync = {f'p{i + 1}' for i in range(count - synchronous, count)}
    states, edges, first = {}, defaultdict(set), None
    for line in dot.open():
        if edge := re.match(r'(-?\d+) -> (-?\d+) \[label="(\w+)"', line):
            edges[edge[1]].add((edge[3], edge[2]))
        elif node := re.match(r'(-?\d+) \[label="(.*?)"(,style = filled)?\];?$', line):
            states[node[1]] = parse_state(node[2].replace('\\n', '\n').replace('\\"', '"').replace('\\\\', '\\'))
            if node[3]:
                first = node[1]
    parent, order, queue = {first: None}, [], deque([first])
    while queue:
        here = queue.popleft()
        order.append(here)
        for action, there in sorted(edges[here]):
            if there not in parent:
                parent[there] = (here, action)
                queue.append(there)
    if len(order) != len(states):
        raise ValueError('the state graph is not connected')
    text = {key: observable(state, sync, posted) for key, state in states.items()}
    def argument(here, there):
        a, b = states[here], states[there]
        changed = [k for part in ('prod', 'det') for k in a[part] if a[part][k] != b[part][k]]
        return changed[0] if changed else '-'
    left = {here: sorted(edges[here]) for here in order}
    total, steps, paths = sum(map(len, left.values())), 0, 0
    with target.open('w') as file:
        for start in reversed(order): # deep states first: their paths cover the edges on the way
            while left[start]:
                route, here = [], start
                while parent[here]:
                    before, action = parent[here]
                    route.append((before, action, here))
                    if (action, here) in left[before]:
                        left[before].remove((action, here))
                    here = before
                route.reverse()
                here = start
                while left[here]:
                    action, there = left[here].pop()
                    route.append((here, action, there))
                    here = there
                paths += 1
                file.write('path ' + ''.join('s' if f'p{i + 1}' in sync else 'a' for i in range(count)) + (' posted\n' if posted else ' function\n'))
                for before, action, after in route:
                    steps += 1
                    file.write(f'{action} {argument(before, after)} {text[after]}\n')
    return f'{total} transitions in {paths} paths'

# ---- native code ----
class Native:
    def __init__(self, out):
        self.out = out
        include = out / 'replay-include/LynxNitro'
        include.mkdir(parents=True)
        access = (' private:\n', ' private:\n  friend struct ReplayAccess;\n')
        header = patched(CORE / 'include/LynxNitro/HostDispatcher.hpp', [
            ('  std::mutex mutex_;', '  StepMutex mutex_;'), ('#include <node_api.h>', '#include <node_api.h>\n#include <step.hpp>'),
            (' private:\n  friend class EnvHost;', ' private:\n  friend struct ReplayAccess;\n  friend class EnvHost;')])
        (include / 'HostDispatcher.hpp').write_text(header)
        (include / 'EnvHost.hpp').write_text(patched(CORE / 'include/LynxNitro/EnvHost.hpp', [
            ('  std::atomic<bool> detached_{false};', '  StepFlag detached_{false};'), access]))
        self.objects = {}

    def compile(self, kind, source, name):
        target = self.out / f'{kind}-{name}.o'
        flags = ['-fsanitize=thread'] if kind == 'race' else ['-fsanitize=address', f'-I{self.out / "replay-include"}']
        run = subprocess.run([*CXX, '-g', '-O1', '-Wall', *flags, f'-I{HERE / "native/stubs"}',
                              f'-I{HERE / "native"}', f'-I{CORE / "include"}', '-c', str(source), '-o', str(target)], capture_output=True, text=True)
        if run.returncode:
            raise RuntimeError(f'{name} does not compile:\n{run.stderr}')
        return target

    def compile_base(self, pool):
        jobs = {(kind, name): pool.submit(self.compile, kind, source, name)
                for kind, main in (('replay', 'replay'), ('race', 'check'))
                for name, source in [(p, CORE / f'src/{p}.cpp') for p in PRODUCT] + [('engine', HERE / 'native/engine.cpp'), ('main', HERE / f'native/{main}.cpp')]}
        self.objects = {key: job.result() for key, job in jobs.items()}

    def link(self, kind, defect=None):
        objects = {name: path for (k, name), path in self.objects.items() if k == kind}
        exe = self.out / f'{kind}-{defect or "current"}'
        if defect:
            product, old, new, _ = CODE_DEFECTS[defect]
            source = self.out / f'{kind}-{defect}.cpp'
            source.write_text(patched(CORE / f'src/{product}.cpp', [(old, new)]))
            objects[product] = self.compile(kind, source, defect)
        subprocess.run([*CXX, '-fsanitize=' + ('thread' if kind == 'race' else 'address'),
                        *map(str, objects.values()), '-o', str(exe)], check=True)
        return exe

# abandon() leaks on purpose. On Linux libc++abi frees the message of an exception with its own operator delete, which looks like a mismatch.
ASAN = 'detect_leaks=0' + ('' if sys.platform == 'darwin' else ':alloc_dealloc_mismatch=0')

def execute(out, label, command, limit):
    try:
        run = subprocess.run([str(part) for part in command], capture_output=True, text=True, errors='replace', timeout=limit,
                             env={**os.environ, 'ASAN_OPTIONS': ASAN})
    except subprocess.TimeoutExpired:
        return 2, f'no result after {limit} s; run it again on an idle machine'
    log = run.stdout + run.stderr
    (out / f'{label.replace(" ", "-")}.log').write_text(log)
    if run.returncode == 0:
        return 0, log.strip().splitlines()[-1]
    why = re.search(r'^BROKEN .*$', log, re.M)
    if report := re.search(r'^.*(?:ERROR|WARNING): \w+Sanitizer: .*?^SUMMARY: .*?$', log, re.M | re.S):
        return 1, why[0] if why else '\n'.join([report[0].splitlines()[-1], *(line[:200] for line in report[0].splitlines()[:80])])
    return 1, why[0] if why else f'exit {run.returncode}'

def replay(out, exe, name, info, paths, label='', patience=60):
    code, text = execute(out, f'replay {name}{label}', [exe, paths, patience], 1200)
    return code, text, f'{("HOLDS ", "BREAKS", "ERROR ")[code]} replay {name}{label}: {info if code == 0 else text}'

def race(out, exe, modes, args, label='', patience=30):
    code, text = execute(out, f'race {modes}{label}', [exe, args.rounds, args.seed, modes, patience], 1200)
    return code, text, f'{("HOLDS ", "BREAKS", "ERROR ")[code]} race {modes}{label}: ' + (f'{args.rounds} rounds, no data race' if code == 0 else text) + f' (seed {args.seed})'

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--rounds', type=int, default=4000)
    parser.add_argument('--seed', type=int, default=1)
    parser.add_argument('--wide', action='store_true', help='larger models and more replayed paths')
    parser.add_argument('--self-test', action='store_true', help='inject known defects and require the named check to find each one')
    args = parser.parse_args()
    jar = Path(os.environ.get('TLA2TOOLS', '~/.cache/tlaplus/tla2tools-1.7.4.jar')).expanduser().resolve()
    if not jar.is_file() or hashlib.sha256(jar.read_bytes()).hexdigest() != SHA256:
        print('Put the TLC 1.7.4 jar at ~/.cache/tlaplus/tla2tools-1.7.4.jar or set TLA2TOOLS. SKILL.md has the URL and SHA-256.', file=sys.stderr)
        return 2
    out = Path(tempfile.mkdtemp(prefix='verify-host-shutdown-'))
    print(f'Results: {out}', flush=True)
    native, codes = Native(out), []
    # Two jobs with two threads each: 4 threads at most.
    with ThreadPoolExecutor(2) as pool:
        def paths(name, spec):
            _, _, work = tlc(jar, out, name, spec, dump=True)
            info = write_paths(work / 'graph.dot', spec, work / 'paths.txt')
            (work / 'graph.dot').unlink()
            return info, work / 'paths.txt'
        replays = {**REPLAYS, **(WIDE_REPLAYS if args.wide else {})}
        plans = {name: pool.submit(paths, name, spec) for name, spec in replays.items()}
        native.compile_base(pool)
        if args.self_test:
            def model_defect(name, base, rule):
                code, found, text = check_model(jar, out, base, MODELS[base], name)
                return code == 1 and found == rule, text.splitlines()[0]
            def code_defect(name, check, reason):
                kind, target = check.split()
                exe = builds[kind, name].result()
                if kind == 'replay':
                    code, found, text = replay(out, exe, target, *plans[target].result(), f' with {name}', 5)
                else:
                    code, found, text = race(out, exe, target, args, f' with {name}', 5)
                return code == 1 and re.search(reason, found) is not None, text[:400]
            plans = {name: plan for name, plan in plans.items() if plan.result()}
            jobs = [pool.submit(model_defect, name, *spec) for name, spec in MODEL_DEFECTS.items()]
            # Two checks can share a program. The builds come first in the queue, so no check waits for one that has not started.
            builds = {(check.split()[0], name): None for name, spec in CODE_DEFECTS.items() for check in spec[3]}
            builds = {key: pool.submit(native.link, *key) for key in builds}
            jobs += [pool.submit(code_defect, name, check, reason) for name, spec in CODE_DEFECTS.items() for check, reason in spec[3].items()]
            for job in jobs:
                found, text = job.result()
                codes.append(0 if found else 1)
                print(text if found else f'MISSED {text}', flush=True)
            print(f'{codes.count(0)} of {len(codes)} checks found their injected defect.')
            return max(codes)
        jobs = [pool.submit(check_model, jar, out, name, spec) for name, spec in {**MODELS, **(WIDE_MODELS if args.wide else {})}.items()]
        exe = native.link('replay')
        jobs += [pool.submit(lambda name=name, plan=plan: replay(out, exe, name, *plan.result())) for name, plan in plans.items()]
        exe_race = native.link('race')
        jobs += [pool.submit(race, out, exe_race, modes, args) for modes in RACES]
        for job in jobs:
            code, _, text = job.result()
            codes.append(code)
            print(text, flush=True)
    return max(codes)

if __name__ == '__main__':
    try:
        sys.exit(main())
    except (OSError, ValueError, IndexError, RuntimeError, subprocess.CalledProcessError) as error:
        print(f'verification error: {error}', file=sys.stderr)
        sys.exit(2)
