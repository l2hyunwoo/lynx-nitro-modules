import { pluginReactLynx } from '@lynx-js/react-rsbuild-plugin'
import { defineConfig } from '@lynx-js/rspeedy'
import { pluginLynxNitro } from 'lynx-nitro-modules/rspeedy'

export default defineConfig({
  source: { entry: { views: './app/index.tsx' } },
  plugins: [pluginReactLynx(), pluginLynxNitro()],
})
