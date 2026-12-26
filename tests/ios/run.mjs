// Prepares and runs the iOS tests on a simulator.
// Usage: node tests/ios/run.mjs [--suite probe|static|dynamic]... [--no-adapter] [--device "iPhone 17 Pro"]
// --no-adapter is the probe's negative control; it runs only the probe.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { updatePatchedSources } from '../../scripts/patches.mjs';

const root = new URL('../../', import.meta.url).pathname;
const { values } = parseArgs({
  options: {
    'no-adapter': { type: 'boolean' },
    device: { type: 'string', default: 'iPhone 17 Pro' },
    suite: { type: 'string', multiple: true },
  },
});
const SUITES = ['probe', 'static', 'dynamic'];
const suites = values['no-adapter'] ? ['probe'] : (values.suite ?? SUITES);
for (const suite of suites) if (!SUITES.includes(suite)) throw new Error(`unknown suite ${suite}; use ${SUITES.join(', ')}`);

// xcodebuild matches a name only on the newest OS, so the simulator is passed by id.
const simulators = JSON.parse(execFileSync('xcrun', ['simctl', 'list', 'devices', 'available', '-j'], { encoding: 'utf8' })).devices;
const device = Object.values(simulators).flat().find(({ name }) => name === values.device);
if (!device) throw new Error(`no simulator named ${values.device}`);

const run = (cwd, cmd, args, env = {}) => execFileSync(cmd, args, { cwd, stdio: 'inherit', env: { ...process.env, ...env } });
const test = (cwd, project, name, args = [], env = {}) => {
  const result = join(root, 'build/ios', `result-${name}-${Date.now()}.xcresult`);
  let passed = true;
  try {
    run(cwd, 'xcodebuild', ['test', '-quiet', '-jobs', '6', '-workspace', `${project}.xcworkspace`, '-scheme', project,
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

// The pods in an app that links them as `linkage`. Each linkage keeps its own project, so builds stay incremental.
function integration(linkage) {
  const source = join(root, 'tests/ios/integration');
  const dir = join(root, 'build/ios', linkage);
  mkdirSync(dir, { recursive: true });
  run(root, 'node', ['packages/lynx-nitro-modules/ios/stage-sources.mjs']);
  run(source, 'xcodegen', ['generate', '--quiet', '--spec', 'project.yml', '--project', dir]);
  const podfile = join(source, 'Podfile');
  writeFileSync(join(dir, 'Podfile'), `ENV['LNM_LINKAGE'] = '${linkage}'\nENV['LNM_ROOT'] = '${root}'\ninstance_eval(File.read('${podfile}'), '${podfile}')\n`);
  run(dir, 'pod', ['install', '--silent']);
  return test(dir, 'Integration', linkage, ['-derivedDataPath', join(dir, 'derived')]);
}

const failed = suites.filter((suite) => !(suite === 'probe' ? probe() : integration(suite)));
if (failed.length > 0) {
  console.error(`failed: ${failed.join(', ')}`);
  process.exitCode = 1;
}
