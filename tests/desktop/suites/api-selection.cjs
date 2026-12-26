// The table node-api-jsi uses must be the one of the runtime being called, whichever table is current on the thread.
const assert = require('node:assert/strict');
const { addon, check, finish } = require('./harness.cjs');

const observed = {};
for (const [name, wrongCurrent] of [['own table current', false], ['other table current', true]]) {
  const r = (observed[name] = addon.apiSelection(wrongCurrent));
  check(`${name}: first unresolved call uses table A`, () => assert.equal(r.firstCall, 'A'));
  check(`${name}: A -> B -> A scopes select B, then A again`, () => assert.equal(r.nested, 'BA'));
  check(`${name}: host-function callback of the A runtime uses table A`, () => {
    assert.ok(r.callback.length > 0);
    assert.match(r.callback, /^A+$/);
  });
}
finish({ suite: 'api-selection', observed });
addon.detach('task');
