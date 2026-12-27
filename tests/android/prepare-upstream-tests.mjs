// Writes upstream's test bundle with syntax that PrimJS can parse, as an app's bundler does. PrimJS 4.3 has no logical
// assignment and no class static blocks. Usage: node tests/android/prepare-upstream-tests.mjs <out dir>
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ts } from 'ts-morph';

const source = readFileSync(new URL('../upstream/test-runner/build/runtime-tests.js', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, {
  fileName: 'runtime-tests.js',
  compilerOptions: { target: ts.ScriptTarget.ES2019, module: ts.ModuleKind.None, allowJs: true, alwaysStrict: false },
});
mkdirSync(process.argv[2], { recursive: true });
writeFileSync(join(process.argv[2], 'runtime-tests.js'), outputText);
