import { useEffect, useState } from 'react';
import { DELF_OFFICIAL } from './delfData';
import { DELF_EXTRA } from './delfExtra';
import { DELF_MORE } from './delfMore';
import { DELF_A1_MOCKS } from './delfA1Mocks';
import { GAME_INFO, LEVELS, packsOf, type Pack } from './gamePacks';
import { GamePlayer } from './Games';
import { LESSONS_PLUS, type LessonPlus } from './lessonData';
import { PODCAST } from './podcastData';
import { knownWords, packStars, setLevel, setMastery, streak, useTracker, weekMinutes, type TrackerState } from './tracker';

export type Step = { id: string; icon: string; title: string; why: string; kind: 'lesson' | 'review' | 'pack' | 'podcast' | 'delf' | 'cards' | 'pron' | 'ai'; done: boolean; lesson?: LessonPlus; pack?: Pack; ep?: number; exam?: string };

const EXAMS = [...DELF_A1_MOCKS, ...DELF_OFFICIAL, ...DELF_EXTRA, ...DELF_MORE];

// ---------- حساب الإتقان والخطوات ----------
export function analyse(st: TrackerState, lv: string) {
  const lessons = LESSONS_PLUS.filter(l => l.lv === lv);
  const packs = packsOf(lv);
  const eps = PODCAST.filter(e => e.lv === lv);
  const exams = EXAMS.filter(x => x.lv === lv);

  const lessonVal = lessons.length ? lessons.reduce((s, l) => s + (!st.lessons[l.id] ? 0 : st.lessons[l.id].score >= 70 ? 1 : 0.5), 0) / lessons.length : 0;
  const packGoal = Math.max(1, Math.ceil((packs.length * 2) / 3));
  const packVal = Math.min(1, packs.filter(p => packStars(p.id) >= 2).length / packGoal);
  const epDone = eps.filter(e => st.podcast[String(e.n)] !== undefined).length;
  const podVal = eps.length ? Math.min(1, epDone / 10) : -1;
  const bestExam = Object.entries(st.delf)
    .filter(([k]) => k === 'mix-' + lv || exams.some(x => x.id === k))
    .map(([, v]) => v)
    .sort((a, b) => b.total - a.total)[0];
  const delfVal = !exams.length ? -1 : !bestExam ? 0 : bestExam.pass ? 1 : Math.min(0.8, bestExam.total / 62.5);

  const parts: { key: string; label: string; w: number; v: number; detail: string }[] = [
    { key: 'lessons', label: 'اختبارات الدروس', w: 40, v: lessonVal, detail: lessons.filter(l => (st.lessons[l.id]?.score || 0) >= 70).length + ' / ' + lessons.length + ' درس بـ 70% فأكثر' },
    { key: 'games', label: 'حزم الألعاب', w: 25, v: packVal, detail: packs.filter(p => packStars(p.id) >= 2).length + ' / ' + packGoal + ' حزمة بنجمتين' },
  ];
  if (podVal >= 0) parts.push({ key: 'listening', label: 'الاستماع (بودكاست)', w: 15, v: podVal, detail: Math.min(epDone, 10) + ' / 10 حلقات' });
  if (delfVal >= 0) parts.push({ key: 'delf', label: 'امتحان DELF التجريبي', w: 20, v: delfVal, detail: bestExam ? bestExam.total + '/100 ' + (bestExam.pass ? '✅' : '') : 'لم يُجرَ بعد' });
  const wsum = parts.reduce((s, p) => s + p.w, 0);
  const pct = Math.round((100 * parts.reduce((s, p) => s + p.w * p.v, 0)) / wsum);

  // الخطوات المرتّبة لإكمال المستوى
  const steps: Step[] = [];
  lessons.forEach(l => {
    const sc = st.lessons[l.id]?.score;
    if (sc === undefined) steps.push({ id: 'l-' + l.id, icon: '📘', title: 'ادرس: ' + l.ar, why: 'درس جديد · ' + l.min + ' دقيقة', kind: 'lesson', done: false, lesson: l });
    else if (sc < 70) steps.push({ id: 'r-' + l.id, icon: '🔁', title: 'راجع: ' + l.ar, why: 'نتيجتك ' + sc + '% — الهدف 70%', kind: 'review', done: false, lesson: l });
    const lp = packs.filter(p => p.id.startsWith(l.id + '-'));
    if (sc !== undefined) lp.filter(p => packStars(p.id) < 2).forEach(p => steps.push({ id: 'p-' + p.id, icon: '🎮', title: 'العب: ' + (p.kind === 'voc' ? 'مفردات' : p.kind === 'sent' ? 'جمل' : 'قواعد') + ' · ' + l.ar, why: 'ثبّت الدرس باللعب (نجمتان)', kind: 'pack', done: false, pack: p }));
  });
  eps.filter(e => st.podcast[String(e.n)] === undefined).slice(0, Math.max(0, 10 - epDone)).forEach(e =>
    steps.push({ id: 'e-' + e.n, icon: '🎧', title: 'استمع: حلقة ' + e.n + ' · ' + e.ar, why: 'تدريب الفهم السمعي + اختبار الحلقة', kind: 'podcast', done: false, ep: e.n }),
  );
  if (exams.length && !(bestExam && bestExam.pass)) {
    steps.push({ id: 'x-' + lv, icon: '🎓', title: 'امتحان DELF ' + lv + ' التجريبي', why: lessonVal >= 0.8 ? 'أنت جاهز تقريباً: جرّب الامتحان كاملاً' : 'بعد إنهاء 80% من الدروس', kind: 'delf', done: false, exam: exams[0].id });
  }

  // نقاط الضعف والتوصيات
  const recs: { icon: string; text: string; step?: Step }[] = [];
  const weak = lessons.filter(l => st.lessons[l.id] && st.lessons[l.id].score < 70);
  if (weak.length) recs.push({ icon: '🔁', text: 'لديك ' + weak.length + ' درس تحت 70%: أعد الشرح الموسّع ثم العب «تحدّي القواعد» الخاص به. أبدأ بـ «' + weak[0].ar + '».', step: steps.find(s => s.id === 'r-' + weak[0].id) });
  if (bestExam) {
    const names = ['الفهم الشفهي', 'الفهم الكتابي', 'الإنتاج الكتابي', 'الإنتاج الشفهي'];
    const tips = [
      'استمع إلى حلقتين من البودكاست يومياً مع إخفاء النص، ثم أظهره وقارن.',
      'اقرأ نص الحلقة وأجب عن أسئلة الفهم، وركّز على تبرير «صح/خطأ» بجملة من النص.',
      'اكتب نصاً قصيراً كل يومين واطلب من المدرّس الذكي «صحّح كتابتي».',
      'استخدم «تحدّث معي» مع المدرّس الذكي ومختبر النطق 10 دقائق يومياً.',
    ];
    bestExam.parts.forEach((p, k) => {
      if (p < 12.5) recs.push({ icon: '📉', text: names[k] + ' ضعيف في آخر امتحان (' + p + '/25): ' + tips[k] });
    });
  }
  const avgPron = st.pron.n ? (st.pron.sum || 0) / st.pron.n : 100;
  if (st.pron.n >= 3 && avgPron < 60) recs.push({ icon: '🎙️', text: 'متوسط نطقك ' + Math.round(avgPron) + '%: تدرّب على مجموعتين من مختبر النطق يومياً، وابدأ بالأصوات الأنفية وu/ou.' });
  const learned = Object.keys(st.srs).length;
  if (learned >= 20 && knownWords() / learned < 0.4) recs.push({ icon: '🃏', text: 'تعلّمت ' + learned + ' كلمة لكن المحفوظ منها ' + knownWords() + ' فقط: جولة بطاقات يومية من 20 كلمة تكفي.' });
  if (streak() === 0) recs.push({ icon: '🔥', text: 'انقطعتَ عن الدراسة: ابدأ بجلسة قصيرة اليوم (لعبة واحدة + مراجعة) لتستعيد الإيقاع.' });
  if (weekMinutes() < 60) recs.push({ icon: '⏱️', text: 'درست ' + weekMinutes() + ' دقيقة هذا الأسبوع. 20 دقيقة يومياً (140 أسبوعياً) هي الحد الأدنى للتقدّم المنتظم.' });
  if (!recs.length) recs.push({ icon: '🌟', text: 'أداؤك متوازن. تابع المسار بالترتيب، وجرّب امتحان DELF التجريبي عندما تنهي 80% من الدروس.' });

  // جلسة اليوم: مراجعة إن وُجدت، ثم جديد، ثم لعب أو استماع
  const pick = (k: Step['kind'][]) => steps.find(s => k.includes(s.kind) && !session.includes(s));
  const session: Step[] = [];
  [['review', 'lesson'], ['pack'], ['podcast', 'lesson', 'delf']].forEach(k => {
    const s = pick(k as Step['kind'][]);
    if (s) session.push(s);
  });
  if (session.length < 3) session.push({ id: 'cards', icon: '🃏', title: 'جولة بطاقات مفردات', why: '20 كلمة بالمراجعة المتباعدة', kind: 'cards', done: false });

  return { pct, parts, steps, recs, session, complete: pct >= 100 || (steps.length === 0 && pct >= 90) };
}

