// Runs one thread's script of a Lynx bundle in Node and prints what the app passes to `report` as the last line.
// Usage: node [--require <setup file>] run-bundle.cjs <background|mainThread> <file>
// With LNM_ADDON set, the background has the real native Nitro. `onPatch` receives what ReactLynx sends to the main thread.
const { readFileSync } = require('node:fs')

const [thread, file] = process.argv.slice(2)
// The main-thread script defines a global function named `process`.
const node = process
// What the wrapper that rspeedy puts around a background script takes, in order.
const PARAMETERS =
  'require module exports __Card setTimeout setInterval clearInterval clearTimeout NativeModules tt console __Component __ReactLynx nativeAppId __Behavior LynxJSBI lynx'.split(
    ' '
  )

const reports = []
globalThis.report = (value) => reports.push(value)

// ReactLynx talks to the Lynx engine while it starts. Nothing here is rendered, so any answer will do.
function anything(known = {}) {
  const target = () => {}
  delete target.name
  delete target.length
  return new Proxy(Object.assign(target, known), {
    get: (_, key) => (Object.hasOwn(target, key) ? target[key] : key === 'then' || typeof key === 'symbol' ? undefined : anything()),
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
    queueMicrotask,
    __initData: {},
    __globalProps: {},
    targetSdkVersion: '3.2',
    SystemInfo: { lynxSdkVersion: '4.3' },
    getApp: () => tt,
    getNativeApp: () => nativeApp,
    requestAnimationFrame: (callback) => setTimeout(callback, 0),
    reportError: (error) => errors.push(error),
  })
  const nativeApp = anything({
    callLepusMethod: (_name, data, callback) => {
      globalThis.onPatch?.(data)
      callback?.()
    },
  })
  const modules = {}
  const tt = anything({
    lynx,
    define: (name, factory) => (modules[name] = factory),
    require: (name) => {
      const module = { exports: {} }
      const timers = { setTimeout, clearTimeout, setInterval, clearInterval }
      const known = { module, exports: module.exports, tt, lynx, console, NativeModules: anything(), ...timers }
      modules[name](...PARAMETERS.map((parameter) => known[parameter]))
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

// Tells ReactLynx that the main thread rendered an empty page, which makes it send its tree and run effects.
if (thread === 'background') {
  const root = JSON.stringify({ id: -1, type: 'root', children: [] })
  globalThis.tt.OnLifecycleEvent(['rLynxFirstScreen', { root, firstScreenEventIdSwap: {} }])
}

setTimeout(() => {
  console.log(JSON.stringify(reports))
  if (thread === 'mainThread' && globalThis.NitroModulesProxy !== undefined) throw new Error('the bundle defined NitroModulesProxy')
  addon?.detach('task')
  // The development client keeps timers running.
  setTimeout(() => node.exit(), 50)
}, Number(node.env.LNM_RUN_MS ?? 500))
