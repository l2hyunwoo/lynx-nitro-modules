// Pins nitro-core/nitrogen to npm `nightly`, regenerates the upstream test snapshot and records the result in tests/upstream/sync-state.json.
// Usage: node scripts/sync-nitro.mjs [--dry-run]
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { applyPatches } from './patches.mjs';
import { ensureBun } from './bun.mjs';

const root = new URL('..', import.meta.url).pathname;
const cache = join(root, '.cache');
const dryRun = process.argv.includes('--dry-run');
const sh = (cmd, args, opts = {}) => (execFileSync(cmd, args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], ...opts }) ?? '').trim();
const git = (...args) => sh('git', args);
const STATE = 'tests/upstream/sync-state.json';
const readJson = (path, fallback) => (existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : fallback);
const writeJson = (path, value) => writeFileSync(path, JSON.stringify(value, null, 2) + '\n');

// Paths under UPSTREAM_TESTS copied into tests/upstream/. The Nitrogen input and its generated bindings live here.
const UPSTREAM_TESTS = 'tests/standalone';
const SNAPSHOT = [
  'nitro-test/nitro.json',
  'nitro-test/package.json',
  'nitro-test/src',
  'nitro-test/specs',
  'nitro-test/cpp',
  'nitro-test/android/src/main/java',
  'nitro-test/nitrogen/generated',
  'nitro-test-external/nitro.json',
  'nitro-test-external/package.json',
  'nitro-test-external/specs',
  'nitro-test-external/cpp',
  'nitro-test-external/android/src/main/java',
  'nitro-test-external/nitrogen/generated',
  'test-runner/js',
  'test-runner/build/runtime-tests.js',
  'test-runner/build/runtime-tests.json',
  'test-runner/build/runtime-test-skips.json',
];

export function inputsDigest(treeish) {
  const lines = git('ls-tree', '-r', treeish).split('\n').filter((line) => !line.endsWith(`\t${STATE}`));
  return createHash('sha256').update(lines.join('\n') + '\n').digest('hex');
}

function fetchCommit(dir, url, sha, sparse) {
  if (!existsSync(join(dir, '.git'))) {
    mkdirSync(dir, { recursive: true });
    sh('git', ['init', '-q'], { cwd: dir });
    sh('git', ['remote', 'add', 'origin', url], { cwd: dir });
  }
  if (sparse) sh('git', ['sparse-checkout', 'set', ...sparse], { cwd: dir });
  sh('git', ['fetch', '-q', '--depth', '1', '--filter=blob:none', 'origin', sha], { cwd: dir });
  sh('git', ['checkout', '-q', '--force', sha], { cwd: dir });
}

// Resolves the abbreviated `g<sha>` of a nightly version on the main branch.
function resolveNitroCommit(short) {
  const dir = join(cache, 'nitro-commits');
  if (!existsSync(join(dir, 'HEAD'))) sh('git', ['init', '-q', '--bare', dir]);
  sh('git', ['--git-dir', dir, 'fetch', '-q', '--filter=tree:0', 'https://github.com/margelo/nitro.git', '+refs/heads/main:refs/heads/main']);
  return sh('git', ['--git-dir', dir, 'rev-parse', '--verify', `${short}^{commit}`]);
}

// Workspace packages pin the same nightly as the root, or bun installs a second copy of nitro-core.
export function pinWorkspaceNitro(path, version) {
  const manifest = readJson(path);
  const groups = [manifest.dependencies, manifest.devDependencies].filter(Boolean);
  const pinned = groups.flatMap((group) => ['nitro-core', 'nitrogen'].filter((name) => name in group).map((name) => [group, name]));
  if (!pinned.length) return;
  for (const [group, name] of pinned) group[name] = version;
  writeJson(path, manifest);
}

