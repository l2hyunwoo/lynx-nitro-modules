// The Lynx background thread around a rspeedy bundle, for an engine without Node. `run-bundle.cjs` does the same in Node.
// Prints the rows of the example app as JSON, one list of shown texts per node, when every demo has finished.
const DEMOS = 5
const PARAMETERS =
  'require module exports __Card setTimeout setInterval clearInterval clearTimeout NativeModules tt console __Component __ReactLynx nativeAppId __Behavior LynxJSBI lynx'.split(
    ' '
  )
const log = (...values) => print(`log ${values.map((value) => (value && value.stack ? `${value}\n${value.stack}` : String(value))).join(' ')}`)
const console = anything({ log, info: log, warn: log, error: log })

// ReactLynx talks to the Lynx engine while it starts. Nothing here is rendered, so any answer will do.
function anything(known = {}) {
  const target = () => {}
  delete target.name
  delete target.length
  return new Proxy(Object.assign(target, known), {
    get: (_, key) =>
      Object.prototype.hasOwnProperty.call(target, key) ? target[key] : key === 'then' || typeof key === 'symbol' ? undefined : anything(),
    apply: () => anything(),
  })
}

const texts = new Map()
const show = (node, value) => texts.set(node, [...(texts.get(node) || []), value])
// ReactLynx sends its tree as a list of operations: the operation's number, then its arguments.
const OPERATIONS = {
  0: { length: 2 }, // create
  1: { length: 4 }, // insert
  2: { length: 2 }, // remove
  3: { length: 3, run: (node, _index, value) => show(node, value) },
  4: { length: 2, run: (node, values) => show(node, values.find((value) => typeof value === 'string')) },
}
function onPatch(patch) {
  for (let i = 0; i < patch.length; ) {
    const operation = OPERATIONS[patch[i]]
    if (!operation) throw new Error(`unknown operation ${patch[i]} in ${JSON.stringify(patch)}`)
    const args = patch.slice(i + 1, i + 1 + operation.length)
    if (operation.run) operation.run(...args)
    i += 1 + operation.length
  }
  const nodes = [...texts].sort(([a], [b]) => a - b).map(([, values]) => values)
  if (nodes.filter((values) => /^result (done|failed)$/.test(values[values.length - 1])).length < DEMOS) return
  print(`nodes ${JSON.stringify(nodes)}`)
  exit(0)
}

const nativeApp = anything({
  callLepusMethod: (_name, { data }, callback) => {
    for (const { snapshotPatch } of (data && JSON.parse(data).patchList) || []) if (snapshotPatch) onPatch(snapshotPatch)
    if (callback) callback()
  },
})
const lynx = anything({
  Promise,
  performance: {},
  queueMicrotask: (callback) => Promise.resolve().then(callback),
  __initData: {},
  __globalProps: {},
  targetSdkVersion: '3.2',
  SystemInfo: { lynxSdkVersion: '4.3' },
  getApp: () => tt,
  getNativeApp: () => nativeApp,
  requestAnimationFrame: (callback) => setTimeout(callback, 0),
  reportError: (error) => {
    log('reportError', error)
    exit(1)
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
