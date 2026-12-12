import { useEffect, useMemo, useRef, useState } from 'react';
import { A13_UNITS, type A13Unit } from './a13Data';
import type { PEx } from './a12Plus';
import { CanDo, Exercises, PronAndPitfalls, Reading } from './PlusPractice';
import { AiWritingCheck } from './DelfOfficial';
import { listenOnce, recognitionSupported, speak, stopSpeech } from './speech';
import { addVocabWord, getDraft, recordLesson, saveDraft, useTracker } from './tracker';
import { Mixed } from './ui';
import { themeIsV2 } from './themeSwitch';

// منهج A1.3: التقدّم يُقرأ من متتبّع المنصة (نتيجة اختبار الإتقان ≥ 80%) — لا أرقام شكلية
const BRIDGE_UNITS = new Set(['u02', 'u03', 'u05', 'u06', 'u07', 'u08', 'u09']);
const TABS: [string, string][] = [
  ['overview', 'نظرة عامة'],
  ['vocab', 'المفردات'],
  ['grammar', 'القواعد'],
  ['pron', 'النطق والأخطاء الشائعة'],
  ['dialogue', 'الحوار'],
  ['listen', 'الاستماع'],
  ['reading', 'القراءة'],
  ['practice', 'تمارين تفاعلية'],
  ['speaking', 'التحدث'],
  ['writing', 'الكتابة'],
  ['mastery', '🏆 اختبار الإتقان'],
];

function unitTest(u: A13Unit): PEx[] {
  return [
    ...u.ex,
    ...u.listen.q.map(q => ({ t: 'mcq' as const, q: '🎧 ' + q.q, o: q.o, a: q.a, why: q.why })),
    ...u.reading.q.map(q => ({ t: 'mcq' as const, q: q.q, o: q.o, a: q.a, why: q.why })),
  ];
}

// الاختبار النهائي A1: عيّنة متوازنة من كل الوحدات (تمرينان من كل وحدة + سؤال قراءة)
function finalTest(units: A13Unit[]): PEx[] {
  return units.flatMap((u, i) => [u.ex[i % u.ex.length], u.ex[(i + 3) % u.ex.length], { t: 'mcq' as const, q: u.reading.q[0].q, o: u.reading.q[0].o, a: u.reading.q[0].a, why: u.reading.q[0].why + ' (' + u.reading.title + ')' }]);
}

export type CourseCfg = {
  units: A13Unit[];
  key: string;
  label: string;
  kicker: string;
  title: string;
  intro: string;
  finalName: string;
  finalFr: string;
  finalText: string;
  finalCta: string;
  finalTarget: string;
  cls?: string;
  delfLevel?: string;
};

export const A13_CFG: CourseCfg = {
  units: A13_UNITS,
  key: 'a13',
  label: 'A1.3',
  kicker: 'PARCOURS A1.3 · VERS LE DELF A1',
  title: 'المستوى A1.3 — نحو الاستقلالية وامتحان DELF A1',
  intro: 'عشر وحدات تنقلك من الأساسيات إلى التواصل باستقلالية: الماضي المركب، الخطط، المقارنة، الضمائر، المعاملات، الآراء والتعليمات. في كل وحدة مراجعة لما سبق، ومهام على نمط DELF، واختبار إتقان حقيقي.',
  finalName: 'الاختبار النهائي A1',
  finalFr: 'Bilan final A1',
  finalText: '30 سؤالاً موزعة على الوحدات العشر (قواعد، مفردات، إملاء، قراءة). بلا تصحيح أثناء الحل، ثم تحليل لأخطائك. 80% فأكثر = أنت جاهز لامتحانات DELF A1 التجريبية.',
  finalCta: '🎓 انتقل إلى DELF A1 — Mock Exams',
  finalTarget: 'delf-official',
};

