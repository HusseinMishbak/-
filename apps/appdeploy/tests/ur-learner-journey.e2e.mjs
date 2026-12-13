import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const appRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const origin = 'http://127.0.0.1:4173';
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], {
  cwd: appRoot,
  stdio: ['ignore', 'pipe', 'pipe'],
  env: { ...process.env, CI: 'true' },
});

let serverOutput = '';
server.stdout.on('data', chunk => { serverOutput += chunk.toString(); });
server.stderr.on('data', chunk => { serverOutput += chunk.toString(); });

async function waitForServer() {
  const started = Date.now();
  while (Date.now() - started < 25000) {
    if (server.exitCode !== null) throw new Error('Vite preview exited early:\n' + serverOutput);
    try {
      const response = await fetch(origin);
      if (response.ok) return;
    } catch {
      // Preview has not started yet.
    }
    await delay(200);
  }
  throw new Error('Vite preview did not become ready:\n' + serverOutput);
}

function memoryId(french, arabic) {
  const fr = String(french || '')
    .normalize('NFC')
    .trim()
    .replace(/[’‘]/g, "'")
    .replace(/[.!?؟،؛,:]+$/g, '')
    .replace(/\s+/g, ' ')
    .toLocaleLowerCase('fr-FR');
  const ar = String(arabic || '').normalize('NFC').trim().replace(/\s+/g, ' ');
  const source = fr + '\u0000' + ar;
  let hashA = 2166136261;
  let hashB = 5381;
  for (let i = 0; i < source.length; i += 1) {
    const code = source.charCodeAt(i);
    hashA = Math.imul(hashA ^ code, 16777619) >>> 0;
    hashB = (Math.imul(hashB, 33) ^ code) >>> 0;
  }
  return 'memory-v1:' + fr.length.toString(36) + '-' + ar.length.toString(36) + '-' + hashA.toString(36) + '-' + hashB.toString(36);
}

