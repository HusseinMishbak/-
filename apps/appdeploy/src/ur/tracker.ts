// متتبّع التقدّم الموحّد: الدروس الموسّعة، DELF، البودكاست، البطاقات، النطق، الدقائق والأيام المتتالية
// يُحفظ في المتصفح فوراً، ويُزامَن مع حساب الدارس على الخادم (عند تسجيل الدخول)
import { useEffect, useState } from 'react';
import { api } from '@appdeploy/client';
import { scheduleMemoryReview, type MemoryGrade, type MemoryReviewRec } from './memoryEngine';

export type LessonRec = { score: number; date: string };
export type LessonAttempt = { score: number; date: string; at: number };
export type DelfRec = { total: number; pass: boolean; parts: number[]; date: string; at?: number };
export type DraftRec = { text: string; at: number };
export type LifeSimulationRec = { attempts: number; completed: number; bestScore: number; lastScore: number; turns: number; lastAt: number };
export type ExtraVocabRec = { ar: string; level: string; sources: string[] };
export type TrackerState = {
  v: 1;
  lessons: Record<string, LessonRec>;
  delf: Record<string, DelfRec>;
  podcast: Record<string, number>;
  srs: Record<string, number>;
  pron: { n: number; best: number; sum: number };
  minutes: Record<string, number>; // يوم ← دقائق
  days: string[];
  level: string | null;
  placement: string | null;
  games: Record<string, Record<string, number>>; // حزمة ← لعبة ← أفضل نسبة
  courseDone?: Record<string, string[]>; // إكمال وحدات المناهج، منفصل عن درجات الاختبارات
  extraVocab?: Record<string, ExtraVocabRec>; // مفردات أضافها الطالب من مناهج A1.2/A1.3 للمراجعة
  xp: number;
  xpDays: Record<string, number>;
  mastery?: { level: string; pct: number };
  review?: Record<string, ReviewRec>; // أسئلة أخطأ فيها الطالب: مراجعة متباعدة
  srsMeta?: Record<string, WordMeta>; // سجلّ كل كلمة: موعد المراجعة والنسيان
  memory?: Record<string, MemoryReviewRec>; // سجل مختبر الذاكرة المستقل
  lifeSim?: Record<string, LifeSimulationRec>; // سجل المواقف العملية ومحاكاة الحياة
  lessonHistory?: Record<string, LessonAttempt[]>;
  delfHistory?: Record<string, DelfRec[]>;
  drafts?: Record<string, DraftRec>; // مسودات كتابة متزامنة للحساب عند تسجيل الدخول
};
// عنصر في طابور المراجعة: نص السؤال نفسه + صندوق لايتنر + موعد المراجعة التالية
export type ReviewRec = { item: Record<string, unknown>; src: string; box: number; due: string; ok: number; ko: number; last: string; at?: number };
export type WordMeta = { due: string; seen: number; ko: number; lapses: number; lastAt?: number };
// فواصل المراجعة بالأيام لكل صندوق (0 = اليوم)
export const SRS_DAYS = [0, 1, 3, 7, 14, 30];

const KEY = 'ur-tracker-v1';
const blank = (): TrackerState => ({ v: 1, lessons: {}, delf: {}, podcast: {}, srs: {}, pron: { n: 0, best: 0, sum: 0 }, minutes: {}, days: [], level: null, placement: null, games: {}, courseDone: {}, extraVocab: {}, memory: {}, lifeSim: {}, xp: 0, xpDays: {}, lessonHistory: {}, delfHistory: {}, drafts: {} });

function load(): TrackerState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...blank(), ...(JSON.parse(raw) as Partial<TrackerState>) } as TrackerState;
  } catch {
    // ignore
  }
  return blank();
}

let S: TrackerState = load();
let cloud: 'off' | 'loading' | 'on' | 'error' = 'off';
let teacherName: string | null = null;
let timer: number | undefined;
let timerAt = 0;