export default function A13Course({ onGo, cfg = A13_CFG }: { onGo?: (section: string) => void; cfg?: CourseCfg }) {
  const UNITS = cfg.units;
  const st = useTracker();
  const [unitId, setUnitId] = useState(() => {
    try {
      return localStorage.getItem('ur-' + cfg.key + '-unit') || UNITS[0].id;
    } catch {
      return UNITS[0].id;
    }
  });
  const [tab, setTab] = useState('overview');
  const [rate, setRate] = useState(0.85);
  const [showFinal, setShowFinal] = useState(false);
  const unit = UNITS.find(u => u.id === unitId) || UNITS[0];
  const isBridgeUnit = BRIDGE_UNITS.has(unit.id);
  const score = (id: string) => st.lessons[cfg.key + '-' + id]?.score ?? null;
  const doneN = UNITS.filter(u => (score(u.id) ?? 0) >= 80).length;
  const finalScore = st.lessons[cfg.key + '-final']?.score ?? null;
  const test = useMemo(() => unitTest(unit), [unit]);
  const final = useMemo(() => finalTest(UNITS), [UNITS]);
  const v2 = themeIsV2();
  const tabIdx = TABS.findIndex(t => t[0] === tab);
  const goTab = (k: string) => { stopSpeech(); setTab(k); };
  const uScore = score(unit.id);
  useEffect(() => {
    try {
      localStorage.setItem('ur-' + cfg.key + '-unit', unitId);
    } catch {
      // ignore
    }
    setTab('overview');
    stopSpeech();
  }, [unitId]);
  useEffect(() => () => stopSpeech(), []);

  return (
    <div className={'page ur2 a13 ' + (cfg.cls || '')} dir="rtl">
      <div className="ur2-hero a13-hero">
        <div>
          <span className="ur2-kicker" dir="ltr">{cfg.kicker}</span>
          <h1>{cfg.title}</h1>
          <p>{cfg.intro}</p>
        </div>
        <div className="a13-progress">
          <b>{doneN}/{UNITS.length}</b>
          <span>وحدات متقنة (≥ 80%)</span>
          <div className="ur2-bar"><i style={{ width: (doneN / UNITS.length) * 100 + '%' }} /></div>
          {finalScore !== null && <small>الاختبار النهائي: {finalScore}%</small>}
        </div>
      </div>
      {cfg.key === 'a13' && <p className="a13-level-note" role="note">A1.3 مرحلة تعليمية داخلية لتثبيت مهارات A1 والاستعداد لـ DELF A1؛ وهي ليست مستوى CEFR رسمياً مستقلاً.</p>}

      <div className="a13-units">
        {UNITS.map((u, i) => {
          const s = score(u.id);
          return (
            <button type="button" key={u.id} className={'a13-unit' + (u.id === unitId && !showFinal ? ' on' : '') + (s !== null && s >= 80 ? ' done' : '')} onClick={() => { setShowFinal(false); setUnitId(u.id); }}>
              <span className="a13-n">{s !== null && s >= 80 ? '✓' : String(i + 1).padStart(2, '0')}</span>
              <span className="a13-t">
                <b>{u.title}</b>
                <small dir="ltr" lang="fr">{u.frTitle}</small>
              </span>
              {s !== null && <span className="a13-s">{s}%</span>}
            </button>
          );
        })}
        <button type="button" className={'a13-unit final' + (showFinal ? ' on' : '')} onClick={() => setShowFinal(true)}>
          <span className="a13-n">🎓</span>
          <span className="a13-t">
            <b>{cfg.finalName}</b>
            <small dir="ltr">{cfg.finalFr}</small>
          </span>
          {finalScore !== null && <span className="a13-s">{finalScore}%</span>}
        </button>
      </div>

      {showFinal ? (
        <div className="ur2-card a13-panel">
          <h2>🎓 {cfg.finalName}</h2>
          <p>{final.length} {cfg.finalText}</p>
          <Exercises key="final" items={final} mode="test" src={cfg.label + ' · Bilan final'} onFinish={pct => recordLesson(cfg.key + '-final', pct)} />
          {onGo && (
            <button type="button" className="ur2-btn red" onClick={() => onGo(cfg.finalTarget)}>
              {cfg.finalCta}
            </button>
          )}
        </div>
      ) : (
        <div className={v2 ? 'a13-layout' : undefined} style={v2 ? undefined : { display: 'contents' }}>
        <div className="ur2-card a13-panel">
          <div className="a13-head">
            <span className="ur2-kicker" dir="ltr">UNITÉ {UNITS.indexOf(unit) + 1} / {UNITS.length}</span>
            <h2>{unit.title}</h2>
            {v2 && (
              <div className="a13-zig" aria-hidden="true">
                {UNITS.map((u, i) => {
                  const s = score(u.id);
                  return <i key={u.id} className={(s !== null && s >= 80 ? 'done' : '') + (u.id === unitId ? ' now' : '')} style={{ height: 10 + Math.round((i / Math.max(1, UNITS.length - 1)) * 26) + 'px' }} />;
                })}
              </div>
            )}
          {cfg.key === 'a13' && <p className="ur2-note">{isBridgeUnit ? 'A1+ / جسر نحو A2: توسّع تدريجي إضافي، وليس شرطاً أساسياً لاجتياز DELF A1.' : 'A1 Essential: مهارة أساسية أو تطبيق مباشر لمهارات A1.'}</p>}
            <p dir="ltr" lang="fr" className="ur2-muted">{unit.frTitle}</p>
          </div>
          <div className="a13-tabs" role="tablist">
            {TABS.map(([k, n]) => (
              <button type="button" role="tab" aria-selected={tab === k} key={k} className={tab === k ? 'on' : ''} onClick={() => { stopSpeech(); setTab(k); }}>
                {n}
              </button>
            ))}
          </div>

          {tab === 'overview' && (
            <div className="a13-body">
              <p className="a13-goal"><b>هدف الوحدة:</b> <Mixed text={unit.goal} /></p>
              <CanDo plus={unit} />
              <p className="ur2-note">🔁 <Mixed text={unit.review} /></p>
              <p className="ur2-note">🎓 <Mixed text={unit.delf} /></p>
              <ol className="a13-steps">
                <li>المفردات والقواعد (10 د)</li>
                <li>النطق والحوار والاستماع (10 د)</li>
                <li>القراءة والتمارين التفاعلية (10 د)</li>
                <li>التحدث والكتابة مع تقييم المدرّس الذكي (10 د)</li>
                <li>اختبار الإتقان: 80% لإتمام الوحدة</li>
              </ol>
              <button type="button" className="ur2-btn red" onClick={() => setTab('vocab')}>ابدأ الوحدة ←</button>
            </div>
          )}

          {tab === 'vocab' && (
            <div className="a13-body">
              <div className="a13-vocab">
                {unit.words.map(w => (
                  <article key={w.fr}>
                    <button type="button" className="ur2-btn ghost sm" aria-label={'استمع: ' + w.fr} onClick={() => speak(w.fr, rate)}>🔊</button>
                    <div>
                      <b dir="ltr" lang="fr">{w.fr}</b>
                      <span>{w.ar}</span>
                      <button type="button" className="a13-ex" dir="ltr" lang="fr" onClick={() => speak(w.ex, rate)}>{w.ex}</button>
                      <button type="button" className="ur2-btn ghost sm" disabled={!!st.extraVocab?.[w.fr]?.sources?.includes('a13')} onClick={() => addVocabWord(w.fr, w.ar, 'A1', 'a13')}>{st.extraVocab?.[w.fr]?.sources?.includes('a13') ? '✓ أضيفت للمراجعة' : '＋ أضف للمراجعة'}</button>
                    </div>
                  </article>
                ))}
              </div>
              <RateSelect rate={rate} setRate={setRate} />
            </div>
          )}

          {tab === 'grammar' && (
            <div className="a13-body">
              {unit.grammar.map(g => (
                <article key={g.title} className="a13-gram">
                  <h3>{g.title}</h3>
                  <p><Mixed text={g.ar} /></p>
                  <div className="a13-forms" dir="ltr" lang="fr">
                    {g.forms.map(f => (
                      <code key={f}>{f}</code>
                    ))}
                  </div>
                  {g.examples.map(([fr, ar]) => (
                    <p key={fr} className="a13-exl">
                      <button type="button" className="ur2-btn ghost sm" onClick={() => speak(fr, rate)}>🔊</button>
                      <span dir="ltr" lang="fr">{fr}</span>
                      <small>{ar}</small>
                    </p>
                  ))}
                  <p className="a13-arab"><b>⚠️ للمتعلم العربي:</b> <Mixed text={g.arab} /></p>
                </article>
              ))}
            </div>
          )}

          {tab === 'pron' && <div className="a13-body"><PronAndPitfalls plus={unit} /></div>}

          {tab === 'dialogue' && (
            <div className="a13-body">
              <div className="a13-dialogue">
                {unit.dialogue.map(([who, line], i) => (
                  <div key={i} className={i % 2 ? 'alt' : ''}>
                    <small>{who}</small>
                    <p dir="ltr" lang="fr">{line}</p>
                    <button type="button" className="ur2-btn ghost sm" onClick={() => speak(line, rate)}>🔊</button>
                  </div>
                ))}
              </div>
              <div className="ur2-row">
                <button type="button" className="ur2-btn red" onClick={() => speak(unit.dialogue.map(d => d[1]).join(' '), rate)}>▶ الحوار كاملاً</button>
                <RateSelect rate={rate} setRate={setRate} />
              </div>
            </div>
          )}

          {tab === 'listen' && <Listening key={unit.id} unit={unit} />}

          {tab === 'reading' && <div className="a13-body"><Reading key={unit.id} plus={unit} /></div>}

          {tab === 'practice' && (
            <div className="a13-body">
              <p>{unit.ex.length} تمارين متنوعة بتصحيح فوري. ما تخطئ فيه يعود في آخر الجولة.</p>
              <Exercises key={unit.id + 'p'} items={unit.ex} mode="practice" src={cfg.label + ' · ' + unit.frTitle} onFinish={pct => recordLesson(cfg.key + 'x-' + unit.id, pct)} />
            </div>
          )}

          {tab === 'speaking' && (
            <div className="a13-body">
              {unit.speaking.map((s, i) => (
                <Speak key={unit.id + i} task={s} model={i === 0 ? unit.dialogue.filter((_d, j) => j % 2 === 1).map(d => d[1]).join(' ') : ''} />
              ))}
              {onGo && <button type="button" className="ur2-btn ghost" onClick={() => onGo('ai-teacher')}>🤖 تحدّث مع المدرّس الذكي (وضع «تحدّث معي»)</button>}
            </div>
          )}

          {tab === 'writing' && <Writing key={unit.id} unit={unit} level={cfg.delfLevel || 'A1'} />}

          {tab === 'mastery' && (
            <div className="a13-body">
              <p>{test.length} سؤالاً بلا تصحيح أثناء الحل (تمارين + استماع + قراءة). 80% فأكثر = إتقان الوحدة. بعد الاختبار ترى تحليل أخطائك ويمكنك إعادة الأخطاء فقط.</p>
              <Exercises key={unit.id + 'm'} items={test} mode="test" src={cfg.label + ' · ' + unit.frTitle} onFinish={pct => recordLesson(cfg.key + '-' + unit.id, pct)} />
            </div>
          )}
          {v2 && (
            <nav className="a13-tabnav" aria-label="التنقل بين أقسام الوحدة">
              {tabIdx > 0 ? <button type="button" className="ur2-btn ghost" onClick={() => goTab(TABS[tabIdx - 1][0])}>→ {TABS[tabIdx - 1][1]}</button> : <span />}
              {tabIdx < TABS.length - 1 && <button type="button" className="ur2-btn" onClick={() => goTab(TABS[tabIdx + 1][0])}>التالي: {TABS[tabIdx + 1][1]} ←</button>}
            </nav>
          )}
        </div>
        {v2 && (
          <aside className="a13-side" aria-label="ملخّص الوحدة">
            <div className="a13-side-card">
              <span className="a13-side-k">تقدّمك في الوحدة</span>
              <strong>{uScore !== null ? uScore + '%' : 'لم تُختبر بعد'}</strong>
              <div className="ur2-bar"><i style={{ width: (uScore ?? 0) + '%' }} /></div>
              <small>{uScore !== null && uScore >= 80 ? '✓ الوحدة متقنة' : '80% فأكثر في اختبار الإتقان لإتمام الوحدة'}</small>
            </div>
            <div className="a13-side-card">
              <h3>في نهاية الوحدة أستطيع…</h3>
              <ul>
                {unit.canDo.map(([fr, ar]) => (
                  <li key={fr}><span>{ar}</span><small dir="ltr" lang="fr">{fr}</small></li>
                ))}
              </ul>
            </div>
            <div className="a13-side-card navy">
              <span className="a13-side-k">اختبار الإتقان</span>
              <strong>{test.length} سؤالاً · 80% للنجاح</strong>
              <button type="button" className="hv2-btn-light" onClick={() => goTab('mastery')}>ابدأ الاختبار</button>
            </div>
            {unit.delf && (
              <div className="a13-side-card">
                <span className="a13-side-k red">DELF {cfg.delfLevel || 'A1'}</span>
                <p><Mixed text={unit.delf} /></p>
              </div>
            )}
          </aside>
        )}
        </div>
      )}
    </div>
  );
}

