// Runs one thread's script of a Lynx bundle in Node and prints what the app passes to `report` as the last line.
// Usage: node [--require <setup file>] run-bundle.cjs <background|mainThread> <file>
// With LNM_ADDON set, the background has the real native Nitro.
const { readFileSync } = require('node:fs')

const [thread, file] = process.argv.slice(2)
// The main-thread script defines a global function named `process`.
const node = process
const reports = []
globalThis.report = (value) => reports.push(value)

// ReactLynx talks to the Lynx engine while it starts. Nothing here is rendered, so any answer will do.
function anything(known = {}) {
  return new Proxy(function () {}, {
    get: (_, key) => (key in known ? known[key] : key === 'then' || typeof key === 'symbol' ? undefined : anything()),
    has: (_, key) => key in known,
    apply: () => anything(),
  })
}

let addon
if (thread === 'background') {
  if (process.env.LNM_ADDON) addon = require(process.env.LNM_ADDON)
  const errors = []
  const lynx = anything({
    Promise,
    fetch,
    performance: {},
    __initData: {},
    __globalProps: {},
    targetSdkVersion: '3.2',
    requestAnimationFrame: (callback) => setTimeout(callback, 0),
    reportError: (error) => errors.push(error),
  })
  const modules = {}
  const tt = anything({
    define: (name, factory) => (modules[name] = factory),
    require: (name) => {
      const module = { exports: {} }
      const timers = { setTimeout, clearTimeout, setInterval, clearInterval }
      const known = { module, exports: module.exports, tt, lynx, console, NativeModules: anything(), ...timers }
      const names = /\(([^)]*)\)/.exec(modules[name].toString())[1].split(',').map((parameter) => parameter.trim())
      modules[name](...names.map((parameter) => known[parameter]))
      return module.exports
    },
  })
  globalThis.tt = tt
  node.on('exit', () => {
    for (const error of errors) console.error(error)
    if (errors.length) node.exitCode = 1
  })
} else {
  globalThis.lynx = anything({ performance: {}, SystemInfo: {} })
  globalThis.SystemInfo = {}
}

;(0, eval)(readFileSync(file, 'utf8'))

setTimeout(() => {
  console.log(JSON.stringify(reports))
  if (thread === 'mainThread' && globalThis.NitroModulesProxy !== undefined) throw new Error('the bundle defined NitroModulesProxy')
  addon?.detach('task')
  // The development client keeps timers running.
  setTimeout(() => node.exit(), 50)
}, 500)
