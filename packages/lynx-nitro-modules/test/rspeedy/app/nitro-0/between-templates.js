import { NitroModules } from 'react-native-nitro-modules'
const label = (name) => `module ${name}`
const old = NitroModules.createHybridObject('Old')
report(label(old.name), `done`)