function RateSelect({ rate, setRate }: { rate: number; setRate: (r: number) => void }) {
  return (
    <label className="a13-rate">
      سرعة الصوت{' '}
      <select className="ur2-input sm" value={rate} onChange={e => setRate(Number(e.target.value))}>
        <option value={0.65}>🐢 بطيئة</option>
        <option value={0.85}>متوسطة</option>
        <option value={1}>طبيعية</option>
      </select>
    </label>
  );
}

function Listening({ unit }: { unit: A13Unit }) {
  const [plays, setPlays] = useState(0);
  const [show, setShow] = useState(false);
  const [ans, setAns] = useState<Record<number, number>>({});
  const play = (r: number) => {
    setPlays(p => p + 1);
    speak(unit.listen.text, r);
  };
  return (
    <div className="a13-body">
      <p>استمع مرة للفكرة العامة، ومرة ثانية للتفاصيل، ثم أجب. النص متاح بعد محاولتك.</p>
      <div className="ur2-row">
        <button type="button" className="ur2-btn red" onClick={() => play(0.95)}>▶ سرعة طبيعية</button>
        <button type="button" className="ur2-btn" onClick={() => play(0.7)}>🐢 ببطء</button>
        <button type="button" className="ur2-btn ghost sm" onClick={() => stopSpeech()}>⏹</button>
        <small className="ur2-muted">عدد مرات الاستماع: {plays}</small>
      </div>
      {unit.listen.q.map((q, i) => (
        <div className="px-item" key={i}>
          <p className="px-q" dir="ltr" lang="fr">{i + 1}. {q.q}</p>
          <div className="ur2-opts" dir="ltr">
            {q.o.map((o, k) => (
              <button type="button" key={k} disabled={ans[i] !== undefined} className={'ur2-opt' + (ans[i] !== undefined && k === q.a ? ' ok' : '') + (ans[i] === k && k !== q.a ? ' bad' : '')} onClick={() => setAns(a => ({ ...a, [i]: k }))}>
                {o}
              </button>
            ))}
          </div>
          {ans[i] !== undefined && <p className={'px-verdict ' + (ans[i] === q.a ? 'ok' : 'bad')}>{ans[i] === q.a ? '✅ ' : '❌ الصواب: ' + q.o[q.a] + ' — '}{q.why}</p>}
        </div>
      ))}
      <button type="button" className="ur2-btn ghost" onClick={() => setShow(s => !s)}>{show ? 'إخفاء النص' : '📄 النص والترجمة'}</button>
      {show && (
        <div className="px-doc">
          <p dir="ltr" lang="fr">{unit.listen.text}</p>
          <p dir="rtl" className="ur2-muted">{unit.listen.ar}</p>
        </div>
      )}
    </div>
  );
}

