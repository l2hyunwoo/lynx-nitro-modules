---
name: lynx-nitro-modules
description: Set up Nitro Modules in a ReactLynx app, check a Nitro 1 module for compatibility, or diagnose "Nitro is not installed" on Android and iOS.
license: MIT
---

# Nitro Modules in a Lynx app

## When to use it

Use this guide for the installed package and a native module that supports Lynx.
Check `package.json` for the exact version of `nitro-core`. Keep the native build and JavaScript dependency on that version.

## When to use something else

This package runs Nitro in the Lynx background runtime. It does not install Nitro for Main Thread Scripts (MTS).
For a browser or Node test, mock the native module. Importing the package and looking up a class can succeed without native code.

## Set up

1. Start from a trusted package archive if you are testing a release candidate. Check the installed version before following release instructions.
2. Add the plugin to the app's `lynx.config.ts`. Keep the app's existing entry and ReactLynx plugin.

   ```ts
   import { defineConfig } from '@lynx-js/rspeedy'
   import { pluginReactLynx } from '@lynx-js/react-rsbuild-plugin'
   import { pluginLynxNitro } from 'lynx-nitro-modules/rspeedy'

   export default defineConfig({
     source: { entry: { main: './src/index.tsx' } },
     plugins: [pluginReactLynx(), pluginLynxNitro()],
   })
   ```

3. Link the native library and your module in each host. This package's `lynx.lib.json` declares iOS only. Do not assume Android autolinking.
4. On Android, call `LynxNitro.install(view)` once before the first template load. For a standalone runtime, call `LynxNitro.install(runtime)` before the first `evaluateJavaScript`. If a view uses that runtime and loads multiple templates, install on the view too.
5. On iOS, ensure `LynxNitro.setup()` runs at startup before Lynx creates a runtime. Call `LynxNitro.install(on: runtime)` immediately after creating each background runtime, before evaluating scripts or building the view. Give the view that runtime. For the next page, create a new runtime and a new view.
6. Rebuild the hosts. Call the module in a background event handler or an effect. Keep native calls out of rendering and module initialization.

## Common mistakes

- **The import works but a call fails.** Check the runtime that loaded the bundle. If the module loaded before native installation, restart with the order above. Android group preload scripts cannot use Nitro.
- **The bundler reports a React Native import.** The plugin redirects Nitro imports. It does not supply React Native APIs. Choose a Lynx-compatible module or provide a tested replacement for the required APIs.
- **The module calls `NitroModules.createHybridObject`.** Use a module built for Nitro 1. Its generated bindings replace the old factory call.

## Check the app

Run `npx rspeedy build` in the configured app. Then exercise a real module operation in the background runtime on each target. Repeat on the second page to catch installation errors. For a host-free check, see the example in `llms.txt` at the package root.
