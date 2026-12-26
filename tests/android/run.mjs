// Builds and runs the Android tests on a connected device or emulator. Usage: node tests/android/run.mjs [--build-only]
// Set ANDROID_SERIAL when more than one device is connected.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { updatePatchedSources } from '../../scripts/patches.mjs';
import { checkLibraries } from './check-libraries.mjs';

const root = new URL('../../', import.meta.url).pathname;
const { values } = parseArgs({ options: { 'build-only': { type: 'boolean' } } });
const gradle = (...tasks) => execFileSync('./gradlew', tasks, { cwd: join(root, 'tests/android'), stdio: 'inherit' });

updatePatchedSources(join(root, 'build/android/src'));
gradle(':app:assembleDebug', ':app:assembleDebugAndroidTest', ':host:assembleRelease', ':host:assembleReleaseAndroidTest');
checkLibraries(join(root, 'tests/android/host/build/outputs/apk/release/host-release.apk'));
if (!values['build-only']) gradle(':app:connectedDebugAndroidTest', ':host:connectedReleaseAndroidTest');
