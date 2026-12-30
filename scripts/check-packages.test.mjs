// Checks that check-packages.mjs rejects packages that cannot be installed from npm.
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { findProblems, packAll } from './check-packages.mjs';

const out = mkdtempSync(join(tmpdir(), 'lnm-packages-'));
after(() => rmSync(out, { recursive: true, force: true }));
const packages = packAll(out);

for (const good of packages) {
  const problems = (change) => findProblems({ ...good, ...change });
  const withManifest = (change) => problems({ manifest: { ...good.manifest, ...change } });

  test(`${good.name} is complete`, () => assert.deepEqual(good.problems, []));

  if (good.name === 'lynx-nitro-modules') {
    test('the package includes the agent guide and index', () => {
      for (const name of ['llms.txt', 'skills/lynx-nitro-modules/SKILL.md']) {
        assert.deepEqual(problems({ packed: good.packed.filter((file) => file !== name) }), [`${name} is missing`]);
      }
      assert.notDeepEqual(problems({ packed: [...good.packed, 'skills/draft.md'] }), []);
    });
  }

  test(`${good.name}: every file that is left out is reported`, () => {
    for (const directory of ['android/', 'ios/', 'cpp/', 'lynx.lib.json', 'LICENSE']) {
      assert.notDeepEqual(problems({ packed: good.packed.filter((file) => !file.startsWith(directory)) }), [], directory);
    }
    const source = good.packed.find((file) => /^cpp\/.*\.cpp$/.test(file));
    assert.deepEqual(problems({ packed: good.packed.filter((file) => file !== source) }), [`${source} is on disk but not in the tarball`]);
  });

  test(`${good.name}: files of the repository are reported`, () => {
    for (const file of ['android/prepare-sources.mjs', 'ios/stage-sources.mjs', 'android/build/outputs/a.aar', 'test/a.mjs', 'cpp/.clang-format']) {
      assert.notDeepEqual(problems({ packed: [...good.packed, file] }), [], file);
    }
  });

  test(`${good.name}: a manifest that npm or an app cannot use is reported`, () => {
    for (const change of [
      { private: true }, { version: '9.9.9' }, { license: undefined }, { repository: undefined }, { exports: { '.': './lib/none.js' } },
      { dependencies: { a: 'workspace:*' } }, { dependencies: { 'nitro-core': 'nightly' } }, { peerDependencies: { 'lynx-nitro-modules': '*' } },
    ]) assert.notDeepEqual(withManifest(change), [], JSON.stringify(change));
  });
}
