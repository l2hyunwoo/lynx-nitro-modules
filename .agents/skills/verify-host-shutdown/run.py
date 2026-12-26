#!/usr/bin/env python3
"""Check host shutdown: a TLA+ model, then the real HostDispatcher.cpp under ThreadSanitizer."""
import argparse, hashlib, os, re, shutil, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SOURCE = ROOT / 'packages/lynx-nitro-modules/cpp/src/HostDispatcher.cpp'
SHA256 = '936a262061c914694dfd669a543be24573c45d5aa0ff20a8b96b23d01e050e88'
SAFE = 'NothingLeftQueued NoTaskAfterRelease NoClosureDiesDuringRelease'
# name: (Detach, invariants, check that shutdown ends)
MODELS = {
    'graceful': ('none', f'{SAFE} CompletionsRunBeforeRelease', True),
    'detach-other': ('other', SAFE, True),
    'detach-lifecycle': ('lifecycle', f'{SAFE} LifecycleDetachReleases', True),
}
# name: configuration that must break
MODEL_DEFECTS = {'lease-end-no-wake': 'graceful', 'ignore-leases': 'graceful', 'lease-ends-before-submit': 'graceful',
                 'late-closure-ignores-release-window': 'detach-other', 'second-detach-ignored': 'detach-lifecycle'}
# name: (modes to run, text in HostDispatcher.cpp, replacement). --self-test expects every one to fail.
CODE_DEFECTS = {
    'lease-end-no-wake': ('graceful', '    --owner_->requests_;\n  }\n  owner_->wake();', '    --owner_->requests_;\n  }'),
    'ignore-leases': ('graceful', 'onQuiescent_ && requests_ == 0', 'onQuiescent_'),
    'late-closure-ignores-release-window': ('detach', 'if (!runtimeGone_) cancelled_', 'if (!released_) cancelled_'),
    'second-detach-ignored': ('detach', 'if (closed_ && site != DetachSite::Lifecycle) return;', 'if (closed_) return;'),
    'late-job-dies-on-caller': ('detach', 'if (!runtimeGone_) cancelled_.push_back(std::move(job));', ''),
    'unlocked-wake': ('detach', '  std::lock_guard lock(mutex_);\n  if (!released_) napi_call', '  if (!released_) napi_call'),
    'closures-outlive-runtime': ('detach', '  garbage.clear(); // JSI values die', '  // JSI values die'),
    'late-closure-leaks': ('detach', '    runtimeGone_ = true;\n    garbage.swap(cancelled_);\n', '    runtimeGone_ = true;\n'),
    'close-forgets-notice': ('detach', '      notices.push_back(takeNotice(job));\n      cancelled_.push_back(std::move(job));\n    }',
                             '      cancelled_.push_back(std::move(job));\n    }'),
}

def patched(path, edits):
    text = path.read_text()
    for old, new in edits:
        if text.count(old) != 1:
            raise ValueError(f'{path.name} changed: update the edits in run.py ({old.strip()[:50]!r})')
        text = text.replace(old, new)
    return text

def config(out, name, detach, invariants, ends, broken='none'):
    (out / f'{name}.cfg').write_text(f'''SPECIFICATION Spec
CONSTANTS
  Producers = {{p1, p2, p3}}
  SyncProducers = {{p3}}
  Detach = "{detach}"
  Broken = "{broken}"
INVARIANTS {invariants}
{"PROPERTY ShutdownEndsInRelease" if ends else ""}
''')

def model(jar, out, name):
    # TLC unpacks its standard modules into the temp directory; parallel runs must not share it.
    tmp = out / f'{name}-tmp'
    tmp.mkdir()
    run = subprocess.run([os.environ.get('JAVA', 'java'), f'-Djava.io.tmpdir={tmp}', '-XX:+UseParallelGC', '-cp', str(jar), 'tlc2.TLC', '-deadlock', '-workers', '2',
                          '-metadir', str(out / f'{name}-states'), '-config', str(out / f'{name}.cfg'), str(out / 'HostShutdown.tla')],
                         cwd=out, capture_output=True, text=True)
    log = run.stdout + run.stderr
    (out / f'model-{name}.log').write_text(log)
    if run.returncode == 0:
        return 0, f'HOLDS  model {name} ({re.findall(r"([0-9,]+) distinct states found", log)[-1]} states)'
    if run.returncode not in (11, 12, 13):
        return 2, f'TOOL ERROR model {name}: see {out}/model-{name}.log'
    broken = re.search(r'Invariant (\w+) is violated', log)
    lines = [f'BREAKS model {name}: {broken[1] if broken else "ShutdownEndsInRelease"}']
    lines += [f'    {int(n) - 1}. {action}' for n, action in re.findall(r'^State (\d+): <(\w+)', log, re.M) if action != 'Initial']
    if not broken:
        lines.append('    then nothing else happens')
    return 1, '\n'.join(lines)

