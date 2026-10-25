// Spec A21: host-run JS detaches through a HybridObject method; release waits for the next JS-thread turn.
if (require('node:worker_threads').isMainThread) require('./teardown-cases.cjs').runSuite('reentrant-host', ['host']);
else require('./teardown-cases.cjs');
