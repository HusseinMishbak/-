import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const root = new URL('../', import.meta.url);
const read = relative => readFileSync(new URL(relative, root), 'utf8');

const files = [
  'src/ur/adaptiveLearningEngine.ts',
  'src/ur/AdaptiveLearning.tsx',
  'src/ur/MyPath.tsx',
  'src/ur/tracker.ts',
];
for (const relative of files) {
  const source = read(relative);
  const result = ts.transpileModule(source, {
    fileName: relative,
    reportDiagnostics: true,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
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

const engineSource = read('src/ur/adaptiveLearningEngine.ts');
const enginePath = new URL('../src/ur/adaptiveLearningEngine.ts', import.meta.url);
const engineProgram = ts.createProgram([enginePath.pathname], {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  strict: true,
  noUnusedLocals: true,
  noUnusedParameters: true,
  noEmit: true,
});
const engineTypeErrors = ts.getPreEmitDiagnostics(engineProgram)
  .filter(diagnostic => diagnostic.category === ts.DiagnosticCategory.Error);
const engineTypeMessage = engineTypeErrors.map(diagnostic => ts.flattenDiagnosticMessageText(diagnostic.messageText, '\\n')).join('\\n');
assert.equal(engineTypeErrors.length, 0, 'Adaptive engine strict TypeScript check failed: ' + engineTypeMessage);

const compiled = ts.transpileModule(engineSource, {
  fileName: 'adaptiveLearningEngine.ts',
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
}).outputText;
const moduleObject = { exports: {} };
vm.runInNewContext(compiled, {
  module: moduleObject,
  exports: moduleObject.exports,
});
const buildAdaptivePlan = moduleObject.exports.buildAdaptivePlan;
assert.equal(typeof buildAdaptivePlan, 'function', 'Adaptive engine must expose buildAdaptivePlan');

const now = new Date(2026, 11, 13, 12, 0, 0);
const today = '2026-12-13';

const emptyPlan = buildAdaptivePlan({}, now);
assert.equal(emptyPlan.level, 'Pré-A1');
assert.equal(emptyPlan.levelSource, 'default');
assert.equal(emptyPlan.evidenceLabel, 'بيانات محدودة');
assert.equal(emptyPlan.lessonAverage, null);
assert.equal(emptyPlan.memoryDue, 0);
assert.equal(emptyPlan.reviewDue, 0);
assert.equal(emptyPlan.sessionMinutes, 10);
assert.equal(emptyPlan.recommendations[0].type, 'placement', 'A learner with no evidence should be offered a starting-point assessment');
assert.ok(emptyPlan.explanation.includes('ليست حكماً'), 'Limited evidence must be explained without claiming a learner level');

const evidenceState = {
  level: 'A2',
  placement: 'A2',
  lessons: {
    'a2-01': { score: 45, date: today },
    'a2-02': { score: 62, date: today },
  },
  lessonHistory: {
    'a2-01': [
      { score: 45, date: today, at: now.getTime() - 1000 },
      { score: 52, date: today, at: now.getTime() - 2000 },
    ],
    'a2-02': [
      { score: 62, date: today, at: now.getTime() - 3000 },
    ],
  },
  memory: {
    dueYesterday: { box: 0, due: '2026-12-12', seen: 2, lapses: 1, lastGrade: 'forgot' },
    dueToday: { box: 3, due: today, seen: 4, lapses: 0, lastGrade: 'hard' },
    future: { box: 2, due: '2026-12-14', seen: 1, lapses: 0, lastGrade: 'good' },
    mastered: { box: 5, due: '2026-12-01', seen: 6, lapses: 0, lastGrade: 'easy' },
  },
  review: {
    due: { box: 0, due: '2026-12-11', ok: 1, ko: 3 },
    future: { box: 1, due: '2026-12-14', ok: 2, ko: 1 },
    mastered: { box: 5, due: '2026-12-01', ok: 5, ko: 1 },
  },
  srs: { faible: 0, solide: 4 },
  srsMeta: {
    faible: { due: '2026-12-13', seen: 4, ko: 3, lapses: 1 },
    solide: { due: '2026-12-14', seen: 5, ko: 0, lapses: 0 },
  },
  lifeSim: {
    'doctor-visit': { attempts: 2, completed: 2, bestScore: 65, lastScore: 60, turns: 3, lastAt: now.getTime() - 5000 },
  },
  pron: { n: 3, best: 70, sum: 180 },
  minutes: {
    '2026-12-13': 10,
    '2026-12-12': 15,
    '2026-12-11': 10,
    '2026-12-10': 0,
    '2026-12-09': 5,
  },
};

const plan = buildAdaptivePlan(evidenceState, now);
assert.equal(plan.level, 'A2');
assert.equal(plan.levelSource, 'placement');
assert.equal(plan.lessonAttempts, 3);
assert.equal(plan.lessonAverage, 53);
assert.equal(plan.lessonEvidenceLabel, 'history');
assert.equal(plan.weakLessonId, 'a2-01');
assert.equal(plan.memoryDue, 2, 'Only overdue and due-today, non-mastered memory cards should count');
assert.equal(plan.reviewDue, 1, 'Only due, non-mastered legacy review items should count');
assert.equal(plan.weakWords, 1);
assert.equal(plan.lifeAverage, 60);
assert.equal(plan.lifeScenarios, 1);
assert.equal(plan.pronunciationAverage, 60);
assert.equal(plan.pronunciationAttempts, 3);
assert.equal(plan.weeklyMinutes, 40);
assert.equal(plan.evidenceLabel, 'شواهد متعددة');
assert.equal(plan.sessionMinutes, 10, 'Small review queues should receive a short session');
assert.deepEqual(
  Array.from(plan.recommendations.slice(0, 3), action => action.type),
  ['memory', 'review', 'lesson'],
  'Overdue memory and errors should be prioritized before other practice',
);
assert.ok(plan.recommendations.some(action => action.type === 'lesson' && action.lessonId === 'a2-01'));
assert.ok(plan.explanation.includes('لا يتغير مستواك الرسمي تلقائياً'));

const weakWordsPlan = buildAdaptivePlan({
  level: 'A1',
  srs: { w1: 0, w2: 1, w3: 0, w4: 3 },
  srsMeta: {
    w1: { due: today, seen: 3, ko: 2, lapses: 1 },
    w2: { due: today, seen: 4, ko: 1, lapses: 0 },
    w3: { due: today, seen: 2, ko: 3, lapses: 1 },
    w4: { due: today, seen: 5, ko: 0, lapses: 0 },
  },
}, now);
assert.equal(weakWordsPlan.weakWords, 3);
assert.ok(weakWordsPlan.recommendations.some(action => action.type === 'flashcards'), 'Repeated vocabulary errors should route to flashcards');

const strongState = {
  level: 'A2',
  lessons: {},
  lessonHistory: {
    'a2-01': [{ score: 88, at: now.getTime() - 1000 }],
    'a2-02': [{ score: 91, at: now.getTime() - 2000 }],
    'a2-03': [{ score: 85, at: now.getTime() - 3000 }],
    'a2-04': [{ score: 90, at: now.getTime() - 4000 }],
  },
  memory: {
    later: { box: 3, due: '2026-12-20', seen: 3, lapses: 0, lastGrade: 'good' },
  },
  review: {},
  lifeSim: {
    'market-shopping': { attempts: 1, completed: 1, bestScore: 90, lastScore: 90, turns: 3, lastAt: now.getTime() - 5000 },
    'train-station': { attempts: 1, completed: 1, bestScore: 86, lastScore: 86, turns: 3, lastAt: now.getTime() - 6000 },
  },
};
const strongPlan = buildAdaptivePlan(strongState, now);
assert.equal(strongPlan.lessonAverage, 89);
assert.equal(strongPlan.memoryDue, 0);
assert.ok(strongPlan.recommendations.some(action => action.id === 'challenge-next-level'), 'Strong evidence should offer a higher challenge');
assert.equal(strongPlan.level, 'A2', 'Adaptive recommendations must not silently change the learner’s selected level');

const boundedPlan = buildAdaptivePlan({
  level: 'B1',
  lessons: {
    good: { score: 150 },
    bad: { score: -20 },
  },
  memory: {
    future: { box: 0, due: '2026-12-14', seen: 1, lapses: 0, lastGrade: 'good' },
    malformed: { box: 0, due: 'not-a-date', seen: 1, lapses: 0, lastGrade: 'good' },
  },
  review: { future: { box: 0, due: '2026-12-14' } },
}, now);
assert.equal(boundedPlan.lessonAverage, 50, 'Scores must be bounded to 0–100');
assert.equal(boundedPlan.memoryDue, 0, 'Future or malformed dates must not count as due');
assert.equal(boundedPlan.reviewDue, 0);

const source = read('src/ur/AdaptiveLearning.tsx');
const myPath = read('src/ur/MyPath.tsx');
assert.ok(source.includes('buildAdaptivePlan(state)'), 'The adaptive panel must build recommendations from the learner tracker');
assert.ok(source.includes("case 'memory':") && source.includes("case 'review':") && source.includes("case 'flashcards':") && source.includes("case 'life':"), 'Recommendations must navigate to real practice modules');
assert.ok(source.includes("case 'lesson':") && source.includes('LESSONS_PLUS.find'), 'Weak lesson recommendations must open the corresponding lesson');
assert.ok(myPath.includes('<AdaptiveLearning onGo={onGo} onLesson={onLesson} />'), 'The adaptive coach must be integrated into the learner path');
assert.ok(!source.includes('api.post') && !source.includes('fetch('), 'The adaptive engine must not send learner evidence to an external service');

console.log('PASS: adaptive engine syntax and runtime; cold-start plan; evidence-based due counts; weak lesson targeting; pronunciation and life-simulation signals; weekly workload; strong-learner challenge; score bounds; no automatic level change or external data transfer.');
