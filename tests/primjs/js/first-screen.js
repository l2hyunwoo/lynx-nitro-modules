// Tells ReactLynx that the main thread rendered an empty page, which makes it send its tree and run effects.
tt.OnLifecycleEvent(['rLynxFirstScreen', { root: JSON.stringify({ id: -1, type: 'root', children: [] }), firstScreenEventIdSwap: {} }])
