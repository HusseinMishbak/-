import { useEffect, useMemo, useRef, useState } from 'react';
import { DELF_OFFICIAL, type DExam, type DEx, type DQ } from './delfData';
import { DELF_EXTRA } from './delfExtra';
import { DELF_MORE, buildMix } from './delfMore';
import { DELF_A1_MOCKS } from './delfA1Mocks';
import { DELF_A2_MOCKS } from './delfA2Mocks';
import { getDraft, recordDelf, saveDraft, useTracker } from './tracker';
import { api } from '@appdeploy/client';

const EXAMS: DExam[] = [...DELF_A1_MOCKS, ...DELF_A2_MOCKS, ...DELF_OFFICIAL, ...DELF_EXTRA, ...DELF_MORE];
const MOCK_SETS: { lv: string; list: DExam[]; note: string }[] = [
  { lv: 'A1', list: DELF_A1_MOCKS, note: 'عشرة امتحانات تجريبية من Our French على مواضيع الحياة اليومية: الاستماع والقراءة يُصحَّحان تلقائياً، والكتابة والمحادثة بشبكة تقييم DELF مع نموذج إجابة وتقييم المدرّس الذكي.' },
  { lv: 'A2', list: DELF_A2_MOCKS, note: 'خمسة امتحانات A2 كاملة بالبنية الرسمية: 3 وثائق استماع و3 وثائق قراءة (تصحيح تلقائي)، مهمتا كتابة من 60 كلمة، و3 أجزاء شفهية مع نماذج إجابة وشبكات تقييم.' },
];
type Mode = 'learn' | 'train' | 'exam';
const PART_AR = ['الاستماع', 'القراءة', 'الكتابة', 'المحادثة'];
const PART_TIP: [string, string][] = [
  ['podcast100', 'استمع يومياً لحلقة بودكاست قصيرة، ثم أعد الاستماع مع النص.'],
  ['a12-course', 'اقرأ نصوص «القراءة» في وحدات A1.2 وأجب عن أسئلتها.'],
  ['ai-teacher', 'اكتب رسالة قصيرة واطلب من المدرّس الذكي تصحيحها في وضع «صحّح كتابتي».'],
  ['pron-lab', 'تدرّب في مختبر النطق، ثم سجّل إجاباتك الشفهية في وضع التدريب.'],
];
const LV_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1'];
import { listenOnce, loadStore, normalizeFr, recognitionSupported, saveStore, speak, stopSpeech } from './speech';
import { Mixed, SpeakButton, shuffledOrder } from './ui';

const STORE = 'ur-delf-official-v1';
type Saved = Record<string, { total: number; pass: boolean; parts: number[]; date: string }>;
type Tab = 'co' | 'ce' | 'pe' | 'po' | 'res';
type Answer = { v?: number | boolean | string; j?: string };

function minutesFromDuration(value: string): number {
  const match = value.match(/(\d+)(?:\s*(?:à|[-–])\s*(\d+))?\s*min/i);
  if (match) return Number(match[2] || match[1]) || 1;
  const first = value.match(/\d+/);
  return first ? Number(first[0]) || 1 : 1;
}

function formatClock(seconds: number): string {
  const safe = Math.max(0, seconds);
  return String(Math.floor(safe / 60)).padStart(2, '0') + ':' + String(safe % 60).padStart(2, '0');
}

function MockAudioPlayer({ src, training }: { src: string; training: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [plays, setPlays] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [practiceRate, setPracticeRate] = useState(0.9);
  const playLimitReached = !training && plays >= 2 && position >= duration;
  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) { audio.pause(); return; }
    const resuming = audio.currentTime > 0 && !audio.ended;
    if (!training && !resuming && plays >= 2) return;
    if (audio.ended) audio.currentTime = 0;
    audio.playbackRate = training ? practiceRate : 1;
    if (!training && !resuming) setPlays(value => value + 1);
    void audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };
  return (
    <div className="ur2-card">
      <p className="ur2-consigne">🎧 التسجيل الفرنسي الكامل — يتضمن الوثائق الأربعة بالترتيب نفسه الذي تظهر به أسئلتها.</p>
      <audio ref={audioRef} src={src} preload="metadata" style={{ display: 'none' }} onLoadedMetadata={event => { setDuration(event.currentTarget.duration || 0); event.currentTarget.playbackRate = training ? practiceRate : 1; }} onTimeUpdate={event => setPosition(event.currentTarget.currentTime)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => { setPlaying(false); setPosition(duration); }} />
      <div className="ur2-row">
        <button type="button" className="ur2-btn" disabled={playLimitReached && !playing} onClick={toggle}>{playing ? 'إيقاف مؤقت' : 'تشغيل التسجيل'}</button>
        <span className="ur2-muted small">{training ? 'وضع التدريب: استماع غير محدود' : 'عدد مرات التشغيل: ' + plays + ' / 2'}</span>
      </div>
      {training && (
        <label className="ur2-muted small">
          سرعة الاستماع (التدريب فقط)
          <select aria-label="سرعة الاستماع في وضع التدريب" value={practiceRate} onChange={event => {
            const nextRate = Number(event.target.value);
            setPracticeRate(nextRate);
            if (audioRef.current) audioRef.current.playbackRate = nextRate;
          }}>
            <option value={0.8}>0.8× بطيء</option>
            <option value={0.9}>0.9× واضح</option>
            <option value={1}>1.0× طبيعي</option>
          </select>
        </label>
      )}
      <progress max={duration || 1} value={Math.min(position, duration || 1)} style={{ width: '100%' }} />
    </div>
  );
}

