// المسار الموحّد للمنصة: من Pré-A1 حتى C1 عبر الدروس حسب المستوى والمناهج المتكاملة.
// يُحسب في App (لأن تقدّم الدروس هناك) ويُقرأ من أي مكوّن عبر getJourney().

export type JStep = {
  id: string;
  cefr: string; // المستوى الأوروبي الذي ينتمي إليه
  label: string;
  desc: string;
  kind: 'track' | 'course';
  sec: string; // القسم الذي يُفتح
  done: number;
  total: number;
  nextLesson?: string; // أول درس غير مكتمل في المحطة الفرعية
  nextUnit?: string; // أول وحدة منهج غير متقنة (مثل u04)
  unitKey?: string; // مفتاح المنهج (a2) لفتح الوحدة الصحيحة
};

// تقسيم A2 وB1 وB2 إلى ثلاثة مستويات فرعية (على غرار A1.1 / A1.2 / A1.3)
export type Sub = {
  id: string;
  cefr: string;
  title: string;
  desc: string;
  lessons: string[]; // معرّفات الدروس بترتيب الدراسة
  units?: [number, number]; // نطاق وحدات المنهج المتكامل
  unitKey?: string;
  courseSec?: string;
};

export const SUBLEVELS: Sub[] = [
  { id: 'A2.1', cefr: 'A2', title: 'A2.1 · الماضي وحياتي اليومية', desc: 'وحدات منهج A2 من 1 إلى 3 (الطفولة، الحكاية، السكن) + درسان مكمّلان', lessons: ['a2-01', 'a2-04'], units: [1, 3], unitKey: 'a2', courseSec: 'a2-course' },
  { id: 'A2.2', cefr: 'A2', title: 'A2.2 · الصحة والعمل والمستقبل', desc: 'وحدات منهج A2 من 4 إلى 6 + ثلاثة دروس مكمّلة', lessons: ['a2-03', 'a2-05', 'a2-06'], units: [4, 6], unitKey: 'a2', courseSec: 'a2-course' },
  { id: 'A2.3', cefr: 'A2', title: 'A2.3 · الخدمات والإعلام ونحو DELF A2', desc: 'وحدات منهج A2 من 7 إلى 10 + درس السفر، ثم نماذج DELF A2', lessons: ['a2-02'], units: [7, 10], unitKey: 'a2', courseSec: 'a2-course' },
  { id: 'B1.1', cefr: 'B1', title: 'B1.1 · السرد والربط والمشاريع', desc: 'وحدتا منهج B1 الأولى والثانية (التجارب، المشاريع) + الماضي في القصة، الضمائر الموصولة وy/en، المستقبل والـ gérondif', lessons: ['b1-01', 'b1-07', 'b1-10'], units: [1, 2], unitKey: 'b1', courseSec: 'b1-course' },
  { id: 'B1.2', cefr: 'B1', title: 'B1.2 · الرأي والعمل والشكوى', desc: 'وحدتا منهج B1 الثالثة والرابعة + الحجة والاعتراض، المراسلات الإدارية، plus-que-parfait', lessons: ['b1-02', 'b1-04', 'b1-08'], units: [3, 4], unitKey: 'b1', courseSec: 'b1-course' },
  { id: 'B1.3', cefr: 'B1', title: 'B1.3 · نحو DELF B1', desc: 'وحدتا منهج B1 الخامسة والسادسة + subjonctif، نقل الكلام، الإعلام، البيئة والمواطنة', lessons: ['b1-06', 'b1-09', 'b1-03', 'b1-05'], units: [5, 6], unitKey: 'b1', courseSec: 'b1-course' },
  { id: 'B2.1', cefr: 'B2', title: 'B2.1 · الفرضيات والندم ومستويات اللغة', desc: 'الشرط والتنازل، conditionnel passé، السجلات والتعابير', lessons: ['b2-03', 'b2-08', 'b2-09'] },
  { id: 'B2.2', cefr: 'B2', title: 'B2.2 · دقة الصيغ والأسلوب الكتابي', desc: 'subjonctif أم indicatif، المجهول والتسمية، lequel/auquel/duquel', lessons: ['b2-06', 'b2-07', 'b2-10'] },
  { id: 'B2.3', cefr: 'B2', title: 'B2.3 · نحو DELF B2', desc: 'تحليل المصادر، المقال الحجاجي، التقارير، المناظرة والعرض', lessons: ['b2-02', 'b2-01', 'b2-04', 'b2-05'] },
];

