// Spec A15: detach phases by start site (other thread, JS-thread lifecycle point, inside a JS task).
if (require('node:worker_threads').isMainThread) require('./teardown-cases.cjs').runSuite('teardown-sync', ['other-thread', 'lifecycle', 'reentrant']);
else require('./teardown-cases.cjs');
