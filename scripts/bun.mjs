// Fetches the exact bun version an upstream `packageManager` field asks for into .cache/.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;

export function ensureBun(packageManager) {
  const version = /^bun@(\d+\.\d+\.\d+)$/.exec(packageManager)?.[1];
  if (!version) throw new Error(`unsupported packageManager: ${packageManager}`);
  const arch = { arm64: 'aarch64', x64: 'x64' }[process.arch];
  const name = `@oven/bun-${process.platform}-${arch}`;
  const dir = join(root, '.cache', `bun-${version}`);
  const bin = join(dir, 'package', 'bin', 'bun');
  if (!existsSync(bin)) {
    mkdirSync(dir, { recursive: true });
    const tgz = execFileSync('npm', ['pack', '--silent', `${name}@${version}`], { cwd: dir, encoding: 'utf8' }).trim();
    execFileSync('tar', ['-xzf', tgz], { cwd: dir });
  }
  return bin;
}
