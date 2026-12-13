import { useMemo, useState } from 'react';
import { getJourney } from './journey';
import { LESSONS_PLUS, type LessonPlus } from './lessonData';
import { speak, speechSupported } from './speech';
import { setPlacement, useTracker } from './tracker';
import { Mixed, shuffledOrder } from './ui';

const LEVELS = ['Pré-A1', 'A1', 'A2', 'B1', 'B2', 'C1'];
const PER_LEVEL = 5; // 4 أسئلة قواعد/مفردات + سؤال استماع واحد لكل مستوى
type PQ = { q: string; o: string[]; a: number; lv: string; audio?: string };

// 30 سؤالاً: لكل مستوى 4 أسئلة من دروس مختلفة (بثلاثة خيارات على الأقل) وسؤال استماع، بترتيب تصاعدي
function buildQuestions(): PQ[] {
  const out: PQ[] = [];
  LEVELS.forEach(lv => {
    const ls = LESSONS_PLUS.filter(l => l.lv === lv);
    const picked: PQ[] = [];
    const used = new Set<string>();
    // جولات على الدروس: من كل درس سؤال، حتى نجمع 4 أسئلة متعددة الخيارات
    for (let round = 0; round < 6 && picked.length < PER_LEVEL - 1; round += 1) {
      for (let k = 0; k < ls.length && picked.length < PER_LEVEL - 1; k += 1) {
        const l = ls[(k * 2 + round) % ls.length];
        const cand = l.q.filter(x => x[1].length >= 3);
        const item = cand[round % Math.max(1, cand.length)];
        if (!item || used.has(item[0])) continue;
        used.add(item[0]);
        picked.push({ q: item[0], o: item[1], a: item[2], lv });
      }
    }
    // إن لم تكفِ أسئلة الدروس ذات الخيارات الثلاثة: أسئلة معنى من مفردات المستوى نفسه (3 خيارات دائماً)
    const voc = ls.flatMap(l => l.voc).filter(v => v[0].length > 2 && v[1].length > 1);
    for (let j = 0; picked.length < PER_LEVEL - 1 && j < voc.length; j += 1) {
      const v = voc[(j * 7 + 3) % voc.length];
      const alts = Array.from(new Set([voc[(j * 7 + 9) % voc.length][1], voc[(j * 7 + 17) % voc.length][1]])).filter(x => x !== v[1]);
      if (alts.length < 2 || used.has(v[0])) continue;
      used.add(v[0]);
      picked.push({ q: 'ما معنى ‎' + v[0] + '‎؟', o: [v[1], ...alts], a: 0, lv });
    }
    // سؤال الاستماع: كلمة من مفردات المستوى، مع خيارين من كلمات المستوى نفسه
    const words = ls.flatMap(l => l.voc.map(v => v[0])).filter(w => w.length > 2 && w.length <= 22 && !/[/,(!…+→]/.test(w));
    if (words.length >= 3) {
      const i = (lv.length * 7) % words.length;
      const target = words[i];
      const others = [words[(i + 5) % words.length], words[(i + 11) % words.length]].filter(w => w !== target);
      const o = [target, ...Array.from(new Set(others))].slice(0, 3);
      if (o.length >= 2) picked.push({ q: '🎧 استمع واختر ما سمعته', o, a: 0, lv, audio: target });
    }
    out.push(...picked);
  });
  return out;
}

export default function Placement({ onStart }: { onStart: (lesson: LessonPlus) => void }) {
  const st = useTracker();
  const qs = useMemo(buildQuestions, []);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [result, setResult] = useState<string | null>(null);
  const [detail, setDetail] = useState<Record<string, [number, number]>>({});
  const answered = Object.keys(picked).length;
  const canSpeak = speechSupported();

  const finish = () => {
    const per: Record<string, [number, number]> = {};
    qs.forEach((it, i) => {
      const cur = per[it.lv] || [0, 0];
      per[it.lv] = [cur[0] + (picked[i] === it.a ? 1 : 0), cur[1] + 1];
    });
    // ننتقل إلى المستوى التالي عند 80% فأكثر، ونتوقف عند المستوى الذي نجح فيه الطالب جزئياً (60%)
    let level = 'Pré-A1';
    for (let i = 0; i < LEVELS.length; i += 1) {
      const [ok, n] = per[LEVELS[i]] || [0, 1];
      if (ok / n >= 0.8) level = LEVELS[Math.min(i + 1, LEVELS.length - 1)];
      else {
        if (ok / n >= 0.6) level = LEVELS[i];
        break;
      }
    }
    setDetail(per);
    setPlacement(level);
    setResult(level);
  };

  const first = result ? LESSONS_PLUS.find(l => l.lv === result && !st.lessons[l.id]) || LESSONS_PLUS.find(l => l.lv === result) : undefined;
  const station = result ? getJourney().steps.find(s => s.cefr === result && s.done < s.total) || getJourney().steps.find(s => s.cefr === result) : undefined;

  return (
    <div className="page ur2" dir="rtl">
      <div className="ur2-hero">
        <span className="ur2-kicker">🎯 Test de positionnement</span>
        <h1>اختبار تحديد المستوى</h1>
        <p>
          {qs.length} سؤالاً من Pré-A1 حتى C1، بصعوبة متدرجة: لكل مستوى أسئلة قواعد ومفردات وسؤال استماع. أجب دون مساعدة؛ إن لم تعرف الجواب اختر أي خيار وتابع. في النهاية نقترح عليك المستوى والمحطة التي تبدأ منها. المدة نحو 10 دقائق.
        </p>
        {st.placement && <span className="ur2-pill">نتيجتك السابقة: {st.placement}</span>}
      </div>
      <div className="ur2-card">
        {qs.map((it, i) => {
          const p = picked[i];
          const showHead = i === 0 || qs[i - 1].lv !== it.lv;
          return (
            <div key={i}>
              {showHead && <div className="ur2-muted" style={{ margin: '14px 0 4px', fontWeight: 700 }}>المستوى {it.lv}</div>}
              <div className="ur2-q">
                <div className="ur2-q-title">
                  <b>{i + 1}. </b>
                  <Mixed text={it.q} />
                  {it.audio && (
                    <button type="button" className="ur2-btn ghost" style={{ marginInlineStart: 8 }} disabled={!canSpeak} onClick={() => speak(it.audio || '', 0.85)}>
                      🔊 استمع
                    </button>
                  )}
                  {it.audio && !canSpeak && <small className="ur2-muted"> (المتصفح لا يدعم النطق؛ اختر أي خيار وتابع)</small>}
                </div>
                <div className="ur2-opts">
                  {shuffledOrder(it.o.length, 'pl' + it.q + i).map(j => (
                    <button
                      type="button"
                      key={j}
                      disabled={!!result}
                      lang={it.audio ? 'fr' : undefined}
                      className={'ur2-opt' + (p === j ? ' picked' : '') + (result && j === it.a ? ' ok' : '') + (result && p === j && j !== it.a ? ' bad' : '')}
                      onClick={() => setPicked(s => ({ ...s, [i]: j }))}
                    >
                      <Mixed text={it.o[j]} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
        {!result ? (
          <div className="ur2-row">
            <button type="button" className="ur2-btn red" disabled={answered < qs.length} onClick={finish}>
              اعرض مستواي ({answered}/{qs.length})
            </button>
          </div>
        ) : (
          <div className="ur2-okbox" style={{ marginTop: 14, display: 'block' }}>
            <div className="ur2-score ok">{result}</div>
            <p className="ur2-muted">
              {LEVELS.map(lv => (detail[lv] ? lv + ': ' + detail[lv][0] + '/' + detail[lv][1] : '')).filter(Boolean).join(' · ')}
            </p>
            {station && (
              <p>
                محطتك المقترحة في المسار: <b>{station.label}</b>
              </p>
            )}
            {first && (
              <p>
                نقترح أن تبدأ من: <b>{first.ar}</b> — <span dir="ltr">{first.fr}</span>
              </p>
            )}
            <div className="ur2-row">
              {first && (
                <button type="button" className="ur2-btn" onClick={() => onStart(first)}>
                  ابدأ هذا الدرس ←
                </button>
              )}
              <button type="button" className="ur2-btn ghost" onClick={() => { setPicked({}); setResult(null); setDetail({}); }}>
                إعادة الاختبار
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
