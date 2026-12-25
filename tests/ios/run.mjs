// Prepares and runs the iOS probe on a simulator. Usage: node tests/ios/run.mjs [--no-adapter] [--device "iPhone 17 Pro"]
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { updatePatchedSources } from '../../scripts/patches.mjs';

const root = new URL('../../', import.meta.url).pathname;
const probe = join(root, 'tests/ios');
const { values } = parseArgs({ options: { 'no-adapter': { type: 'boolean' }, device: { type: 'string', default: 'iPhone 17 Pro' } } });
const run = (cmd, args, env = {}) => execFileSync(cmd, args, { cwd: probe, stdio: 'inherit', env: { ...process.env, ...env } });

updatePatchedSources(join(root, 'build/ios/src'));
run('xcodegen', ['generate', '--quiet']);
run('pod', ['install', '--silent']);
const result = join(root, 'build/ios', `result-${values['no-adapter'] ? 'no-adapter' : 'adapter'}-${Date.now()}.xcresult`);
// TEST_RUNNER_ variables reach the test process without the prefix.
run('xcodebuild', ['test', '-quiet', '-workspace', 'LynxNitroProbe.xcworkspace', '-scheme', 'LynxNitroProbe',
  '-destination', `platform=iOS Simulator,name=${values.device}`, '-resultBundlePath', result],
  values['no-adapter'] ? { TEST_RUNNER_LNM_JSC_ADAPTER: '0' } : {});
console.log(result);
