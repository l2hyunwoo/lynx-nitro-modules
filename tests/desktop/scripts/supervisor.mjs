// Minimal execution supervisor.
// Runs one child, enforces the deadline, and writes run.json next to the child's report.
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SANITIZER = /ERROR: (Address|Leak|Thread)Sanitizer/;

// Node is not built with ThreadSanitizer, which therefore misses the atomics inside V8 and reports races that do not
// exist. Such a race has both accesses in Node's own code. A race with one access anywhere else is a real report.
export function threadReports(stderr) {
  const counted = [];
  let ignored = 0;
  for (const report of stderr.match(/^WARNING: ThreadSanitizer: .*?(?=^=+$|(?![^]))/gms) ?? []) {
    const accesses = report.split(/\n\s*\n/).filter((stack) => /^ *(Previous )?(atomic )?(read|write) of size/im.test(stack));
    const inNode = (stack) => /\(node\+0x/.test(stack.split('\n').find((line) => /^ +#\d+ /.test(line) && !line.includes('(libclang_rt.')) ?? '');
    if (report.includes(': data race') && accesses.length >= 2 && accesses.every(inNode)) ignored++;
    else counted.push(report);
  }
  return { counted, ignored };
}

// Returns {envelope, report, passed}. The child receives LNM_REPORT and must write its JSON report there.
export async function supervise({ platform = 'desktop', build, selection, deadline_s, command, args, env = {}, dir }) {
  mkdirSync(dir, { recursive: true });
  const reportPath = join(dir, 'report.json');
  const started = process.hrtime.bigint();
  const started_at = new Date().toISOString();
  const child = spawn(command, args, { env: { ...process.env, ...env, LNM_REPORT: reportPath }, stdio: ['ignore', 'pipe', 'pipe'] });
  let stdout = '';
  let stderr = '';
  child.stdout.on('data', (chunk) => (stdout += chunk));
  child.stderr.on('data', (chunk) => (stderr += chunk));
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    child.kill('SIGKILL');
  }, deadline_s * 1000);
  const [code, signal] = await new Promise((resolve) => child.once('close', (...result) => resolve(result)));
  clearTimeout(timer);
  const duration_s = Number(process.hrtime.bigint() - started) / 1e9;
  writeFileSync(join(dir, 'stdout.log'), stdout);
  writeFileSync(join(dir, 'stderr.log'), stderr);

  const raw = !timedOut && existsSync(reportPath) ? readFileSync(reportPath) : null;
  let report = null;
  try {
    report = raw ? JSON.parse(raw) : null;
  } catch {
    report = null;
  }
  const races = threadReports(stderr);
  const exit_cause = timedOut ? 'timeout' : SANITIZER.test(stderr) || races.counted.length ? 'sanitizer' : code === 0 && report ? 'completed' : 'crash';
  const envelope = {
    platform,
    build,
    selection,
    deadline_s,
    started_at,
    ended_at: new Date().toISOString(),
    duration_s,
    exit_cause,
    exit_code: code,
    signal,
    report_sha256: report ? createHash('sha256').update(raw).digest('hex') : null,
    build_probe: report?.build_probe ?? null,
    node_races_ignored: races.ignored,
  };
  writeFileSync(join(dir, 'run.json'), JSON.stringify(envelope, null, 2) + '\n');
  return { envelope, report, passed: judge(envelope, report) };
}

// A run passes only when it completed, ran the configured build, and its report says it passed.
export function judge(envelope, report) {
  return envelope.exit_cause === 'completed' && envelope.build_probe === envelope.build && report?.passed === true;
}
