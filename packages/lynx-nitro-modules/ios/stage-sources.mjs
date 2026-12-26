// Copies the sources that the podspecs compile into ios/vendor, because a pod cannot use files outside its root.
// Run it in the repository before `pod install`; the published package contains the result.
import { cpSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { preparePatchedSources, updateTree } from '../../../scripts/patches.mjs';

const root = new URL('../../../', import.meta.url).pathname;
const thirdParty = join(root, 'third_party');
const fresh = mkdtempSync(join(tmpdir(), 'lnm-ios-'));
const copy = (from, to) => cpSync(join(thirdParty, from), join(fresh, to), { recursive: true });
try {
  preparePatchedSources(fresh);
  cpSync(join(root, 'node_modules/nitro-core/LICENSE'), join(fresh, 'nitro-core/LICENSE'));
  rmSync(join(fresh, 'nitro-core/native/android'), { recursive: true, force: true });
  copy('node-api-jsi/LICENSE', 'node-api-jsi/LICENSE');
  copy('node-api-jsi/node-api', 'node-api-jsi/node-api');
  copy('jsi/LICENSE', 'jsi/LICENSE');
  for (const file of ['jsi.cpp', 'jsi.h', 'jsi-inl.h', 'decorator.h', 'instrumentation.h']) copy(`jsi/jsi/${file}`, `jsi/jsi/${file}`);
  // simdutf-swift includes simdutf by relative path, so the layout of its repository is kept.
  for (const path of ['Sources', 'LICENSE', 'NOTICE']) copy(`simdutf-swift/${path}`, `simdutf-swift/${path}`);
  for (const path of ['include', 'src', 'LICENSE-MIT', 'LICENSE-APACHE']) copy(`simdutf/${path}`, `simdutf-swift/simdutf/${path}`);
  updateTree(fresh, new URL('vendor', import.meta.url).pathname);
} finally {
  rmSync(fresh, { recursive: true, force: true });
}
