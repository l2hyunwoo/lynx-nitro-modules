// A JavaScript stand-in for the native side of react-native-nitro-sqlite.
const { version } = require('nitro-core/package.json')

class HybridObject {}
class PlatformContext extends HybridObject {
  static databaseDirectory = '/databases'
}
class NitroSQLite extends HybridObject {
  constructor(databaseDirectory) {
    super()
    this.databaseDirectory = databaseDirectory
  }
}
const classes = { HybridObject, 'rnnitrosqlite.NitroSQLite': NitroSQLite, 'rnnitrosqlite.PlatformContext': PlatformContext }
globalThis.NitroModulesProxy = { version, getHybridClass: (name) => classes[name] }

globalThis.useModule = ({ NitroSQLite: module }) => ({
  isNativeClass: module.native instanceof NitroSQLite,
  databaseDirectory: module.native.databaseDirectory,
})
