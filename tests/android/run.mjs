// Builds and runs the Android tests on one device or emulator, whose serial `adb devices` shows.
// Usage: ANDROID_SERIAL=<serial> node tests/android/run.mjs, or node tests/android/run.mjs --build-only
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { updatePatchedSources } from '../../scripts/patches.mjs';
import { checkLibraries } from './check-libraries.mjs';

const root = new URL('../../', import.meta.url).pathname;
const { values } = parseArgs({ options: { 'build-only': { type: 'boolean' } } });
// Without a serial, Gradle would run the tests on every connected device.
if (!values['build-only'] && !process.env.ANDROID_SERIAL) {
  console.error('Set ANDROID_SERIAL to the device to test on (see `adb devices`), or pass --build-only.');
  process.exit(1);
}
const run = (command, args, cwd = '.') => execFileSync(command, args, { cwd: join(root, cwd), stdio: 'inherit' });
const gradle = (...args) => run('./gradlew', args, 'tests/android');
const example = (...args) => run('./gradlew', args, 'apps/example/android');
// Upstream runs some cases only in debug builds.
const upstreamInDebug = ['-PlynxNitro.testBuildType=debug',
  '-Pandroid.testInstrumentationRunnerArguments.class=io.github.l2hyunwoo.lynx.nitro.host.UpstreamTest'];
const minifiedExample = ['-PlynxNitro.testBuildType=release'];

updatePatchedSources(join(root, 'build/android/src'));
run('bun', ['run', 'build:example']);
gradle(':app:assembleDebug', ':app:assembleDebugAndroidTest', ':host:assembleRelease', ':host:assembleReleaseAndroidTest');
checkLibraries(join(root, 'tests/android/host/build/outputs/apk/release/host-release.apk'));
example(':app:assembleDebug', ':app:assembleDebugAndroidTest');
example(':app:assembleRelease', ':app:assembleReleaseAndroidTest', ...minifiedExample);
if (!values['build-only']) {
  gradle(':app:connectedDebugAndroidTest', ':host:connectedReleaseAndroidTest');
  gradle(':host:connectedDebugAndroidTest', ...upstreamInDebug);
  example(':app:connectedDebugAndroidTest');
  example(':app:connectedReleaseAndroidTest', ...minifiedExample);
}
