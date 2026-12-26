// Vendored patches: patches/<target>/*.patch, applied with `patch -p1` to a copy of the pinned target.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
export const TARGETS = {
  'nitro-core': { source: 'node_modules/nitro-core', copy: ['native'] },
  'node-api-jsi': { source: 'third_party/node-api-jsi', copy: ['src'] },
};

export const listPatches = (target) =>
  existsSync(join(root, 'patches', target))
    ? readdirSync(join(root, 'patches', target)).filter((f) => f.endsWith('.patch')).sort()
    : [];

// Like preparePatchedSources, but rewrites only changed files so incremental builds keep their mtimes.
export function updatePatchedSources(out, disabled = []) {
  const fresh = mkdtempSync(join(tmpdir(), 'lnm-src-'));
  try {
    preparePatchedSources(fresh, disabled);
    updateTree(fresh, out);
  } finally {
    rmSync(fresh, { recursive: true, force: true });
  }
}

// Makes `out` equal to `fresh`, leaving unchanged files untouched.
export function updateTree(fresh, out) {
  const files = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => join(e.parentPath, e.name).slice(dir.length + 1));
  const wanted = new Set(files(fresh));
  if (existsSync(out)) for (const file of files(out)) if (!wanted.has(file)) rmSync(join(out, file));
  for (const file of wanted) {
    const next = readFileSync(join(fresh, file));
    const target = join(out, file);
    if (existsSync(target) && readFileSync(target).equals(next)) continue;
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, next);
  }
}

// Copies each target into `out/<target>` and applies its patches except `disabled` ("<target>/<file>").
export function preparePatchedSources(out, disabled = []) {
  for (const [target, { source, copy }] of Object.entries(TARGETS)) {
    rmSync(join(out, target), { recursive: true, force: true });
    for (const dir of copy) cpSync(join(root, source, dir), join(out, target, dir), { recursive: true });
    for (const file of listPatches(target)) {
      if (disabled.includes(`${target}/${file}`)) continue;
      try {
        execFileSync('patch', ['-p1', '--forward', '--batch', '--quiet', '-d', join(out, target), '-i', join(root, 'patches', target, file)], { stdio: ['ignore', 'pipe', 'pipe'] });
      } catch (error) {
        throw new Error(`patch ${target}/${file} does not apply: ${error.stdout ?? ''}${error.stderr ?? ''}`);
      }
    }
  }
}

export function applyPatches({ check }) {
  if (!check) throw new Error('only check mode applies patches outside a build directory');
  const out = mkdtempSync(join(tmpdir(), 'lnm-patch-'));
  try {
    preparePatchedSources(out);
    for (const target of Object.keys(TARGETS)) console.log(`patch ${target}: ${listPatches(target).join(', ') || 'none'}`);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
}
