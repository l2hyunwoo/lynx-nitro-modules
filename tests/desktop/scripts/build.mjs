// Builds the desktop Node addon. Usage:
//   node tests/desktop/scripts/build.mjs [--build=debug|asan|tsan|release] [--jsi=hermes|bundled] [--disable-patch=<target>/<file>]...
// Prints the addon path on the last line. --jsi=bundled is the negative control: it must fail to compile.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { updatePatchedSources } from '../../../scripts/patches.mjs';

const root = new URL('../../../', import.meta.url).pathname;

const SANITIZERS = { debug: '', release: '', asan: 'address', tsan: 'thread' };
// The builds use clang on every platform: Linux compiles against libc++.
export const cxx = process.env.CXX ?? 'clang++';

export function variantName({ build = 'debug', jsi = 'hermes', disable = [] }) {
  return [build, jsi === 'hermes' ? null : `jsi-${jsi}`, ...disable.map((d) => 'no-' + d.replace(/\W+/g, '-'))].filter(Boolean).join('+');
}

export function buildDesktop({ build = 'debug', jsi = 'hermes', disable = [] } = {}) {
  if (!(build in SANITIZERS)) throw new Error(`unknown build: ${build}`);
  const jsiRoot = { hermes: join(root, 'third_party/jsi'), bundled: join(root, 'third_party/node-api-jsi/jsi') }[jsi];
  if (!jsiRoot) throw new Error(`unknown jsi: ${jsi}`);
  const out = join(root, 'build/desktop', variantName({ build, jsi, disable }));
  mkdirSync(out, { recursive: true });
  updatePatchedSources(join(out, 'src'), disable);
  execFileSync('node', [join(root, 'tests/desktop/scripts/gen-stubs.mjs'), join(out, 'stubs.cpp')], { stdio: 'inherit' });
  const run = (args) => execFileSync('cmake', args, { stdio: ['ignore', 'inherit', 'inherit'] });
  run(['-S', join(root, 'tests/desktop'), '-B', join(out, 'cmake'), '-G', 'Ninja', `-DCMAKE_BUILD_TYPE=${build === 'release' ? 'Release' : 'Debug'}`,
    `-DPATCHED=${join(out, 'src')}`, `-DJSI_ROOT=${jsiRoot}`, `-DSTUBS_CPP=${join(out, 'stubs.cpp')}`,
    `-DNODE_EXECUTABLE=${process.execPath}`, `-DSANITIZER=${SANITIZERS[build]}`, `-DCMAKE_CXX_COMPILER=${cxx}`]);
  run(['--build', join(out, 'cmake')]);
  return join(out, 'cmake', 'lynx_nitro_desktop.node');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { values } = parseArgs({ options: { build: { type: 'string' }, jsi: { type: 'string' }, 'disable-patch': { type: 'string', multiple: true } } });
  try {
    console.log(buildDesktop({ build: values.build, jsi: values.jsi, disable: values['disable-patch'] ?? [] }));
  } catch (error) {
    console.error(`build failed: ${error.message.split('\n')[0]}`);
    process.exit(1);
  }
}
