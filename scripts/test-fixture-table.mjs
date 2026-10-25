// M0 A2: the fixture table marks platform-only cases, and the M0 check uses it to skip only on desktop.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDesktop } from './build-desktop.mjs';
import { buildTable } from './fixture-table.mjs';
import { supervise } from './supervisor.mjs';

const root = new URL('..', import.meta.url).pathname;
const { table, reasons, unmapped } = buildTable();
const ids = Object.keys(table);
const row = (id) => {
  assert.ok(id in table, `missing case: ${id}`);
  return table[id];
};
const PLATFORM_ONLY = { desktop: false, android: true, ios: true };
const ALL = { desktop: true, android: true, ios: true };

assert.deepEqual(unmapped, [], 'every manifest case is analysed');

// Cases bound to TestObjectSwiftKotlin only.
const swiftKotlin = ids.filter((id) => id.split(' / ').includes('TestObjectSwiftKotlin'));
assert.ok(swiftKotlin.length > 600);
for (const id of swiftKotlin) assert.deepEqual(row(id), PLATFORM_ONLY, id);

// Patterns the spec names (M0 A2): a computed opposite implementation, global platform fixtures, the default factory.
const cases = {
  'values.Variant edge cases / TestObjectCpp / getVariantHybrid(...) throws for the other TestObject implementation': PLATFORM_ONLY, // values.test.ts:1348-1354
  'values.Variants / TestObjectCpp / passAllEmptyObjectVariant(...) bounces a Base': PLATFORM_ONLY, // BASE, values.test.ts:29
  'collections.Arrays of complex types / TestObjectCpp / bounceHybridObjects(...) returns the same HybridObjects in order': PLATFORM_ONLY, // HybridChild, testObjects.ts:12
  'interop.SomeExternalObject / getValue() returns "Hello world!"': PLATFORM_ONLY, // HybridSomeExternalObject, testObjects.ts:13
  'objects.Inheritance / TestObjectCpp / createBase() returns a Base': PLATFORM_ONLY, // HybridTestObjectCpp default factory
  // C++ fixtures only.
  'array-buffers.ArrayBuffers / TestObjectCpp / setAllValuesTo(...) fills every byte': ALL,
  'values.Basic functions / TestObjectCpp / addNumbers(5, 13) returns 18': ALL,
  'runtime.microtasksDrainInOrder': ALL,
};
for (const [id, expected] of Object.entries(cases)) {
  assert.deepEqual(row(id), expected, `${id}: ${reasons[id] ?? 'no platform use'}`);
}
// No C++-only case is marked platform-only without a recorded reason.
for (const id of ids) if (!table[id].desktop) assert.ok(reasons[id], id);

// The M0 minimal check with this table: desktop skips are exactly the desktop:false rows.
const addon = buildDesktop({ build: 'debug' });
const run = async (name, tableData) => {
  const tablePath = join(root, 'build', `fixture-table-${name}.json`);
  writeFileSync(tablePath, JSON.stringify({ table: tableData }));
  const dir = join(root, 'build/runs', `fixture-table-${name}-${Date.now()}`);
  const result = await supervise({ build: 'debug', selection: 'upstream-load', deadline_s: 900, command: process.execPath, args: ['--expose-gc', join(root, 'hosts/desktop/test/upstream-load.cjs')], env: { LNM_ADDON: addon, LNM_FIXTURE_TABLE: tablePath }, dir });
  return { ...result, report: JSON.parse(readFileSync(join(dir, 'report.json'), 'utf8')) };
};
const real = await run('real', table);
assert.equal(real.passed, true, 'upstream-load passes with the generated table');
assert.equal(real.report.observed.cases.skipped, ids.filter((id) => !table[id].desktop).length);
assert.equal(real.report.observed.cases.stub_failures, 0);

// A desktop:false row wrongly set to true shows up as a stub-exception failure.
const flipped = ids.find((id) => id.includes('/ TestObjectCpp / createBase()'));
const wrong = await run('flipped', { ...table, [flipped]: ALL });
assert.equal(wrong.passed, false);
assert.ok(wrong.report.failed[flipped]?.stub, `${flipped} fails with the stub exception`);

console.log(JSON.stringify({
  cases: ids.length,
  desktop_false: ids.filter((id) => !table[id].desktop).length,
  swift_kotlin_rows: swiftKotlin.length,
  named_patterns: Object.keys(cases).length,
  real: real.report.observed.cases,
  flipped: { id: flipped, stub_failures: wrong.report.observed.cases.stub_failures },
}, null, 2));
