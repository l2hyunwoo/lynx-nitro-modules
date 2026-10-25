// M0 A8: each run leaves a minimal envelope, and wrong build, non-completed exits and timeouts are failures.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDesktop } from './build-desktop.mjs';
import { supervise } from './supervisor.mjs';

const root = new URL('..', import.meta.url).pathname;
const base = join(root, 'build/runs', `supervisor-${Date.now()}`);
const addon = buildDesktop({ build: 'debug' });
const smoke = join(root, 'hosts/desktop/test/smoke.cjs');
const inline = (code) => ['-e', code];
const writeReport = (fields) => `require('fs').writeFileSync(process.env.LNM_REPORT, JSON.stringify(${JSON.stringify(fields)}))`;

const cases = {
  completed: { build: 'debug', args: [smoke], env: { LNM_ADDON: addon }, expect: { exit_cause: 'completed', passed: true } },
  // The real debug addon reports its compile-time probe, so an asan configuration must not pass.
  'build-mismatch': { build: 'asan', args: [smoke], env: { LNM_ADDON: addon }, expect: { exit_cause: 'completed', passed: false } },
  timeout: { build: 'debug', deadline_s: 1, args: inline('setInterval(() => {}, 1000)'), expect: { exit_cause: 'timeout', passed: false } },
  crash: { build: 'debug', args: inline(`${writeReport({ build_probe: 'debug', passed: true })}; process.kill(process.pid, 'SIGSEGV')`), expect: { exit_cause: 'crash', passed: false } },
  sanitizer: { build: 'debug', args: inline(`${writeReport({ build_probe: 'debug', passed: true })}; console.error('==1==ERROR: AddressSanitizer: heap-use-after-free')`), expect: { exit_cause: 'sanitizer', passed: false } },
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
console.log(JSON.stringify(results, null, 2));
console.log(`supervisor cases passed: ${Object.keys(results).length} (${base})`);
