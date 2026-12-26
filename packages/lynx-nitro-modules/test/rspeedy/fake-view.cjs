// A JavaScript stand-in for the native side of lynx-nitro-view. Prints what a view's component does with it.
// With LNM_NO_VIEW set, the app has Nitro but not lynx-nitro-view.
const { version } = require('nitro-core/package.json')

const print = (...values) => console.log(`view ${JSON.stringify(values)}`)

class HybridObject {}
class ViewState extends HybridObject {
  versions = 0
  constructor(name) {
    super()
    print('create', name)
  }
  setProps(props) {
    print('setProps', Object.entries(props).map(([name, value]) => [name, typeof value === 'function' ? 'function' : value]))
    return `1:${++this.versions}`
  }
  dispose() {
    print('dispose')
  }
}
const classes = { HybridObject, ...(process.env.LNM_NO_VIEW ? {} : { LynxNitroViewState: ViewState }) }
globalThis.NitroModulesProxy = { version, getHybridClass: (name) => classes[name], hasHybridClass: (name) => name in classes }

globalThis.onPatch = ({ data }) => {
  const values = JSON.stringify(JSON.parse(data)).match(/"nitro-props":"[^"]*"/g) ?? []
  for (const value of values) print('element', JSON.parse(`{${value}}`)['nitro-props'])
}