function main() {
  if (git('status', '--porcelain', '--untracked-files=no')) {
    console.error('dirty: tracked or staged changes present; nothing changed');
    process.exit(2);
  }
  const pkgPath = join(root, 'package.json');
  const pinPath = join(root, 'tests/upstream/pin.json');
  const statePath = join(root, STATE);
  const pkg = readJson(pkgPath);
  const pin = readJson(pinPath, {});
  const state = readJson(statePath, null);

  let latest;
  try {
    latest = sh('npm', ['view', 'nitro-core', 'dist-tags.nightly']);
  } catch {
    console.error('npm: failed to read nitro-core nightly');
    process.exit(3);
  }
  const short = /\.g([0-9a-f]{7,40})$/.exec(latest)?.[1];
  if (!short) throw new Error(`no g<sha> suffix in ${latest}`);
  const pinned = pkg.devDependencies?.['nitro-core'] ?? null;
  console.log(`previous: ${pinned ?? 'none'}\nlatest: ${latest}\nupstream: g${short}`);
  if (dryRun) return;

  if (pinned === latest && state?.status === 'complete' && state.inputs_digest === inputsDigest('HEAD')) {
    console.log('no update');
    return;
  }

  const stages = {};
  const run = (name, fn) => {
    if (Object.values(stages).some((s) => s === 'failed')) return (stages[name] = 'skipped');
    try {
      stages[name] = fn() ?? 'passed';
    } catch (error) {
      console.error(`${name} failed: ${error.message}`);
      stages[name] = 'failed';
    }
  };

  run('pin', () => {
    const commit = resolveNitroCommit(short);
    const nitroDir = join(cache, 'nitro');
    fetchCommit(nitroDir, 'https://github.com/margelo/nitro.git', commit);
    const hermes = sh('git', ['rev-parse', `${commit}:tests/standalone/hermes/hermes`], { cwd: nitroDir });
    if (pin.hermes !== hermes || !existsSync(join(root, 'third_party/jsi/jsi/jsi.h'))) {
      const hermesDir = join(cache, 'hermes');
      fetchCommit(hermesDir, 'https://github.com/facebook/hermes.git', hermes, ['API/jsi/jsi']);
      rmSync(join(root, 'third_party/jsi/jsi'), { recursive: true, force: true });
      mkdirSync(join(root, 'third_party/jsi/jsi'), { recursive: true });
      for (const file of readdirSync(join(hermesDir, 'API/jsi/jsi')).filter((f) => /\.(h|cpp)$/.test(f))) {
        cpSync(join(hermesDir, 'API/jsi/jsi', file), join(root, 'third_party/jsi/jsi', file));
      }
    }
    pkg.devDependencies = { ...pkg.devDependencies, 'nitro-core': latest, nitrogen: latest };
    writeJson(pkgPath, pkg);
    const manifests = git('ls-files', '*/package.json', ':!tests/upstream').split('\n').filter(Boolean);
    for (const path of manifests) pinWorkspaceNitro(join(root, path), latest);
    mkdirSync(dirname(pinPath), { recursive: true });
    writeJson(pinPath, { nitro: commit, hermes });
    sh(process.env.BUN ?? 'bun', ['install'], { stdio: ['ignore', 'inherit', 'inherit'] });
  });

  run('patch', () => applyPatches({ check: true }));

  run('generate', () => {
    const nitroDir = join(cache, 'nitro');
    const bun = ensureBun(JSON.parse(readFileSync(join(nitroDir, 'package.json'), 'utf8')).packageManager);
    // Upstream scripts call `bun` again, so the pinned binary must come first on PATH.
    const env = { ...process.env, PATH: `${dirname(bun)}:${process.env.PATH}` };
    const opts = { cwd: nitroDir, env, stdio: ['ignore', 'inherit', 'inherit'] };
    sh(bun, ['install', '--frozen-lockfile', '--ignore-scripts'], opts);
    sh(bun, ['run', 'test:prepare'], opts);
    const snapshot = join(root, 'tests/upstream');
    for (const suite of new Set(SNAPSHOT.map((path) => path.split('/')[0]))) rmSync(join(snapshot, suite), { recursive: true, force: true });
    for (const path of SNAPSHOT) cpSync(join(nitroDir, UPSTREAM_TESTS, path), join(snapshot, path), { recursive: true });
  });

  run('test', () => {
    if (!pkg.scripts?.['test:desktop']) return 'not-available';
    sh(process.env.BUN ?? 'bun', ['run', 'test:desktop', '--', '--selection', 'full'], { stdio: ['ignore', 'inherit', 'inherit'] });
  });

  const status = Object.values(stages).every((s) => s === 'passed') ? 'complete' : 'incomplete';
  const failed = Object.values(stages).some((s) => s === 'failed');
  git('add', '-A', '--', '.', `:!${STATE}`);
  const digest = inputsDigest(git('write-tree'));
  writeJson(statePath, { version: latest, status, stages, inputs_digest: digest });
  git('add', STATE);
  git('commit', '-q', '-m', `chore(sync): nitro ${latest}`);
  for (const [name, value] of Object.entries(stages)) console.log(`${name}: ${value}`);
  console.log(`status: ${status}`);
  // `not-available` (no runner yet) leaves the state incomplete but is not a failure.
  if (failed) process.exit(1);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
