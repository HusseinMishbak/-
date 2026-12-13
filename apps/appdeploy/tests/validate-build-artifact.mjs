import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const dist = resolve(process.argv[2] || 'dist');
assert.ok(existsSync(join(dist, 'index.html')), 'Vite build must emit dist/index.html');

const html = readFileSync(join(dist, 'index.html'), 'utf8');
assert.match(html, /منصة أور لتعلم الفرنسية/, 'Built HTML must retain the Arabic UR document title');
assert.match(html, /<div id="root"><\/div>/, 'Built HTML must retain the React mount point');

const assetRefs = [...html.matchAll(/(?:src|href)="\.\/(assets\/[^"]+)"/g)].map(match => match[1]);
assert.ok(assetRefs.some(path => /\.js$/.test(path)), 'Built HTML must reference a JavaScript entry bundle');
assert.ok(assetRefs.some(path => /\.css$/.test(path)), 'Built HTML must reference a CSS bundle');
for (const asset of assetRefs) {
  assert.ok(existsSync(join(dist, asset)), 'HTML references a missing built asset: ' + asset);
}

const walk = directory => readdirSync(directory).flatMap(name => {
  const full = join(directory, name);
  return statSync(full).isDirectory() ? walk(full) : [full];
});
const assets = walk(join(dist, 'assets'));
const scripts = assets.filter(file => /\.js$/.test(file));
assert.ok(scripts.length >= 2, 'Expected application and vendor JavaScript chunks');
assert.ok(assets.some(file => /\.css$/.test(file)), 'Expected extracted application styles');

const allJavaScript = scripts.map(file => readFileSync(file, 'utf8')).join('\n');
assert.ok(allJavaScript.includes('مدرّب التعلّم التكيفي'), 'Adaptive coach UI must be present in built bundles');
assert.ok(allJavaScript.includes('مسار إعادة الصياغة'), 'Branched Life Simulation UI must be present in built bundles');
assert.ok(!/from\s*['"]@appdeploy\/client['"]/.test(allJavaScript), 'Build must resolve the injected AppDeploy client import through the CI-only adapter');


const entryMatch = html.match(/<script[^>]+src="([^"]+js)"/);
assert.ok(entryMatch, 'Built HTML must expose the application entry script');
const entryBytes = statSync(join(dist, entryMatch[1])).size;
// Previous CI build shipped a 1,166 kB entry bundle. This budget checks that
// section-only datasets are genuinely deferred instead of merely renamed.
assert.ok(entryBytes < 800_000, 'Application entry bundle must stay below 800 kB after deferred-content splitting; got ' + entryBytes + ' bytes.');

const lazyContentChunks = scripts.filter(file => /(vocabularyLibrary|a11Exams|podcastData|HomeScreen|CourseScreen|LessonScreen|A1ExamScreen|QuestionsScreen|CestIlEstScreen|PlacesScreen)/i.test(file));
assert.ok(lazyContentChunks.length >= 10, 'Expected separate lazy chunks for the home screen, course screen, lesson screen, A1 exam screen, questions screen, C’est / Il est screen, places screen, vocabulary library, A1 exam models and lesson podcast data.');
assert.ok(!assetRefs.some(path => /(vocabularyLibrary|a11Exams|podcastData)/i.test(path)), 'Section-only content chunks must not be preloaded by the initial HTML.');

const totalBytes = [...walk(dist)].reduce((sum, file) => sum + statSync(file).size, 0);
assert.ok(totalBytes > 100_000, 'Build output is unexpectedly small; check for missing application bundles');

console.log('PASS: Vite distribution contains HTML, mount point, JS/CSS assets, adaptive coach and branching simulation bundles.');
console.log('Build output: ' + relative(process.cwd(), dist) + ' · ' + assets.length + ' assets · ' + totalBytes + ' bytes.');
console.log('Initial application entry: ' + entryBytes + ' bytes · deferred content chunks: ' + lazyContentChunks.length + '.');
