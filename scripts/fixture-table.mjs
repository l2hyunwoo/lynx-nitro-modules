// M0 R2 fixture table: {id: {desktop, android, ios}} for every upstream case, decided before execution.
// A case is desktop:false when it can reach a Swift/Kotlin fixture: through its implementation key, a platform
// class or registry id it references (directly or via module constants and helpers), or a C++ fixture member
// whose signature or body depends on a platform wrapper (including the default factory of M0 R1 (b)).
// Cases this analysis cannot map stay true everywhere, so they cannot be skipped.
// Usage: node scripts/fixture-table.mjs [out.json]
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { Node, Project, SyntaxKind } from 'ts-morph';
import { readStubClasses } from './gen-desktop-stubs.mjs';

const root = new URL('..', import.meta.url).pathname;
const standalone = join(root, 'upstream/tests/standalone');
const PACKAGES = { 'nitro-test': 'nitro-test', 'nitro-test-external': 'nitro-test-external' };

// Platform JS classes per package and their registry ids, from the generated Swift registrations.
function platformClasses() {
  const byPackage = { 'nitro-test': new Set(), 'nitro-test-external': new Set() };
  const ids = new Set();
  for (const c of readStubClasses()) {
    byPackage[c.module.includes('nitro-test-external') ? 'nitro-test-external' : 'nitro-test'].add(c.name);
    ids.add(c.id);
  }
  return { byPackage, ids, wrappers: new Set(readStubClasses().map((c) => `Hybrid${c.name}SpecCxx`)) };
}

// Generated types that hold a platform wrapper, directly or through another such type (structs, variants).
function platformTypes(wrappers) {
  const headers = [];
  for (const module of ['nitro-test', 'nitro-test-external']) {
    const dir = join(standalone, module, 'nitrogen/generated/shared/c++/include');
    for (const file of readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.hpp'))) {
      headers.push([basename(file, '.hpp'), readFileSync(join(dir, file), 'utf8')]);
    }
  }
  const types = new Set(wrappers);
  for (let grew = true; grew; ) {
    grew = false;
    const pattern = new RegExp(`\\b(${[...types].join('|')})\\b`);
    for (const [name, text] of headers) {
      // Spec headers of C++ classes declare methods, not fields; only data types propagate.
      if (!types.has(name) && !/^Hybrid\w+Spec/.test(name) && pattern.test(text)) {
        types.add(name);
        grew = true;
      }
    }
  }
  return types;
}

