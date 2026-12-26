// Collects the native sources that the Android library compiles. Usage: node prepare-sources.mjs <out>
// Runs in a repository checkout, where nitro-core and node-api-jsi are patched copies of pinned versions.
import { cpSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { updatePatchedSources } from '../../../scripts/patches.mjs';

const root = new URL('../../../', import.meta.url).pathname;
const out = process.argv[2] && resolve(process.argv[2]);
if (!out) throw new Error('usage: node prepare-sources.mjs <out>');

updatePatchedSources(join(out, 'patched'));
for (const [from, to] of [['third_party/jsi/jsi', 'jsi/jsi'], ['third_party/node-api-jsi/node-api', 'node-api']]) {
  mkdirSync(join(out, to), { recursive: true });
  cpSync(join(root, from), join(out, to), { recursive: true, preserveTimestamps: true });
}
