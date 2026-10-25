// M0 R5 (RR3): the table node-api-jsi uses must be the one of the env being called. LNM_WRONG_CURRENT=1 injects the
// other table as current during the callback; that configuration must fail.
const assert = require('node:assert/strict');
const { addon, check, finish } = require('./harness.cjs');

const wrong = process.env.LNM_WRONG_CURRENT === '1';
const r = addon.apiSelection(wrong);
check('first unresolved call uses table A', () => assert.equal(r.firstCall, 'A'));
check('A -> B -> A scopes select B, then A again', () => assert.equal(r.nested, 'BA'));
check('host-function callback of the A runtime uses table A', () => {
  assert.ok(r.callback.length > 0);
  assert.match(r.callback, /^A+$/);
});
finish({ suite: 'api-selection', observed: { ...r, wrongCurrent: wrong } });
addon.detach('task');