const TABS: [Tab, string][] = [
  ['co', '🎧 Compréhension de l’oral'],
  ['ce', '📖 Compréhension des écrits'],
  ['pe', '✍️ Production écrite'],
  ['po', '🗣️ Production orale'],
  ['res', '🏁 Résultat'],
];

function matchesAny(text: string, accepted: string[]): boolean {
  const normalized = normalizeFr(text);
  if (!normalized) return false;
  const words = normalized.split(' ').filter(Boolean);
  return accepted.some(value => {
    const expected = normalizeFr(value).split(' ').filter(Boolean);
    if (!expected.length) return false;
    if (expected.length === 1) return words.includes(expected[0]);
    return words.some((_, start) => expected.every((word, index) => words[start + index] === word));
  });
}

export function gradeQuestion(q: DQ, ans: Answer | undefined): { ok: boolean; pts: number; note: string } {
  if (!ans || ans.v === undefined || ans.v === '') return { ok: false, pts: 0, note: 'لم تُجب' };
  if (q.t === 'mc') {
    const ok = ans.v === q.a;
    return { ok, pts: ok ? q.p : 0, note: ok ? '' : 'الإجابة الصحيحة: ' + q.o[q.a] };
  }
  if (q.t === 'sa') {
    const ok = matchesAny(String(ans.v), q.acc);
    return { ok, pts: ok ? q.p : 0, note: ok ? '' : 'إجابة مقبولة: ' + q.acc[0] };
  }
  const choiceOk = ans.v === q.a;
  const justOk = matchesAny(ans.j || '', q.j);
  if (choiceOk && justOk) return { ok: true, pts: q.p, note: '' };
  if (choiceOk) return { ok: false, pts: 0, note: 'الاختيار صحيح لكن التبرير ناقص — في DELF لا تُحتسب النقطة دون تبرير. التبرير: « ' + q.j[0] + ' »' };
  return { ok: false, pts: 0, note: 'الصحيح: ' + (q.a ? 'Vrai' : 'Faux') + ' — « ' + q.j[0] + ' »' };
}

