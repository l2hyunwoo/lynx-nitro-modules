# lynx-nitro-view

Shows views written with [Nitro](https://nitro.margelo.com)'s `HybridView` on [Lynx](https://lynxjs.org). It supports iOS.

Add it to the dependencies of an app that uses a Nitro module with views, next to `lynx-nitro-modules` and in the same version. Lynx links every package with a `lynx.lib.json` that it finds directly in the `node_modules` of the app or of a parent folder. A package that only another package depends on is often not there.

The reverse can also happen: in a monorepo that hoists dependencies to its root, Lynx links this package into every app of the monorepo. Turn hoisting off for `lynx-nitro-view` and the view modules if one of the apps must not contain them.

An app that contains this package cannot also contain React Native. The view code that Nitrogen generates uses the class names of React Native, so this package defines some of them, such as `RCTViewComponentView`.
