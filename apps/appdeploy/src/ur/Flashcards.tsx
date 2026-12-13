import { useMemo, useState } from 'react';
import { LESSONS_PLUS } from './lessonData';
import { PODCAST } from './podcastData';
import { speak } from './speech';
import { recordCard, today, useTracker } from './tracker';

type Card = { f: string; a: string; lv: string; src: string; sources?: string[] };
const LEVELS = ['Pré-A1', 'A1', 'A2', 'B1', 'B2', 'C1'];

const ALL: Card[] = (() => {
  const seen = new Set<string>();
  const out: Card[] = [];
  LESSONS_PLUS.forEach(l => l.voc.forEach(([f, a]) => {
    if (seen.has(f)) return;
    seen.add(f);
    out.push({ f, a, lv: l.lv, src: 'lesson' });
  }));
  PODCAST.forEach(e => e.v.forEach(([f, a]) => {
    if (seen.has(f)) return;
    seen.add(f);
    out.push({ f, a, lv: e.lv, src: 'podcast' });
  }));
  return out;
})();

// بطاقات مفردات بالمراجعة المتباعدة (صناديق لايتنر 0–5)
export default function Flashcards() {
  const st = useTracker();
  const myIdx = Math.max(0, LEVELS.indexOf(st.level || 'A1'));
  const [level, setLevel] = useState('mine');
  const [src, setSrc] = useState('all');
  const [round, setRound] = useState(0);
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [extra, setExtra] = useState<Card[]>([]);

  const allCards = useMemo(() => {
    const map = new Map<string, Card>();
    ALL.forEach(card => map.set(card.f, { ...card, sources: Array.from(new Set([card.src, ...(card.sources || [])])) }));
    Object.entries(st.extraVocab || {}).forEach(([f, entry]) => {
      const existing = map.get(f);
      if (existing) {
        map.set(f, { ...existing, sources: Array.from(new Set([...(existing.sources || [existing.src]), ...(entry.sources || [])])) });
      } else {
        map.set(f, { f, a: entry.ar, lv: entry.level || 'A1', src: entry.sources?.[0] || 'a12', sources: entry.sources || ['a12'] });
      }
    });
    return Array.from(map.values());
  }, [st.extraVocab]);

  const pool = useMemo(
    () => allCards.filter(c => (level === 'all' || (level === 'mine' ? LEVELS.indexOf(c.lv) <= myIdx : c.lv === level)) && (src === 'all' || c.src === src || c.sources?.includes(src))),
    [allCards, level, src, myIdx],
  );
  // البطاقات الأضعف أولاً، مع خلط ثابت داخل الجولة
  const deck = useMemo(() => {
    const seed = round + 1;
    return pool
      // الكلمات التي حان موعد مراجعتها أولاً، ثم الجديدة، ثم ما لم يحن موعده
      .map((c, k) => {
        const m = st.srsMeta?.[c.f];
        const box = st.srs[c.f] ?? -1;
        const notDue = m && m.due > today() ? 10 : 0;
        return { c, box: box + notDue, r: ((k + 1) * 9301 * seed + 49297) % 233280 };
      })
      .sort((x, y) => x.box - y.box || x.r - y.r)
      .slice(0, 20)
      .map(x => x.c);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pool, round, st.srs, st.srsMeta]);
  const cards = [...deck, ...extra];
  const known = pool.filter(c => (st.srs[c.f] || 0) >= 3).length;
  const card = cards[i];

  const restart = () => {
    setRound(r => r + 1);
    setI(0);
    setFlip(false);
    setExtra([]);
  };
  const answer = (ok: boolean) => {
    if (!card) return;
    recordCard(card.f, ok);
    if (!ok) setExtra(x => [...x, card]);
    setI(n => n + 1);
    setFlip(false);
  };

  return (
    <div className="page ur2" dir="rtl">
      <div className="ur2-hero ep">
        <span className="ur2-kicker">🃏 Cartes de vocabulaire</span>
        <h1>بطاقات المفردات بالمراجعة المتباعدة</h1>
        <p>{allCards.length} كلمة وعبارة من الدروس الموسّعة والبودكاست ومفردات A1.2 وA1.3 التي تضيفها بنفسك. الكلمات التي لا تعرفها تعود في الجولة نفسها وتتكرر أكثر، والكلمة التي تعرفها 3 مرات تُعدّ محفوظة.</p>
      </div>
      <div className="ur2-toolbar">
        {['mine', 'all', ...LEVELS].map(l => (
          <button type="button" key={l} className={'ur2-chip' + (level === l ? ' on' : '')} onClick={() => { setLevel(l); restart(); }}>
            {l === 'mine' ? 'حتى مستواي (' + LEVELS[myIdx] + ')' : l === 'all' ? 'كل المستويات' : l}
          </button>
        ))}
      </div>
      <div className="ur2-toolbar">
        {[['all', 'كل المصادر'], ['lesson', 'الدروس'], ['podcast', 'البودكاست'], ['a12', 'منهج A1.2'], ['a13', 'منهج A1.3'], ['a2', 'منهج A2']].map(([k, n]) => (
          <button type="button" key={k} className={'ur2-chip' + (src === k ? ' on' : '')} onClick={() => { setSrc(k); restart(); }}>
            {n}
          </button>
        ))}
      </div>
      <div className="ur2-card" style={{ maxWidth: 580, margin: '0 auto' }}>
        <div className="ur2-row between ur2-muted small">
          <span>{card ? i + 1 + ' / ' + cards.length : ''}</span>
          <span>✅ {known} / {pool.length} محفوظة</span>
        </div>
        {card ? (
          <>
            <button type="button" className={'ur2-fc' + (flip ? ' flip' : '')} onClick={() => setFlip(f => !f)} aria-label="اقلب البطاقة">
              <span className="ur2-fc-in">
                <span className="ur2-fc-f" lang="fr" dir="ltr">
                  {card.f}
                </span>
                <span className="ur2-fc-b">
                  {card.a}
                  <small>
                    {card.lv} · {card.sources?.includes('a12') ? 'A1.2' : card.sources?.includes('a13') ? 'A1.3' : card.src === 'podcast' ? 'بودكاست' : 'درس'} · الصندوق {st.srs[card.f] || 0}/5
                  </small>
                </span>
              </span>
            </button>
            <p className="ur2-muted small ur2-center">اضغط البطاقة لرؤية المعنى</p>
            <div className="ur2-row center">
              <button type="button" className="ur2-btn ghost" onClick={() => speak(card.f, 0.85)}>
                🔊 استمع
              </button>
              <button type="button" className="ur2-btn red" onClick={() => answer(false)}>
                ↺ أعدها لاحقاً
              </button>
              <button type="button" className="ur2-btn green" onClick={() => answer(true)}>
                ✓ أعرفها
              </button>
            </div>
          </>
        ) : (
          <div className="ur2-okbox" style={{ display: 'flex', margin: '14px 0' }}>
            🎉 أنهيت هذه الجولة!
            <button type="button" className="ur2-btn sm" onClick={restart}>
              جولة جديدة
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
