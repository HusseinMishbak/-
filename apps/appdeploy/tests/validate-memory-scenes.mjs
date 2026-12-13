import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const root = new URL('../', import.meta.url);

const read = relative => readFileSync(new URL(relative, root), 'utf8');
const files = [
  'src/ur/MemoryScenes.tsx',
  'src/ur/MemoryStudio.tsx',
  'src/ur/memoryEngine.ts',
  'src/ur/tracker.ts',
  'src/App.tsx',
];

for (const relative of files) {
  const source = read(relative);
  const result = ts.transpileModule(source, {
    fileName: relative,
    reportDiagnostics: true,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      jsx: ts.JsxEmit.ReactJSX,
    },
  });
  const errors = (result.diagnostics || []).filter(d => d.category === ts.DiagnosticCategory.Error);
  const diagnosticText = errors.map(d => {
    const position = d.file && Number.isInteger(d.start) ? d.file.getLineAndCharacterOfPosition(d.start) : { line: 0, character: 0 };
    return relative + ':' + (position.line + 1) + ':' + (position.character + 1) + ' ' + ts.flattenDiagnosticMessageText(d.messageText, '\n');
  }).join('\n');
  assert.equal(errors.length, 0, diagnosticText);
}

const sceneText = read('src/ur/MemoryScenes.tsx');
const sceneSource = ts.createSourceFile('MemoryScenes.tsx', sceneText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
let sceneDeclaration;
function visit(node) {
  if (ts.isVariableDeclaration(node) && node.name.getText(sceneSource) === 'MEMORY_SCENES') sceneDeclaration = node;
  ts.forEachChild(node, visit);
}
visit(sceneSource);
assert.ok(sceneDeclaration && ts.isObjectLiteralExpression(sceneDeclaration.initializer), 'MEMORY_SCENES object must exist');

const getProperty = (object, name) => object.properties.find(p =>
  ts.isPropertyAssignment(p) && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) && p.name.text === name
);
const scenes = sceneDeclaration.initializer.properties;
assert.equal(scenes.length, 3, 'Expected exactly three daily-life scenes');

const sceneItems = [];
for (const sceneProperty of scenes) {
  assert.ok(ts.isPropertyAssignment(sceneProperty) && ts.isObjectLiteralExpression(sceneProperty.initializer), 'Scene definition must be an object');
  const itemsProperty = getProperty(sceneProperty.initializer, 'items');
  assert.ok(itemsProperty && ts.isArrayLiteralExpression(itemsProperty.initializer), 'Each scene must contain an items array');
  assert.equal(itemsProperty.initializer.elements.length, 8, sceneProperty.name.getText(sceneSource) + ' must contain eight objects');

  for (const element of itemsProperty.initializer.elements) {
    assert.ok(ts.isObjectLiteralExpression(element), 'Each scene item must be an object');
    const getValue = name => getProperty(element, name)?.initializer;
    const id = getValue('id');
    const fr = getValue('fr');
    const ar = getValue('ar');
    const exampleFr = getValue('exampleFr');
    const exampleAr = getValue('exampleAr');
    const top = getValue('top');
    const left = getValue('left');
    for (const [label, value] of [['id', id], ['fr', fr], ['ar', ar], ['exampleFr', exampleFr], ['exampleAr', exampleAr]]) {
      assert.ok(value && (ts.isStringLiteral(value) || ts.isNoSubstitutionTemplateLiteral(value)), 'Scene item requires ' + label);
      assert.ok(value.text.trim().length > 0, 'Scene item ' + label + ' cannot be empty');
    }
    assert.ok(top && ts.isNumericLiteral(top) && Number(top.text) >= 0 && Number(top.text) <= 100, 'Hotspot top must be between 0 and 100');
    assert.ok(left && ts.isNumericLiteral(left) && Number(left.text) >= 0 && Number(left.text) <= 100, 'Hotspot left must be between 0 and 100');
    sceneItems.push({ id: id.text, fr: fr.text, ar: ar.text });
  }
}
assert.equal(sceneItems.length, 24, 'Expected 24 clickable scene objects');
assert.equal(new Set(sceneItems.map(item => item.id)).size, 24, 'Scene object IDs must be unique');

const engineText = read('src/ur/memoryEngine.ts');
const engineResult = ts.transpileModule(engineText, {
  fileName: 'memoryEngine.ts',
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
});
const engineExports = {};
const sandbox = { exports: engineExports, module: { exports: engineExports }, require, Date, Math };
vm.runInNewContext(engineResult.outputText, sandbox);
const engine = sandbox.module.exports;
const sameWordSameId = engine.memoryId('LA CLÉ', 'المفتاح') === engine.memoryId('la clé', 'المفتاح');
const meaningsStayDistinct = engine.memoryId('la clé', 'المفتاح') !== engine.memoryId('la clé', 'الحل');
assert.ok(sameWordSameId, 'French case normalization must be stable');
assert.ok(meaningsStayDistinct, 'Different Arabic meanings must not share an ID');
assert.ok(engine.memoryId('la clé', 'المفتاح').length < 60, 'Memory IDs must remain compact');

const now = new Date(2026, 11, 13, 12).getTime();
const forgot = engine.scheduleMemoryReview({ box: 3, seen: 1, correct: 1, lapses: 0 }, 'forgot', now);
const good = engine.scheduleMemoryReview({ box: 3, seen: 1, correct: 1, lapses: 0 }, 'good', now);
const easy = engine.scheduleMemoryReview({ box: 5, seen: 1, correct: 1, lapses: 0 }, 'easy', now);
assert.equal(forgot.box, 0);
assert.equal(forgot.due, '2026-12-13');
assert.equal(good.box, 4);
assert.equal(good.due, '2026-12-27');
assert.equal(easy.box, 5);

const studio = read('src/ur/MemoryStudio.tsx');
const tracker = read('src/ur/tracker.ts');
const backend = read('backend/index.ts');
const app = read('src/App.tsx');
const css = read('src/ur/memory-scenes.css');
assert.ok(studio.includes('Object.values(MEMORY_SCENES)'), 'Scene words must enter the unified vocabulary registry');
assert.ok(studio.includes('const id = memoryId(item.fr, item.ar)'), 'Scene practice must use the shared memory ID');
assert.ok(studio.includes('setSessionIds([id])'), 'Scene practice must open a single-word recall session');
assert.ok(tracker.includes('recordMemoryReview') && tracker.includes('memory?: Record<string, MemoryReviewRec>'), 'Tracker must persist memory reviews');
assert.ok(backend.includes("'srs', 'memory'") && backend.includes("'lifeSim', 'pron'"), 'Backend cleanState whitelist must retain memory and life simulation state');
assert.ok(app.includes("id: 'memory'") && app.includes("section === 'memory' && <MemoryStudio />"), 'Memory Studio route must be mounted');
assert.ok(css.includes('@media(max-width:680px)') && css.includes('prefers-reduced-motion'), 'Scene styles must be responsive and respect reduced motion');

console.log('PASS: TS/TSX syntax, 3 scenes, 24 hotspots, bilingual fields, coordinates, memory IDs, recall scheduling, tracker persistence, cloud whitelist and navigation.');