function Speak({ task, model }: { task: string; model: string }) {
  const [heard, setHeard] = useState('');
  const [on, setOn] = useState(false);
  const [msg, setMsg] = useState('');
  const stop = useRef<() => void>(() => undefined);
  useEffect(() => () => stop.current(), []);
  const rec = () => {
    if (on) {
      stop.current();
      return;
    }
    if (!recognitionSupported()) {
      setMsg('التعرّف على الصوت متاح في Chrome وEdge. تحدّث بصوت عالٍ ثم قارن بالنموذج.');
      return;
    }
    setOn(true);
    setMsg('🎙️ تحدّث الآن… اضغط مرة أخرى للإيقاف');
    stop.current = listenOnce(
      t => setHeard(h => (h ? h + ' ' : '') + t),
      code => setMsg(code === 'not-allowed' ? 'اسمح باستعمال الميكروفون.' : 'تعذّر التسجيل.'),
      () => {
        setOn(false);
        setMsg('');
      },
    );
  };
  const words = (heard.match(/\S+/g) || []).length;
  return (
    <article className="px-item">
      <p className="px-q">🗣️ <Mixed text={task} /></p>
      <div className="ur2-row">
        <button type="button" className={'ur2-mic' + (on ? ' on' : '')} onClick={rec} aria-label="تسجيل">🎙️</button>
        <span className="ur2-muted">{msg || (heard ? words + ' كلمات التقطها المتصفح. هذا عدّ للكلمات المعروفة وليس تقييماً لدقة النطق أو جودة الأصوات.' : 'سجّل إجابتك؛ سيعرض المتصفح النص الذي تعرّف عليه فقط.')}</span>
      </div>
      {heard && <p className="px-doc" dir="ltr" lang="fr">{heard}</p>}
      {model && (
        <details>
          <summary className="ur2-muted">نموذج من الحوار (بعد محاولتك)</summary>
          <p dir="ltr" lang="fr">{model}</p>
        </details>
      )}
    </article>
  );
}

