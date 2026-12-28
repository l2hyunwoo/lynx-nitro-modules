// Desktop test runner. Every suite runs in a fresh Node process under the supervisor.
// Usage: node tests/desktop/scripts/run.mjs (--suite <name>)... | --selection full  [--build=debug|asan|tsan|release] [--jsi=...] [--disable-patch=...]...
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { writeFileSync } from 'node:fs';
import { buildDesktop, cxx, variantName } from './build.mjs';
import { buildTable } from './fixture-table.mjs';
import { supervise } from './supervisor.mjs';

const root = new URL('../../../', import.meta.url).pathname;

// budget_s is the supervisor deadline for one suite process.
export const SUITES = {
  smoke: { budget_s: 60 },
  'upstream-load': { budget_s: 900, node_args: ['--expose-gc'] },
  cancel: { budget_s: 60 },
  'graceful-detach': { budget_s: 30 },
  delivery: { budget_s: 120 },
  poster: { budget_s: 30 },
  // Detach must never wait on its producers, so the whole suite finishes within 10 s.
  'teardown-sync': { budget_s: 10 },
  'reentrant-host': { budget_s: 30 },
  'detach-modes': { budget_s: 60 },
  'shared-env': { budget_s: 30 },
  'memory-double-count': { budget_s: 60 },
  'jsc-adapter': { budget_s: 60 },
  'api-selection': { budget_s: 60 },
  'two-envs': { budget_s: 60 },
  microtasks: { budget_s: 60 },
  'engine-checks': { budget_s: 60 },
  'runtime-teardown': { budget_s: 60, node_args: ['--expose-gc'] },
  // Holder frees are counted by the addon's operator delete, which sanitizer builds leave to the sanitizer.
  'finalizer-alloc': { budget_s: 60, node_args: ['--expose-gc'], builds: ['debug'] },
};

// Node itself is not instrumented, so the sanitizer runtime is preloaded.
function sanitizerEnv(build) {
  if (build !== 'asan' && build !== 'tsan') return {};
  const mac = process.platform === 'darwin';
  const arch = { arm64: 'aarch64', x64: 'x86_64' }[process.arch];
  const library = mac ? `libclang_rt.${build}_osx_dynamic.dylib` : `libclang_rt.${build}-${arch}.so`;
  const runtime = execFileSync(cxx, [`-print-file-name=${library}`], { encoding: 'utf8' }).trim();
  return {
    [mac ? 'DYLD_INSERT_LIBRARIES' : 'LD_PRELOAD']: runtime,
    // Node keeps memory until it exits, so leak detection would only report Node.
    ASAN_OPTIONS: 'detect_leaks=0:halt_on_error=1',
    // The supervisor judges the reports, so they do not change the exit code.
    TSAN_OPTIONS: `exitcode=0:suppressions=${join(root, 'tests/desktop/tsan-suppressions.txt')}`,
  };
}

async function main() {
  const { values } = parseArgs({
    options: {
      suite: { type: 'string', multiple: true },
      selection: { type: 'string' },
      build: { type: 'string', default: 'debug' },
      jsi: { type: 'string', default: 'hermes' },
      'disable-patch': { type: 'string', multiple: true },
    },
  });
  const suites = values.selection === 'full' ? Object.keys(SUITES) : values.suite ?? [];
  if (!suites.length) throw new Error('give --suite <name> or --selection full');
  const options = { build: values.build, jsi: values.jsi, disable: values['disable-patch'] ?? [] };
  const addon = buildDesktop(options);
  // The fixture table decides desktop skips before any case runs.
  const tablePath = join(root, 'build/fixture-table.json');
  writeFileSync(tablePath, JSON.stringify(buildTable(), null, 2) + '\n');
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  let failures = 0;
  for (const name of suites) {
    const suite = SUITES[name];
    if (!suite) throw new Error(`unknown suite: ${name}`);
    if (suite.builds && !suite.builds.includes(options.build)) {
      console.log(`N/A ${name} (runs only for build ${suite.builds.join(', ')})`);
      continue;
    }
    const dir = join(root, 'build/runs', `${stamp}-${name}-${variantName(options)}`);
    const { envelope, report, passed } = await supervise({
      build: options.build,
      selection: name,
      deadline_s: suite.budget_s,
      command: process.execPath,
      args: [...(suite.node_args ?? []), join(root, 'tests/desktop/suites', `${name}.cjs`)],
      env: { LNM_ADDON: addon, LNM_FIXTURE_TABLE: tablePath, ...sanitizerEnv(options.build) },
      dir,
    });
    if (!passed) failures++;
    console.log(`${passed ? 'PASS' : 'FAIL'} ${name} exit_cause=${envelope.exit_cause} build_probe=${envelope.build_probe} duration_s=${envelope.duration_s.toFixed(2)} ${dir}`);
    if (!passed && report?.failures) for (const failure of report.failures) console.log(`  - ${failure}`);
  }
  process.exit(failures ? 1 : 0);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(error.message.split('\n')[0]);
    process.exit(1);
  });
}
