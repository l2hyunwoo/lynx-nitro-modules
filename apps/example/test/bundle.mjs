// Builds the example app and returns the path of its background script.
import { execFileSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const app = fileURLToPath(new URL('../', import.meta.url))

export function buildBundle() {
  // In debug mode rspeedy also writes the script of each thread.
  execFileSync('bun', ['run', 'build'], { cwd: app, stdio: 'inherit', env: { ...process.env, DEBUG: 'rspeedy' } })
  const dir = join(app, 'dist/.lynx/main')
  return join(dir, readdirSync(dir).find((file) => /^background.*\.js$/.test(file)))
}