function Writing({ unit, level = 'A1' }: { unit: A13Unit; level?: string }) {
  const key = 'ur-a13-w-' + unit.id;
  const [txt, setTxt] = useState(() => {
    try {
      return localStorage.getItem(key) || getDraft(key);
    } catch {
      return '';
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, txt);
      saveDraft(key, txt);
    } catch {
      // ignore
    }
  }, [key, txt]);
  const words = (txt.trim().match(/\S+/g) || []).length;
  return (
    <div className="a13-body">
      <p className="px-q" dir="ltr" lang="fr">{unit.writing.task}</p>
      <textarea className="ur2-textarea" dir="ltr" lang="fr" value={txt} onChange={e => setTxt(e.target.value)} placeholder="Écrivez ici… (نصّك يُحفظ تلقائياً)" />
      <p className="ur2-muted small">{words} mots</p>
      <p className="ur2-note">قائمة التدقيق: التحية والختام · المطابقة (‎-e/‎-s) · الأدوات · ne…pas · النبرات · كل نقاط التعليمة.</p>
      <AiWritingCheck level={level} consigne={unit.writing.task} text={txt} />
      <details className="d-model">
        <summary className="ur2-muted">نموذج إجابة (بعد محاولتك)</summary>
        <p dir="ltr" lang="fr">{unit.writing.model}</p>
      </details>
    </div>
  );
}
