import { useEffect, useRef, useState } from 'react';
import { api } from '@appdeploy/client';
import type { PEx } from './a12Plus';
import { LESSONS_PLUS } from './lessonData';
import { analyse } from './MyPath';
import { Exercises } from './PlusPractice';
import { listenOnce, recognitionSupported, speak, stopSpeech } from './speech';
import { getState, knownWords, reviewStats, streak, useTracker, vocabStats, weekMinutes } from './tracker';
import { Mixed } from './ui';
import { getJourney } from './journey';

// المدرّس الذكي: مدرّس حقيقي بأنماط متعددة، يعرف مستوى الطالب وأخطاءه الفعلية من المنصة
type Mode = 'ask' | 'grammar' | 'vocab' | 'quiz' | 'talk' | 'pron' | 'listen' | 'correct' | 'delf' | 'review' | 'plan';
type Msg = { role: 'user' | 'assistant'; content: string };
type Style = 'ar' | 'fr';
type Persona = 'claire' | 'karim';

const MODES: [Mode, string, string, string][] = [
  ['ask', '❓', 'اسأل الأستاذ', 'اسأل عن أي قاعدة أو كلمة أو جملة، وسيشرحها بمستواك مع أمثلة وتمرين صغير.'],
  ['grammar', '📐', 'مدرّس القواعد', 'يعلّمك نقطة قواعد واحدة خطوة خطوة، ثم يختبرك ويصحّح إجاباتك ويتدرّج بك.'],
  ['vocab', '🃏', 'مدرّس المفردات', 'يعلّمك 6–8 كلمات حول موضوع بأمثلة ونطق، ثم يختبرك ويعيد ما أخطأت فيه.'],
  ['quiz', '🧩', 'اختبرني', 'اختبار تفاعلي من 5 أسئلة في أي موضوع أو في نقاط ضعفك. أخطاؤك تدخل المراجعة الذكية.'],
  ['talk', '🗣️', 'شريك المحادثة', 'محادثة بالفرنسية في موقف حياتي بمستواك، مع تصحيح لطيف لكل ردّ. يمكنك التحدث بالميكروفون.'],
  ['pron', '🔊', 'مدرّب النطق', 'تدريب على الأصوات الصعبة على العرب: استمع للجملة، انطقها بالميكروفون، واحصل على ملاحظات.'],
  ['listen', '🎧', 'مدرّب الاستماع', 'نص مسموع بمستواك (النص مخفي حتى تستمع) مع أسئلة فهم تفاعلية.'],
  ['correct', '✍️', 'مصحّح الكتابة', 'الصق نصاً كتبته بالفرنسية: يصحّحه كمصحّح DELF ويشرح كل خطأ ويقدّر الدرجة.'],
  ['delf', '🎓', 'ممتحن DELF', 'محاكاة لأجزاء امتحان DELF (المحادثة أو الكتابة) مع تقييم بالشبكة الرسمية.'],
  ['review', '🔁', 'حلّل أخطائي', 'يقرأ أخطاءك الحقيقية من طابور المراجعة، يكتشف الأنماط المتكررة، ويعطيك تمارين علاجية.'],
  ['plan', '🧭', 'خطتي', 'يقرأ تقدّمك ونقاط ضعفك ويكتب لك خطة أسبوعية محددة.'],
];
const GROUPS: [string, Mode[]][] = [
  ['تعلّم', ['ask', 'grammar', 'vocab', 'quiz']],
  ['المهارات', ['talk', 'pron', 'listen', 'correct']],
  ['الامتحان والتقدّم', ['delf', 'review', 'plan']],
];
const STARTERS: Record<Mode, string[]> = {
  ask: ['ما الفرق بين passé composé وimparfait؟', 'متى أستعمل du / de la / des؟', 'اشرح لي الضمائر y و en بأمثلة'],
  grammar: ['اشرح لي الماضي المركب مع être خطوة خطوة', 'درّبني على du / de la / des', 'ضمائر المفعول le / la / les'],
  vocab: ['علّمني مفردات المطعم', 'كلمات المواعيد والوقت', 'راجع معي الكلمات التي أخطئ بها'],
  quiz: ['اختبرني في الماضي المركب', 'اختبار مفردات الحياة اليومية', 'اختبرني في نقاط ضعفي'],
  talk: ['Commençons ! Je suis au café.', 'Simulons un entretien d’embauche.', 'Parlons de mon week-end.'],
  pron: ['درّبني على الفرق بين u و ou', 'الأصوات الأنفية an / on / in', 'حرف R الفرنسي'],
  listen: ['تمرين استماع: في محطة القطار', 'رسالة صوتية من صديق', 'إعلان في السوبرماركت'],
  correct: ['Bonjour, je m’appelle Sara. Je suis étudiant et j’habite a Lyon depuis deux ans. Hier, je suis allé au cinéma avec mes amis et nous avons regardé un film très intéressante.'],
  delf: ['حاكِ معي الجزء الأول من شفهي DELF A1', 'أعطني مهمة كتابة DELF A1', 'Dialogue simulé : à la boulangerie'],
  review: ['حلّل أخطائي المتكررة وأعطني تمارين علاجية'],
  plan: ['اكتب لي خطة لهذا الأسبوع حسب تقدّمي', 'ما أضعف مهاراتي وكيف أحسّنها؟'],
};
const LEVELS = ['auto', 'Pré-A1', 'A1.1', 'A1.2', 'A1.3', 'A2.1', 'A2.2', 'A2.3', 'B1.1', 'B1.2', 'B1.3', 'B2.1', 'B2.2', 'B2.3', 'C1'];
const KEY = 'ur-ai-chat-v1';
const PREFS = 'ur-ai-prefs-v1';
const ALL_MODES = MODES.map(m => m[0]);
const MIC_MODES: Mode[] = ['talk', 'pron', 'delf'];

