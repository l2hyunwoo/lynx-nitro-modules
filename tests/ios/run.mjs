// Prepares and runs the iOS tests on a simulator.
// Usage: node tests/ios/run.mjs --device <name or UDID> [--suite probe|static|dynamic|example]... [--configuration Debug|Release] [--no-adapter]
// --no-adapter is the probe's negative control; it runs only the probe.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { ts } from 'ts-morph';
import { updatePatchedSources, updateTree } from '../../scripts/patches.mjs';

const root = new URL('../../', import.meta.url).pathname;
const { values } = parseArgs({
  options: {
    'no-adapter': { type: 'boolean' },
    configuration: { type: 'string', default: 'Debug' },
    device: { type: 'string' },
    suite: { type: 'string', multiple: true },
  },
});
if (!values.device) throw new Error('pass a simulator: --device <name or UDID>; `xcrun simctl list devices available` lists them');
const SUITES = ['probe', 'static', 'dynamic', 'example'];
const suites = values['no-adapter'] ? ['probe'] : (values.suite ?? SUITES);
for (const suite of suites) if (!SUITES.includes(suite)) throw new Error(`unknown suite ${suite}; use ${SUITES.join(', ')}`);

// xcodebuild matches a name only on the newest OS, so the simulator is passed by id.
const simulators = JSON.parse(execFileSync('xcrun', ['simctl', 'list', 'devices', 'available', '-j'], { encoding: 'utf8' })).devices;
const device = Object.values(simulators).flat().find(({ name, udid }) => name === values.device || udid === values.device);
if (!device) throw new Error(`no simulator ${values.device}`);

const run = (cwd, cmd, args, env = {}) => execFileSync(cmd, args, { cwd, stdio: 'inherit', env: { ...process.env, ...env } });
const test = (cwd, project, name, args = [], env = {}) => {
  const result = join(root, 'build/ios', `result-${name}-${Date.now()}.xcresult`);
  let passed = true;
  try {
    run(cwd, 'xcodebuild', ['test', '-quiet', '-jobs', '6', '-workspace', `${project}.xcworkspace`, '-scheme', project, '-configuration', values.configuration,
      '-destination', `platform=iOS Simulator,id=${device.udid}`, '-resultBundlePath', result, ...args], env);
  } catch {
    passed = false;
  }
  console.log(`${name}: ${passed ? 'passed' : 'FAILED'} ${result}`);
  run(root, 'python3', ['tests/ios/xcresult-summary.py', result]);
  return passed;
};

function probe() {
  const dir = join(root, 'tests/ios');
  updatePatchedSources(join(root, 'build/ios/src'));
  run(dir, 'xcodegen', ['generate', '--quiet']);
  run(dir, 'pod', ['install', '--silent']);
  // TEST_RUNNER_ variables reach the test process without the prefix.
  return test(dir, 'LynxNitroProbe', values['no-adapter'] ? 'no-adapter' : 'adapter', [], values['no-adapter'] ? { TEST_RUNNER_LNM_JSC_ADAPTER: '0' } : {});
}

// Installs Nitro's test modules as an app would have them: the upstream copy with an iOS implementation and a podspec.
function installTestModules(nodeModules) {
  for (const name of ['nitro-test', 'nitro-test-external']) {
    const fresh = mkdtempSync(join(tmpdir(), 'lnm-module-'));
    cpSync(join(root, 'tests/upstream', name), fresh, { recursive: true });
    cpSync(join(root, 'tests/ios/fixtures', name), fresh, { recursive: true });
    updateTree(fresh, join(nodeModules, name));
    rmSync(fresh, { recursive: true });
  }
  run(root, 'bun', ['run', '--cwd', 'tests/views', '--silent', 'build']);
  const views = mkdtempSync(join(tmpdir(), 'lnm-module-'));
  for (const path of ['nitro.json', 'package.json', 'nitrogen/generated']) cpSync(join(root, 'tests/views', path), join(views, path), { recursive: true });
  cpSync(join(root, 'tests/ios/fixtures/nitro-view-test'), views, { recursive: true });
  updateTree(views, join(nodeModules, 'nitro-view-test'));
  rmSync(views, { recursive: true });
}

