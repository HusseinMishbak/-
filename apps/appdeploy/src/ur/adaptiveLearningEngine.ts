export type AdaptiveLessonAttempt = { score: number; date?: string; at?: number };
export type AdaptiveState = {
  level?: string | null;
  placement?: string | null;
  lessons?: Record<string, { score: number; date?: string }>;
  lessonHistory?: Record<string, AdaptiveLessonAttempt[]>;
  delfHistory?: Record<string, Array<{ total: number; pass: boolean; parts: number[]; date?: string; at?: number }>>;
  review?: Record<string, { box: number; due: string; ok?: number; ko?: number }>;
  srs?: Record<string, number>;
  srsMeta?: Record<string, { due?: string; seen?: number; ko?: number; lapses?: number }>;
  memory?: Record<string, { box: number; due: string; seen?: number; lapses?: number; lastGrade?: string }>;
  lifeSim?: Record<string, { attempts: number; completed: number; bestScore: number; lastScore: number; turns: number; lastAt: number }>;
  pron?: { n: number; best: number; sum: number };
  minutes?: Record<string, number>;
  days?: string[];
};

export type AdaptiveActionType = 'memory' | 'review' | 'flashcards' | 'lesson' | 'life' | 'pronunciation' | 'placement' | 'course';

export type AdaptiveAction = {
  id: string;
  type: AdaptiveActionType;
  title: string;
  reason: string;
  duration: number;
  lessonId?: string;
};

export type AdaptivePlan = {
  level: string;
  levelSource: 'placement' | 'selected' | 'default';
  evidenceLabel: string;
  evidenceSources: number;
  weeklyMinutes: number;
  lessonAverage: number | null;
  lessonAttempts: number;
  lessonEvidenceLabel: 'history' | 'best-scores' | 'none';
  weakLessonId: string | null;
  weakLessonAverage: number | null;
  reviewDue: number;
  memoryDue: number;
  weakWords: number;
  lifeAverage: number | null;
  lifeScenarios: number;
  pronunciationAverage: number | null;
  pronunciationAttempts: number;
  recommendations: AdaptiveAction[];
  sessionMinutes: number;
  explanation: string;
};

const LEVELS = ['Pré-A1', 'A1', 'A2', 'B1', 'B2', 'C1'];

function localDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return year + '-' + month + '-' + day;
}