function onboardGoal(): string {
  try {
    const o = JSON.parse(localStorage.getItem('ur-onboard-v1') || '{}') as { goal?: string; minutes?: number };
    return (o.goal || 'non précisé') + (o.minutes ? ', ' + o.minutes + ' min/jour' : '');
  } catch {
    return 'non précisé';
  }
}

// وصف قصير لسؤال من طابور المراجعة: السؤال والإجابة الصحيحة
function describe(it: Record<string, unknown>): string {
  const t = it.t;
  if (t === 'mcq') return String(it.q) + ' → ' + String((it.o as string[])?.[Number(it.a)] ?? '');
  if (t === 'gap') return String(it.s) + ' → ' + String((it.a as string[])?.[0] ?? '');
  if (t === 'order') return 'ordre: ' + String(it.a);
  if (t === 'dict') return 'dictée: ' + String(it.s);
  if (t === 'match') return 'association: ' + ((it.pairs as [string, string][]) || []).map(p => p[0] + '=' + p[1]).join(', ');
  return '';
}

function studentContext(mode: Mode): string {
  const st = getState();
  const lv = st.level || 'Pré-A1';
  const a = analyse(st, lv);
  const weak = LESSONS_PLUS.filter(l => st.lessons[l.id] && st.lessons[l.id].score < 70).map(l => l.fr + ' (' + st.lessons[l.id].score + '%)');
  const delfRows = Object.values(st.delf).filter(v => Array.isArray(v.parts) && v.parts.length === 4);
  const delf = Object.entries(st.delf).map(([k, v]) => k + ': ' + v.total + '/100 [CO/CE/PE/PO ' + v.parts.join(', ') + ']');
  const delfSkills = delfRows.length
    ? [0, 1, 2, 3].map(i => Math.round((delfRows.reduce((sum, v) => sum + (Number(v.parts[i]) || 0), 0) / delfRows.length) * 10) / 10)
    : null;
  const skillNames = ['الاستماع', 'القراءة', 'الكتابة', 'المحادثة'];
  const weakestSkill = delfSkills ? skillNames[delfSkills.indexOf(Math.min(...delfSkills))] : 'لا توجد بيانات بعد';
  const a12Mastered = Object.entries(st.lessons).filter(([k, v]) => /^a12-u\d\d$/.test(k) && v.score >= 80).length;
  const a12Completed = new Set(st.courseDone?.a12 || []).size;
  const a13Done = Object.entries(st.lessons).filter(([k, v]) => /^a13-u\d\d$/.test(k) && v.score >= 80).length;
  const rs = reviewStats();
  const errs = rs.all
    .filter(([, r]) => r.box < 5)
    .sort(([, x], [, y]) => y.ko - x.ko || x.box - y.box)
    .slice(0, mode === 'review' ? 14 : 5)
    .map(([, r]) => '- [' + r.src + '] ' + describe(r.item).slice(0, 140) + ' (erreurs: ' + r.ko + ')');
  const vs = vocabStats();
  return [
    'Niveau: ' + lv + (st.placement ? ' (test de positionnement)' : ''),
    'Objectif: ' + onboardGoal(),
    'Parcours A1.2: ' + a12Mastered + '/12 unités maîtrisées (80%+); activités terminées: ' + a12Completed + '; A1.3: ' + a13Done + '/10 unités maîtrisées (80%+)',
    'Vocabulaire personnel ajouté: ' + Object.keys(st.extraVocab || {}).length + ' mots; mots à revoir aujourd’hui: ' + vs.due.length,
    'DELF compétences moyennes (/25): ' + (delfSkills ? delfSkills.map((v, i) => skillNames[i] + ' ' + v).join('; ') : 'aucun examen complet'),
    'Compétence DELF la plus faible: ' + weakestSkill,
    'Maîtrise du niveau: ' + a.pct + '%',
    'Leçons faibles: ' + (weak.slice(0, 5).join('; ') || 'aucune'),
    'DELF: ' + (delf.slice(-4).join(' | ') || 'aucun'),
    'Prononciation: ' + st.pron.n + ' essais, moyenne ' + (st.pron.n ? Math.round((st.pron.sum || 0) / st.pron.n) : 0) + '%',
    'Mots maîtrisés: ' + knownWords() + ' / ' + Object.keys(st.srs).length + '; mots faibles/oubliés: ' + ([...vs.forgotten, ...vs.weak].slice(0, 12).join(', ') || 'aucun'),
    'Minutes cette semaine: ' + weekMinutes() + ', série: ' + streak() + ' jours',
    'Erreurs à réviser (' + rs.due.length + ' dues aujourd’hui, ' + rs.all.length + ' au total):\n' + (errs.join('\n') || 'aucune'),
    'Prochaines étapes: ' + a.steps.slice(0, 3).map(s => s.title).join('; '),
  ].join('\n');
}