// Lynx's CocoaPods plugin for library autolinking, without installing it for the user.
function lynxLibraryPlugin() {
  const version = '4.3.0';
  const gems = join(root, 'build/ios/gems');
  const plugin = join(gems, `gems/cocoapods-lynx-library-${version}`);
  if (!existsSync(plugin)) run(root, 'gem', ['install', '--no-document', '--ignore-dependencies', '--install-dir', gems, 'cocoapods-lynx-library', '-v', version]);
  return plugin;
}

// The scripts of the tests, bundled as an app's bundler does. PrimJS's QuickJS cannot parse logical assignment and
// class static blocks, so upstream's bundle is compiled to an older syntax.
function bundleScripts() {
  run(root, 'bun', ['run', '--silent', 'build:js']);
  run(root, 'bun', ['build', 'tests/ios/integration/js/e2e.js', '--format=iife', '--outfile=build/ios/e2e.js']);
  const { outputText } = ts.transpileModule(readFileSync(join(root, 'tests/upstream/test-runner/build/runtime-tests.js'), 'utf8'), {
    fileName: 'runtime-tests.js',
    compilerOptions: { target: ts.ScriptTarget.ES2019, module: ts.ModuleKind.None, allowJs: true, alwaysStrict: false },
  });
  writeFileSync(join(root, 'build/ios/runtime-tests.js'), outputText);
}

// The pods in an app that links them as `linkage`. Each linkage keeps its own project, so builds stay incremental.
function integration(linkage) {
  const source = join(root, 'tests/ios/integration');
  const dir = join(root, 'build/ios', linkage);
  mkdirSync(dir, { recursive: true });
  run(root, 'node', ['packages/lynx-nitro-modules/ios/stage-sources.mjs']);
  // Autolinking also finds templates/module, through the node_modules of this repository.
  run(root, 'bun', ['run', '--silent', 'specs:template']);
  bundleScripts();
  run(source, 'xcodegen', ['generate', '--quiet', '--spec', 'project.yml', '--project', dir]);
  installTestModules(join(dir, 'node_modules'));
  const podfile = join(source, 'Podfile');
  writeFileSync(join(dir, 'Podfile'), `ENV['LNM_LINKAGE'] = '${linkage}'\nENV['LNM_PACKAGE'] = '${join(root, 'packages/lynx-nitro-modules')}'\nENV['LNM_LYNX_LIBRARY'] = '${lynxLibraryPlugin()}'\ninstance_eval(File.read('${podfile}'), '${podfile}')\n`);
  run(dir, 'pod', ['install', '--silent']);
  return test(dir, 'Integration', linkage, ['-derivedDataPath', join(dir, 'derived')]);
}

// The example app with the module of templates/module, installed as its README says.
function example() {
  const dir = join(root, 'apps/example/ios');
  run(root, 'node', ['packages/lynx-nitro-modules/ios/stage-sources.mjs']);
  run(root, 'bun', ['run', '--silent', 'build:example']);
  run(dir, 'xcodegen', ['generate', '--quiet']);
  lynxLibraryPlugin();
  const gemPath = execFileSync('gem', ['env', 'gempath'], { encoding: 'utf8' }).trim();
  run(dir, 'pod', ['install', '--silent'], { GEM_PATH: `${gemPath}:${join(root, 'build/ios/gems')}` });
  // The test uses `@testable import`, which a release build does not allow by default.
  return test(dir, 'Example', 'example', ['-derivedDataPath', join(root, 'build/ios/example'), 'ENABLE_TESTABILITY=YES']);
}

const failed = suites.filter((suite) => !({ probe, example }[suite]?.() ?? integration(suite)));
if (failed.length > 0) {
  console.error(`failed: ${failed.join(', ')}`);
  process.exitCode = 1;
}
