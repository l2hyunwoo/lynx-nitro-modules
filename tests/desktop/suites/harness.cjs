// Shared helpers for desktop suites: run checks, then write the report the supervisor hashes.
const fs = require('node:fs');

const addon = require(process.env.LNM_ADDON);
const failures = [];

function check(name, fn) {
  try {
    fn();
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
  }
}

async function checkAsync(name, fn) {
  try {
    await fn();
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
  }
}

// Writes the report. Suites then detach (if they still own a live host) so the process can exit.
function finish(extra = {}) {
  const report = { build_probe: addon.buildProbe, passed: failures.length === 0, failures, ...extra };
  fs.writeFileSync(process.env.LNM_REPORT, JSON.stringify(report, null, 2) + '\n');
}

module.exports = { addon, check, checkAsync, failures, finish };
