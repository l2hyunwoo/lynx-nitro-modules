// Compares upstream case results with known-failures.json, so that every difference fails the suite.
// "fails" entries must fail and "flaky" entries may fail, both only with the listed error.
const KINDS = ['fails', 'flaky'];

function judgeCases(results, known) {
  const problems = [];
  for (const [id, entry] of Object.entries(known)) {
    if (!KINDS.includes(entry.kind) || !entry.error || !entry.reason) {
      problems.push(`invalid known failure (needs kind, error and reason): ${id}`);
    }
    const status = results[id]?.status;
    if (status !== 'passed' && status !== 'failed') problems.push(`known failure did not run: ${id}`);
    else if (status === 'passed' && entry.kind === 'fails') problems.push(`known failure passes now, remove it from the list: ${id}`);
  }
  for (const [id, result] of Object.entries(results)) {
    if (result.status !== 'failed') continue;
    const entry = Object.hasOwn(known, id) ? known[id] : null;
    if (!entry) problems.push(`unexpected failure: ${id}: ${result.error}`);
    else if (entry.error && !result.error.includes(entry.error)) problems.push(`known failure has a different error: ${id}: ${result.error}`);
  }
  return problems;
}

module.exports = { judgeCases };
