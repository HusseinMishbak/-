import { useState } from 'react';
import { analyse, goStep } from './MyPath';
import { arCount, DAYS } from './arNum';
import { DAILY_XP, rank, setLevel, streak, todayXp, useTracker, weekMinutes } from './tracker';

const CARDS: [string, string, string, string][] = [
  // المناهج أولاً بترتيب المستويات
  ['a12-course', '🇫🇷', 'A1.2 · الحياة اليومية', '12 وحدة: مفردات، قواعد، محادثات وبودكاست'],
  ['a13-course', '🚀', 'A1.3 · نحو DELF A1', '10 وحدات: الماضي، الخطط، المقارنة، المعاملات + اختبار نهائي'],
  ['a2-course', '🧗', 'A2 · نحو DELF A2', '10 وحدات: الحكاية، السكن، الصحة، المستقبل، العمل، الرأي + اختبار نهائي'],
  ['b1-course', '🏔️', 'B1 · نحو DELF B1', '6 وحدات: التجارب، المشاريع، الحجاج، الرسالة الرسمية، الإعلام، البيئة + اختبار نهائي'],
  // ثم المتابعة والتدريب
  ['my-path', '🧭', 'مساري وتقدّمي', 'خطواتك التالية ونسبة إتقانك'],
  ['ai-teacher', '🤖', 'المدرّس الذكي', 'اسأل، صحّح كتابتك، وتحدّث بالفرنسية'],
  ['review', '🔁', 'المراجعة الذكية', 'أخطاؤك وكلماتك في موعد مراجعتها'],
  ['vocabulary', '🃏', 'المفردات', 'مفردات بالصور وبطاقات مراجعة متباعدة'],
  ['pron-lab', '🎙️', 'النطق', 'سجّل صوتك وقارنه بالنطق الصحيح'],
  ['podcast100', '🎧', 'البودكاست', '116 حلقة قصيرة مع أسئلة ومفردات'],
  ['games', '🎮', 'الألعاب', '229 حزمة ألعاب لكل المستويات'],
  // ثم الاختبارات
  ['placement', '🎯', 'تحديد المستوى', '12 سؤالاً يقترح عليك من أين تبدأ'],
  ['delf-official', '🎓', 'امتحانات DELF', '10 امتحانات A1 و5 امتحانات A2 تجريبية + نماذج حتى C1'],
];

const QUICK_GROUPS: { title: string; description: string; ids: string[] }[] = [
  {
    title: 'المناهج والمسار',
    description: 'اختر المستوى الذي تدرسه أو تابع خريطة رحلتك.',
    ids: ['a12-course', 'a13-course', 'a2-course', 'b1-course', 'my-path'],
  },
  {
    title: 'التعلّم والتدريب اليومي',
    description: 'تدرّب على المفردات والاستماع والنطق، وراجع أخطاءك.',
    ids: ['ai-teacher', 'review', 'vocabulary', 'pron-lab', 'podcast100', 'games'],
  },
  {
    title: 'تحديد المستوى والاستعداد للامتحان',
    description: 'اعرف نقطة البداية واستعد لامتحانات DELF.',
    ids: ['placement', 'delf-official'],
  },
];

const ONBOARD_KEY = 'ur-onboard-v1';
const GOALS: [string, string, string][] = [
  ['DELF', '🎓', 'اجتياز امتحان DELF أو DALF'],
  ['vie quotidienne', '🧳', 'الحياة اليومية والسفر'],
  ['études / travail', '💼', 'الدراسة أو العمل بالفرنسية'],
];
const SELF_LEVELS: [string, string][] = [
  ['Pré-A1', 'لا أعرف شيئاً تقريباً — أبدأ من الصفر'],
  ['A1', 'أعرف التحية وبعض الكلمات والجمل البسيطة'],
  ['A2', 'أتدبّر أموري في المواقف اليومية البسيطة'],
  ['B1', 'أتحدث عن مواضيع مألوفة وأفهم معظم الكلام الواضح'],
  ['B2', 'أناقش وأكتب نصوصاً مفصّلة بثقة'],
];

function onboardDone(): boolean {
  try {
    return !!localStorage.getItem(ONBOARD_KEY);
  } catch {
    return true;
  }
}