def native(out, name, source, modes, rounds, seed):
    exe = out / f'check-{name}'
    build = subprocess.run([os.environ.get('CXX', 'clang++'), '-std=c++20', '-g', '-O1', '-pthread', '-fsanitize=thread',
                            f'-I{HERE / "native/stubs"}', f'-I{ROOT / "packages/lynx-nitro-modules/cpp/include"}', str(HERE / 'native/check.cpp'), str(source),
                            '-o', str(exe)], capture_output=True, text=True)
    if build.returncode:
        (out / f'code-{name}.log').write_text(build.stderr)
        return 2, f'TOOL ERROR code {name}: does not compile, see {out}/code-{name}.log'
    try:
        run = subprocess.run([str(exe), str(rounds), str(seed), modes], capture_output=True, text=True, timeout=120)
    except subprocess.TimeoutExpired:
        return 1, f'BREAKS code {name}: hung for 120 s (seed {seed})'
    log = run.stdout + run.stderr
    (out / f'code-{name}.log').write_text(log)
    if run.returncode == 0:
        return 0, f'HOLDS  code {name} ({rounds} rounds, seed {seed}, no data race)'
    why = re.search(r'^(?:BROKEN|SUMMARY: ThreadSanitizer:) .*$', log, re.M)
    return 1, f'BREAKS code {name}: {why[0] if why else "exit " + str(run.returncode)} (seed {seed})'

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--rounds', type=int, default=4000)
    parser.add_argument('--seed', type=int, default=1)
    parser.add_argument('--self-test', action='store_true', help='inject known defects and require every check to fail')
    args = parser.parse_args()
    jar = Path(os.environ.get('TLA2TOOLS', '~/.cache/tlaplus/tla2tools-1.7.4.jar')).expanduser().resolve()
    if not jar.is_file() or hashlib.sha256(jar.read_bytes()).hexdigest() != SHA256:
        print('Put the TLC 1.7.4 jar at ~/.cache/tlaplus/tla2tools-1.7.4.jar or set TLA2TOOLS. SKILL.md has the URL and SHA-256.', file=sys.stderr)
        return 2
    out = Path(tempfile.mkdtemp(prefix='verify-host-shutdown-'))
    print(f'Results: {out}')
    shutil.copy(HERE / 'HostShutdown.tla', out)  # TLC reads the cfg from the module's directory
    jobs = []
    with ThreadPoolExecutor(6) as pool:
        if args.self_test:
            for name, base in MODEL_DEFECTS.items():
                config(out, name, *MODELS[base], name)
                jobs.append(pool.submit(model, jar, out, name))
            for name, (modes, *edit) in CODE_DEFECTS.items():
                mutant = out / f'{name}.cpp'
                mutant.write_text(patched(SOURCE, [edit]))
                jobs.append(pool.submit(native, out, name, mutant, modes, args.rounds, args.seed))
        else:
            for name, spec in MODELS.items():
                config(out, name, *spec)
                jobs.append(pool.submit(model, jar, out, name))
            for modes in ('graceful', 'detach'):
                jobs.append(pool.submit(native, out, modes, SOURCE, modes, args.rounds, args.seed))
        results = [job.result() for job in jobs]
    for _, text in results:
        print(text)
    codes = [code for code, _ in results]
    if args.self_test:
        if 2 in codes:
            return 2
        print('Every injected defect was found.' if 0 not in codes else 'An injected defect was missed.')
        return 1 if 0 in codes else 0
    return max(codes)

if __name__ == '__main__':
    try:
        sys.exit(main())
    except (OSError, ValueError, IndexError) as error:
        print(f'verification error: {error}', file=sys.stderr)
        sys.exit(2)