// JS member names of C++ fixtures that need a platform object on desktop.
export function platformCppMembers(wrappers) {
  const members = new Map();
  const wrapper = new RegExp(`\\b(${[...platformTypes(wrappers)].join('|')})\\b|_nativeFactory|SpecCxx::create\\(`);
  // `paramsOnly`: the platform type appears only in parameters, so a call passing no object needs no platform object.
  const add = (name, why, paramsOnly = false) => {
    const entry = { why, paramsOnly: paramsOnly && (members.get(name)?.paramsOnly ?? true) };
    members.set(name, entry);
    const property = /^(get|set)([A-Z]\w*)$/.exec(name);
    if (property) members.set(property[2][0].toLowerCase() + property[2].slice(1), { why, paramsOnly: false });
  };
  for (const module of ['nitro-test', 'nitro-test-external']) {
    const dir = join(standalone, module, 'cpp');
    for (const file of readdirSync(dir).filter((f) => /^Hybrid\w+\.(hpp|cpp)$/.test(f))) {
      const text = readFileSync(join(dir, file), 'utf8').replace(/\/\/.*$/gm, '');
      if (file.endsWith('.hpp')) {
        // Declarations end at `;` or `{`; a platform wrapper in the signature means a platform conversion.
        for (const decl of text.split(/[;{}]/)) {
          const match = /^([\s\S]*?)\b(\w+)\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*(?:const\s*)?(?:noexcept\s*)?override\s*$/.exec(decl.trim());
          if (!match) continue;
          const [, result, name, params] = match;
          if (wrapper.test(result)) add(name, `${file}: platform type in result`);
          else if (wrapper.test(params)) add(name, `${file}: platform type in parameters`, true);
        }
      } else {
        const defs = [...text.matchAll(/\bHybrid\w+::(\w+)\s*\(/g)];
        defs.forEach((m, i) => {
          const body = text.slice(m.index, defs[i + 1]?.index ?? text.length);
          if (/_nativeFactory|SpecCxx::create\(/.test(body)) add(m[1], `${file}: default platform factory`);
        });
      }
    }
  }
  return members;
}

const BUILDERS = {
  namedCases: { impls: 0 },
  casesForTestObjects: { impls: 'testObjects' },
  casesForSharedSpecializations: { impls: 'pairs' },
  casesForImplementations: { impls: 1 },
  casesForImplementationPairs: { impls: 2 },
};

export function buildTable() {
  const { byPackage, ids, wrappers } = platformClasses();
  const cppMembers = platformCppMembers(wrappers);
  const project = new Project({ compilerOptions: { allowJs: false, noResolve: false }, skipAddingFilesFromTsConfig: true });
  const jsDir = join(standalone, 'test-runner/js');
  project.addSourceFilesAtPaths([join(jsDir, '*.ts'), join(jsDir, 'utils/*.ts')]);

  const memo = new Map();
  // Returns a reason string when `node` can reach a platform fixture, else null.
  const reach = (node) => {
    if (memo.has(node)) return memo.get(node);
    memo.set(node, null); // cycles resolve to "no platform use"
    let found = null;
    const visit = (n) => {
      if (found || Node.isTypeNode(n)) return; // `typeof Base` in a type argument creates nothing
      if (Node.isStringLiteral(n) || Node.isNoSubstitutionTemplateLiteral(n)) {
        if (ids.has(n.getLiteralValue())) found = `registry id ${n.getLiteralValue()}`;
      } else if (Node.isPropertyAccessExpression(n) && cppMembers.has(n.getName())) {
        const { why, paramsOnly } = cppMembers.get(n.getName());
        const call = n.getParent();
        const objectless = (arg) => ['[]', 'undefined', 'null'].includes(arg.getText()) || Node.isNumericLiteral(arg) || Node.isStringLiteral(arg) || Node.isBigIntLiteral(arg);
        const harmless = paramsOnly && Node.isCallExpression(call) && call.getExpression() === n && call.getArguments().every(objectless);
        if (!harmless) found = `C++ member ${n.getName()} (${why})`;
      } else if (Node.isIdentifier(n)) {
        found = reachIdentifier(n);
      }
      if (!found) n.forEachChild(visit);
    };
    visit(node);
    memo.set(node, found);
    return found;
  };
  // The statement directly under the source file that contains `node`.
  const topLevelOf = (node) => {
    let current = node;
    while (current.getParent() && !Node.isSourceFile(current.getParent())) current = current.getParent();
    return Node.isSourceFile(current.getParent()) ? current : null;
  };
  const reachIdentifier = (identifier) => {
    for (const decl of identifier.getSymbol()?.getDeclarations() ?? []) {
      if (Node.isImportSpecifier(decl)) {
        const pkg = decl.getImportDeclaration().getModuleSpecifierValue();
        if (byPackage[PACKAGES[pkg]]?.has(decl.getName())) return `platform class ${pkg}:${decl.getName()}`;
        // A relative import is followed to the exported declaration (e.g. utils/testObjects.ts constants).
        if (pkg.startsWith('.')) {
          for (const target of identifier.getSymbol()?.getAliasedSymbol()?.getDeclarations() ?? []) {
            const reason = reach(topLevelOf(target) ?? target);
            if (reason) return `${identifier.getText()} -> ${reason}`;
          }
        }
        continue;
      }
      // Module-level constants and helpers are followed into their definitions, also across utils/.
      const topLevel = topLevelOf(decl);
      if (topLevel && !topLevel.isKind(SyntaxKind.ImportDeclaration)) {
        if (topLevel.getSourceFile().getFilePath().startsWith(jsDir) && !topLevel.containsRange(identifier.getPos(), identifier.getEnd())) {
          const reason = reach(topLevel);
          if (reason) return `${identifier.getText()} -> ${reason}`;
        }
      }
    }
    return null;
  };

  // Implementation factories as {key: node} for each builder kind.
  const testObjects = project.getSourceFileOrThrow(join(jsDir, 'utils/cases.ts'));
  const factoryMap = (name) => {
    const init = testObjects.getVariableDeclarationOrThrow(name).getInitializerIfKindOrThrow(SyntaxKind.ObjectLiteralExpression);
    return Object.fromEntries(init.getProperties().map((p) => [p.getName(), p]));
  };
  const factories = { testObjects: factoryMap('testObjects'), shared: factoryMap('sharedSpecializations') };
  const objectEntries = (literal) =>
    Object.fromEntries(literal.getProperties().filter((p) => !Node.isSpreadAssignment(p)).map((p) => {
      const nameNode = p.getNameNode();
      return [Node.isStringLiteral(nameNode) || Node.isNoSubstitutionTemplateLiteral(nameNode) ? nameNode.getLiteralValue() : p.getName(), p];
    }));

  const table = {};
  const reasons = {};
  const record = (id, reason) => {
    table[id] = { desktop: !reason, android: true, ios: true };
    if (reason) reasons[id] = reason;
  };
  for (const file of project.getSourceFiles().filter((f) => f.getFilePath().endsWith('.test.ts'))) {
    const prefix = basename(file.getFilePath(), '.test.ts');
    const cases = file.getVariableDeclaration('cases')?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression);
    // Like scripts/bundle.ts, every other named export is a case of its own.
    for (const [name, decls] of file.getExportedDeclarations()) {
      if (name !== 'cases' && name !== 'skips') record(`${prefix}.${name}`, decls.map(reach).find(Boolean) ?? null);
    }
    // Plain or shorthand entries are cases named directly by their key.
    for (const [name, property] of Object.entries(cases ? objectEntries(cases) : {})) record(`${prefix}.${name}`, reach(property));
    for (const spread of cases?.getProperties().filter(Node.isSpreadAssignment) ?? []) {
      const call = spread.getExpression();
      if (!Node.isCallExpression(call)) continue;
      const builder = BUILDERS[call.getExpression().getText()];
      if (!builder) continue;
      const args = call.getArguments();
      const suite = args[0].getLiteralValue();
      // The case map is an object literal, or a helper call returning one; helper arguments then act like an implementation.
      let casesNode = args[args.length - 1];
      const helperArgs = [];
      if (Node.isCallExpression(casesNode)) {
        helperArgs.push(...casesNode.getArguments());
        const helper = casesNode.getExpression().getSymbol()?.getDeclarations()[0];
        casesNode = helper?.getDescendantsOfKind(SyntaxKind.ReturnStatement).map((r) => r.getExpression()).find(Node.isObjectLiteralExpression);
      }
      if (!Node.isObjectLiteralExpression(casesNode)) continue; // unmapped ids stay all-true below
      const body = objectEntries(casesNode);
      let impls;
      if (builder.impls === 0) impls = [['', helperArgs]];
      else if (builder.impls === 'testObjects') impls = Object.entries(factories.testObjects).map(([k, n]) => [k, [n]]);
      else if (builder.impls === 'pairs') impls = Object.entries(factories.shared).flatMap(([a, na]) => Object.entries(factories.testObjects).map(([b, nb]) => [`${a} + ${b}`, [na, nb]]));
      else if (builder.impls === 1) impls = Object.entries(objectEntries(args[1])).map(([k, n]) => [k, [n]]);
      else impls = Object.entries(objectEntries(args[1])).flatMap(([a, na]) => Object.entries(objectEntries(args[2])).map(([b, nb]) => [`${a} + ${b}`, [na, nb]]));
      for (const [impl, implNodes] of impls) {
        for (const [name, caseNode] of Object.entries(body)) {
          const id = `${prefix}.${suite} / ${impl ? impl + ' / ' : ''}${name}`;
          const reason = implNodes.map(reach).find(Boolean) ?? reach(caseNode);
          record(id, reason && (implNodes.some((n) => reach(n)) ? `implementation ${impl}: ${reason}` : reason));
        }
      }
    }
  }

  // Manifest ids the analysis did not map keep all-true rows.
  const manifest = Object.values(JSON.parse(readFileSync(join(standalone, 'test-runner/build/runtime-tests.json'), 'utf8'))).flat();
  const unmapped = manifest.filter((id) => !(id in table));
  for (const id of unmapped) table[id] = { desktop: true, android: true, ios: true };
  const extra = Object.keys(table).filter((id) => !manifest.includes(id));
  return { table, reasons, unmapped, extra, manifestCount: manifest.length };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const result = buildTable();
  const out = process.argv[2] ?? join(root, 'build/fixture-table.json');
  writeFileSync(out, JSON.stringify(result, null, 2) + '\n');
  const desktopFalse = Object.values(result.table).filter((row) => !row.desktop).length;
  console.log(`cases=${Object.keys(result.table).length} manifest=${result.manifestCount} desktop_false=${desktopFalse} unmapped=${result.unmapped.length} extra=${result.extra.length} -> ${out}`);
}
