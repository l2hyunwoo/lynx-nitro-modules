// Runs bundle.test.mjs with the real native Nitro runtime (the desktop addon) for the background scripts.
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { buildDesktop } from '../../../../tests/desktop/scripts/build.mjs'

const { status } = spawnSync(process.execPath, ['--test', fileURLToPath(new URL('bundle.test.mjs', import.meta.url))], {
  stdio: 'inherit',
  env: { ...process.env, LNM_ADDON: buildDesktop() },
})
process.exit(status ?? 1)
