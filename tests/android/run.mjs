// Prepares and runs the Android probe on a connected device or emulator. Usage: node tests/android/run.mjs [--build-only]
// Set ANDROID_SERIAL when more than one device is connected.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { updatePatchedSources } from '../../scripts/patches.mjs';

const root = new URL('../../', import.meta.url).pathname;
const { values } = parseArgs({ options: { 'build-only': { type: 'boolean' } } });

updatePatchedSources(join(root, 'build/android/src'));
execFileSync('./gradlew', [values['build-only'] ? ':app:assembleDebugAndroidTest' : ':app:connectedDebugAndroidTest', ...(values['build-only'] ? [':app:assembleDebug'] : [])],
  { cwd: join(root, 'tests/android'), stdio: 'inherit' });