// معالج البداية: ثلاث خطوات تحدد الهدف والمستوى والوقت اليومي
function Onboarding({ onGo, onClose }: { onGo: (s: string) => void; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState('');
  const [lv, setLv] = useState('');
  const save = (minutes: number, level: string) => {
    try {
      localStorage.setItem(ONBOARD_KEY, JSON.stringify({ goal, level, minutes, date: new Date().toISOString().slice(0, 10) }));
    } catch {
      // ignore
    }
  };
  return (
    <div className="ob-card" role="dialog" aria-label="ابدأ هنا">
      <div className="ur2-row between" style={{ margin: 0 }}>
        <b>👋 أهلاً بك! لنجهّز مسارك في 3 خطوات</b>
        <button type="button" className="ur2-btn ghost sm" onClick={() => { save(20, lv || 'A1'); onClose(); }}>
          تخطَّ
        </button>
      </div>
      <div className="ob-dots" aria-hidden="true">
        {[0, 1, 2].map(i => (
          <span key={i} className={i <= step ? 'on' : ''} />
        ))}
      </div>
      {step === 0 && (
        <>
          <h3>1. ما هدفك من تعلّم الفرنسية؟</h3>
          <div className="ob-opts">
            {GOALS.map(([k, ic, t]) => (
              <button type="button" key={k} className="ob-opt" onClick={() => { setGoal(k); setStep(1); }}>
                <span>{ic}</span> {t}
              </button>
            ))}
          </div>
        </>
      )}
      {step === 1 && (
        <>
          <h3>2. ما مستواك الآن؟</h3>
          <div className="ob-opts">
            {SELF_LEVELS.map(([k, t]) => (
              <button type="button" key={k} className="ob-opt" onClick={() => { setLv(k); setStep(2); }}>
                <span className="ob-lv" dir="ltr">{k}</span> {t}
              </button>
            ))}
            <button
              type="button"
              className="ob-opt ob-test"
              onClick={() => {
                save(20, '');
                onClose();
                onGo('placement');
              }}
            >
              <span>🎯</span> لست متأكداً — حدّد مستواي باختبار قصير (5 دقائق)
            </button>
          </div>
        </>
      )}
      {step === 2 && (
        <>
          <h3>3. كم دقيقة تستطيع أن تدرس يومياً؟</h3>
          <div className="ob-opts row">
            {[10, 20, 30].map(m => (
              <button
                type="button"
                key={m}
                className="ob-opt"
                onClick={() => {
                  save(m, lv);
                  setLevel(lv);
                  onClose();
                  onGo('my-path');
                }}
              >
                <span>⏱️</span> {m} دقيقة
              </button>
            ))}
          </div>
          <p className="ur2-muted small">حتى 10 دقائق يومياً تصنع فرقاً إذا كانت منتظمة. سنقترح عليك كل يوم جلسة على مقاسك.</p>
        </>
      )}
    </div>
  );
}

// بطاقة «جلسة اليوم» واختصارات الأقسام في الصفحة الرئيسية
export default function HomeExtras({ onGo, onLesson }: { onGo: (section: string) => void; onLesson?: (fr: string) => void }) {
  const st = useTracker();
  const [showOb, setShowOb] = useState(() => !st.level && !onboardDone());
  const lv = st.level || 'Pré-A1';
  const a = analyse(st, lv);
  const r = rank();
  const openLesson = onLesson || (() => onGo('course'));
  const first = a.session[0];
  return (
    <section className="ur2" dir="rtl" style={{ margin: '18px 0' }}>
      {showOb && <Onboarding onGo={onGo} onClose={() => setShowOb(false)} />}
      <div className="h-today">
        <div className="p-ring small" style={{ ['--p' as string]: a.pct + '%' }}>
          <span>{a.pct}%</span>
        </div>
        <div className="h-today-main">
          <small>☀️ جلسة اليوم · المستوى {lv} · اضغط أي خطوة لتبدأها مباشرة</small>
          <ol className="h-steps">
            {a.session.map(s => (
              <li key={s.id}>
                <button type="button" className="h-step" onClick={() => goStep(s, onGo, openLesson)}>
                  {s.icon} {s.title} <span aria-hidden="true">←</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="ur2-row" style={{ margin: 0 }}>
            {first && (
              <button type="button" className="ur2-btn red" onClick={() => goStep(first, onGo, openLesson)}>
                ▶ تابع من حيث توقفت
              </button>
            )}
            <button type="button" className="ur2-btn ghost sm" onClick={() => onGo('my-path')}>
              مساري كاملاً
            </button>
          </div>
        </div>
        <div className="h-today-stats">
          <span>🔥 {arCount(streak(), DAYS)} دون انقطاع</span>
          <span>⏱️ {weekMinutes()} د / أسبوع</span>
          <span title="نقاط اليوم مقابل الهدف اليومي">
            ⭐ {todayXp() >= DAILY_XP ? 'هدف اليوم ✓ · ' + todayXp() + ' XP' : todayXp() + ' / ' + DAILY_XP + ' XP اليوم'}
          </span>
          <span title="رتبة اللعب تُحسب من مجموع النقاط، وهي غير مستواك اللغوي">🏅 رتبة النقاط: {r.ar}</span>
        </div>
      </div>
      <div className="h-shortcut-groups" aria-label="اختصارات التعلّم">
        {QUICK_GROUPS.map(group => {
          const cards = CARDS.filter(([id]) => group.ids.includes(id));
          return (
            <section className="h-shortcut-group" key={group.title} aria-label={group.title}>
              <div className="h-shortcut-heading">
                <div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>
                <span>{cards.length} أدوات</span>
              </div>
              <div className="ur2-grid h-shortcut-grid">
                {cards.map(([id, ic, t, d]) => (
                  <button type="button" key={id} className="ur2-ep" onClick={() => onGo(id)}>
                    <span className="ur2-ep-n" style={{ fontSize: 18 }}>{ic}</span>
                    <span className="ur2-ep-t">
                      <b>{t}</b>
                      <small>{d}</small>
                    </span>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
