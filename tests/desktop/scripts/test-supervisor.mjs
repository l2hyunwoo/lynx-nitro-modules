// Each run leaves a minimal envelope, and wrong build, non-completed exits and timeouts are failures.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { judgeCases } from '../suites/known-failures.cjs';
import { buildDesktop } from './build.mjs';
import { supervise, threadReports } from './supervisor.mjs';

const root = new URL('../../../', import.meta.url).pathname;
const base = join(root, 'build/runs', `supervisor-${Date.now()}`);
const addon = buildDesktop({ build: 'debug' });
const smoke = join(root, 'tests/desktop/suites/smoke.cjs');
const inline = (code) => ['-e', code];
const writeReport = (fields) => `require('fs').writeFileSync(process.env.LNM_REPORT, JSON.stringify(${JSON.stringify(fields)}))`;

const cases = {
  completed: { build: 'debug', args: [smoke], env: { LNM_ADDON: addon }, expect: { exit_cause: 'completed', passed: true } },
  // The real debug addon reports its compile-time probe, so an asan configuration must not pass.
  'build-mismatch': { build: 'asan', args: [smoke], env: { LNM_ADDON: addon }, expect: { exit_cause: 'completed', passed: false } },
  timeout: { build: 'debug', deadline_s: 1, args: inline('setInterval(() => {}, 1000)'), expect: { exit_cause: 'timeout', passed: false } },
  crash: { build: 'debug', args: inline(`${writeReport({ build_probe: 'debug', passed: true })}; process.kill(process.pid, 'SIGSEGV')`), expect: { exit_cause: 'crash', passed: false } },
  sanitizer: { build: 'debug', args: inline(`${writeReport({ build_probe: 'debug', passed: true })}; console.error('==1==ERROR: AddressSanitizer: heap-use-after-free')`), expect: { exit_cause: 'sanitizer', passed: false } },
  // ThreadSanitizer exits with 0 here, even after a fatal signal.
  'thread-sanitizer': { build: 'debug', args: inline(`${writeReport({ build_probe: 'debug', passed: true })}; console.error('==1==ERROR: ThreadSanitizer: FPE on unknown address')`), expect: { exit_cause: 'sanitizer', passed: false } },
  'report-failed': { build: 'debug', args: inline(writeReport({ build_probe: 'debug', passed: false })), expect: { exit_cause: 'completed', passed: false } },
};

const FIELDS = ['platform', 'build', 'build_probe', 'exit_cause', 'duration_s', 'report_sha256'];
const results = {};
for (const [name, c] of Object.entries(cases)) {
  const dir = join(base, name);
  const { envelope, passed } = await supervise({ build: c.build, selection: `supervisor-${name}`, deadline_s: c.deadline_s ?? 30, command: process.execPath, args: c.args, env: c.env, dir });
  const stored = JSON.parse(readFileSync(join(dir, 'run.json'), 'utf8'));
  for (const field of FIELDS) assert.ok(field in stored, `${name}: run.json lacks ${field}`);
  assert.equal(envelope.exit_cause, c.expect.exit_cause, name);
  assert.equal(passed, c.expect.passed, name);
  if (envelope.exit_cause === 'completed') assert.match(envelope.report_sha256, /^[0-9a-f]{64}$/, name);
  if (envelope.exit_cause === 'timeout') {
    assert.equal(envelope.report_sha256, null);
    assert.equal(envelope.build_probe, null);
    assert.ok(envelope.duration_s < c.deadline_s + 2, 'timeout enforced');
  }
  results[name] = { exit_cause: envelope.exit_cause, build: envelope.build, build_probe: envelope.build_probe, passed };
}
assert.equal(results['build-mismatch'].build_probe, 'debug');

// Known upstream failures: anything the list does not describe is a problem.
const entry = (kind) => ({ a: { kind, error: 'boom', reason: 'why' } });
const failedWith = (error) => ({ a: { status: 'failed', error } });
const passedCase = { a: { status: 'passed' } };
const judgements = [
  ['unlisted failure', failedWith('boom'), {}, /^unexpected failure: a: boom$/],
  ['listed failure', failedWith('Error: boom'), entry('fails'), null],
  ['listed failure with another error', failedWith('crash'), entry('fails'), /different error: a: crash/],
  ['listed failure that passes', passedCase, entry('fails'), /passes now/],
  ['flaky case that passes', passedCase, entry('flaky'), null],
  ['flaky case that fails', failedWith('boom'), entry('flaky'), null],
  ['flaky case with another error', failedWith('crash'), entry('flaky'), /different error/],
  ['listed case that was skipped', { a: { status: 'skipped' } }, entry('flaky'), /did not run/],
  ['listed case that does not exist', {}, entry('fails'), /did not run/],
  ['entry without a reason', failedWith('boom'), { a: { kind: 'fails', error: 'boom' } }, /invalid known failure/],
];
for (const [name, cases, known, expected] of judgements) {
  const problems = judgeCases(cases, known);
  assert.equal(problems.length, expected ? 1 : 0, `${name}: ${problems}`);
  if (expected) assert.match(problems[0], expected, name);
}
// ThreadSanitizer reports count unless both accesses are in Node itself.
const stack = (title, ...frames) => [`  ${title} at 0x1 by thread T1:`, '    #0 free <null> (libclang_rt.tsan-x86_64.so+0x1)', ...frames.map((frame, i) => `    #${i + 1} ${frame}`), ''].join('\n');
const race = (...stacks) => ['==================', 'WARNING: ThreadSanitizer: data race (pid=1)', stacks.join('\n'), 'SUMMARY: ThreadSanitizer: data race', '=================='].join('\n');
const node = 'v8::internal::Job::Run() <null> (node+0x1)';
const own = 'lynxnitro::HostDispatcher::pending() HostDispatcher.cpp:1 (lynx_nitro_desktop.node+0x1)';
const reports = [
  ['both in Node', race(stack('Write of size 8', node), stack('Previous read of size 8', node, own)), 0, 1],
  ['write in the addon', race(stack('Write of size 8', own, node), stack('Previous read of size 8', node)), 1, 0],
  ['read in the addon', race(stack('Atomic read of size 1', node), stack('Previous write of size 8', own, node)), 1, 0],
  ['unknown stack', race(stack('Write of size 8', node), '  Previous read of size 8 at 0x1 by thread T2:\n    [failed to restore the stack]\n'), 1, 0],
  ['another kind', 'WARNING: ThreadSanitizer: lock-order-inversion (potential deadlock) (pid=1)\n', 1, 0],
  ['two reports', `${race(stack('Write of size 8', node), stack('Previous read of size 8', node))}\n${race(stack('Write of size 8', own), stack('Previous read of size 8', own))}`, 1, 1],
];
for (const [name, stderr, counted, ignored] of reports) {
  const judged = threadReports(stderr);
  assert.deepEqual([judged.counted.length, judged.ignored], [counted, ignored], name);
}
console.log(JSON.stringify(results, null, 2));
console.log(`known-failure judgements passed: ${judgements.length}`);
console.log(`supervisor cases passed: ${Object.keys(results).length} (${base})`);