const reviewDate = '2026-12-12';
const testMemoryId = memoryId('une porte', 'باب');
const seedState = {
  v: 1,
  level: 'A2',
  placement: 'A2',
  lessons: {
    'a2-01': { score: 45, date: reviewDate },
  },
  lessonHistory: {
    'a2-01': [
      { score: 45, date: reviewDate, at: 1797062400000 },
      { score: 52, date: reviewDate, at: 1796976000000 },
    ],
  },
  memory: {
    [testMemoryId]: {
      box: 0,
      due: reviewDate,
      seen: 1,
      correct: 0,
      lapses: 1,
      lastGrade: 'forgot',
      lastAt: 1797062400000,
    },
  },
  review: {
    'e2e-review-item': {
      item: { t: 'grammar', q: 'review sample', a: 'sample answer' },
      src: 'e2e',
      box: 0,
      due: reviewDate,
      ok: 0,
      ko: 1,
      last: reviewDate,
    },
  },
  srs: { bonjour: 0, merci: 0, pardon: 1 },
  srsMeta: {
    bonjour: { due: reviewDate, seen: 3, ko: 2, lapses: 1 },
    merci: { due: reviewDate, seen: 2, ko: 1, lapses: 0 },
    pardon: { due: reviewDate, seen: 4, ko: 2, lapses: 1 },
  },
  lifeSim: {},
  pron: { n: 3, best: 65, sum: 180 },
  minutes: {
    '2026-12-13': 10,
    '2026-12-12': 15,
    '2026-12-11': 10,
  },
};

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const browserErrors = [];
try {
  await waitForServer();
  console.log('E2E 1/7: preview server is ready.');

  const desktop = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await desktop.addInitScript(({ state }) => {
    localStorage.setItem('ur-guest', '1');
    localStorage.setItem('ur-tracker-v1', JSON.stringify(state));
  }, { state: seedState });
  const page = await desktop.newPage();
  page.on('pageerror', error => browserErrors.push('desktop: ' + error.message));
  const lazyVocabularyRequests = [];
  const progressDashboardRequests = [];
  const homeScreenRequests = [];
  const courseScreenRequests = [];
  const lessonScreenRequests = [];
  const questionsScreenRequests = [];
  const cestScreenRequests = [];
  const placesScreenRequests = [];
  page.on('request', request => {
    if (/vocabularyLibrary/i.test(request.url())) lazyVocabularyRequests.push(request.url());
    if (/ProgressDashboard/i.test(request.url())) progressDashboardRequests.push(request.url());
    if (/HomeScreen/i.test(request.url())) homeScreenRequests.push(request.url());
    if (/CourseScreen/i.test(request.url())) courseScreenRequests.push(request.url());
    if (/LessonScreen/i.test(request.url())) lessonScreenRequests.push(request.url());
    if (/QuestionsScreen/i.test(request.url())) questionsScreenRequests.push(request.url());
    if (/CestIlEstScreen/i.test(request.url())) cestScreenRequests.push(request.url());
    if (/PlacesScreen/i.test(request.url())) placesScreenRequests.push(request.url());
  });

  await page.goto(origin, { waitUntil: 'domcontentloaded' });
  await page.locator('.app-shell').waitFor({ timeout: 20000 });
  await page.locator('.content-grid').waitFor({ timeout: 20000 });
  assert.ok(homeScreenRequests.length > 0, 'The home route must load its extracted screen chunk');
  await page.locator('.nav-item').filter({ hasText: 'الدروس حسب المستوى' }).click();
  await page.locator('.track-grid').waitFor();
  assert.ok(courseScreenRequests.length > 0, 'Opening the course route must fetch its extracted screen chunk');
  console.log('E2E: course screen loaded on route entry.');
  await page.locator('.course-card').first().click();
  await page.locator('.lesson-page').waitFor();
  assert.ok(lessonScreenRequests.length > 0, 'Opening a lesson must fetch its extracted lesson screen chunk');
  console.log('E2E: lesson screen loaded on route entry.');
  // Grammar Hub → the question-building legacy lesson is a visible route.
  await page.locator('.nav-item').filter({ hasText: 'القواعد' }).click();
  const questionGrammarCard = page.locator('.grammar-card').filter({ hasText: 'تكوين السؤال وأدوات الاستفهام' });
  await questionGrammarCard.locator('.grammar-card-toggle').click();
  await questionGrammarCard.locator('.grammar-original-link').click();
  await page.getByRole('heading', { name: 'كيفية السؤال باللغة الفرنسية' }).waitFor();
  assert.ok(questionsScreenRequests.length > 0, 'Opening the question-building lesson from Grammar Hub must fetch its extracted screen chunk');
  console.log('E2E: questions screen loaded through the visible Grammar Hub route.');

  // Grammar Hub → C'est / Il est lesson is another visible legacy route.
  await page.locator('.nav-item').filter({ hasText: 'القواعد' }).click();
  const cestGrammarCard = page.locator('.grammar-card').filter({ hasText: 'الفرق بين C’est و Il/Elle est' });
  await cestGrammarCard.locator('.grammar-card-toggle').click();
  await cestGrammarCard.locator('.grammar-original-link').click();
  await page.getByRole('heading', { name: 'الفرق بين C’est و Il est / Elle est' }).waitFor();
  assert.ok(cestScreenRequests.length > 0, 'Opening the C’est / Il est lesson from Grammar Hub must fetch its extracted screen chunk');
  console.log('E2E: CestIlEst screen loaded through the visible Grammar Hub route.');

  // Grammar Hub → spatial prepositions is another visible legacy route.
  await page.locator('.nav-item').filter({ hasText: 'القواعد' }).click();
  const placesGrammarCard = page.locator('.grammar-card').filter({ hasText: 'حروف الجر المكانية' });
  await placesGrammarCard.locator('.grammar-card-toggle').click();
  await placesGrammarCard.locator('.grammar-original-link').click();
  await page.getByRole('heading', { name: 'حروف الجر المكانية وأدوات التعريف المركّبة' }).waitFor();
  assert.ok(placesScreenRequests.length > 0, 'Opening the spatial prepositions lesson from Grammar Hub must fetch its extracted screen chunk');
  console.log('E2E: Places screen loaded through the visible Grammar Hub route.');

  await page.locator('.nav-item').filter({ hasText: 'الرئيسية' }).click();
  await page.locator('.content-grid').waitFor();

  assert.equal(lazyVocabularyRequests.length, 0, 'Initial app load must not fetch the vocabulary library chunk');
  assert.equal(progressDashboardRequests.length, 0, 'Initial app load must not fetch the progress dashboard chunk');

  // My Path → adaptive recommendations based on the seeded learner record.
  // The home and course routes above are asserted as independent lazy chunks.
  await page.locator('.nav-item').filter({ hasText: 'مساري وتقدّمي' }).click();
  page.setDefaultTimeout(12000);
  page.setDefaultNavigationTimeout(15000);
  await page.locator('#adaptive-title').waitFor();
  console.log('E2E 2/7: adaptive recommendations rendered.');
  const firstAction = page.locator('.adaptive-action-card').first();
  await firstAction.waitFor();
  assert.match(await firstAction.innerText(), /استرجاع المفردات المستحقة/);
  assert.match(await page.locator('.adaptive-action-card').nth(1).innerText(), /الأخطاء التي حان موعدها/);
  assert.match(await page.locator('.adaptive-action-card').nth(2).innerText(), /مفردات تتكرر فيها الأخطاء/);

  // The first recommendation opens Memory Studio and consumes one due recall card.
  await firstAction.getByRole('button', { name: /ابدأ هذه الخطوة/ }).click();
  await page.getByRole('heading', { name: 'مختبر الذاكرة' }).waitFor();
  await page.getByRole('button', { name: /ابدأ جلسة الذاكرة/ }).click();
  await page.getByText('باب', { exact: true }).waitFor();
  await page.getByRole('button', { name: /أظهر الإجابة ثم قيّم تذكّرك/ }).click();
  await page.locator('.memory-answer-reveal').waitFor();
  await page.locator('.memory-grade-grid button.grade-forgot').click();
  const memoryAfterGrade = await page.evaluate(key => {
    const state = JSON.parse(localStorage.getItem('ur-tracker-v1') || '{}');
    return state.memory && state.memory[key] ? state.memory[key].seen : null;
  }, testMemoryId);
  assert.equal(memoryAfterGrade, 2, 'Memory review must persist the completed recall attempt');
  console.log('E2E 3/7: due memory card graded and persisted.');

  // Run a real branching conversation: weak opening answer → repair route → shared close.
  await page.locator('.nav-item').filter({ hasText: 'محاكاة الحياة' }).click();
  await page.locator('.life-scenario-card').filter({ hasText: 'زيارة الطبيب' }).locator('.life-start-button').click();
  await page.locator('.life-choice').nth(2).click();
  await page.locator('.life-result-panel').waitFor();
  await page.getByRole('button', { name: 'تابع المسار' }).click();
  await assertRoute(page, 'مسار إعادة الصياغة');
  await page.locator('.life-choice').first().click();
  await page.getByRole('button', { name: 'تابع المسار' }).click();
  await assertRoute(page, 'المحطة الختامية');
  await page.locator('.life-choice').first().click();
  await page.getByRole('button', { name: 'إنهاء الموقف' }).click();
  await page.locator('.life-complete-card').waitFor();
  assert.match(await page.locator('.life-complete-copy').innerText(), /أكملت 3 تفاعلات/);

  const stateAfterLife = await page.evaluate(() => JSON.parse(localStorage.getItem('ur-tracker-v1') || '{}'));
  assert.equal(stateAfterLife.lifeSim?.['doctor-visit']?.attempts, 1, 'Completed conversation must persist a scenario attempt');
  assert.equal(stateAfterLife.lifeSim?.['doctor-visit']?.turns, 3, 'Branch traversal must still count three actual dialogue turns');
  console.log('E2E 4/7: weak answer → repair route → closing dialogue persisted.');

  // Returning to My Path must show the new life-simulation result in adaptive evidence.
  await page.locator('.life-complete-actions .life-secondary').click();
  await page.locator('.nav-item').filter({ hasText: 'مساري وتقدّمي' }).click();
  await page.locator('#adaptive-title').waitFor();
  assert.equal(await page.locator('.adaptive-evidence-card').nth(2).locator('strong').innerText(), '67%');

  // The progress dashboard is a separate route chunk and is fetched on demand.
  const pathTabs = page.locator('.subtabs button');
  await pathTabs.first().waitFor();
  const progressTab = pathTabs.nth(1);
  assert.match(await progressTab.innerText(), /تقدّمي/);
  await progressTab.click();
  await page.locator('.ur2-stats').waitFor();
  assert.ok(progressDashboardRequests.length > 0, 'Opening the progress tab must request the lazy dashboard chunk');
  console.log('E2E 5/7: progress dashboard loaded on tab entry.');

  // Return to My Path before checking the separate vocabulary route chunk.
  await page.locator('.subtabs button').first().click();
  await page.locator('#adaptive-title').waitFor();

  // Section-only vocabulary data must be fetched only after its section is opened.
  await page.locator('.nav-item').filter({ hasText: 'المفردات' }).click();
  await page.locator('.vocabulary-page').waitFor();
  assert.ok(lazyVocabularyRequests.length > 0, 'Opening the vocabulary section must request its deferred dataset chunk');
  console.log('E2E 6/7: vocabulary dataset loaded on section entry, not initial page load.');

  // A separate mobile session verifies the mobile shortcut and responsive adaptive panel.
  const mobile = await browser.newContext({ viewport: { width: 375, height: 667 }, deviceScaleFactor: 1 });
  await mobile.addInitScript(() => {
    localStorage.setItem('ur-guest', '1');
    localStorage.setItem('ur-tracker-v1', JSON.stringify({ v: 1, level: 'A1' }));
  });
  const mobilePage = await mobile.newPage();
  mobilePage.on('pageerror', error => browserErrors.push('mobile: ' + error.message));
  await mobilePage.goto(origin, { waitUntil: 'domcontentloaded' });
  await mobilePage.locator('.app-shell').waitFor({ timeout: 20000 });
  await mobilePage.locator('.ur2-tabbar button[aria-label="مساري"]').click();
  mobilePage.setDefaultTimeout(12000);
  mobilePage.setDefaultNavigationTimeout(15000);
  await mobilePage.locator('.adaptive-panel').waitFor();
  console.log('E2E 7/7: mobile adaptive coach rendered.');
  const overflow = await mobilePage.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert.ok(overflow <= 2, 'Adaptive coach must not create horizontal overflow on a 375px mobile viewport');
  await mobile.close();

  assert.deepEqual(browserErrors, [], 'Browser runtime must not throw uncaught JavaScript errors');
  console.log('PASS: desktop learner journey — adaptive prioritization, memory recall persistence, weak-answer branching, shared conversation close, progress feedback, deferred progress dashboard and vocabulary loading on tab/route entry; mobile navigation and responsive layout.');
} finally {
  await browser.close();
  server.kill('SIGTERM');
}

async function assertRoute(page, expected) {
  const actual = await page.locator('.life-route-label').innerText();
  assert.equal(actual, expected, 'Life Simulation should visibly identify the active branch');
}