// تقسيم ردّ المدرّس إلى نص، واختبار تفاعلي، ونص مسموع مخفي، وجمل للنطق
type Seg = { k: 'text'; v: string } | { k: 'quiz'; v: PEx[] } | { k: 'audio'; v: string } | { k: 'say'; v: string };
function parseQuiz(raw: string): PEx[] | null {
  try {
    const arr = JSON.parse(raw.trim()) as { q?: unknown; o?: unknown; a?: unknown; why?: unknown }[];
    if (!Array.isArray(arr)) return null;
    const out = arr
      .filter(x => x && typeof x.q === 'string' && Array.isArray(x.o) && x.o.length >= 2 && Number.isInteger(x.a) && Number(x.a) >= 0 && Number(x.a) < (x.o as unknown[]).length)
      .slice(0, 10)
      .map(x => ({ t: 'mcq' as const, q: String(x.q), o: (x.o as unknown[]).map(String), a: Number(x.a), why: String(x.why || '') }));
    return out.length ? out : null;
  } catch {
    return null;
  }
}
export function parseReply(text: string): Seg[] {
  const segs: Seg[] = [];
  const re = /```quiz\s*([\s\S]*?)```|\[\[AUDIO\]\]([\s\S]*?)\[\[\/AUDIO\]\]|\[\[SAY\]\]([\s\S]*?)\[\[\/SAY\]\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) segs.push({ k: 'text', v: text.slice(last, m.index) });
    if (m[1] !== undefined) {
      const q = parseQuiz(m[1]);
      segs.push(q ? { k: 'quiz', v: q } : { k: 'text', v: m[1] });
    } else if (m[2] !== undefined) segs.push({ k: 'audio', v: m[2].trim() });
    else if (m[3] !== undefined) segs.push({ k: 'say', v: m[3].trim() });
    last = re.lastIndex;
  }
  if (last < text.length) segs.push({ k: 'text', v: text.slice(last) });
  return segs.filter(s => s.k !== 'text' || s.v.trim());
}

