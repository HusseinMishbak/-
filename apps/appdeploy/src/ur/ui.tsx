import './ur2.css';
import { useEffect, useRef, useState } from 'react';
import { compareSpeech, listenOnce, recognitionSupported, speak } from './speech';
import { recordPron } from './tracker';

// نص مختلط عربي/فرنسي: نلفّ المقاطع اللاتينية باتجاه LTR
const LATIN = /([A-Za-zÀ-ÿŒœ’'«»(_\-][A-Za-zÀ-ÿŒœ0-9’'«»_\-\s,.!?…:;()/+=%₂]*[A-Za-zÀ-ÿŒœ0-9.!?…»)₂%_’'])/;

export function Mixed({ text }: { text: string }) {
  const parts = text.replace(/[‎‏]/g, '').split(LATIN);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 && /[A-Za-zÀ-ÿ]{2,}/.test(p) ? (
          <span key={i} dir="ltr" lang="fr" className="ur2-fr-inline">
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

export function SpeakButton({ text, rate = 0.9, label = '🔊' }: { text: string; rate?: number; label?: string }) {
  return (
    <button type="button" className="ur2-spk" aria-label={'استمع: ' + text} onClick={() => speak(text, rate)}>
      {label}
    </button>
  );
}

export function PronounceLine({ text }: { text: string }) {
  const [state, setState] = useState<'idle' | 'listening'>('idle');
  const [result, setResult] = useState<{ pct: number; marks: { w: string; ok: boolean }[]; heard: string } | null>(null);
  const [msg, setMsg] = useState('');
  const stopRef = useRef<() => void>(() => undefined);
  useEffect(() => () => stopRef.current(), []);

  const record = () => {
    if (state === 'listening') {
      stopRef.current();
      return;
    }
    if (!recognitionSupported()) {
      setMsg('التسجيل الصوتي متاح في Chrome أو Edge. يمكنك الاستماع والتكرار بصوت عالٍ.');
      return;
    }
    setMsg('🎧 تحدّث الآن…');
    setResult(null);
    setState('listening');
    let got = false;
    stopRef.current = listenOnce(
      heard => {
        got = true;
        const r = compareSpeech(text, heard);
        setResult({ ...r, heard });
        recordPron(r.pct);
        setMsg('');
      },
      code => {
        setMsg(code === 'not-allowed' ? 'اسمح للمتصفح باستخدام الميكروفون ثم أعد المحاولة.' : code === 'no-speech' ? 'لم نسمع شيئاً، اقترب من الميكروفون.' : 'تعذّر التسجيل، حاول مجدداً.');
      },
      () => {
        setState('idle');
        if (!got) setMsg(m => (m.startsWith('🎧') ? 'لم نسمع شيئاً، حاول مجدداً.' : m));
      },
    );
  };

  return (
    <div className="ur2-pron">
      <div className="ur2-pron-row">
        <SpeakButton text={text} />
        <SpeakButton text={text} rate={0.65} label="🐢" />
        <strong dir="ltr" lang="fr" className="ur2-pron-text">
          {text}
        </strong>
        <button type="button" className={'ur2-mic' + (state === 'listening' ? ' on' : '')} onClick={record} aria-label="سجّل نطقك">
          🎙️
        </button>
      </div>
      {msg && <p className="ur2-muted">{msg}</p>}
      {result && (
        <div className="ur2-pron-result">
          <b>{result.pct}%</b> {result.pct >= 85 ? '🌟 Excellent !' : result.pct >= 60 ? '👍 Bien !' : '💪 حاول مجدداً'}
          <div dir="ltr" lang="fr" className="ur2-pron-marks">
            {result.marks.map((m, i) => (
              <span key={i} className={m.ok ? 'ok' : 'bad'}>
                {m.w}{' '}
              </span>
            ))}
          </div>
          <small className="ur2-muted">
            سمعنا: <span dir="ltr">« {result.heard} »</span>
          </small>
        </div>
      )}
    </div>
  );
}

// ترتيب ثابت ومختلط للخيارات (حتى لا تكون الإجابة الصحيحة في المكان نفسه دائماً)
export function shuffledOrder(n: number, seed: string): number[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) h = Math.imul(h ^ seed.charCodeAt(i), 16777619) >>> 0;
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i -= 1) {
    h = (Math.imul(h, 1103515245) + 12345) >>> 0;
    const j = h % (i + 1);
    const tmp = idx[i];
    idx[i] = idx[j];
    idx[j] = tmp;
  }
  return idx;
}

export type MCQ = { q: string; o: string[]; a: number; ex?: string };

export function QuickQuiz({ items, onFinish }: { items: MCQ[]; onFinish?: (score: number, total: number) => void }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const answered = Object.keys(picked).length;
  const score = items.filter((it, i) => picked[i] === it.a).length;
  const done = answered === items.length;
  const reported = useRef(false);
  useEffect(() => {
    if (done && !reported.current) {
      reported.current = true;
      onFinish?.(score, items.length);
    }
  }, [done, score, items.length, onFinish]);
  return (
    <div className="ur2-quiz">
      {items.map((it, i) => {
        const p = picked[i];
        return (
          <div className="ur2-q" key={i}>
            <div className="ur2-q-title">
              <b>{i + 1}. </b>
              <Mixed text={it.q} />
            </div>
            <div className="ur2-opts">
              {shuffledOrder(it.o.length, it.q).map(j => {
                const o = it.o[j];
                const cls = p === undefined ? '' : j === it.a ? ' ok' : j === p ? ' bad' : '';
                return (
                  <button type="button" key={j} disabled={p !== undefined} className={'ur2-opt' + cls} onClick={() => setPicked(s => ({ ...s, [i]: j }))}>
                    <Mixed text={o} />
                  </button>
                );
              })}
            </div>
            {p !== undefined && it.ex && (
              <p className="ur2-muted">
                💡 <Mixed text={it.ex} />
              </p>
            )}
          </div>
        );
      })}
      {done && (
        <div className="ur2-okbox">
          النتيجة: <b>{score} / {items.length}</b> {score === items.length ? '🌟' : score >= items.length / 2 ? '👍' : '— راجع وأعد المحاولة'}
          <button type="button" className="ur2-btn ghost sm" onClick={() => { setPicked({}); reported.current = false; }}>
            إعادة
          </button>
        </div>
      )}
    </div>
  );
}
