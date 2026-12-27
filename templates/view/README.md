# Nitro view template for Lynx

Copy this folder to start a Nitro module with a native view. It has one view:

| View | Spec | Implementation |
|---|---|---|
| `Badge` | `src/specs/Badge.nitro.ts` | Swift: `apple/HybridBadge.swift` |

```tsx
import { BadgeComponent, type BadgeRef } from 'lynx-nitro-example-view'

<BadgeComponent
  style={{ width: '200px', height: '48px' }}
  label="Likes"
  onPress={(count) => console.log(count)}
  hybridRef={(badge) => { ref.current = badge }}
/>
```

`hybridRef` gives the native object, so you can call `ref.current.reset()`.

## Install it in an app

The app itself must depend on `lynx-nitro-modules`, `lynx-nitro-view` and the module. Lynx links only packages directly in the `node_modules` of the app or of a parent folder, and a package manager can put indirect dependencies elsewhere. So the module has the first two in `peerDependencies`, and its users install them:

```json
"dependencies": {
  "lynx-nitro-modules": "*",
  "lynx-nitro-view": "*",
  "lynx-nitro-example-view": "*"
}
```

An app with `lynx-nitro-view` cannot also contain React Native. Both define the same native classes.

## Rename it

1. In `package.json`, change `name`.
2. In `nitro.json`, change `cxxNamespace`, `apple.moduleName`, `android.namespace` and `android.cxxLibName`.
3. Use the new names in `apple/`, `lynx.lib.json` and the podspec. The podspec and its file have the name `apple.moduleName`.

## Write a view

Extend `HybridView` from `lynx-nitro-modules/view` in the `.nitro.ts` file, then run Nitrogen:

```sh
bun run specs
```

- Props are set on the main thread, between `beforeUpdate()` and `afterUpdate()`.
- Methods run on the JavaScript thread. Move to the main thread before you touch the view.
- `onDropView()` runs when the view stops showing its component: the component was unmounted, or a list uses its element for another row. A row that scrolls back gets a new or recycled view, and `hybridRef` runs again.
- Implement `RecyclableView` to use a view again for another component, for example in a list. Reset the view in `prepareForRecycle()`.

The generated declarations import types from `react-native`. `tsconfig.json` points that name at the types in `lynx-nitro-modules`. An app without React Native needs the same `paths` entry.