function Rich({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="ai-rich">
      {lines.map((ln, i) => {
        const t = ln.trim();
        if (!t) return <div key={i} style={{ height: 6 }} />;
        if (/^```/.test(t)) return null;
        const bullet = /^[-•*]\s+/.test(t);
        const num = /^\d+[.)]\s+/.test(t);
        const head = /^#{1,4}\s+/.test(t);
        const body = t.replace(/^[-•*]\s+/, '').replace(/^#{1,4}\s+/, '');
        const parts = body.split(/\*\*([^*]+)\*\*/g);
        const content = parts.map((p, k) => (k % 2 ? <b key={k}><Mixed text={p} /></b> : <Mixed key={k} text={p} />));
        if (head) return <h4 key={i}>{content}</h4>;
        return (
          <p key={i} className={bullet ? 'b' : num ? 'n' : ''}>
            {bullet && '• '}
            {content}
          </p>
        );
      })}
    </div>
  );
}

function AudioBlock({ text }: { text: string }) {
  const [show, setShow] = useState(false);
  const [n, setN] = useState(0);
  return (
    <div className="ai-audio">
      <b>🎧 استمع أولاً (النص مخفي)</b>
      <div className="ur2-row">
        <button type="button" className="ur2-btn red sm" onClick={() => { setN(x => x + 1); speak(text, 0.9); }}>▶ سرعة طبيعية</button>
        <button type="button" className="ur2-btn sm" onClick={() => { setN(x => x + 1); speak(text, 0.68); }}>🐢 ببطء</button>
        <button type="button" className="ur2-btn ghost sm" onClick={() => stopSpeech()}>⏹</button>
        <small className="ur2-muted">مرات الاستماع: {n}</small>
      </div>
      <button type="button" className="ur2-btn ghost sm" onClick={() => setShow(s => !s)}>{show ? 'إخفاء النص' : '📄 أظهر النص'}</button>
      {show && <p className="px-doc" dir="ltr" lang="fr">{text}</p>}
    </div>
  );
}

function Reply({ text, idx }: { text: string; idx: number }) {
  const segs = parseReply(text);
  return (
    <>
      {segs.map((s, i) =>
        s.k === 'text' ? (
          <Rich key={i} text={s.v} />
        ) : s.k === 'quiz' ? (
          <div key={i} className="ai-quiz">
            <Exercises key={'q' + idx + '-' + i} items={s.v} mode="practice" src="المدرّس الذكي" />
          </div>
        ) : s.k === 'audio' ? (
          <AudioBlock key={i} text={s.v} />
        ) : (
          <button key={i} type="button" className="ai-say" dir="ltr" lang="fr" onClick={() => speak(s.v, 0.8)}>
            🔊 {s.v}
          </button>
        ),
      )}
    </>
  );
}

function loadPrefs(): { style: Style; level: string } {
  try {
    const p = JSON.parse(localStorage.getItem(PREFS) || '{}') as { style?: Style; level?: string };
    return { style: p.style === 'fr' ? 'fr' : 'ar', level: LEVELS.includes(p.level || '') ? (p.level as string) : 'auto' };
  } catch {
    return { style: 'ar', level: 'auto' };
  }
}

export default function AiTeacher({ signedIn }: { signedIn: boolean }) {
  const [mode, setMode] = useState<Mode>(() => {
    try {
      const v = sessionStorage.getItem('ur-ai-mode') as Mode | null;
      if (v && ALL_MODES.includes(v)) {
        sessionStorage.removeItem('ur-ai-mode');
        return v;
      }
    } catch {
      // ignore
    }
    return 'ask';
  });
  const [chats, setChats] = useState<Record<Mode, Msg[]>>(() => {
    const blank = Object.fromEntries(ALL_MODES.map(m => [m, [] as Msg[]])) as Record<Mode, Msg[]>;
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || '{}') as Partial<Record<Mode, Msg[]>>;
      ALL_MODES.forEach(m => {
        if (Array.isArray(saved[m])) blank[m] = saved[m] as Msg[];
      });
    } catch {
      // ignore
    }
    return blank;
  });
  const [prefs, setPrefs] = useState(loadPrefs);
  const [persona, setPersona] = useState<Persona>('claire');
  const [liveSession, setLiveSession] = useState(false);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [left, setLeft] = useState<number | null>(null);
  const [listening, setListening] = useState(false);
  const learner = useTracker();
  const endRef = useRef<HTMLDivElement | null>(null);
  const msgs = chats[mode];
  const jCur = getJourney().current;
  const autoLevel = jCur ? (jCur.id === 'A1' ? 'A1.1' : jCur.id) : learner.level || 'A1';
  const a12Mastered = Object.entries(learner.lessons).filter(([k, v]) => /^a12-u\d\d$/.test(k) && v.score >= 80).length;
  const a12Completed = new Set(learner.courseDone?.a12 || []).size;
  const a13Mastered = Object.entries(learner.lessons).filter(([k, v]) => /^a13-u\d\d$/.test(k) && v.score >= 80).length;
  const savedCourseWords = Object.keys(learner.extraVocab || {}).length;
  const dueWords = vocabStats().due.length;
  const delfAttempts = Object.values(learner.delf).filter(v => Array.isArray(v.parts) && v.parts.length === 4);
  const delfAverage = delfAttempts.length
    ? [0, 1, 2, 3].map(i => Math.round((delfAttempts.reduce((sum, v) => sum + (Number(v.parts[i]) || 0), 0) / delfAttempts.length) * 10) / 10)
    : null;
  const profileSkills = ['الاستماع', 'القراءة', 'الكتابة', 'المحادثة'];
  const weakestDelfIndex = delfAverage ? delfAverage.indexOf(Math.min(...delfAverage)) : -1;

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(Object.entries(chats).map(([k, v]) => [k, v.slice(-20)]))));
    } catch {
      // ignore
    }
    endRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, [chats]);
  useEffect(() => {
    try {
      localStorage.setItem(PREFS, JSON.stringify(prefs));
    } catch {
      // ignore
    }
  }, [prefs]);
  useEffect(() => () => stopSpeech(), []);

  const send = async (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    const next: Msg[] = [...msgs, { role: 'user', content: t.slice(0, mode === 'correct' ? 4000 : 1500) }];
    setChats(c => ({ ...c, [mode]: next }));
    setInput('');
    setBusy(true);
    setErr('');
    try {
      const r = await api.post('/api/ai-teacher', {
        mode,
        style: prefs.style,
        level: prefs.level === 'auto' ? autoLevel : prefs.level,
        messages: next.slice(-10),
        context: studentContext(mode) + (mode === 'talk' ? '\n\nالشخصية المختارة: ' + (persona === 'claire' ? 'Claire (كلير)، مدرّسة فرنسية هادئة وصبورة، تشجّع المتعلم وتستخدم جُملاً واضحة.' : 'Karim (كريم)، مدرّس محادثة اجتماعي وحيوي، يطرح أسئلة الحياة اليومية ويشجّع الطالب على التحدث.') + (liveSession ? '\nهذه جلسة صوتية فردية مباشرة: تحدث بشكل طبيعي، سؤال واحد في كل مرة، لا تطل الشرح، اترك مساحة للطالب، وصحّح خطأ واحداً بلطف ثم واصل الحوار.' : '') : ''),
      });
      const reply = String(r.data?.reply || '');
      setLeft(typeof r.data?.left === 'number' ? r.data.left : null);
      setChats(c => ({ ...c, [mode]: [...next, { role: 'assistant', content: reply }] }));
      if (mode === 'talk' || (mode === 'delf' && prefs.style === 'fr')) {
        const fr = reply.split('\n').find(l => /[a-zà-ÿ]{3}/i.test(l) && !/[؀-ۿ]/.test(l) && !l.includes('```'));
        if (fr) speak(fr.replace(/\*\*/g, ''), 0.9, mode === 'talk' ? (persona === 'claire' ? 'N' : 'J') : 'X');
      }
    } catch (e) {
      const status = (e as { response?: { status?: number } })?.response?.status;
      const msg = JSON.stringify((e as { response?: { data?: unknown } })?.response?.data ?? '');
      setErr(status === 429 ? (/Too many/i.test(msg) ? 'أرسلت رسائل كثيرة خلال دقيقة واحدة. انتظر دقيقة ثم أعد المحاولة.' : 'وصلت إلى الحد اليومي للرسائل. يتجدد غداً.') : status === 401 ? 'سجّل الدخول لاستخدام المدرّس الذكي.' : 'تعذّر الاتصال بالمدرّس الذكي الآن. حاول بعد قليل.');
      setChats(c => ({ ...c, [mode]: msgs }));
      setInput(t);
    }
    setBusy(false);
  };

  const mic = () => {
    if (listening) return;
    setListening(true);
    listenOnce(
      txt => {
        if (liveSession && mode === 'talk') {
          void send(txt);
        } else {
          setInput(v => (v ? v + ' ' : '') + (mode === 'pron' && !v ? '🎙️ قلتُ: ' : '') + txt);
        }
      },
      () => setErr('تعذّر التسجيل. اسمح باستخدام الميكروفون.'),
      () => setListening(false),
    );
  };

  const openLiveSession = () => {
    stopSpeech();
    setErr('');
    setMode('talk');
    setLiveSession(true);
  };

  const info = MODES.find(m => m[0] === mode)!;
  const rs = reviewStats();
  return (
    <div className="page ur2" dir="rtl">
      <div className="ur2-hero ai-hero">
        <div className="ai-avatar" aria-hidden="true">
          🎓
        </div>
        <div>
          <span className="ur2-kicker">🤖 Professeur Ur · المدرّس الذكي</span>
          <h1>أستاذك الخاص للفرنسية</h1>
          <p>خبير في تدريس الفرنسية لكل المستويات من Pré-A1 إلى C1 وممتحن DELF، يعرف مستواك ونقاط ضعفك وأخطاءك الفعلية من تقدّمك في المنصة.</p>
        </div>
      </div>
      <div className="ur2-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 220px' }}>
          <b>🎙️ جلسة فردية صوتية</b>
          <p className="ur2-muted small" style={{ margin: '4px 0 0' }}>تحدث بالفرنسية مع كلير أو كريم. يستمع المدرّس، يردّ بصوت فرنسي، ويتابع سياقك التعليمي.</p>
        </div>
        <button type="button" className="ur2-btn red" onClick={openLiveSession} disabled={!signedIn}>ابدأ الجلسة</button>
      </div>
      {!signedIn && <p className="ur2-note">المدرّس الذكي متاح للمسجّلين فقط. سجّل الدخول ليعمل.</p>}
      {signedIn && (
        <section className="ur2-card ai-learner-profile" aria-label="ملف التعلم الحالي">
          <div className="ur2-row between">
            <h3>📘 ملفك التعليمي الحالي</h3>
            <span className="ur2-pill">يُحدّث تلقائياً</span>
          </div>
          <div className="ur2-grid four">
            <div className="ai-profile-stat"><small>المستوى</small><b>{learner.level || 'لم يُحدّد بعد'}</b></div>
            <div className="ai-profile-stat"><small>إتقان A1.2 (≥80%)</small><b>{a12Mastered}/12</b></div>
            <div className="ai-profile-stat"><small>أنشطة A1.2 المكتملة</small><b>{a12Completed}/12</b></div>
            <div className="ai-profile-stat"><small>إتقان A1.3</small><b>{a13Mastered}/10</b></div>
            <div className="ai-profile-stat"><small>كلمات محفوظة</small><b>{knownWords()}</b></div>
            <div className="ai-profile-stat"><small>كلمات أضفتها للمراجعة</small><b>{savedCourseWords}</b></div>
            <div className="ai-profile-stat"><small>كلمات موعد مراجعتها</small><b>{dueWords}</b></div>
            <div className="ai-profile-stat"><small>أسئلة مراجعة مستحقة</small><b>{rs.due.length}</b></div>
            <div className="ai-profile-stat"><small>دقائق هذا الأسبوع</small><b>{weekMinutes()}</b></div>
          </div>
          {weakestDelfIndex >= 0 && delfAverage && (
            <p className="ur2-note ai-profile-weak">
              أضعف مهارة DELF بحسب الامتحانات المسجلة: <b>{profileSkills[weakestDelfIndex]}</b> ({delfAverage[weakestDelfIndex]}/25)
            </p>
          )}
          <p className="ur2-muted small">تُستخدم هذه المؤشرات لتخصيص الشرح والخطة والتمارين؛ وهي مؤشرات تعلّم وليست شهادة رسمية.</p>
        </section>
      )}

      <div className="ai-groups">
        {GROUPS.map(([g, ms]) => (
          <div key={g} className="ai-group">
            <small>{g}</small>
            <div className="ai-modes">
              {ms.map(k => {
                const m = MODES.find(x => x[0] === k)!;
                return (
                  <button type="button" key={k} className={'ai-mode' + (mode === k ? ' on' : '')} onClick={() => { stopSpeech(); setMode(k); }}>
                    <span>{m[1]}</span>
                    {m[2]}
                    {k === 'review' && rs.due.length > 0 && <em className="ai-badge">{rs.due.length}</em>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="ai-prefs">
        <span>أسلوب التعليم:</span>
        <button type="button" className={'ur2-chip' + (prefs.style === 'ar' ? ' on' : '')} onClick={() => setPrefs(p => ({ ...p, style: 'ar' }))}>
          العربية
        </button>
        <button type="button" className={'ur2-chip' + (prefs.style === 'fr' ? ' on' : '')} onClick={() => setPrefs(p => ({ ...p, style: 'fr' }))}>
          🇫🇷 انغماس بالفرنسية
        </button>
        <label>
          المستوى:{' '}
          <select className="ur2-input sm" value={prefs.level} onChange={e => setPrefs(p => ({ ...p, level: e.target.value }))}>
            {LEVELS.map(l => (
              <option key={l} value={l}>
                {l === 'auto' ? 'تلقائي (' + autoLevel + ')' : l}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="ur2-card ai-chat">
        {mode === 'talk' && liveSession && (
          <section className="ur2-card" style={{ margin: '0 0 14px', border: '1px solid #c7d2fe', background: 'linear-gradient(135deg, #f8fafc, #eef2ff)' }} aria-label="جلسة المدرّس الصوتية">
            <div className="ur2-row between" style={{ flexWrap: 'wrap' }}>
              <div>
                <span className="ur2-kicker">UR LIVE · 1:1</span>
                <h3 style={{ margin: '4px 0' }}>مدرّسك في هذه الجلسة</h3>
              </div>
              <span className="ur2-pill">{listening ? '🎙️ يستمع إليك' : busy ? '💬 يجيبك' : 'جاهز للمحادثة'}</span>
            </div>
            <div className="ur2-row" style={{ flexWrap: 'wrap' }}>
              <button type="button" className={'ur2-chip' + (persona === 'claire' ? ' on' : '')} onClick={() => setPersona('claire')} aria-pressed={persona === 'claire'}>👩🏻 Claire · كلير</button>
              <button type="button" className={'ur2-chip' + (persona === 'karim' ? ' on' : '')} onClick={() => setPersona('karim')} aria-pressed={persona === 'karim'}>👨🏻 Karim · كريم</button>
            </div>
            <p className="ur2-muted small">{persona === 'claire' ? 'كلير: هادئة، واضحة، وتصحّح بلطف.' : 'كريم: اجتماعي، حيوي، ويحب مواقف الحياة اليومية.'} {recognitionSupported() ? 'اضغط الميكروفون وتحدث؛ سيرسل التطبيق كلامك إلى المدرّس ويقرأ الردّ بصوت فرنسي.' : 'التعرّف الصوتي غير متاح في هذا المتصفح؛ يمكنك الكتابة في مربع الرسائل.'}</p>
            <div className="ur2-row" style={{ flexWrap: 'wrap' }}>
              {msgs.length === 0 && <button type="button" className="ur2-btn red" disabled={busy} onClick={() => void send(persona === 'claire' ? 'Bonjour Claire ! Je voudrais pratiquer le français. Pose-moi des questions simples, une par une.' : 'Bonjour Karim ! Je voudrais parler de la vie quotidienne en français. Pose-moi des questions simples, une par une.')}>▶ ابدأ الحوار بالفرنسية</button>}
              {recognitionSupported() && <button type="button" className={'ur2-mic' + (listening ? ' on' : '')} disabled={listening || busy} onClick={mic} aria-label="تحدث إلى المدرّس">🎙️ {listening ? 'يستمع…' : 'تحدث الآن'}</button>}
              <button type="button" className="ur2-btn ghost sm" onClick={() => { setLiveSession(false); stopSpeech(); }}>إنهاء الجلسة</button>
            </div>
          </section>
        )}
        <p className="ur2-muted small" style={{ marginTop: 0 }}>
          {info[1]} <b>{info[2]}</b> — {info[3]}
        </p>
        {msgs.length === 0 && (
          <div className="ai-starters">
            {STARTERS[mode].map(s => (
              <button type="button" key={s} className="ur2-chip" onClick={() => (mode === 'correct' ? setInput(s) : send(s))} dir="auto">
                {s.length > 70 ? s.slice(0, 70) + '…' : s}
              </button>
            ))}
          </div>
        )}
        <div className="ai-msgs">
          {msgs.map((m, i) => (
            <div key={i} className={'ai-msg ' + m.role}>
              {m.role === 'assistant' ? <Reply text={m.content} idx={i} /> : <div dir="auto" style={{ whiteSpace: 'pre-wrap' }}>{m.content}</div>}
              {m.role === 'assistant' && (mode === 'talk' || mode === 'delf') && (
                <button type="button" className="ur2-spk" onClick={() => speak(m.content.split('\n').filter(l => !/[؀-ۿ]/.test(l) && !l.includes('```')).join(' ').replace(/\*\*/g, ''), 0.9)} aria-label="استمع">
                  🔊
                </button>
              )}
            </div>
          ))}
          {busy && <div className="ai-msg assistant ai-typing">الأستاذ يكتب…</div>}
          <div ref={endRef} />
        </div>
        {err && <p className="ur2-note">{err}</p>}
        <div className="ai-input">
          <textarea
            className="ur2-textarea"
            dir="auto"
            rows={mode === 'correct' ? 5 : 2}
            placeholder={mode === 'correct' ? 'الصق نصك الفرنسي هنا…' : mode === 'talk' || prefs.style === 'fr' ? 'Écrivez en français…' : mode === 'pron' ? 'اضغط 🎙️ وانطق الجملة، أو اكتب سؤالك…' : 'اكتب سؤالك أو إجابتك…'}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey && mode !== 'correct') {
                e.preventDefault();
                void send(input);
              }
            }}
          />
          <div className="ur2-row between">
            <span className="ur2-muted small">{left !== null ? 'متبقٍ اليوم: ' + left + ' رسالة' : '♾️ رسائل مفتوحة بلا حد'}</span>
            <span className="ur2-row" style={{ margin: 0 }}>
              {MIC_MODES.includes(mode) && recognitionSupported() && (
                <button type="button" className={'ur2-mic' + (listening ? ' on' : '')} onClick={mic} aria-label="تحدّث">
                  🎙️
                </button>
              )}
              {msgs.length > 0 && (
                <button type="button" className="ur2-btn ghost sm" onClick={() => setChats(c => ({ ...c, [mode]: [] }))}>
                  محادثة جديدة
                </button>
              )}
              <button type="button" className="ur2-btn red" disabled={busy || !input.trim() || !signedIn} onClick={() => void send(input)}>
                إرسال
              </button>
            </span>
          </div>
        </div>
      </div>
      <p className="ur2-muted small">ملاحظة: المدرّس الذكي قد يخطئ أحياناً، وتقديره لدرجات DELF تقريبي وليس رسمياً. أخطاؤك في اختباراته التفاعلية تُضاف إلى المراجعة الذكية.</p>
    </div>
  );
}