function safeNumber(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function clampScore(value: unknown): number {
  return Math.max(0, Math.min(100, safeNumber(value)));
}

function validDue(due: unknown, today: string): boolean {
  return typeof due === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(due) && due <= today;
}

function average(values: number[]): number | null {
  return values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : null;
}

function collectLessonEvidence(state: AdaptiveState) {
  const history: Array<{ id: string; score: number; at: number }> = [];
  Object.entries(state.lessonHistory || {}).forEach(([id, attempts]) => {
    (Array.isArray(attempts) ? attempts : []).forEach(attempt => {
      const score = clampScore(attempt?.score);
      const at = safeNumber(attempt?.at) || (attempt?.date ? Date.parse(attempt.date) || 0 : 0);
      if (at > 0) history.push({ id, score, at });
    });
  });
  history.sort((a, b) => b.at - a.at);

  if (history.length) {
    const recent = history.slice(0, 8);
    const byLesson = new Map<string, number[]>();
    history.forEach(attempt => {
      const list = byLesson.get(attempt.id) || [];
      if (list.length < 3) list.push(attempt.score);
      byLesson.set(attempt.id, list);
    });
    const weak = [...byLesson.entries()]
      .map(([id, scores]) => ({ id, average: average(scores) ?? 100, at: history.find(item => item.id === id)?.at || 0 }))
      .filter(item => item.average < 70)
      .sort((a, b) => a.average - b.average || b.at - a.at)[0];
    return {
      scores: recent.map(item => item.score),
      attempts: history.length,
      evidence: 'history' as const,
      weakLessonId: weak?.id || null,
      weakLessonAverage: weak?.average ?? null,
    };
  }

  const best = Object.entries(state.lessons || {})
    .map(([id, record]) => ({ id, score: clampScore(record?.score) }))
    .filter(record => Number.isFinite(record.score));
  const weak = best.filter(item => item.score < 70).sort((a, b) => a.score - b.score)[0];
  return {
    scores: best.slice(0, 8).map(item => item.score),
    attempts: best.length,
    evidence: best.length ? 'best-scores' as const : 'none' as const,
    weakLessonId: weak?.id || null,
    weakLessonAverage: weak?.score ?? null,
  };
}

function getWeeklyMinutes(minutes: Record<string, number> | undefined, now: Date): number {
  const values = minutes || {};
  let total = 0;
  for (let offset = 0; offset < 7; offset += 1) {
    const day = new Date(now);
    day.setDate(day.getDate() - offset);
    total += Math.max(0, safeNumber(values[localDateKey(day)]));
  }
  return Math.round(total);
}

type AdaptiveSignals = Pick<AdaptivePlan,
  | 'level'
  | 'lessonAverage'
  | 'lessonAttempts'
  | 'lessonEvidenceLabel'
  | 'weakLessonId'
  | 'weakLessonAverage'
  | 'reviewDue'
  | 'memoryDue'
  | 'weakWords'
  | 'lifeAverage'
  | 'lifeScenarios'
  | 'pronunciationAverage'
  | 'pronunciationAttempts'
>;

function nextActions(signals: AdaptiveSignals): AdaptiveAction[] {
  const actions: AdaptiveAction[] = [];
  const add = (action: AdaptiveAction) => {
    if (actions.length < 3 && !actions.some(existing => existing.type === action.type)) actions.push(action);
  };

  if (signals.memoryDue > 0) {
    const duration = Math.min(15, Math.max(5, Math.round(signals.memoryDue * 0.6)));
    add({
      id: 'memory-due',
      type: 'memory',
      title: 'استرجاع المفردات المستحقة',
      reason: 'لديك ' + signals.memoryDue + ' بطاقة في مختبر الذاكرة حان موعد استرجاعها. ابدأ بها قبل إضافة مفردات جديدة.',
      duration,
    });
  }

  if (signals.reviewDue > 0) {
    const duration = Math.min(15, Math.max(5, Math.round(signals.reviewDue * 0.5)));
    add({
      id: 'review-due',
      type: 'review',
      title: 'معالجة الأخطاء التي حان موعدها',
      reason: 'طابور المراجعة يحتوي ' + signals.reviewDue + ' سؤالاً مستحقاً. إعادة المحاولة تساعد على تثبيت التصحيح.',
      duration,
    });
  }

  if (signals.weakWords >= 3) {
    add({
      id: 'weak-flashcards',
      type: 'flashcards',
      title: 'مراجعة مفردات تتكرر فيها الأخطاء',
      reason: 'يوجد ' + signals.weakWords + ' مفردات لها سجل أخطاء وما زالت في مستوى تذكّر منخفض. استخدم بطاقات المفردات لاستعادتها.',
      duration: 8,
    });
  }

  if (signals.weakLessonId && signals.weakLessonAverage != null) {
    add({
      id: 'weak-lesson-' + signals.weakLessonId,
      type: 'lesson',
      lessonId: signals.weakLessonId,
      title: 'تقوية درس يحتاج إلى تثبيت',
      reason: 'أداؤك في ' + signals.weakLessonId + ' بلغ ' + signals.weakLessonAverage + '% وفق السجل المتاح. أعد الشرح ثم اختبر نفسك.',
      duration: 12,
    });
  }

  if (signals.pronunciationAttempts >= 3 && signals.pronunciationAverage != null && signals.pronunciationAverage < 70) {
    add({
      id: 'pronunciation-practice',
      type: 'pronunciation',
      title: 'تدريب قصير على النطق',
      reason: 'متوسط آخر تسجيلات النطق ' + signals.pronunciationAverage + '% عبر ' + signals.pronunciationAttempts + ' محاولة؛ خصص وقتاً لتكرار الأصوات الأصعب.',
      duration: 8,
    });
  }

  if (signals.lifeScenarios > 0 && signals.lifeAverage != null && signals.lifeAverage < 70) {
    add({
      id: 'life-retry',
      type: 'life',
      title: 'إعادة موقف حياتي مع مسار أسهل',
      reason: 'متوسط آخر نتائج المواقف ' + signals.lifeAverage + '%. جرّب مرة أخرى وركّز على سؤال التوضيح أو إعادة الصياغة.',
      duration: 10,
    });
  } else if (signals.lifeScenarios === 0 && (signals.lessonAttempts > 0 || signals.memoryDue > 0 || signals.reviewDue > 0)) {
    add({
      id: 'life-first',
      type: 'life',
      title: 'تطبيق الفرنسية في موقف واقعي',
      reason: 'سجلك يحتوي على تدريب دراسي، لكن لا توجد محاولة محاكاة مسجلة بعد. جرّب موقفاً واحداً لنرى كيف تستخدم ما تعلمته.',
      duration: 10,
    });
  }

  if (signals.lessonAverage != null && signals.lessonAttempts >= 4 && signals.lessonAverage >= 85
    && signals.memoryDue <= 5 && signals.reviewDue <= 5) {
    const currentIndex = LEVELS.indexOf(signals.level);
    const nextLevel = currentIndex >= 0 ? LEVELS[Math.min(LEVELS.length - 1, currentIndex + 1)] : null;
    add({
      id: 'challenge-next-level',
      type: 'placement',
      title: 'اختبار تحدٍّ أعلى',
      reason: 'نتائج الدروس الأخيرة قوية (' + signals.lessonAverage + '%)، مع عدد محدود من المراجعات المستحقة. جرّب تحدياً أعلى للتحقق من جاهزيتك، دون تغيير مستواك الحالي تلقائياً.'
        + (nextLevel && nextLevel !== signals.level ? ' المستوى المرشح للتجربة: ' + nextLevel + '.' : ''),
      duration: 15,
    });
  }

  if (actions.length < 3 && signals.lessonAttempts === 0 && signals.memoryDue === 0 && signals.reviewDue === 0 && signals.lifeScenarios === 0) {
    add({
      id: 'initial-placement',
      type: 'placement',
      title: 'ابدأ بتحديد نقطة الانطلاق',
      reason: 'لا توجد نتائج كافية بعد لبناء توصية شخصية. اختبار تحديد المستوى يمنحنا نقطة بداية، ويمكنك تخطيه والبدء من درس تمهيدي.',
      duration: 15,
    });
  }

  if (actions.length < 3) {
    add({
      id: 'continue-course',
      type: 'course',
      title: 'متابعة الدرس التالي في مسارك',
      reason: 'حافظ على التوازن بين فهم الدرس، والاسترجاع، واستخدام الفرنسية في سياق عملي.',
      duration: 12,
    });
  }
  if (actions.length < 3) {
    add({
      id: 'life-practice',
      type: 'life',
      title: 'تدريب تطبيقي قصير',
      reason: 'استخدم عبارة أو قاعدة تعلمتها في موقف يومي، ثم راجع ردك.',
      duration: 8,
    });
  }

  return actions.slice(0, 3);
}

export function buildAdaptivePlan(state: AdaptiveState, now = new Date()): AdaptivePlan {
  const today = localDateKey(now);
  const lessons = collectLessonEvidence(state);
  const lessonAverage = average(lessons.scores);
  const memoryRecords = Object.values(state.memory || {});
  const memoryDue = memoryRecords.filter(record => validDue(record?.due, today) && safeNumber(record?.box) < 5).length;
  const reviewDue = Object.values(state.review || {}).filter(record =>
    validDue(record?.due, today) && safeNumber(record?.box) < 5,
  ).length;
  const weakWords = Object.entries(state.srsMeta || {}).filter(([word, record]) =>
    (safeNumber(record?.ko) > 0 || safeNumber(record?.lapses) > 0) && safeNumber(state.srs?.[word]) <= 1,
  ).length;
  const lifeValues = Object.values(state.lifeSim || {}).filter(record => safeNumber(record?.attempts) > 0);
  const lifeAverage = average(lifeValues.map(record => clampScore(record.lastScore)));
  const pronAttempts = Math.max(0, safeNumber(state.pron?.n));
  const pronunciationAverage = pronAttempts ? Math.round(safeNumber(state.pron?.sum) / pronAttempts) : null;
  const weeklyMinutes = getWeeklyMinutes(state.minutes, now);
  const levelSource: AdaptivePlan['levelSource'] = state.level
    ? state.placement && state.level === state.placement ? 'placement' : 'selected'
    : state.placement ? 'placement' : 'default';
  const level = state.level || state.placement || 'Pré-A1';

  const evidenceSources = [
    lessons.attempts > 0,
    memoryRecords.length > 0,
    Object.keys(state.review || {}).length > 0,
    Object.keys(state.srsMeta || {}).length > 0,
    lifeValues.length > 0,
    pronAttempts > 0,
    Object.keys(state.minutes || {}).length > 0,
    Object.keys(state.delfHistory || {}).length > 0,
  ].filter(Boolean).length;
  const evidenceLabel = evidenceSources >= 4 ? 'شواهد متعددة'
    : evidenceSources >= 2 ? 'شواهد أولية'
      : 'بيانات محدودة';

  const signalBase = {
    level,
    lessonAverage,
    lessonAttempts: lessons.attempts,
    lessonEvidenceLabel: lessons.evidence,
    weakLessonId: lessons.weakLessonId,
    weakLessonAverage: lessons.weakLessonAverage,
    reviewDue,
    memoryDue,
    weakWords,
    lifeAverage,
    lifeScenarios: lifeValues.length,
    pronunciationAverage,
    pronunciationAttempts: pronAttempts,
    levelSource,
  };
  const recommendations = nextActions(signalBase);
  const dueLoad = memoryDue + reviewDue;
  const sessionMinutes = dueLoad >= 20 ? 18
    : dueLoad >= 8 ? 15
      : lessonAverage != null && lessonAverage >= 85 && lessons.attempts >= 4 ? 20
        : 10;

  const explanation = evidenceSources < 2
    ? 'ما زالت البيانات محدودة؛ لذلك هذه خطة بداية وليست حكماً على مستوى لغتك. لن يتغير مستواك الرسمي تلقائياً.'
    : 'رتّبت التوصيات بحسب المراجعات المستحقة، والنتائج المسجلة، والمهارات التي تحتاج تدريباً. لا نرسل إجاباتك أو سجل محادثاتك إلى خدمة خارجية، ولا يتغير مستواك الرسمي تلقائياً.';

  return {
    ...signalBase,
    evidenceLabel,
    evidenceSources,
    weeklyMinutes,
    lessonAverage,
    lessonAttempts: lessons.attempts,
    lessonEvidenceLabel: lessons.evidence,
    weakLessonId: lessons.weakLessonId,
    weakLessonAverage: lessons.weakLessonAverage,
    reviewDue,
    memoryDue,
    weakWords,
    lifeAverage,
    lifeScenarios: lifeValues.length,
    pronunciationAverage,
    pronunciationAttempts: pronAttempts,
    recommendations,
    sessionMinutes,
    explanation,
  };
}