export function subOf(lessonId: string): Sub | undefined {
  return SUBLEVELS.find(s => s.lessons.includes(lessonId));
}
// ترتيب الدروس داخل المستوى حسب المستويات الفرعية (الدروس غير المصنّفة في النهاية)
export function subOrder(lessonId: string): number {
  let n = 0;
  for (const s of SUBLEVELS) {
    const i = s.lessons.indexOf(lessonId);
    if (i >= 0) return n + i;
    n += s.lessons.length;
  }
  return 9999;
}

let current: JStep | null = null;
let steps: JStep[] = [];

export function setJourney(all: JStep[]) {
  steps = all;
  current = all.find(s => s.done < s.total) || null;
}
export function getJourney() {
  return { steps, current };
}

// وحدات المنهج المتقنة (≥ 80%) من المتتبّع
export function unitsMastered(lessons: Record<string, { score: number }>, prefix: string, n: number, extra: string[] = []) {
  return Array.from({ length: n }, (_, i) => 'u' + String(i + 1).padStart(2, '0')).filter(id => (lessons[prefix + id]?.score ?? 0) >= 80 || extra.includes(id)).length;
}

export function a12DoneList(): string[] {
  try {
    return JSON.parse(localStorage.getItem('urf-a12-done') || '[]') as string[];
  } catch {
    return [];
  }
}

function subStep(s: Sub, lessons: Record<string, { score: number }>, isDone: (id: string) => boolean): JStep {
  const lDone = s.lessons.filter(isDone).length;
  let uDone = 0;
  let uTot = 0;
  let nextUnit: string | undefined;
  if (s.units && s.unitKey) {
    for (let i = s.units[0]; i <= s.units[1]; i++) {
      const u = 'u' + String(i).padStart(2, '0');
      uTot++;
      if ((lessons[s.unitKey + '-' + u]?.score ?? 0) >= 80) uDone++;
      else if (!nextUnit) nextUnit = u;
    }
  }
  const course = !!nextUnit;
  return {
    id: s.id,
    cefr: s.cefr,
    label: s.title,
    desc: s.desc,
    kind: course ? 'course' : 'track',
    sec: course ? s.courseSec || 'course' : 'course',
    done: lDone + uDone,
    total: s.lessons.length + uTot,
    nextLesson: s.lessons.find(id => !isDone(id)),
    nextUnit,
    unitKey: s.unitKey,
  };
}

// بناء خطوات المسار من تقدّم الدروس (حسب المستوى) ووحدات المناهج
export function buildJourney(
  trackCount: (level: string) => [number, number],
  lessons: Record<string, { score: number }>,
  isDone: (id: string) => boolean = () => false,
): JStep[] {
  const t = (cefr: string, id: string, label: string, desc: string): JStep => {
    const [done, total] = trackCount(cefr);
    return { id, cefr, label, desc, kind: 'track', sec: 'course', done, total };
  };
  const subs = (cefr: string) => SUBLEVELS.filter(s => s.cefr === cefr).map(s => subStep(s, lessons, isDone));
  const all: JStep[] = [
    t('Pré-A1', 'Pré-A1', 'Pré-A1 · البداية', 'الحروف والأصوات والتحيات والأرقام'),
    t('A1', 'A1', 'A1.1 · المبتدئ', 'التعارف، الأسرة، المدينة، الوقت'),
    { id: 'A1.2', cefr: 'A1', label: 'A1.2 · الحياة اليومية', desc: 'منهج متكامل من 12 وحدة', kind: 'course', sec: 'a12-course', done: unitsMastered(lessons, 'a12-', 12, a12DoneList()), total: 12 },
    { id: 'A1.3', cefr: 'A1', label: 'A1.3 · نحو DELF A1', desc: 'منهج من 10 وحدات + اختبار نهائي', kind: 'course', sec: 'a13-course', done: unitsMastered(lessons, 'a13-', 10), total: 10 },
    ...subs('A2'),
    ...subs('B1'),
    ...subs('B2'),
    t('C1', 'C1', 'C1 · المتقدم', 'ثمانية دروس متقدمة تشمل الدقة اللغوية والقراءة النقدية والتركيب والمناظرة والكتابة الأكاديمية'),
  ];
  return all.filter(s => s.total > 0);
}

// المستوى المستنتج من المسار (يُستعمل حين لا يحدّد المتعلم مستواه يدوياً)
export function derivedLevel(all: JStep[]): string {
  const cur = all.find(s => s.done < s.total);
  return cur ? cur.cefr : all.length ? all[all.length - 1].cefr : 'Pré-A1';
}
