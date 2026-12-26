# Example app

A ReactLynx app that calls the module in [`templates/module`](../../templates/module): a synchronous call, a promise, a callback and an error.

From the repository root:

```sh
bun run build:example   # writes apps/example/dist/main.lynx.bundle
bun run test:example    # runs the bundle in Node with the module's C++ code
```