// تنفيذ خطوة من المسار من أي مكان في المنصة
export function goStep(s: Step, onGo: (section: string) => void, onLesson: (fr: string) => void) {
  const keep = (k: string, v: string) => {
    try {
      sessionStorage.setItem(k, v);
    } catch {
      // ignore
    }
  };
  if ((s.kind === 'lesson' || s.kind === 'review') && s.lesson) onLesson(s.lesson.fr);
  else if (s.kind === 'pack' && s.pack) {
    keep('ur-open-pack', s.pack.id);
    onGo('games');
  } else if (s.kind === 'podcast' && s.ep) {
    keep('ur-open-ep', String(s.ep));
    onGo('podcast100');
  } else if (s.kind === 'delf' && s.exam) {
    keep('ur-open-exam', s.exam);
    onGo('delf-official');
  } else if (s.kind === 'cards') onGo('flashcards');
}

export default function MyPath({ onGo, onLesson }: { onGo: (section: string) => void; onLesson: (fr: string) => void }) {
  const st = useTracker();
  const lv = st.level || 'Pré-A1';
  const a = analyse(st, lv);
  const [play, setPlay] = useState<Pack | null>(null);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => setMastery(lv, a.pct), [lv, a.pct]);

  const run = (s: Step) => {
    if (s.kind === 'pack' && s.pack) {
      setPlay(s.pack);
      return;
    }
    goStep(s, onGo, onLesson);
  };

  if (play) return <GamePlayer pack={play} game={play.games[0]} onExit={() => setPlay(null)} onAgain={() => setPlay(null)} />;

  const li = LEVELS.indexOf(lv);
  return (
    <div className="page ur2" dir="rtl">
      <div className="ur2-hero p-hero">
        <span className="ur2-kicker">🧭 Mon parcours · مساري</span>
        <h1>مسارك لإكمال المستوى {lv}</h1>
        <div className="p-ring-row">
          <div className="p-ring" style={{ ['--p' as string]: a.pct + '%' }}>
            <span>{a.pct}%</span>
          </div>
          <div>
            <p>نسبة إتقانك للمستوى {lv}. المستوى يكتمل عند إنهاء الدروس بـ 70%، وتثبيتها بالألعاب، والاستماع إلى 10 حلقات، والنجاح في امتحان DELF التجريبي.</p>
            <div className="ur2-row">
              {!st.level && (
                <button type="button" className="ur2-btn white" onClick={() => onGo('placement')}>
                  🎯 حدّد مستواي أولاً
                </button>
              )}
              <select className="ur2-input" value={lv} onChange={e => setLevel(e.target.value)} aria-label="تغيير المستوى">
                {LEVELS.map(l => (
                  <option key={l} value={l}>
                    المستوى {l}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {a.complete && li < LEVELS.length - 1 && (
        <div className="ur2-okbox" style={{ display: 'flex', marginBottom: 14 }}>
          🎉 أكملت المستوى {lv}! أنت جاهز للانتقال إلى {LEVELS[li + 1]}.
          <button type="button" className="ur2-btn sm" onClick={() => setLevel(LEVELS[li + 1])}>
            انتقل إلى {LEVELS[li + 1]} ←
          </button>
        </div>
      )}

      <div className="ur2-card p-session">
        <h3 style={{ marginTop: 0 }}>☀️ جلسة اليوم · نحو 15 دقيقة</h3>
        <div className="p-steps">
          {a.session.map((s, k) => (
            <button type="button" key={s.id} className="p-step" onClick={() => run(s)}>
              <span className="p-num">{k + 1}</span>
              <span className="p-ic">{s.icon}</span>
              <span className="ur2-ep-t">
                <b>{s.title}</b>
                <small>{s.why}</small>
              </span>
              <span className="p-go">←</span>
            </button>
          ))}
        </div>
      </div>

      <div className="ur2-grid two">
        <div className="ur2-card">
          <h3 style={{ marginTop: 0 }}>📊 مكوّنات الإتقان</h3>
          {a.parts.map(p => (
            <div key={p.key} className="p-part">
              <div className="ur2-row between" style={{ margin: 0 }}>
                <b>{p.label}</b>
                <small className="ur2-muted">
                  {p.detail} · الوزن {Math.round((100 * p.w) / a.parts.reduce((s, x) => s + x.w, 0))}%
                </small>
              </div>
              <div className="ur2-bar">
                <i style={{ width: Math.round(p.v * 100) + '%' }} />
              </div>
            </div>
          ))}
        </div>
        <div className="ur2-card">
          <h3 style={{ marginTop: 0 }}>💡 توصيات لك</h3>
          {a.recs.map((r, k) => (
            <div className="p-rec" key={k}>
              <span>{r.icon}</span>
              <span>
                {r.text}{' '}
                {r.step && (
                  <button type="button" className="ur2-btn sm" onClick={() => run(r.step!)}>
                    ابدأ
                  </button>
                )}
              </span>
            </div>
          ))}
          <button
            type="button"
            className="ur2-btn ghost sm"
            onClick={() => {
              try {
                sessionStorage.setItem('ur-ai-mode', 'plan');
              } catch {
                // ignore
              }
              onGo('ai-teacher');
            }}
          >
            🤖 اطلب خطة أسبوعية من المدرّس الذكي
          </button>
        </div>
      </div>

      <div className="ur2-card">
        <div className="ur2-row between">
          <h3 style={{ margin: 0 }}>🗺️ الخطوات المتبقية لإكمال {lv} ({a.steps.length})</h3>
          {a.steps.length > 8 && (
            <button type="button" className="ur2-btn ghost sm" onClick={() => setShowAll(x => !x)}>
              {showAll ? 'عرض أقل' : 'عرض الكل'}
            </button>
          )}
        </div>
        {a.steps.length === 0 && <p className="ur2-muted">لا خطوات متبقية في هذا المستوى. 🎉</p>}
        <div className="p-steps">
          {(showAll ? a.steps : a.steps.slice(0, 8)).map(s => (
            <button type="button" key={s.id} className="p-step" onClick={() => run(s)}>
              <span className="p-ic">{s.icon}</span>
              <span className="ur2-ep-t">
                <b>{s.title}</b>
                <small>
                  {s.why}
                  {s.pack ? ' · ' + s.pack.games.map(g => GAME_INFO[g].icon).join(' ') : ''}
                </small>
              </span>
              <span className="p-go">←</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
