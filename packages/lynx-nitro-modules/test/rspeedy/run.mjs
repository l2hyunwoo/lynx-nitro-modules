// Runs the tests in this folder with the real native Nitro runtime (the desktop addon) for the background scripts.
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { buildDesktop } from '../../../../tests/desktop/scripts/build.mjs'

const tests = ['bundle.test.mjs', 'rn-modules.test.mjs', 'view.test.mjs'].map((name) => fileURLToPath(new URL(name, import.meta.url)))

const { status } = spawnSync(process.execPath, ['--test', ...tests], {
  stdio: 'inherit',
  env: { ...process.env, LNM_ADDON: buildDesktop() },
})
process.exit(status ?? 1)
