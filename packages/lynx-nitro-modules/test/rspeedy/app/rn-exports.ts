import * as lynx from 'lynx-nitro-modules'
import * as replacement from 'react-native-nitro-modules'

declare const report: (value: unknown) => void

report({ lynx: Object.keys(lynx), replacement: Object.keys(replacement) })
