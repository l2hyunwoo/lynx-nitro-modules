// Packs every package of packages/ as npm would publish it, and checks the tarballs.
// Usage: node scripts/check-packages.mjs [--out <directory>]
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const root = fileURLToPath(new URL('..', import.meta.url));

// `files` lists every place that a published file may be in. `required` is what an app cannot be built without.
const NATIVE_FILES = [/^(package|lynx\.lib)\.json$/, /^(README|THIRD_PARTY_NOTICES)\.md$/, /^LICENSE$/, /^\w+\.podspec$/, /^cpp\//,
  /^android\/(build\.gradle|CMakeLists\.txt|consumer-rules\.pro)$/, /^android\/src\/main\//, /^ios\/src\//];
const NATIVE_REQUIRED = ['LICENSE', 'README.md', 'THIRD_PARTY_NOTICES.md', 'lynx.lib.json', 'android/build.gradle', 'android/CMakeLists.txt',
  'android/src/main/AndroidManifest.xml'];
const agentFiles = ['llms.txt', 'skills/lynx-nitro-modules/SKILL.md'];
export const PACKAGES = {
  'lynx-nitro-modules': {
    files: [...NATIVE_FILES, /^llms\.txt$/, /^skills\/lynx-nitro-modules\/SKILL\.md$/, /^(lib|src)\//, /^android\/vendor\/(jsi|node-api|patched)\//, /^ios\/(modules|vendor)\//, /^ios\/\w+\.rb$/],
    required: [...NATIVE_REQUIRED, ...agentFiles, 'LynxNitro.podspec', 'NitroModules.podspec', 'ios/pods.rb', 'ios/nitro_module.rb', 'android/consumer-rules.pro',
      'android/vendor/jsi/jsi/jsi.cpp', 'android/vendor/node-api/node_api.h', 'android/vendor/patched/node-api-jsi/src/NodeApiJsiRuntime.cpp',
      'android/vendor/patched/nitro-core/native/cpp/include/NitroModules/HybridObject.hpp',
      'android/vendor/patched/nitro-core/native/android/src/main/consumer-rules.pro',
      'ios/vendor/jsi/jsi/jsi.cpp', 'ios/vendor/node-api-jsi/src/NodeApiJsiRuntime.cpp', 'ios/vendor/nitro-core/native/apple/core/HybridObject.swift',
      'ios/vendor/simdutf-swift/simdutf/include/simdutf.h',
      ...['nitro-core', 'node-api-jsi', 'node-api-jsi/node-api', 'jsi', 'simdutf-swift'].map((name) => `ios/vendor/${name}/LICENSE`)],
    // Everything on disk here must be published, except for `unused` and the backups that `patch` leaves.
    complete: ['cpp', 'lib', 'src', 'android/src', 'android/vendor', 'ios/src', 'ios/modules', 'ios/vendor'],
    unused: [/^android\/vendor\/patched\/nitro-core\/native\/apple\//, /_win\.cpp$/, /JSIDynamic\.(cpp|h)$/, /jsilib-windows\.cpp$/],
  },
  'lynx-nitro-view': {
    files: [...NATIVE_FILES, /^android\/include\//, /^ios\/include\//],
    required: [...NATIVE_REQUIRED, 'LynxNitroView.podspec'],
    complete: ['cpp', 'android/src', 'android/include', 'ios/src', 'ios/include'],
    unused: [],
  },
};

const listFiles = (directory) => existsSync(directory)
  ? readdirSync(directory, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile()).map((entry) => join(entry.parentPath, entry.name))
  : [];

const strings = (value) => typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : [];

/** Returns what is wrong with a package, given its manifest in the tarball, the packed files and the files on disk. */
export function findProblems({ manifest, packed, onDisk, version }) {
  const problems = [];
  const rules = PACKAGES[manifest.name];
  if (!rules) return [`${manifest.name} has no entry in PACKAGES`];
  const has = new Set(packed);
  for (const file of packed) {
    if (!rules.files.some((rule) => rule.test(file))) problems.push(`${file} should not be published`);
    if (/(^|\/)\.[^/]+$|(^|\/)(build|\.cxx|node_modules|Pods)\//.test(file)) problems.push(`${file} is not part of the package`);
  }
  for (const file of rules.required) if (!has.has(file)) problems.push(`${file} is missing`);
  for (const file of onDisk) {
    const expected = rules.complete.some((directory) => file.startsWith(`${directory}/`)) && !/(^|\/)\.[^/]+$|\.orig$/.test(file);
    if (expected && !rules.unused.some((rule) => rule.test(file)) && !has.has(file)) problems.push(`${file} is on disk but not in the tarball`);
  }
  for (const target of strings(manifest.exports)) if (!has.has(target.replace('./', ''))) problems.push(`exports points to ${target}, which is missing`);

  if (manifest.private) problems.push('the package is private');
  if (manifest.version !== version) problems.push(`the version is ${manifest.version}, but lynx-nitro-modules is ${version}`);
  for (const field of ['description', 'license', 'homepage', 'bugs']) if (!manifest[field]) problems.push(`package.json has no ${field}`);
  // npm refuses provenance when this is not the repository that publishes.
  if (manifest.repository?.url !== 'git+https://github.com/l2hyunwoo/lynx-nitro-modules.git') problems.push('repository.url is wrong');
  for (const [name, range] of Object.entries({ ...manifest.dependencies, ...manifest.peerDependencies })) {
    if (/^(workspace|file|link|git|https?):/.test(range)) problems.push(`the dependency ${name}@${range} does not work outside this repository`);
    if (name === 'nitro-core' && !/^\d/.test(range)) problems.push(`nitro-core must be pinned to one version, not ${range}`);
    if (name in PACKAGES && range !== version) problems.push(`${name} must be ${version}, not ${range}`);
  }
  return problems;
}

function pack(name, out) {
  const directory = join(root, 'packages', name);
  // The output of prepack goes to stdout too, before the JSON.
  const stdout = execFileSync('npm', ['pack', '--json', '--pack-destination', out], { cwd: directory, encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'inherit'] });
  const result = JSON.parse(stdout.slice(stdout.search(/^[[{]\s*$/m)));
  const [{ filename, size }] = Array.isArray(result) ? result : Object.values(result);
  const tarball = join(out, filename);
  const read = (...args) => execFileSync('tar', args, { encoding: 'utf8', maxBuffer: 1 << 26 });
  return {
    tarball,
    size,
    manifest: JSON.parse(read('-xzOf', tarball, 'package/package.json')),
    packed: read('-tzf', tarball).trim().split('\n').map((file) => file.replace('package/', '')),
    onDisk: listFiles(directory).map((file) => file.slice(directory.length + 1)),
  };
}

export function packAll(out) {
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const { version } = JSON.parse(readFileSync(join(root, 'packages/lynx-nitro-modules/package.json'), 'utf8'));
  return readdirSync(join(root, 'packages')).map((name) => {
    const result = pack(name, out);
    return { name, version, ...result, problems: findProblems({ ...result, version }) };
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { values } = parseArgs({ options: { out: { type: 'string', default: join(root, 'build/packages') } } });
  for (const { name, version, tarball, size, packed, problems } of packAll(resolve(values.out))) {
    console.log(`${name}@${version}: ${packed.length} files, ${Math.round(size / 1000)} kB, ${tarball}`);
    for (const problem of problems) console.error(`  ${problem}`);
    if (problems.length > 0) process.exitCode = 1;
  }
}
