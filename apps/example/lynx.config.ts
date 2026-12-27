import { defineConfig } from '@lynx-js/rspeedy'
import { pluginReactLynx } from '@lynx-js/react-rsbuild-plugin'
import { pluginLynxNitro } from 'lynx-nitro-modules/rspeedy'

export default defineConfig({
  source: { entry: { main: './src/index.tsx', views: './src/views.tsx' } },
  plugins: [pluginReactLynx(), pluginLynxNitro()],
})