export function today(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function emit() {
  window.dispatchEvent(new Event('ur-tracker'));
}

// جدولة الرفع: الأحداث المهمة بعد ثوانٍ، ودقائق الدراسة كل دقيقتين على الأكثر
function schedule(ms: number) {
  if (cloud !== 'on') return;
  if (timerAt && timerAt <= Date.now() + ms) return;
  window.clearTimeout(timer);
  timerAt = Date.now() + ms;
  timer = window.setTimeout(() => {
    timerAt = 0;
    void flush();
  }, ms);
}

function persist(sync = true, ms = 2500) {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch {
    // ignore
  }
  emit();
  if (sync) schedule(ms);
}

async function flush() {
  if (cloud !== 'on') return;
  try {
    await api.post('/api/ur-state', { state: S });
  } catch {
    // يبقى محفوظاً محلياً ويُعاد في الحفظ التالي
  }
}

function trimDays() {
  const keys = Object.keys(S.minutes).sort();
  if (keys.length > 150) keys.slice(0, keys.length - 150).forEach(k => delete S.minutes[k]);
  S.days = Array.from(new Set(S.days)).sort().slice(-150);
}

export function markDay() {
  const d = today();
  if (!S.days.includes(d)) {
    S.days.push(d);
    trimDays();
  }
}

// دمج حالتين بالاحتفاظ بالأفضل من كل منهما
export function merge(a: TrackerState, b: Partial<TrackerState>): TrackerState {
  const m: TrackerState = { ...blank(), ...a, lessons: { ...a.lessons }, delf: { ...a.delf }, podcast: { ...a.podcast }, srs: { ...a.srs }, minutes: { ...a.minutes }, games: { ...(a.games || {}) }, courseDone: { ...(a.courseDone || {}) }, extraVocab: { ...(a.extraVocab || {}) }, memory: { ...(a.memory || {}) }, lifeSim: { ...(a.lifeSim || {}) }, xpDays: { ...(a.xpDays || {}) }, lessonHistory: { ...(a.lessonHistory || {}) }, delfHistory: { ...(a.delfHistory || {}) }, drafts: { ...(a.drafts || {}) } };
  for (const [k, v] of Object.entries(b.lessons || {})) if (!m.lessons[k] || v.score > m.lessons[k].score) m.lessons[k] = v;
  for (const [k, v] of Object.entries(b.delf || {})) {
    const old = m.delf[k];
    if (!old || (v.at || Date.parse(v.date) || 0) >= (old.at || Date.parse(old.date) || 0)) m.delf[k] = v;
  }
  for (const [k, v] of Object.entries(b.podcast || {})) m.podcast[k] = Math.max(v, m.podcast[k] || 0);
  for (const [k, v] of Object.entries(b.srs || {})) {
    const oldMeta = a.srsMeta?.[k];
    const newMeta = b.srsMeta?.[k];
    if (!oldMeta && !newMeta) {
      m.srs[k] = Math.max(v, m.srs[k] ?? 0);
      continue;
    }
    const remoteIsNewer = !oldMeta || (!!newMeta && (
      (newMeta.lastAt || 0) > (oldMeta.lastAt || 0) ||
      ((newMeta.lastAt || 0) === (oldMeta.lastAt || 0) && newMeta.seen > oldMeta.seen)
    ));
    if (remoteIsNewer) m.srs[k] = v;
  }
  for (const [k, v] of Object.entries(b.minutes || {})) m.minutes[k] = Math.max(v, m.minutes[k] || 0);
  for (const [k, v] of Object.entries(b.courseDone || {})) {
    const merged = new Set([...(m.courseDone?.[k] || []), ...(Array.isArray(v) ? v : [])]);
    m.courseDone = { ...(m.courseDone || {}), [k]: Array.from(merged).slice(-120) };
  }
  for (const [word, v] of Object.entries(b.extraVocab || {})) {
    const previous = m.extraVocab?.[word];
    const sources = Array.from(new Set([...(previous?.sources || []), ...(v?.sources || [])]));
    m.extraVocab = {
      ...(m.extraVocab || {}),
      [word]: {
        ar: v?.ar || previous?.ar || '',
        level: v?.level || previous?.level || 'A1',
        sources,
      },
    };
  }
  for (const [k, v] of Object.entries(b.games || {})) {
    const cur = { ...(m.games[k] || {}) };
    for (const [g, pct] of Object.entries(v || {})) cur[g] = Math.max(Number(pct) || 0, cur[g] || 0);
    m.games[k] = cur;
  }
  for (const [k, v] of Object.entries(b.xpDays || {})) m.xpDays[k] = Math.max(v, m.xpDays[k] || 0);
  m.xp = Math.max(a.xp || 0, b.xp || 0);
  m.mastery = a.mastery || b.mastery;
  m.review = { ...(a.review || {}) };
  for (const [k, v] of Object.entries(b.review || {})) if (v && (!m.review[k] || (v.at || Date.parse(v.last) || 0) > (m.review[k].at || Date.parse(m.review[k].last) || 0))) m.review[k] = v;
  m.srsMeta = { ...(a.srsMeta || {}) };
  for (const [k, v] of Object.entries(b.srsMeta || {})) {
    const old = m.srsMeta[k];
    if (v && (!old || (v.lastAt || 0) > (old.lastAt || 0) || ((v.lastAt || 0) === (old.lastAt || 0) && v.seen > old.seen))) m.srsMeta[k] = v;
  }
  m.memory = { ...(a.memory || {}) };
  for (const [id, record] of Object.entries(b.memory || {})) {
    const old = m.memory[id];
    if (record && (!old || record.lastAt > old.lastAt || (record.lastAt === old.lastAt && record.seen > old.seen))) m.memory[id] = record;
  }
  m.lifeSim = { ...(a.lifeSim || {}) };
  for (const [id, record] of Object.entries(b.lifeSim || {})) {
    if (!record) continue;
    const old = m.lifeSim[id];
    m.lifeSim[id] = {
      attempts: Math.max(old?.attempts || 0, record.attempts || 0),
      completed: Math.max(old?.completed || 0, record.completed || 0),
      bestScore: Math.max(old?.bestScore || 0, record.bestScore || 0),
      lastScore: !old || record.lastAt >= old.lastAt ? record.lastScore : old.lastScore,
      turns: !old || record.lastAt >= old.lastAt ? record.turns : old.turns,
      lastAt: Math.max(old?.lastAt || 0, record.lastAt || 0),
    };
  }
  m.lessonHistory = { ...(a.lessonHistory || {}) };
  for (const [k, rows] of Object.entries(b.lessonHistory || {})) {
    const byAt = new Map<number, LessonAttempt>();
    for (const row of [...(m.lessonHistory[k] || []), ...(rows || [])]) if (row && Number.isFinite(row.at)) byAt.set(row.at, row);
    m.lessonHistory[k] = [...byAt.values()].sort((x, y) => x.at - y.at).slice(-12);
  }
  m.delfHistory = { ...(a.delfHistory || {}) };
  for (const [k, rows] of Object.entries(b.delfHistory || {})) {
    const byAt = new Map<number, DelfRec>();
    for (const row of [...(m.delfHistory[k] || []), ...(rows || [])]) if (row && Number.isFinite(row.at)) byAt.set(row.at || 0, row);
    m.delfHistory[k] = [...byAt.values()].sort((x, y) => (x.at || 0) - (y.at || 0)).slice(-20);
  }
  m.drafts = { ...(a.drafts || {}) };
  for (const [k, v] of Object.entries(b.drafts || {})) if (v && (!m.drafts[k] || v.at > m.drafts[k].at)) m.drafts[k] = v;
  m.days = Array.from(new Set([...(a.days || []), ...(b.days || [])])).sort().slice(-150);
  const bp = b.pron || { n: 0, best: 0, sum: 0 };
  m.pron = a.pron.n >= (bp.n || 0) ? a.pron : { n: bp.n || 0, best: bp.best || 0, sum: bp.sum || 0 };
  m.pron.best = Math.max(a.pron.best, bp.best || 0);
  m.level = a.level || b.level || null;
  m.placement = a.placement || b.placement || null;
  return m;
}

// يُستدعى بعد تسجيل الدخول: يجلب الحالة من الحساب ويدمجها
export async function initCloud(): Promise<void> {
  if (cloud === 'loading' || cloud === 'on') return;
  cloud = 'loading';
  emit();
  try {
    const res = await api.get('/api/ur-state');
    const remote = res.data?.state as Partial<TrackerState> | null;
    teacherName = res.data?.teacherName || null;
    if (remote && typeof remote === 'object') S = merge(S, remote);
    cloud = 'on';
    persist(false);
    await flush();
  } catch {
    cloud = 'error';
    emit();
  }
}

export function syncStatus() {
  return cloud;
}
export function linkedTeacher() {
  return teacherName;
}
export async function linkTeacher(code: string): Promise<string> {
  const res = await api.post('/api/ur-state/link', { code: code.trim().toUpperCase() });
  teacherName = res.data?.teacherName || null;
  emit();
  await flush();
  return teacherName || '';
}

export function getState(): TrackerState {
  return S;
}

export function getDraft(key: string): string {
  return S.drafts?.[key]?.text || '';
}

export function saveDraft(key: string, text: string): void {
  const id = key.trim().slice(0, 90);
  if (!id) return;
  const drafts = { ...(S.drafts || {}), [id]: { text: text.slice(0, 5000), at: Date.now() } };
  const keep = Object.entries(drafts).sort((a, b) => b[1].at - a[1].at).slice(0, 24);
  S.drafts = Object.fromEntries(keep);
  persist(true, 3000);
}

// ---------- تسجيل الأحداث ----------
export function recordLesson(id: string, pct: number, words: string[] = []) {
  const score = Math.max(0, Math.min(100, Number(pct) || 0));
  const at = Date.now();
  const prev = S.lessons[id];
  if (!prev || score > prev.score) S.lessons[id] = { score, date: today() };
  const history = { ...(S.lessonHistory || {}) };
  history[id] = [...(history[id] || []), { score, date: today(), at }].slice(-12);
  S.lessonHistory = history;
  words.forEach(w => {
    if (S.srs[w] == null) S.srs[w] = 0;
  });
  markDay();
  persist();
}

export function recordCourseUnit(courseId: string, unitId: string) {
  const course = courseId.trim().slice(0, 24);
  const unit = unitId.trim().slice(0, 40);
  if (!course || !unit) return;
  const current = S.courseDone?.[course] || [];
  if (current.includes(unit)) return;
  S.courseDone = { ...(S.courseDone || {}), [course]: [...current, unit].slice(-120) };
  markDay();
  persist();
}

export function recordDelf(id: string, total: number, pass: boolean, parts: number[]) {
  const rec: DelfRec = { total, pass, parts, date: today(), at: Date.now() };
  S.delf[id] = rec;
  const history = { ...(S.delfHistory || {}) };
  history[id] = [...(history[id] || []), rec].slice(-20);
  S.delfHistory = history;
  markDay();
  persist();
}

export function recordPodcast(n: number, pct: number) {
  S.podcast[String(n)] = Math.max(pct, S.podcast[String(n)] || 0);
  markDay();
  persist();
}

export function addDays(n: number, from = new Date()): string {
  const d = new Date(from);
  d.setDate(d.getDate() + n);
  return today(d);
}

export function addVocabWord(fr: string, ar: string, level = 'A1', source = 'a12'): boolean {
  const word = fr.trim().slice(0, 100);
  const meaning = ar.trim().slice(0, 180);
  const origin = source.trim().slice(0, 20);
  if (!word || !meaning || !origin) return false;

  const previous = S.extraVocab?.[word];
  const sources = Array.from(new Set([...(previous?.sources || []), origin]));
  S.extraVocab = {
    ...(S.extraVocab || {}),
    [word]: { ar: meaning, level: level.trim().slice(0, 12) || 'A1', sources },
  };
  if (S.srs[word] == null) S.srs[word] = 0;
  const meta = { ...(S.srsMeta || {}) };
  if (!meta[word]) meta[word] = { due: today(), seen: 0, ko: 0, lapses: 0, lastAt: Date.now() };
  S.srsMeta = meta;
  markDay();
  persist();
  return true;
}

export function recordCard(word: string, known: boolean) {
  const prev = S.srs[word] || 0;
  const box = known ? Math.min(5, prev + 1) : 0;
  S.srs[word] = box;
  const meta = { ...(S.srsMeta || {}) };
  const m = meta[word] || { due: today(), seen: 0, ko: 0, lapses: 0 };
  meta[word] = { due: addDays(known ? SRS_DAYS[box] : 0), seen: m.seen + 1, ko: m.ko + (known ? 0 : 1), lapses: m.lapses + (!known && prev >= 3 ? 1 : 0), lastAt: Date.now() };
  S.srsMeta = meta;
  markDay();
  persist();
}

export function recordLifeSimulation(id: string, score: number, turns: number): void {
  const key = id.trim().slice(0, 60);
  if (!/^[a-z0-9-]+$/.test(key)) return;
  const normalizedScore = Math.max(0, Math.min(100, Math.round(Number(score) || 0)));
  const normalizedTurns = Math.max(0, Math.min(20, Math.round(Number(turns) || 0)));
  const previous = S.lifeSim?.[key];
  const next = {
    attempts: (previous?.attempts || 0) + 1,
    completed: (previous?.completed || 0) + 1,
    bestScore: Math.max(previous?.bestScore || 0, normalizedScore),
    lastScore: normalizedScore,
    turns: normalizedTurns,
    lastAt: Date.now(),
  };
  S.lifeSim = { ...(S.lifeSim || {}), [key]: next };
  markDay();
  persist();
}

export function recordMemoryReview(id: string, grade: MemoryGrade): void {
  const key = id.trim().slice(0, 220);
  if (!key) return;
  const memory = { ...(S.memory || {}) };
  memory[key] = scheduleMemoryReview(memory[key], grade);
  S.memory = memory;
  markDay();
  persist();
}

// ---------- المراجعة الذكية للأسئلة (قواعد، مفردات، إملاء…) ----------
export function itemId(item: Record<string, unknown>): string {
  const txt = JSON.stringify([item.t, item.q, item.s, item.a, item.w, item.pairs]);
  let h = 5381;
  for (let i = 0; i < txt.length; i += 1) h = ((h * 33) ^ txt.charCodeAt(i)) >>> 0;
  return 'r' + h.toString(36);
}

// يُستدعى بعد كل محاولة أولى لسؤال: الخطأ يدخل الطابور، والصواب يرفع صندوق السؤال إن كان في الطابور
export function trackItem(item: Record<string, unknown>, ok: boolean, src: string) {
  const id = itemId(item);
  const rv = { ...(S.review || {}) };
  const cur = rv[id];
  if (!cur && ok) return;
  const box = ok ? Math.min(5, (cur?.box || 0) + 1) : 0;
  rv[id] = { item, src: cur?.src || src, box, due: addDays(ok ? SRS_DAYS[box] : 0), ok: (cur?.ok || 0) + (ok ? 1 : 0), ko: (cur?.ko || 0) + (ok ? 0 : 1), last: today(), at: Date.now() };
  // سقف الطابور: تُحذف الأسئلة المتقنة الأقدم أولاً
  const ids = Object.keys(rv);
  if (ids.length > 180) ids.sort((x, y) => rv[y].box - rv[x].box || rv[x].last.localeCompare(rv[y].last)).slice(0, ids.length - 180).forEach(k => delete rv[k]);
  S.review = rv;
  markDay();
  persist();
}

export function reviewStats() {
  const t = today();
  const all = Object.entries(S.review || {});
  return {
    all,
    due: all.filter(([, r]) => r.due <= t && r.box < 5),
    learning: all.filter(([, r]) => r.box > 0 && r.box < 5).length,
    mastered: all.filter(([, r]) => r.box >= 5).length,
  };
}

// حالة كل كلمة: تعلّمها، يتذكرها، يخطئ بها، نسيها، تحتاج مراجعة
export function vocabStats() {
  const t = today();
  const meta = S.srsMeta || {};
  const words = Object.keys(S.srs);
  const remembered = words.filter(w => S.srs[w] >= 3);
  const forgotten = words.filter(w => (meta[w]?.lapses || 0) > 0 && S.srs[w] < 3);
  const weak = words.filter(w => (meta[w]?.ko || 0) > 0 && S.srs[w] <= 1 && !forgotten.includes(w));
  const due = words.filter(w => (meta[w] ? meta[w].due <= t : S.srs[w] < 3));
  return { learned: words.length, remembered, weak, forgotten, due };
}

export function recordPron(pct: number) {
  S.pron = { n: S.pron.n + 1, best: Math.max(S.pron.best, pct), sum: (S.pron.sum || 0) + pct };
  markDay();
  persist();
}

// نتيجة لعبة: تُحفظ أفضل نسبة لكل لعبة في الحزمة وتُضاف نقاط الخبرة
export function recordGame(packId: string, game: string, pct: number, xp: number) {
  const cur = { ...(S.games[packId] || {}) };
  cur[game] = Math.max(pct, cur[game] || 0);
  S.games = { ...S.games, [packId]: cur };
  S.xp = (S.xp || 0) + xp;
  const d = today();
  S.xpDays = { ...S.xpDays, [d]: (S.xpDays[d] || 0) + xp };
  const keys = Object.keys(S.xpDays).sort();
  if (keys.length > 60) keys.slice(0, keys.length - 60).forEach(k => delete S.xpDays[k]);
  markDay();
  persist();
}

export function setMastery(level: string, pct: number) {
  if (S.mastery && S.mastery.level === level && S.mastery.pct === pct) return;
  S.mastery = { level, pct };
  persist();
}

// نجوم الحزمة: نجمة ≥40%، نجمتان ≥70%، ثلاث نجوم ≥90% في لعبتين مختلفتين على الأقل
export function packStars(packId: string): number {
  const v = Object.values(S.games[packId] || {});
  if (!v.length) return 0;
  const best = Math.max(...v);
  if (best >= 90 && v.filter(x => x >= 90).length >= 2) return 3;
  if (best >= 70) return 2;
  if (best >= 40) return 1;
  return 0;
}

export const RANKS: [number, string, string][] = [
  [0, 'Curieux', 'فضولي'],
  [300, 'Explorateur', 'مستكشف'],
  [1000, 'Voyageur', 'رحّالة'],
  [2500, 'Expert', 'خبير'],
  [5000, 'Maître', 'أستاذ'],
];
export function rank(xp = S.xp || 0) {
  let i = 0;
  RANKS.forEach((r, k) => {
    if (xp >= r[0]) i = k;
  });
  const next = i + 1 < RANKS.length ? RANKS[i + 1] : undefined;
  return { i, fr: RANKS[i][1], ar: RANKS[i][2], from: RANKS[i][0], to: next ? next[0] : null };
}
export const DAILY_XP = 150;
export function todayXp() {
  return S.xpDays[today()] || 0;
}

export function setLevel(level: string) {
  S.level = level;
  persist();
}

export function setPlacement(level: string) {
  S.level = level;
  S.placement = level;
  markDay();
  persist();
}

// ---------- الإحصاءات ----------
export function streak(): number {
  const set = new Set(S.days);
  const d = new Date();
  if (!set.has(today(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(today(d))) {
    n += 1;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function lastDays(n: number): { day: string; label: string; min: number }[] {
  const out: { day: string; label: string; min: number }[] = [];
  const names = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
  for (let i = n - 1; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const k = today(d);
    out.push({ day: k, label: n > 7 ? String(d.getDate()) : names[d.getDay()], min: S.minutes[k] || 0 });
  }
  return out;
}

export function weekMinutes(): number {
  return lastDays(7).reduce((s, x) => s + x.min, 0);
}

export function knownWords(): number {
  return Object.values(S.srs).filter(x => x >= 3).length;
}

export function lessonAverage(): number {
  const sc = Object.values(S.lessons).map(x => x.score);
  return sc.length ? Math.round(sc.reduce((a, b) => a + b, 0) / sc.length) : 0;
}

// رمز التقدّم لنقله إلى جهاز آخر أو إرساله للمدرّس
export function exportCode(): string {
  return btoa(unescape(encodeURIComponent(JSON.stringify(S))));
}
export function importCode(code: string): boolean {
  try {
    const r = JSON.parse(decodeURIComponent(escape(atob(code.trim())))) as Partial<TrackerState>;
    if (!r || typeof r !== 'object') return false;
    S = merge(S, r);
    persist();
    return true;
  } catch {
    return false;
  }
}
export function decodeCode(code: string): Partial<TrackerState> | null {
  try {
    return JSON.parse(decodeURIComponent(escape(atob(code.trim())))) as Partial<TrackerState>;
  } catch {
    return null;
  }
}

// ---------- عدّاد وقت الدراسة الفعلي ----------
let lastActive = Date.now();
let acc = 0;
let started = false;
export function startActivityClock() {
  if (started || typeof window === 'undefined') return;
  started = true;
  window.addEventListener('pagehide', () => {
    if (timerAt) void flush();
  });
  const bump = () => {
    lastActive = Date.now();
  };
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => window.addEventListener(ev, bump, { passive: true }));
  window.setInterval(() => {
    const speaking = 'speechSynthesis' in window && window.speechSynthesis.speaking;
    if (document.visibilityState !== 'visible') return;
    if (!speaking && Date.now() - lastActive > 120000) return;
    acc += 15;
    if (acc >= 60) {
      acc = 0;
      const d = today();
      S.minutes[d] = (S.minutes[d] || 0) + 1;
      markDay();
      persist(true, 120000);
    }
  }, 15000);
}

// خطاف React لإعادة الرسم عند تغيّر الحالة
export function useTracker(): TrackerState {
  const [, set] = useState(0);
  useEffect(() => {
    const f = () => set(x => x + 1);
    window.addEventListener('ur-tracker', f);
    return () => window.removeEventListener('ur-tracker', f);
  }, []);
  return S;
}
