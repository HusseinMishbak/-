import { useMemo, useState } from 'react';
import type { PEx, UnitPlus } from './a12Plus';
import { normalizeFr, speak } from './speech';
import { trackItem } from './tracker';
import { Mixed } from './ui';

// محرّك تمارين تفاعلية متنوّعة (فراغات، ترتيب، مطابقة، إملاء، اختيار) يُستعمل في A1.2 وA1.3
type Item = PEx & { key: string };
const strict = (s: string) => s.toLowerCase().replace(/[’']/g, "'").replace(/[.,!?;:«»"]/g, ' ').replace(/\s+/g, ' ').trim();

function shuffle<T>(arr: T[], seed: number): T[] {
  const a = arr.slice();
  let x = seed || 7;
  for (let i = a.length - 1; i > 0; i -= 1) {
    x = (x * 9301 + 49297) % 233280;
    const j = Math.floor((x / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export type Verdict = { ok: boolean; accentOnly?: boolean; right: string; why: string };

function check(it: PEx, v: string | string[]): Verdict {
  if (it.t === 'mcq') return { ok: Number(v) === it.a, right: it.o[it.a], why: it.why };
  if (it.t === 'match') {
    const arr = v as string[];
    const ok = it.pairs.every(([, ar], i) => arr[i] === ar);
    return { ok, right: it.pairs.map(([f, a]) => f + ' = ' + a).join(' · '), why: 'طابِق كل كلمة فرنسية بمعناها العربي.' };
  }
  const val = String(v);
  const targets = it.t === 'gap' ? it.a : it.t === 'order' ? [it.a] : [it.s];
  const exact = targets.some(a => strict(a) === strict(val));
  const loose = targets.some(a => normalizeFr(a) === normalizeFr(val));
  const why = it.t === 'dict' ? 'الترجمة: ' + it.ar : it.why;
  return { ok: exact || loose, accentOnly: !exact && loose, right: targets[0], why };
}

function ItemView({ it, onAnswer, done }: { it: Item; onAnswer: (v: Verdict) => void; done: Verdict | null }) {
  const [txt, setTxt] = useState('');
  const [picked, setPicked] = useState<number[]>([]);
  const [match, setMatch] = useState<string[]>(it.t === 'match' ? it.pairs.map(() => '') : []);
  const seed = it.key.length * 31 + it.key.charCodeAt(it.key.length - 1);
  const orderWords = useMemo(() => (it.t === 'order' ? shuffle(it.w.map((w, i) => ({ w, i })), seed) : []), [it, seed]);
  const arOpts = useMemo(() => (it.t === 'match' ? shuffle(it.pairs.map(p => p[1]), seed + 3) : []), [it, seed]);
  const submit = (v: string | string[]) => onAnswer(check(it, v));

  return (
    <div className="px-item">
      {it.t === 'mcq' && (
        <>
          <p className="px-q" dir="ltr" lang="fr">{it.q}</p>
          <div className="ur2-opts" dir="ltr">
            {it.o.map((o, k) => (
              <button type="button" key={k} disabled={!!done} className={'ur2-opt' + (done && k === it.a ? ' ok' : '')} onClick={() => submit(String(k))}>
                {o}
              </button>
            ))}
          </div>
        </>
      )}
      {it.t === 'gap' && (
        <>
          <p className="px-q" dir="ltr" lang="fr">{it.s}</p>
          {it.hint && <small className="ur2-muted">💡 {it.hint}</small>}
          <form className="px-row" onSubmit={e => { e.preventDefault(); if (txt.trim()) submit(txt); }}>
            <input className="ur2-input" dir="ltr" lang="fr" value={txt} disabled={!!done} onChange={e => setTxt(e.target.value)} placeholder="…" autoCapitalize="off" autoCorrect="off" />
            <button type="submit" className="ur2-btn" disabled={!!done || !txt.trim()}>تحقّق</button>
          </form>
        </>
      )}
      {it.t === 'dict' && (
        <>
          <p className="px-q">🎧 استمع واكتب الجملة كما تسمعها (إملاء):</p>
          <div className="px-row">
            <button type="button" className="ur2-btn" onClick={() => speak(it.s, 0.85)}>▶ استمع</button>
            <button type="button" className="ur2-btn ghost sm" onClick={() => speak(it.s, 0.6)}>🐢 ببطء</button>
          </div>
          <form className="px-row" onSubmit={e => { e.preventDefault(); if (txt.trim()) submit(txt); }}>
            <input className="ur2-input wide" dir="ltr" lang="fr" value={txt} disabled={!!done} onChange={e => setTxt(e.target.value)} placeholder="Écrivez la phrase…" autoCapitalize="off" autoCorrect="off" />
            <button type="submit" className="ur2-btn" disabled={!!done || !txt.trim()}>تحقّق</button>
          </form>
        </>
      )}
      {it.t === 'order' && (
        <>
          <p className="px-q">رتّب الكلمات لتكوين الجملة: <span className="ur2-muted">({it.ar})</span></p>
          <div className="px-built" dir="ltr" lang="fr">{picked.map(i => it.w[i]).join(' ') || '…'}</div>
          <div className="px-chips" dir="ltr">
            {orderWords.map(({ w, i }) => (
              <button type="button" key={i} disabled={!!done || picked.includes(i)} className="ur2-chip" onClick={() => setPicked(p => [...p, i])}>
                {w}
              </button>
            ))}
          </div>
          <div className="px-row">
            <button type="button" className="ur2-btn ghost sm" disabled={!!done} onClick={() => setPicked([])}>↺ من جديد</button>
            <button type="button" className="ur2-btn" disabled={!!done || picked.length !== it.w.length} onClick={() => submit(picked.map(i => it.w[i]).join(' '))}>تحقّق</button>
          </div>
        </>
      )}
      {it.t === 'match' && (
        <>
          <p className="px-q">طابِق كل كلمة بمعناها:</p>
          <div className="px-match">
            {it.pairs.map(([fr], i) => (
              <label key={fr}>
                <b dir="ltr" lang="fr">{fr}</b>
                <select className="ur2-input sm" value={match[i]} disabled={!!done} onChange={e => setMatch(m => m.map((x, j) => (j === i ? e.target.value : x)))}>
                  <option value="">—</option>
                  {arOpts.map(o => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <button type="button" className="ur2-btn" disabled={!!done || match.some(m => !m)} onClick={() => submit(match)}>تحقّق</button>
        </>
      )}
      {done && <VerdictBox v={done} />}
    </div>
  );
}

function VerdictBox({ v }: { v: Verdict }) {
  return (
    <div className={'px-verdict ' + (v.ok ? 'ok' : 'bad')}>
      <b>{v.ok ? (v.accentOnly ? '✅ صحيح — لكن انتبه للعلامات (accents/apostrophe).' : '✅ صحيح!') : '❌ ليس تماماً.'}</b>
      {(!v.ok || v.accentOnly) && (
        <p>
          الصواب: <span dir="ltr" lang="fr">{v.right}</span>
        </p>
      )}
      <p className="ur2-muted small">💡 <Mixed text={v.why} /></p>
    </div>
  );
}

// وضع التدريب: تصحيح فوري، وما يخطئ فيه الطالب يعود في آخر القائمة مرة أخرى
// وضع الاختبار: بلا تصحيح أثناء الحل، ثم نتيجة مع تحليل الأخطاء وإعادة الأخطاء فقط
export function Exercises({ items, mode, onFinish, src = 'تمرين' }: { items: PEx[]; mode: 'practice' | 'test'; onFinish?: (pct: number) => void; src?: string }) {
  const base = useMemo(() => items.map((x, i) => ({ ...x, key: 'i' + i }) as Item), [items]);
  const [queue, setQueue] = useState<Item[]>(base);
  const [pos, setPos] = useState(0);
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const [cur, setCur] = useState<Verdict | null>(null);
  const [wrong, setWrong] = useState<{ it: Item; v: Verdict }[]>([]);
  const [finished, setFinished] = useState(false);
  const it = queue[pos];

  const answer = (v: Verdict) => {
    const firstTry = !(it.key in first);
    if (firstTry) setFirst(f => ({ ...f, [it.key]: v.ok }));
    // المحاولة الأولى فقط تُحتسب في المراجعة المتباعدة (الخطأ يدخل طابور المراجعة)
    if (firstTry && !it.key.endsWith('r')) {
      const { key: _k, ...raw } = it;
      void _k;
      trackItem(raw as Record<string, unknown>, v.ok, src);
    }
    if (mode === 'practice') {
      setCur(v);
      if (!v.ok && firstTry) setQueue(q => [...q, { ...it, key: it.key + 'r' } as Item]);
    } else {
      if (!v.ok) setWrong(w => [...w, { it, v }]);
      next(v.ok);
    }
  };
  const next = (lastOk?: boolean) => {
    setCur(null);
    if (pos + 1 >= queue.length) {
      const merged: Record<string, boolean> = { ...first };
      if (lastOk !== undefined && !(it.key in merged)) merged[it.key] = lastOk;
      const keys = Object.keys(merged).filter(k => !k.endsWith('r'));
      const pct = Math.round((keys.filter(k => merged[k]).length / (keys.length || 1)) * 100);
      setFinished(true);
      onFinish?.(pct);
    } else setPos(p => p + 1);
  };
  const restart = (onlyWrong: boolean) => {
    const q = onlyWrong ? wrong.map((w, i) => ({ ...w.it, key: 'w' + i + w.it.key }) as Item) : base;
    setQueue(q);
    setPos(0);
    setFirst({});
    setWrong([]);
    setCur(null);
    setFinished(false);
  };

  if (finished) {
    const okN = Object.keys(first).filter(k => !k.endsWith('r') && first[k]).length;
    const total = Object.keys(first).filter(k => !k.endsWith('r')).length || 1;
    const pct = Math.round((okN / total) * 100);
    return (
      <div className="px-result">
        <b className="px-score">{pct}%</b>
        <p>{pct >= 80 ? '🎉 ممتاز! أتقنت هذه الأنشطة.' : pct >= 50 ? '👍 جيد. راجع النقاط أدناه ثم أعد المحاولة.' : '📚 تحتاج إلى مراجعة المفردات والقواعد ثم إعادة المحاولة.'}</p>
        {wrong.length > 0 && (
          <div className="px-errors">
            <h4>تحليل أخطائك</h4>
            {wrong.map((w, i) => (
              <VerdictBox key={i} v={w.v} />
            ))}
          </div>
        )}
        <div className="px-row">
          {wrong.length > 0 && <button type="button" className="ur2-btn red" onClick={() => restart(true)}>↺ أعد الأخطاء فقط</button>}
          <button type="button" className="ur2-btn ghost" onClick={() => restart(false)}>أعد الكل</button>
        </div>
      </div>
    );
  }
  return (
    <div className="px-wrap">
      <div className="px-progress">
        <span>{pos + 1} / {queue.length}</span>
        <div className="ur2-bar"><i style={{ width: (pos / queue.length) * 100 + '%' }} /></div>
        {mode === 'practice' && it.key.endsWith('r') && <small className="ur2-muted">↺ إعادة لسؤال أخطأت فيه</small>}
      </div>
      <ItemView key={it.key + pos} it={it} onAnswer={answer} done={cur} />
      {mode === 'practice' && cur && (
        <button type="button" className="ur2-btn red" onClick={() => next()}>التالي ←</button>
      )}
    </div>
  );
}

// أقسام إضافية للوحدة: الأهداف، النطق والأخطاء الشائعة للعرب، القراءة
export function CanDo({ plus }: { plus: UnitPlus }) {
  return (
    <div className="px-cando">
      <h4>🎯 بعد هذه الوحدة أستطيع… (Can-do)</h4>
      {plus.canDo.map(([fr, ar]) => (
        <div key={fr}>
          <span dir="ltr" lang="fr">✔ {fr}</span>
          <small>{ar}</small>
        </div>
      ))}
    </div>
  );
}

export function PronAndPitfalls({ plus }: { plus: UnitPlus }) {
  return (
    <div className="px-pron">
      <h3>🗣️ النطق: <Mixed text={plus.pron.title} /></h3>
      <p><Mixed text={plus.pron.ar} /></p>
      <div className="px-pairs">
        {plus.pron.pairs.map(([a, b]) => (
          <div key={a + b}>
            <button type="button" className="ur2-btn ghost sm" onClick={() => speak(a, 0.75)} dir="ltr" lang="fr">🔊 {a}</button>
            <span>↔</span>
            <button type="button" className="ur2-btn ghost sm" onClick={() => speak(b, 0.75)} dir="ltr" lang="fr">🔊 {b}</button>
          </div>
        ))}
      </div>
      <h3>⚠️ أخطاء شائعة عند المتعلم العربي</h3>
      {plus.pitfalls.map(p => (
        <article key={p.wrong} className="px-pit">
          <p><span className="px-wrong" dir="ltr" lang="fr">✗ {p.wrong}</span></p>
          <p><span className="px-right" dir="ltr" lang="fr">✓ {p.right}</span></p>
          <p><b>القاعدة:</b> <Mixed text={p.why} /></p>
          <p className="ur2-muted small"><b>لماذا يخطئ العربي هنا؟</b> <Mixed text={p.arab} /></p>
        </article>
      ))}
    </div>
  );
}

export function Reading({ plus }: { plus: UnitPlus }) {
  const [ans, setAns] = useState<Record<number, number>>({});
  const r = plus.reading;
  return (
    <div className="px-reading">
      <h3>📖 {r.title} <small className="ur2-muted">· {r.kind}</small></h3>
      <div className="px-doc" dir="ltr" lang="fr">
        {r.text}
        <button type="button" className="ur2-btn ghost sm" onClick={() => speak(r.text, 0.85)}>🔊</button>
      </div>
      {r.q.map((q, i) => (
        <div className="px-item" key={i}>
          <p className="px-q" dir="ltr" lang="fr">{i + 1}. {q.q}</p>
          <div className="ur2-opts" dir="ltr">
            {q.o.map((o, k) => (
              <button type="button" key={k} disabled={ans[i] !== undefined} className={'ur2-opt' + (ans[i] !== undefined && k === q.a ? ' ok' : '') + (ans[i] === k && k !== q.a ? ' bad' : '')} onClick={() => setAns(a => ({ ...a, [i]: k }))}>
                {o}
              </button>
            ))}
          </div>
          {ans[i] !== undefined && <VerdictBox v={{ ok: ans[i] === q.a, right: q.o[q.a], why: q.why }} />}
        </div>
      ))}
    </div>
  );
}
