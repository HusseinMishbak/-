import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const root = new URL('../', import.meta.url);
const read = relative => readFileSync(new URL(relative, root), 'utf8');

const files = [
  'src/ur/LifeSimulation.tsx',
  'src/ur/tracker.ts',
  'src/ur/MobileTabs.tsx',
  'src/App.tsx',
  'backend/index.ts',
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

const lifeText = read('src/ur/LifeSimulation.tsx');
const sourceFile = ts.createSourceFile('LifeSimulation.tsx', lifeText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
let scenariosDeclaration;
function visit(node) {
  if (ts.isVariableDeclaration(node) && node.name.getText(sourceFile) === 'SCENARIOS') scenariosDeclaration = node;
  ts.forEachChild(node, visit);
}
visit(sourceFile);
assert.ok(scenariosDeclaration && ts.isArrayLiteralExpression(scenariosDeclaration.initializer), 'SCENARIOS array must exist');
const scenarios = scenariosDeclaration.initializer.elements;
assert.equal(scenarios.length, 6, 'Expected six practical French life situations');

const property = (object, name) => object.properties.find(item =>
  ts.isPropertyAssignment(item) &&
  (ts.isIdentifier(item.name) || ts.isStringLiteral(item.name)) &&
  item.name.text === name
);
const stringValue = node => node && (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) ? node.text : '';
const scenarioIds = [];
let turnCount = 0;
let responseCount = 0;
let vocabularyCount = 0;
let branchEdgeCount = 0;
const levels = new Set();

for (const scenario of scenarios) {
  assert.ok(ts.isObjectLiteralExpression(scenario), 'Each scenario must be an object');
  const get = name => property(scenario, name)?.initializer;
  const id = stringValue(get('id'));
  const title = stringValue(get('title'));
  const french = stringValue(get('french'));
  const level = stringValue(get('level'));
  const objective = stringValue(get('objective'));
  const setting = stringValue(get('setting'));
  const startTurnId = stringValue(get('startTurnId'));
  const maxTurns = get('maxTurns');
  assert.ok(id && /^[a-z0-9-]+$/.test(id), 'Scenario ID must be stable and URL-safe');
  for (const [label, value] of [['title', title], ['French title', french], ['level', level], ['objective', objective], ['setting', setting], ['start turn', startTurnId]]) {
    assert.ok(value.trim(), id + ': missing ' + label);
  }
  assert.ok(['A1', 'A2'].includes(level), id + ': only A1 or A2 should be included in this MVP');
  assert.ok(maxTurns && ts.isNumericLiteral(maxTurns) && Number(maxTurns.text) === 3, id + ': each branch path must contain three dialogue steps');
  levels.add(level);
  scenarioIds.push(id);

  const turns = get('turns');
  assert.ok(turns && ts.isArrayLiteralExpression(turns), id + ': turns graph missing');
  assert.equal(turns.elements.length, 5, id + ': expected five graph nodes: start, standard route, two alternatives, and close');
  turnCount += turns.elements.length;

  const nodes = new Map();
  for (const [index, turn] of turns.elements.entries()) {
    assert.ok(ts.isObjectLiteralExpression(turn), id + ': turn must be an object');
    const turnGet = name => property(turn, name)?.initializer;
    const turnId = stringValue(turnGet('id'));
    assert.ok(turnId && /^[a-z0-9-]+$/.test(turnId), id + ': every dialogue node needs a stable ID');
    assert.ok(!nodes.has(turnId), id + ': duplicate dialogue node ID ' + turnId);
    for (const label of ['incomingFr', 'incomingAr', 'taskAr', 'modelMeaning', 'speakerName']) {
      assert.ok(stringValue(turnGet(label)).trim(), id + ' node ' + turnId + ': missing ' + label);
    }
    const choices = turnGet('choices');
    assert.ok(choices && ts.isArrayLiteralExpression(choices), id + ': each node needs choices');
    assert.equal(choices.elements.length, 3, id + ' node ' + turnId + ': expected three response options');
    const qualities = [];
    const edges = [];
    for (const choice of choices.elements) {
      assert.ok(ts.isObjectLiteralExpression(choice), 'Response choice must be an object');
      const choiceGet = name => property(choice, name)?.initializer;
      const quality = stringValue(choiceGet('quality'));
      qualities.push(quality);
      for (const label of ['id', 'fr', 'ar', 'feedback', 'replyFr', 'replyAr']) {
        assert.ok(stringValue(choiceGet(label)).trim(), id + ': response requires ' + label);
      }
      assert.ok(!/[\u0600-\u06FF]/.test(stringValue(choiceGet('replyFr'))), id + ' node ' + turnId + ': replyFr must be French');
      assert.ok(/[\u0600-\u06FF]/.test(stringValue(choiceGet('replyAr'))), id + ' node ' + turnId + ': replyAr must be Arabic');
      const next = choiceGet('nextTurnId');
      if (next) {
        const target = stringValue(next);
        assert.ok(target, id + ': nextTurnId must be a non-empty string');
        edges.push(target);
        branchEdgeCount += 1;
      }
    }
    assert.deepEqual(qualities.sort(), ['great', 'okay', 'weak'], id + ' node ' + turnId + ': each node must include three distinct quality levels');
    if (turnId === startTurnId) {
      assert.equal(new Set(edges).size, 3, id + ': the opening choices must lead to three distinct next dialogue nodes');
      assert.equal(edges.length, 3, id + ': every opening choice must choose a route');
    }
    nodes.set(turnId, { id: turnId, choices: choices.elements, edges });
    responseCount += choices.elements.length;
  }

  assert.ok(nodes.has(startTurnId), id + ': startTurnId must point to a real node');
  for (const node of nodes.values()) {
    for (const target of node.edges) assert.ok(nodes.has(target), id + ': broken route ' + node.id + ' -> ' + target);
  }

  const reached = new Set();
  const walk = (nodeId, depth, ancestors) => {
    assert.ok(!ancestors.has(nodeId), id + ': dialogue graph contains a cycle at ' + nodeId);
    const node = nodes.get(nodeId);
    assert.ok(node, id + ': route points to missing node ' + nodeId);
    reached.add(nodeId);
    const nextAncestors = new Set(ancestors);
    nextAncestors.add(nodeId);
    for (const choice of node.choices) {
      const next = stringValue(property(choice, 'nextTurnId')?.initializer);
      if (next) walk(next, depth + 1, nextAncestors);
      else assert.equal(depth + 1, Number(maxTurns.text), id + ': every ending must occur after exactly ' + maxTurns.text + ' turns');
    }
  };
  walk(startTurnId, 0, new Set());
  assert.equal(reached.size, nodes.size, id + ': every dialogue node must be reachable from the opening node');
  assert.equal([...nodes.values()].filter(node => node.edges.length === 0).length, 1, id + ': all routes should converge on one closing node');

  const vocabulary = get('vocabulary');
  assert.ok(vocabulary && ts.isArrayLiteralExpression(vocabulary), id + ': vocabulary list missing');
  assert.ok(vocabulary.elements.length >= 5, id + ': each situation should contribute at least five useful words or phrases');
  for (const pair of vocabulary.elements) {
    assert.ok(ts.isArrayLiteralExpression(pair) && pair.elements.length === 2, id + ': vocabulary item must be French-Arabic pair');
    assert.ok(stringValue(pair.elements[0]).trim() && stringValue(pair.elements[1]).trim(), id + ': vocabulary pair cannot be empty');
    vocabularyCount += 1;
  }
}
assert.equal(new Set(scenarioIds).size, scenarios.length, 'Scenario IDs must be unique');
assert.deepEqual([...levels].sort(), ['A1', 'A2']);
assert.equal(turnCount, 30, 'Expected 30 dialogue graph nodes across six scenarios');
assert.equal(responseCount, 90, 'Expected 90 response options across all graph nodes');
assert.equal(branchEdgeCount, 72, 'Expected 72 explicit conversation transitions across all scenarios');

const tracker = read('src/ur/tracker.ts');
const backend = read('backend/index.ts');
const app = read('src/App.tsx');
const mobile = read('src/ur/MobileTabs.tsx');
const css = read('src/ur/life-simulation.css');
const docs = read('docs/LIFE_SIMULATION_MVP_AR.md');
const appCss = read('src/index.css');
assert.ok(docs.includes('life-review') && docs.includes('lifeSim') && docs.includes('لا تُحفظ إجابات الطالب الحرة'), 'Arabic implementation documentation must describe AI mode and learner data limits');
assert.ok(tracker.includes('lifeSim?: Record<string, LifeSimulationRec>'), 'Life simulation records must be part of tracker state');
assert.ok(tracker.includes('export function recordLifeSimulation'), 'Life simulation completion must be recorded');
assert.ok(tracker.includes('m.lifeSim = { ...(a.lifeSim || {}) }'), 'Life simulation state must merge across clients');
assert.ok(backend.includes("'memory', 'lifeSim', 'pron'"), 'Backend state whitelist must retain life simulation progress');
assert.ok(app.includes("id: 'life-simulation'") && app.includes("section === 'life-simulation' && <LifeSimulation />"), 'Desktop route and nav must be mounted');
assert.ok(mobile.includes("['life-simulation', '🗣️', 'المحاكاة'"), 'Mobile quick navigation must contain simulation');
assert.ok(appCss.includes('grid-template-columns: repeat(6, minmax(0, 1fr));'), 'Mobile tab bar must account for six tabs');
assert.ok(lifeText.includes('completionSaved.current') && lifeText.includes('processedTurns.current.has(turnIndex)'), 'Completion and turn scoring must be protected from duplicate clicks');
assert.ok(lifeText.includes('turns.find(turn => turn.id === activeTurnId)'), 'The active conversation must be selected by graph node ID');
assert.ok(lifeText.includes("'مسار التوضيح'") && lifeText.includes("'مسار إعادة الصياغة'") && lifeText.includes("'المسار الأساسي'"), 'The active branch must be identified in the learner UI');
assert.ok(lifeText.includes('activeScenario.turns.find(turn => turn.id === selected.nextTurnId)'), 'The chosen response must determine the next dialogue node');
assert.ok(lifeText.includes('turnId: activeTurn.id'), 'The dialogue recap must store the actual node traversed');
assert.ok(lifeText.includes('nextTurnId: template.nextTurnId'), 'AI-reviewed free-form replies must preserve the branch selected by the learner');
assert.ok(lifeText.includes('nextResults.length * 10'), 'Scoring must use the number of turns actually completed');
assert.ok(lifeText.includes("quality === 'great' ? 10 : quality === 'okay' ? 7 : 0"), 'Score weights must be 10 / 7 / 0 for great / okay / weak answers');
assert.ok(lifeText.includes("speak(selected.fr, 0.84, 'X')"), 'Learner reply playback must use the primary French voice');
assert.ok(lifeText.includes('speak(activeTurn.incomingFr, 0.84, activeTurn.speaker)'), 'Other speaker playback must use the configured character voice');
const trackingFunction = tracker.slice(tracker.indexOf('export function recordLifeSimulation'), tracker.indexOf('export function recordMemoryReview'));
assert.ok(trackingFunction.includes('attempts:') && trackingFunction.includes('bestScore:') && trackingFunction.includes('lastScore:') && trackingFunction.includes('turns:'), 'Only compact scenario progress fields should be persisted');
assert.ok(lifeText.includes('addVocabWord(fr, ar, activeScenario.level, \'life-simulation\')'), 'Scenario vocabulary must be added to the learner vocabulary library after completion');
assert.ok(lifeText.includes('turnResults.map(result =>'), 'The completed session must provide a dialogue recap');
assert.ok(lifeText.includes('const adoptTypedReply = (quality: ChoiceQuality)'), 'Learners must be able to continue with a reviewed free-form reply');
assert.ok(lifeText.includes("adoptTypedReply('great')") && lifeText.includes("adoptTypedReply('okay')") && lifeText.includes("adoptTypedReply('weak')"), 'Free-form continuation must offer three explicit self-rating choices');
assert.ok(lifeText.includes('هذا تقييم ذاتي للمتعلم') && lifeText.includes('النقاط تعكس تقييمك الذاتي'), 'Self-ratings must not be presented as automatic AI scoring');
assert.ok(lifeText.includes('normalizeAnswer(candidate) === value'), 'Typed answers must be matched only against explicit accepted examples');
assert.ok(lifeText.includes("api.post('/api/ai-teacher'"), 'Optional semantic reply review must use the existing AI teacher endpoint');
assert.ok(lifeText.includes("mode: 'life-review'") && backend.includes("const AI_MODES = ['ask', 'correct', 'talk', 'life-review'") && backend.includes("'life-review':"), 'AI review must use its dedicated server-side mode');
assert.ok(backend.includes('لا تمنح درجة DELF') && backend.includes('اقبل إعادة الصياغة الصحيحة والطبيعية'), 'Dedicated AI prompt must accept correct paraphrases and avoid DELF scoring');
assert.ok(lifeText.includes('typedAnswerRef.current.trim().slice(0, 600) === learnerText'), 'AI feedback must not be attached to a different or subsequently edited response');
assert.ok(lifeText.includes('تحليل اختياري يستخدم رسالة واحدة من حصة المدرّس الذكي'), 'The UI must disclose that AI review uses one teacher message');
assert.ok(lifeText.includes("messages: [{ role: 'user', content: learnerText }]"), 'Only the current learner response should be sent to AI review');
assert.ok(lifeText.includes('listenOnce(') && lifeText.includes('recognitionSupported()'), 'Learner must be able to use existing browser speech recognition');
assert.ok(lifeText.includes('voiceStopRef.current?.()') && lifeText.includes('life-voice-button'), 'Microphone capture must be stoppable and represented in the UI');
assert.ok(lifeText.includes('لا يعني بالضرورة أنها خاطئة'), 'The UI must transparently explain that non-matching free text is not necessarily incorrect');
assert.ok(css.includes('@media(max-width:640px)') && css.includes('prefers-reduced-motion'), 'Life simulation must be responsive and respect reduced motion');

console.log('PASS: TS/TSX syntax; 6 A1/A2 scenarios; 30 graph nodes; 90 response options; 72 transitions; every route reachable, cycle-free and exactly 3 turns; bilingual French/Arabic replies; branch-aware scoring and recap; memory, AI, microphone, cloud state and navigation integration.');