export default function DelfOfficial() {
  const [examId, setExamId] = useState<string | null>(() => {
    try {
      const v = sessionStorage.getItem('ur-open-exam');
      if (v) {
        sessionStorage.removeItem('ur-open-exam');
        return v;
      }
    } catch {
      // ignore
    }
    return null;
  });
  const [saved, setSaved] = useState<Saved>(() => loadStore<Saved>(STORE, {}));
  useEffect(() => saveStore(STORE, saved), [saved]);
  useEffect(() => () => stopSpeech(), []);
  const st = useTracker();
  const [mix, setMix] = useState<DExam | null>(null);
  const [mixSeed, setMixSeed] = useState(0);
  const [mode, setMode] = useState<Mode>(() => {
    try {
      const m = localStorage.getItem('ur-delf-mode');
      return m === 'exam' || m === 'learn' ? m : 'train';
    } catch {
      return 'train';
    }
  });
  const training = mode !== 'exam';
  const chooseMode = (m: Mode) => {
    setMode(m);
    try {
      localStorage.setItem('ur-delf-mode', m);
    } catch {
      // ignore
    }
  };

  const exam = mix || EXAMS.find(e => e.id === examId);
  if (exam) {
    return (
      <ExamRunner
        key={exam.id + mixSeed}
        exam={exam}
        training={training}
        learn={mode === 'learn'}
        onBack={() => {
          setExamId(null);
          setMix(null);
        }}
        onSave={(total, pass, parts) => {
          recordDelf(exam.id, total, pass, parts);
          setSaved(s => ({ ...s, [exam.id]: { total, pass, parts, date: new Date().toISOString().slice(0, 10) } }));
        }}
      />
    );
  }
  const levels = LV_ORDER.filter(l => EXAMS.some(e => e.lv === l));
  return (
    <div className="page ur2" dir="rtl">
      <div className="ur2-hero">
        <div>
          <span className="ur2-kicker" dir="ltr">🎓 Examens blancs · A1 → C1</span>
          <h1>محاكاة امتحانات DELF و DALF</h1>
          <p>
            {EXAMS.length} نموذجاً بنفس بنية الامتحان الرسمي: أربع مهارات، لكل منها 25 نقطة. النجاح: 50/100 على الأقل ولا تقل أي مهارة عن 5/25. ومع
            «النموذج الجديد» تحصل في كل مرة على امتحان مختلف مركّب من بنك التمارين.
          </p>
        </div>
      </div>

      <div className="ur2-card d-mode">
        <b>اختر طريقة التدريب:</b>
        <div className="ur2-row">
          <button type="button" className={'ur2-chip' + (mode === 'learn' ? ' on' : '')} onClick={() => chooseMode('learn')}>
            📘 وضع التعلّم (تصحيح فوري)
          </button>
          <button type="button" className={'ur2-chip' + (mode === 'train' ? ' on' : '')} onClick={() => chooseMode('train')}>
            🧑‍🏫 وضع التدريب (مُيسَّر)
          </button>
          <button type="button" className={'ur2-chip' + (mode === 'exam' ? ' on' : '')} onClick={() => chooseMode('exam')}>
            ⏱️ وضع الامتحان (ظروف حقيقية)
          </button>
        </div>
        <p className="ur2-muted small" style={{ margin: 0 }}>
          {mode === 'learn'
            ? 'في وضع التعلّم: يظهر التصحيح بعد كل سؤال فوراً مع الإجابة الصحيحة، ويمكنك فتح النص وترجمة التعليمات ونموذج الإجابة.'
            : training
            ? 'في وضع التدريب: استماع غير محدود، ونص التسجيل متاح، وترجمة عربية للتعليمات، ومدرّس ذكي يقيّم كتابتك.'
            : 'في وضع الامتحان: استماع مرتين فقط (أو مرة واحدة حين يُذكر)، ولا يظهر النص إلا بعد التصحيح — كما في الامتحان الرسمي.'}
        </p>
      </div>

      <div className="ur2-card d-gen">
        <h2 style={{ margin: 0 }}>🎲 نموذج جديد في كل مرة</h2>
        <p className="ur2-muted small">نركّب لك امتحاناً كاملاً جديداً من تمارين كل نماذج المستوى، بترتيب مختلف في كل محاولة.</p>
        <div className="ur2-row">
          {levels
            .filter(l => EXAMS.filter(e => e.lv === l).length >= 2)
            .map(l => (
              <button
                type="button"
                key={l}
                className="ur2-btn red"
                onClick={() => {
                  const seed = Date.now() % 100000;
                  setMixSeed(seed);
                  setMix(buildMix(EXAMS, l, seed));
                }}
              >
                🎲 DELF {l}
              </button>
            ))}
        </div>
      </div>

      <ResultsBoard saved={saved} />

            {MOCK_SETS.map(ms => (
        <section key={ms.lv} className="d-level d-mocks">
          <h2 className="d-level-title">
            <span className={'ur2-lv lv-' + ms.lv}>{ms.lv}</span> DELF {ms.lv} — Mock Exams
            <small className="ur2-muted"> · {ms.list.length} امتحانات تجريبية كاملة</small>
          </h2>
          <p className="ur2-muted small">{ms.note}</p>
          <div className="d-mock-grid">
            {ms.list.map((x, i) => {
              const r = saved[x.id] || st.delf[x.id];
              return (
                <button type="button" key={x.id} className={'d-mock' + (r ? (r.pass ? ' ok' : ' bad') : '')} onClick={() => setExamId(x.id)}>
                  <b>Mock {i + 1}</b>
                  <small lang="fr" dir="ltr">{x.title.split('· ')[1]}</small>
                  <span>{r ? r.total + '/100 ' + (r.pass ? '✅' : '❌') : 'ابدأ'}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}

      {levels.map(l => (
        <section key={l} className="d-level">
          <h2 className="d-level-title">
            <span className={'ur2-lv lv-' + l}>{l}</span> {l === 'C1' ? 'DALF C1' : 'DELF ' + l}
            <small className="ur2-muted"> · {EXAMS.filter(e => e.lv === l && !e.set).length} نماذج</small>
          </h2>
          <div className="ur2-grid two">
            {EXAMS.filter(e => e.lv === l && !e.set).map(x => {
              const r = saved[x.id] || st.delf[x.id];
              const nCo = x.co.ex.reduce((s, e) => s + e.q.length, 0);
              const nCe = x.ce.ex.reduce((s, e) => s + e.q.length, 0);
              return (
                <div className="ur2-card" key={x.id}>
                  <h3 style={{ margin: 0 }} dir="ltr" lang="fr">
                    {x.title}
                  </h3>
                  <p className="ur2-muted small" dir="ltr">
                    ⏱️ {x.total}
                  </p>
                  <p className="ur2-muted small">
                    🎧 {nCo} سؤالاً · 📖 {nCe} سؤالاً · ✍️ {x.pe.tasks.length} مهمة · 🗣️ {x.po.tasks.length} أجزاء
                  </p>
                  {r && (
                    <p className="ur2-okbox small">
                      آخر نتيجة: <b>{r.total}/100</b> — {r.pass ? '✅ ناجح' : '❌ غير ناجح'} ({r.date})
                    </p>
                  )}
                  <button type="button" className="ur2-btn red" onClick={() => setExamId(x.id)}>
                    {r ? 'إعادة الامتحان' : 'ابدأ'} {training ? '· تدريب' : '· امتحان'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}
      {(saved['mix-A1'] || saved['mix-A2'] || saved['mix-B1'] || saved['mix-B2']) && (
        <p className="ur2-muted small">
          نتائج النماذج الجديدة:{' '}
          {['A1', 'A2', 'B1', 'B2']
            .filter(l => saved['mix-' + l])
            .map(l => l + ' ' + saved['mix-' + l].total + '/100')
            .join(' · ')}
        </p>
      )}
    </div>
  );
}

function ExamRunner({ exam, training, learn, onBack, onSave }: { exam: DExam; training: boolean; learn: boolean; onBack: () => void; onSave: (t: number, p: boolean, parts: number[]) => void }) {
  const [tab, setTab] = useState<Tab>('co');
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [corrected, setCorrected] = useState<{ co: boolean; ce: boolean }>({ co: false, ce: false });
  const [plays, setPlays] = useState<Record<number, number>>({});
  const [form, setForm] = useState<Record<string, string>>(() => {
    const saved: Record<string, string> = {};
    exam.pe.tasks.forEach((task, ti) => (task.form || []).forEach(field => { saved[field] = getDraft('delf-' + exam.id + '-form-' + ti + '-' + field); }));
    return saved;
  });
  const [texts, setTexts] = useState<Record<number, string>>(() => {
    const saved: Record<number, string> = {};
    exam.pe.tasks.forEach((_task, ti) => { saved[ti] = getDraft('delf-' + exam.id + '-text-' + ti); });
    return saved;
  });
  const [peGrid, setPeGrid] = useState<Record<string, number>>({});
  const [poGrid, setPoGrid] = useState<Record<string, number>>({});
  const [savedNow, setSavedNow] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [remaining, setRemaining] = useState({
    co: minutesFromDuration(exam.co.dur) * 60,
    ce: minutesFromDuration(exam.ce.dur) * 60,
    pe: minutesFromDuration(exam.pe.dur) * 60,
    po: (minutesFromDuration(exam.po.prep) + minutesFromDuration(exam.po.dur)) * 60,
  });
  const [closed, setClosed] = useState({ co: false, ce: false, pe: false, po: false });
  const [maxStep, setMaxStep] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setElapsed(s => s + 1), 1000);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => {
    if (training || tab === 'res' || closed[tab] || remaining[tab] <= 0) return;
    const id = window.setTimeout(() => setRemaining(prev => ({ ...prev, [tab]: Math.max(0, prev[tab] - 1) })), 1000);
    return () => window.clearTimeout(id);
  }, [training, tab, closed, remaining]);
  useEffect(() => {
    if (training || tab === 'res' || closed[tab] || remaining[tab] > 0) return;
    const current = tab;
    const order: Tab[] = ['co', 'ce', 'pe', 'po', 'res'];
    const next = order[Math.min(order.indexOf(current) + 1, order.length - 1)];
    setClosed(prev => ({ ...prev, [current]: true }));
    if (current === 'co' || current === 'ce') setCorrected(prev => ({ ...prev, [current]: true }));
    setMaxStep(order.indexOf(next));
    setTab(next);
  }, [training, tab, closed, remaining]);

  const setAns = (key: string, patch: Answer) => setAnswers(a => ({ ...a, [key]: { ...a[key], ...patch } }));
  const advanceSection = (next: Tab) => {
    if (!training) {
      setClosed(prev => ({ ...prev, [tab]: true }));
      if (tab === 'co' || tab === 'ce') setCorrected(prev => ({ ...prev, [tab]: true }));
      setMaxStep(TABS.findIndex(([key]) => key === next));
    }
    setTab(next);
  };

  const partScore = (section: 'co' | 'ce') => {
    let got = 0;
    let max = 0;
    exam[section].ex.forEach((ex, i) =>
      ex.q.forEach((q, j) => {
        max += q.p;
        got += gradeQuestion(q, answers[section + i + '-' + j]).pts;
      }),
    );
    return { got, max, out25: Math.round((25 * got) / max * 2) / 2 };
  };

  const peScore = useMemo(() => {
    let s = 0;
    exam.pe.tasks.forEach((task, ti) => {
      if (task.form) {
        const filled = task.form.filter(f => (form[f] || '').trim().length > 1).length;
        s += (task.p * filled) / task.form.length;
      } else if (task.grid) {
        const words = ((texts[ti] || '').trim().match(/\S+/g) || []).length;
        const raw = task.grid.reduce((sum, _g, gi) => sum + (peGrid[ti + '-' + gi] || 0), 0);
        const factor = words === 0 ? 0 : task.min && words < task.min * 0.7 ? 0.6 : 1;
        s += raw * factor;
      }
    });
    return Math.round(s * 2) / 2;
  }, [exam, form, texts, peGrid]);

  const poScore = Math.round(exam.po.grid.reduce((s, _g, gi) => s + (poGrid['po-' + gi] || 0), 0) * 2) / 2;
  const co = partScore('co');
  const ce = partScore('ce');
  const parts = [co.out25, ce.out25, peScore, poScore];
  const weakestPartIndex = parts.indexOf(Math.min(...parts));
  const weakestPartTab = (['co', 'ce', 'pe', 'po'] as Tab[])[weakestPartIndex];
  const total = Math.round(parts.reduce((a, b) => a + b, 0) * 2) / 2;
  const pass = total >= 50 && parts.every(p => p >= 5);

  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const ss = String(elapsed % 60).padStart(2, '0');

  return (
    <div className="page ur2" dir="rtl">
      <div className="ur2-row between">
        <button type="button" className="ur2-btn ghost sm" onClick={() => { stopSpeech(); onBack(); }}>
          → كل الامتحانات
        </button>
        <span className="ur2-pill">{learn ? '📘 تعلّم' : training ? '🧑‍🏫 تدريب' : '⏱️ امتحان'} · {mm}:{ss}{!training && tab !== 'res' ? ' · متبقٍ ' + formatClock(remaining[tab]) : ''}</span>
      </div>
      <h1 dir="ltr" lang="fr" style={{ textAlign: 'right' }}>
        {exam.title}
      </h1>
      <div className="ur2-toolbar">
        {TABS.map(([k, n], tabIndex) => (
          <button type="button" key={k} disabled={!training && tabIndex !== maxStep} className={'ur2-chip' + (tab === k ? ' on' : '')} onClick={() => { stopSpeech(); setTab(k); }} lang="fr">
            {n}
          </button>
        ))}
      </div>

      {(tab === 'co' || tab === 'ce') && (
        <div>
          <p className="ur2-note">
            {tab === 'co'
              ? '🎧 مدة القسم ' + exam.co.dur + '. اقرأ الأسئلة أولاً. ' + (training ? 'وضع التدريب: استمع كما تشاء، ويمكنك فتح نص التسجيل إذا احتجت.' : 'كل وثيقة تُسمع مرتين كما في الامتحان الرسمي (باستثناء ما يُذكر أنه يُسمع مرة واحدة).')
              : '📖 مدة القسم ' + exam.ce.dur + '. في أسئلة Vrai/Faux يجب كتابة جملة من النص تبرّر إجابتك، وإلا لا تُحتسب النقطة.'}
          </p>
          {tab === 'co' && exam.co.audioSrc && <MockAudioPlayer key={exam.id} src={exam.co.audioSrc} training={training} />}
          {exam[tab].ex.map((ex, i) => (
            <ExerciseBlock
              key={i}
              ex={ex}
              idx={i}
              section={tab}
              answers={answers}
              setAns={setAns}
              corrected={corrected[tab]}
              training={training}
              learn={learn}
              plays={plays[i] || 0}
              suppressIndividualAudio={tab === 'co' && !!exam.co.audioSrc}
              onPlay={() => {
                const once = /une seule fois/i.test(ex.c);
                const limit = training ? 99 : once ? 1 : 2;
                const used = plays[i] || 0;
                if (used >= limit || !ex.a) return;
                setPlays(p => ({ ...p, [i]: used + 1 }));
                speak(ex.a, 0.92, 'X');
              }}
            />
          ))}
          <div className="ur2-row">
            {!corrected[tab] ? (
              <button type="button" className="ur2-btn red" onClick={() => { stopSpeech(); setCorrected(c => ({ ...c, [tab]: true })); }}>
                ✅ صحّح هذا القسم
              </button>
            ) : (
              <span className="ur2-okbox">
                نتيجتك: <b>{(tab === 'co' ? co : ce).out25} / 25</b> ({(tab === 'co' ? co : ce).got} من {(tab === 'co' ? co : ce).max} نقطة خام)
              </span>
            )}
            <button type="button" className="ur2-btn ghost" onClick={() => advanceSection(tab === 'co' ? 'ce' : 'pe')}>
              القسم التالي ←
            </button>
          </div>
        </div>
      )}

      {tab === 'pe' && (
        <div>
          <p className="ur2-note">✍️ مدة القسم {exam.pe.dur}. اكتب نصك، ثم قيّمه وفق الشبكة الرسمية (يفضّل أن يقيّمه مدرّس). إذا كان النص أقصر بكثير من المطلوب تُخفَّض الدرجة.</p>
          {exam.pe.tasks.map((task, ti) => {
            const words = ((texts[ti] || '').trim().match(/\S+/g) || []).length;
            return (
              <div className="ur2-card" key={ti}>
                <p dir="ltr" lang="fr" className="ur2-consigne">
                  {task.c}
                </p>
                <p className="ur2-muted small">({task.p} نقاط)</p>
                {task.form ? (
                  <div className="ur2-form" dir="ltr">
                    {task.form.map(f => (
                      <label key={f}>
                        <span lang="fr">{f}</span>
                        <input className="ur2-input" value={form[f] || ''} onChange={e => { const value = e.target.value; setForm(s => ({ ...s, [f]: value })); saveDraft('delf-' + exam.id + '-form-' + ti + '-' + f, value); }} />
                      </label>
                    ))}
                  </div>
                ) : (
                  <>
                    <textarea
                      className="ur2-textarea"
                      dir="ltr"
                      lang="fr"
                      placeholder="Écrivez votre texte ici…"
                      value={texts[ti] || ''}
                      onChange={e => { const value = e.target.value; setTexts(s => ({ ...s, [ti]: value })); saveDraft('delf-' + exam.id + '-text-' + ti, value); }}
                    />
                    <p className="ur2-muted small">
                      {words} mots — المطلوب {task.min}{task.max ? '–' + task.max : '+'} {task.min && words < task.min ? '⚠️' : words ? '✅' : ''}
                    </p>
                    <AiWritingCheck level={exam.lv} consigne={task.c} text={texts[ti] || ''} />
                    {task.model && (training || words > 0) && (
                      <details className="d-model">
                        <summary className="ur2-muted">نموذج إجابة (بعد محاولتك)</summary>
                        <p dir="ltr" lang="fr">{task.model}</p>
                      </details>
                    )}
                    {task.grid && <GridEditor grid={task.grid} values={peGrid} prefix={ti + '-'} onChange={(k, v) => setPeGrid(g => ({ ...g, [k]: v }))} />}
                  </>
                )}
              </div>
            );
          })}
          <p className="ur2-okbox">
            الإنتاج الكتابي: <b>{peScore} / 25</b>
          </p>
          <button type="button" className="ur2-btn ghost" onClick={() => advanceSection('po')}>
            القسم التالي ←
          </button>
        </div>
      )}

      {tab === 'po' && (
        <div>
          <p className="ur2-note">
            🗣️ التحضير: {exam.po.prep} · المدة: {exam.po.dur}. حضّر إجابتك، سجّلها بالميكروفون (Chrome/Edge) لترى ما فهمه الجهاز، ثم استمع إلى النموذج وقيّم نفسك.
          </p>
          {exam.po.tasks.map((task, i) => (
            <OralTask key={i} title={task.t} desc={task.d} model={task.model} />
          ))}
          <div className="ur2-card">
            <h3>شبكة التقييم الرسمية</h3>
            <GridEditor grid={exam.po.grid} values={poGrid} prefix="po-" onChange={(k, v) => setPoGrid(g => ({ ...g, [k]: v }))} />
            <p className="ur2-okbox">
              الإنتاج الشفهي: <b>{poScore} / 25</b>
            </p>
          </div>
          <button type="button" className="ur2-btn red" onClick={() => advanceSection('res')}>
            🏁 النتيجة النهائية
          </button>
        </div>
      )}

      {tab === 'res' && (
        <div className="ur2-card ur2-center">
          <div className={'ur2-score ' + (pass ? 'ok' : 'bad')}>{total}/100</div>
          <h2>{pass ? '✅ Admis(e) · ناجح' : '❌ Non admis(e) · غير ناجح'}</h2>
          <div className="ur2-grid four">
            {[['Compréhension de l’oral', co.out25], ['Compréhension des écrits', ce.out25], ['Production écrite', peScore], ['Production orale', poScore]].map(([n, s]) => (
              <div className="ur2-card" key={String(n)}>
                <small lang="fr">{n}</small>
                <div className={'ur2-part' + (Number(s) < 5 ? ' bad' : '')}>{s}/25</div>
                <div className="ur2-bar">
                  <i style={{ width: Number(s) * 4 + '%' }} />
                </div>
              </div>
            ))}
          </div>
          {(!corrected.co || !corrected.ce) && <p className="ur2-note">تنبيه: لم تصحّح بعد {!corrected.co ? 'قسم الاستماع' : ''} {!corrected.ce ? 'قسم القراءة' : ''} — النتيجة تحتسب إجاباتك الحالية.</p>}
          <p className="ur2-muted small">الفهم الشفهي والكتابي مصحّحان تلقائياً. الكتابة والمحادثة تعتمدان على شبكة التقييم الذاتية التي ملأتها، ولذلك فهما تقدير تدريبي وليسا حكماً خارجياً معتمداً.</p>
          <div className="ur2-note d-result-recommendation" role="status">
            <b>أقل نتيجة في هذه المحاولة: {PART_AR[weakestPartIndex]} ({parts[weakestPartIndex]}/25)</b>
            <p>{PART_TIP[weakestPartIndex][1]}</p>
            <button type="button" className="ur2-btn ghost sm" onClick={() => { stopSpeech(); setTab(weakestPartTab); }}>
              راجع هذا القسم الآن ←
            </button>
          </div>
          <p className="ur2-muted small">معيار النجاح في هذا التدريب: 50/100 على الأقل، وألا تقل أي مهارة عن 5/25.</p>
          <div className="ur2-row center">
            <button type="button" className="ur2-btn red" disabled={savedNow} onClick={() => { onSave(total, pass, parts); setSavedNow(true); }}>
              {savedNow ? '✓ تم الحفظ' : '💾 احفظ النتيجة'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ExerciseBlock({
  ex,
  idx,
  section,
  answers,
  setAns,
  corrected,
  training,
  learn,
  plays,
  onPlay,
  suppressIndividualAudio = false,
}: {
  ex: DEx;
  idx: number;
  section: 'co' | 'ce';
  answers: Record<string, Answer>;
  setAns: (k: string, p: Answer) => void;
  corrected: boolean;
  training: boolean;
  learn?: boolean;
  plays: number;
  onPlay: () => void;
  suppressIndividualAudio?: boolean;
}) {
  const limit = training ? 99 : /une seule fois/i.test(ex.c) ? 1 : 2;
  return (
    <div className="ur2-card">
      <p dir="ltr" lang="fr" className="ur2-consigne">
        {ex.c}
      </p>
      {training && <p className="ur2-muted small">💡 {consigneAr(ex.c)}</p>}
      {section === 'co' && ex.a && (
        <div className="ur2-row">
          {!suppressIndividualAudio && (
          <button type="button" className="ur2-btn" disabled={plays >= limit} onClick={onPlay}>
            ▶ {training ? 'Écouter' + (plays ? ' encore' : '') : plays === 0 ? 'Première écoute' : plays === 1 && limit === 2 ? 'Deuxième écoute' : 'Écoutes terminées'}{training ? '' : ' (' + (limit - plays) + ')'}
          </button>
          )}
          {(corrected || training) && (
            <details>
              <summary className="ur2-muted">نص التسجيل</summary>
              <p dir="ltr" lang="fr">
                {ex.a}
              </p>
            </details>
          )}
        </div>
      )}
      {section === 'ce' && ex.d && (
        <div className="ur2-doc" dir="ltr" lang="fr">
          {ex.d}
        </div>
      )}
      <div dir="ltr" lang="fr">
        {ex.q.map((q, j) => {
          const key = section + idx + '-' + j;
          const a = answers[key];
          const answered = a?.v !== undefined && a?.v !== '' && (q.t !== 'vf' || !!(a?.j || '').trim());
          const g = corrected || (learn && answered && q.t !== 'sa') ? gradeQuestion(q, a) : null;
          const locked = corrected || !!g;
          return (
            <div className={'ur2-q' + (g ? (g.ok ? ' good' : ' wrong') : '')} key={j}>
              <div className="ur2-q-title">
                <b>{j + 1}.</b> {q.q} <small className="ur2-muted">({q.p} pt)</small>
              </div>
              {q.t === 'mc' && (
                <div className="ur2-opts">
                  {(/^[A-D]$/.test(q.o[0]) || ex.q.every(x => x.t === 'mc' && x.o.join('|') === q.o.join('|')) ? q.o.map((_o, k) => k) : shuffledOrder(q.o.length, q.q)).map(k => (
                    <button type="button" key={k} disabled={locked} className={'ur2-opt' + (a?.v === k ? ' picked' : '') + (g && k === q.a ? ' ok' : '') + (g && a?.v === k && k !== q.a ? ' bad' : '')} onClick={() => setAns(key, { v: k })}>
                      {q.o[k]}
                    </button>
                  ))}
                </div>
              )}
              {q.t === 'vf' && (
                <>
                  <div className="ur2-opts">
                    {[true, false].map(v => (
                      <button type="button" key={String(v)} disabled={locked} className={'ur2-opt' + (a?.v === v ? ' picked' : '') + (g && v === q.a ? ' ok' : '') + (g && a?.v === v && v !== q.a ? ' bad' : '')} onClick={() => setAns(key, { v })}>
                        {v ? 'Vrai' : 'Faux'}
                      </button>
                    ))}
                  </div>
                  <input className="ur2-input wide" disabled={corrected} placeholder="Justification : recopiez la phrase du document…" value={a?.j || ''} onChange={e => setAns(key, { j: e.target.value })} />
                </>
              )}
              {q.t === 'sa' && (
                <input className="ur2-input wide" disabled={corrected} placeholder="Votre réponse…" value={typeof a?.v === 'string' ? a.v : ''} onChange={e => setAns(key, { v: e.target.value })} />
              )}
              {g && (
                <p className="ur2-feedback" dir="rtl">
                  {g.ok ? '✅ صحيح' : '❌ ' + g.note}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GridEditor({ grid, values, prefix, onChange }: { grid: [string, number][]; values: Record<string, number>; prefix: string; onChange: (k: string, v: number) => void }) {
  return (
    <table className="ur2-table" dir="ltr">
      <tbody>
        {grid.map(([label, max], gi) => {
          const k = prefix + gi;
          const steps: number[] = [];
          for (let x = 0; x <= max + 0.001; x += 0.5) steps.push(Math.round(x * 2) / 2);
          return (
            <tr key={gi}>
              <td lang="fr">{label}</td>
              <td>
                <select className="ur2-input sm" value={values[k] ?? 0} onChange={e => onChange(k, Number(e.target.value))}>
                  {steps.map(s => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>{' '}
                / {max}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function OralTask({ title, desc, model }: { title: string; desc: string; model: string }) {
  const [heard, setHeard] = useState('');
  const [listening, setListening] = useState(false);
  const [msg, setMsg] = useState('');
  const stopRef = useRef<() => void>(() => undefined);
  useEffect(() => () => stopRef.current(), []);
  const rec = () => {
    if (listening) {
      stopRef.current();
      return;
    }
    if (!recognitionSupported()) {
      setMsg('التسجيل متاح في Chrome أو Edge. تدرّب بصوت عالٍ ثم قيّم نفسك.');
      return;
    }
    setMsg('🎧 تحدّث الآن… (اضغط مرة أخرى للإيقاف)');
    setListening(true);
    stopRef.current = listenOnce(
      t => setHeard(h => (h ? h + ' ' : '') + t),
      code => setMsg(code === 'not-allowed' ? 'اسمح باستخدام الميكروفون.' : 'تعذّر التسجيل.'),
      () => {
        setListening(false);
        setMsg('');
      },
    );
  };
  const words = (heard.match(/\S+/g) || []).length;
  return (
    <div className="ur2-card">
      <h3 lang="fr" dir="ltr">
        {title}
      </h3>
      <p dir="auto">{desc}</p>
      <div className="ur2-row">
        <button type="button" className={'ur2-mic' + (listening ? ' on' : '')} onClick={rec}>
          🎙️
        </button>
        <span className="ur2-muted">{msg || (heard ? words + ' mots reconnus' : 'سجّل إجابتك')}</span>
      </div>
      {heard && (
        <p dir="ltr" lang="fr" className="ur2-doc">
          {heard}
        </p>
      )}
      <details>
        <summary className="ur2-muted">نموذج إجابة (بعد محاولتك)</summary>
        <div className="ur2-row">
          <SpeakButton text={model} rate={0.9} />
          <p dir="ltr" lang="fr">
            {model}
          </p>
        </div>
      </details>
    </div>
  );
}

// ترجمة مختصرة لتعليمات الامتحان في وضع التدريب
function consigneAr(c: string): string {
  const parts: string[] = [];
  if (/une seule fois/i.test(c)) parts.push('استمع إلى الوثيقة مرة واحدة ثم أجب');
  else if (/écoutez/i.test(c)) parts.push('استمع إلى الوثيقة ثم أجب عن الأسئلة');
  if (/lisez/i.test(c)) parts.push('اقرأ النص ثم أجب عن الأسئلة');
  if (/choisissez/i.test(c)) parts.push('اختر المناسب لكل شخص');
  if (/vrai|faux/i.test(c)) parts.push('في صح/خطأ انسخ جملة من النص تبرّر إجابتك');
  return (parts.join('، ') || 'أجب عن الأسئلة') + '. في أسئلة Vrai/Faux يجب نسخ جملة التبرير من النص.';
}

// تقييم الكتابة بالمدرّس الذكي داخل الامتحان
export function AiWritingCheck({ level, consigne, text }: { level: string; consigne: string; text: string }) {
  const [busy, setBusy] = useState(false);
  const [reply, setReply] = useState('');
  const [err, setErr] = useState('');
  const words = (text.trim().match(/\S+/g) || []).length;
  const run = async () => {
    setBusy(true);
    setErr('');
    try {
      const r = await api.post('/api/ai-teacher', {
        mode: 'correct',
        messages: [{ role: 'user', content: 'Consigne (DELF ' + level + ') : ' + consigne + '\n\nMon texte :\n' + text }],
        context: 'Niveau: ' + level + '\nContexte: épreuve de production écrite DELF/DALF ' + level + '. Donne une note approximative sur la grille officielle.',
      });
      setReply(String(r.data?.reply || ''));
    } catch (e) {
      const status = (e as { response?: { status?: number } })?.response?.status;
      setErr(status === 401 ? 'سجّل الدخول لاستخدام تقييم المدرّس الذكي.' : status === 429 ? 'وصلت إلى الحد اليومي لرسائل المدرّس الذكي.' : 'تعذّر الاتصال بالمدرّس الذكي الآن.');
    }
    setBusy(false);
  };
  return (
    <div className="d-ai">
      <button type="button" className="ur2-btn" disabled={busy || words < 15} onClick={() => void run()}>
        {busy ? '⏳ المدرّس يقرأ نصك…' : '🤖 قيّم نصّي بالمدرّس الذكي'}
      </button>
      {words < 15 && <small className="ur2-muted"> (اكتب 15 كلمة على الأقل)</small>}
      {err && <p className="ur2-note">{err}</p>}
      {reply && (
        <div className="d-ai-reply">
          {reply.split('\n').map((ln, i) =>
            ln.trim() ? (
              <p key={i}>
                <Mixed text={ln.replace(/\*\*/g, '').replace(/^#{1,4}\s+/, '')} />
              </p>
            ) : null,
          )}
          <small className="ur2-muted">التقييم تقريبي؛ استخدمه لملء شبكة التقييم أدناه.</small>
        </div>
      )}
    </div>
  );
}

// لوحة نتائجي: نتائج كل امتحان، معدل كل مهارة، أضعف مهارة وتوصية مرتبطة بأقسام المنصة
function ResultsBoard({ saved }: { saved: Saved }) {
  const rows = Object.entries(saved)
    .map(([id, r]) => ({ id, ...r, title: EXAMS.find(e => e.id === id)?.title || (id.startsWith('mix-') ? 'Nouveau sujet ' + id.slice(4) : id) }))
    .filter(r => Array.isArray(r.parts) && r.parts.length === 4)
    .sort((a, b) => a.date.localeCompare(b.date));
  if (!rows.length) return null;
  const avg = [0, 1, 2, 3].map(i => Math.round((rows.reduce((s, r) => s + (Number(r.parts[i]) || 0), 0) / rows.length) * 2) / 2);
  const weak = avg.indexOf(Math.min(...avg));
  const passN = rows.filter(r => r.pass).length;
  return (
    <div className="ur2-card d-board">
      <h2 style={{ margin: 0 }}>📊 لوحة نتائجي</h2>
      <p className="ur2-muted small">
        {rows.length} امتحان محفوظ · {passN} ناجح · آخر نتيجة {rows[rows.length - 1].total}/100
      </p>
      <div className="d-board-skills">
        {avg.map((v, i) => (
          <div key={i} className={i === weak ? 'weak' : ''}>
            <small>{PART_AR[i]}</small>
            <b>{v}/25</b>
            <div className="ur2-bar">
              <i style={{ width: v * 4 + '%' }} />
            </div>
          </div>
        ))}
      </div>
      <p className="ur2-note">
        أضعف مهارة لديك الآن: <b>{PART_AR[weak]}</b> ({avg[weak]}/25). {PART_TIP[weak][1]}
      </p>
      <div className="d-board-trend" aria-label="تطوّر النتائج">
        {rows.slice(-10).map(r => (
          <div key={r.id} title={r.title + ' — ' + r.total + '/100'}>
            <i style={{ height: Math.max(4, r.total) + '%' }} className={r.pass ? 'ok' : 'bad'} />
            <small>{r.total}</small>
          </div>
        ))}
      </div>
      <details>
        <summary className="ur2-muted">تفاصيل كل امتحان</summary>
        <table className="ur2-table">
          <tbody>
            {rows.map(r => (
              <tr key={r.id}>
                <td dir="ltr" lang="fr">{r.title}</td>
                <td>{r.parts.map(p => p + '/25').join(' · ')}</td>
                <td>
                  <b>{r.total}/100</b> {r.pass ? '✅' : '❌'}
                </td>
                <td className="ur2-muted small">{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
