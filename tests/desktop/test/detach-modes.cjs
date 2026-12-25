// Cooperative detach and forced worker termination on the real dispatcher.
if (require('node:worker_threads').isMainThread) require('./teardown-cases.cjs').runSuite('detach-modes', ['other-thread', 'lifecycle', 'reentrant', 'host', 'forced']);
else require('./teardown-cases.cjs');
