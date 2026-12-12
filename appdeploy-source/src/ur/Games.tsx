import { useEffect, useMemo, useRef, useState } from 'react';
import { GAME_INFO, LEVELS, levelPool, packsOf, PACKS, type GameId, type Pack, type Pair } from './gamePacks';
import { normalizeFr, speak, stopSpeech } from './speech';
import { DAILY_XP, getState, packStars, rank, recordGame, todayXp, useTracker } from './tracker';
import { Mixed } from './ui';

type Result = { correct: number; total: number; bonus?: number };

// ---------- أدوات ----------
function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}
function choices(correct: Pair, pool: Pair[], n = 4): string[] {
  const others = shuffle(pool.filter(p => p.a !== correct.a)).map(p => p.a);
  const uniq = Array.from(new Set(others)).slice(0, n - 1);
  return shuffle([correct.a, ...uniq]);
}
const stripArticle = (f: string) => f.replace(/^(le|la|les|un|une|l’|l')\s*/i, '').trim();
const starsOf = (pct: number) => (pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0);
const Stars = ({ n }: { n: number }) => (
  <span className="g-stars" aria-label={n + ' نجوم'}>
    {[1, 2, 3].map(i => (
      <span key={i} className={i <= n ? 'on' : ''}>★</span>
    ))}
  </span>
);

// ---------- المركز ----------
export default function Games({ startLevel }: { startLevel?: string }) {
  const st = useTracker();
  const [level, setLevel] = useState(startLevel || st.level || 'A1');
  const [kind, setKind] = useState('all');
  const [play, setPlay] = useState<{ pack: Pack; game: GameId } | null>(() => {
    // فتح حزمة مباشرة عند القدوم من «جلسة اليوم»
    try {
      const id = sessionStorage.getItem('ur-open-pack');
      if (id) {
        sessionStorage.removeItem('ur-open-pack');
        const p = PACKS.find(x => x.id === id);
        if (p) return { pack: p, game: p.games[0] };
      }
    } catch {
      // ignore
    }
    return null;
  });
  const [open, setOpen] = useState<Pack | null>(null);
  const r = rank();
  const packs = packsOf(level).filter(p => kind === 'all' || p.kind === kind);
  const all = packsOf(level);
  const starsTotal = all.reduce((s, p) => s + packStars(p.id), 0);

  if (play) return <GamePlayer pack={play.pack} game={play.game} onExit={() => setPlay(null)} onAgain={g => setPlay({ pack: play.pack, game: g })} />;

  return (
    <div className="page ur2" dir="rtl">
      <div className="ur2-hero g-hero">
        <span className="ur2-kicker">🎮 Apprendre en jouant · التعلّم باللعب</span>
        <h1>ساحة الألعاب</h1>
        <p>{PACKS.length} حزمة ألعاب مبنية على دروسك وحلقات البودكاست. كل حزمة تُلعب بعدة ألعاب، وكل لعبة تمنحك نقاط خبرة ونجوماً.</p>
        <div className="g-hud">
          <div>
            <small>رتبتك</small>
            <b>
              {r.ar} · <span dir="ltr">{r.fr}</span>
            </b>
            <div className="ur2-bar light">
              <i style={{ width: (r.to ? (100 * ((st.xp || 0) - r.from)) / (r.to - r.from) : 100) + '%' }} />
            </div>
            <small dir="ltr">{st.xp || 0} XP{r.to ? ' / ' + r.to : ''}</small>
          </div>
          <div>
            <small>هدف اليوم</small>
            <b dir="ltr">
              {todayXp()} / {DAILY_XP} XP
            </b>
            <div className="ur2-bar light">
              <i style={{ width: Math.min(100, (100 * todayXp()) / DAILY_XP) + '%' }} />
            </div>
            <small>{todayXp() >= DAILY_XP ? '🎉 أنجزت هدف اليوم' : 'العب حزمة أو حزمتين'}</small>
          </div>
          <div>
            <small>نجوم المستوى {level}</small>
            <b dir="ltr">
              ★ {starsTotal} / {all.length * 3}
            </b>
          </div>
        </div>
      </div>
      <div className="ur2-toolbar">
        {LEVELS.map(l => (
          <button type="button" key={l} className={'ur2-chip' + (level === l ? ' on' : '')} onClick={() => setLevel(l)}>
            {l} <small>({packsOf(l).length})</small>
          </button>
        ))}
      </div>
      <div className="ur2-toolbar">
        {[['all', 'الكل'], ['voc', 'مفردات'], ['sent', 'جمل'], ['gram', 'قواعد'], ['pod', 'بودكاست']].map(([k, n]) => (
          <button type="button" key={k} className={'ur2-chip' + (kind === k ? ' on' : '')} onClick={() => setKind(k)}>
            {n}
          </button>
        ))}
      </div>
      <div className="ur2-grid">
        {packs.map(p => {
          const s = packStars(p.id);
          return (
            <button type="button" key={p.id} className={'g-pack k-' + p.kind} onClick={() => setOpen(p)}>
              <span className="g-pack-ic">{p.kind === 'voc' ? '🗂️' : p.kind === 'sent' ? '💬' : p.kind === 'gram' ? '📐' : '🎧'}</span>
              <span className="ur2-ep-t">
                <b>{p.title}</b>
                <small dir="auto">{p.sub}</small>
                <small>
                  {p.games.length} ألعاب · <Stars n={s} />
                </small>
              </span>
            </button>
          );
        })}
      </div>
      {open && (
        <div className="ur2-modal-back" onClick={() => setOpen(null)}>
          <div className="ur2-modal" onClick={e => e.stopPropagation()} role="dialog" aria-label={open.title}>
            <h2>{open.title}</h2>
            <p className="ur2-muted" dir="auto">
              {open.sub}
            </p>
            <div className="g-gamelist">
              {open.games.map(g => {
                const best = getState().games[open.id]?.[g];
                return (
                  <button type="button" key={g} className="g-game" onClick={() => { setPlay({ pack: open, game: g }); setOpen(null); }}>
                    <span className="g-game-ic">{GAME_INFO[g].icon}</span>
                    <span className="ur2-ep-t">
                      <b>{GAME_INFO[g].name}</b>
                      <small>{GAME_INFO[g].desc}</small>
                    </span>
                    {best !== undefined && (
                      <span className="g-best">
                        <Stars n={starsOf(best)} /> {best}%
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <button type="button" className="ur2-btn ghost" onClick={() => setOpen(null)}>
              إغلاق
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- مشغّل اللعبة ----------
export function GamePlayer({ pack, game, onExit, onAgain }: { pack: Pack; game: GameId; onExit: () => void; onAgain: (g: GameId) => void }) {
  const [res, setRes] = useState<Result | null>(null);
  const [round, setRound] = useState(0);
  useEffect(() => () => stopSpeech(), []);
  const finish = (r: Result) => {
    const pct = r.total ? Math.round((100 * r.correct) / r.total) : 0;
    const xp = r.correct * 10 + (r.bonus || 0) + (pct >= 90 ? 20 : 0);
    recordGame(pack.id, game, pct, xp);
    setRes(r);
  };
  const info = GAME_INFO[game];
  const props = { pack, onDone: finish };
  return (
    <div className="page ur2" dir="rtl">
      <div className="ur2-row between">
        <button type="button" className="ur2-btn ghost sm" onClick={onExit}>
          → الحزم
        </button>
        <span className="ur2-pill">
          {info.icon} {info.name}
        </span>
      </div>
      <h2 style={{ margin: '10px 0 2px' }}>{pack.title}</h2>
      <p className="ur2-muted small" dir="auto">
        {pack.sub}
      </p>
      {res ? (
        <ResultCard res={res} pack={pack} game={game} onRetry={() => { setRes(null); setRound(x => x + 1); }} onExit={onExit} onAgain={onAgain} />
      ) : (
        <div className="g-stage" key={round}>
          {game === 'match' && <MatchGame {...props} />}
          {game === 'speed' && <SpeedGame {...props} />}
          {game === 'listen' && <ListenGame {...props} />}
          {game === 'dictation' && <DictationGame {...props} />}
          {game === 'scramble' && <ScrambleGame {...props} />}
          {game === 'builder' && <BuilderGame {...props} />}
          {game === 'tf' && <TfGame {...props} />}
          {game === 'gender' && <GenderGame {...props} />}
          {game === 'quiz' && <QuizGame {...props} />}
        </div>
      )}
    </div>
  );
}

function ResultCard({ res, pack, game, onRetry, onExit, onAgain }: { res: Result; pack: Pack; game: GameId; onRetry: () => void; onExit: () => void; onAgain: (g: GameId) => void }) {
  const pct = res.total ? Math.round((100 * res.correct) / res.total) : 0;
  const s = starsOf(pct);
  const xp = res.correct * 10 + (res.bonus || 0) + (pct >= 90 ? 20 : 0);
  const next = pack.games.filter(g => g !== game);
  return (
    <div className="ur2-card ur2-center g-result">
      <div className="g-big-stars">
        <Stars n={s} />
      </div>
      <div className={'ur2-score ' + (pct >= 70 ? 'ok' : 'bad')}>{pct}%</div>
      <p>
        {res.correct} / {res.total} صحيحة · <b dir="ltr">+{xp} XP</b>
      </p>
      <p className="ur2-muted">{pct >= 90 ? '🌟 Bravo ! أداء ممتاز.' : pct >= 70 ? '👍 Très bien ! جرّب لعبة أخرى من الحزمة.' : '💪 Courage ! أعد اللعبة بعد مراجعة الكلمات.'}</p>
      <div className="ur2-row center">
        <button type="button" className="ur2-btn red" onClick={onRetry}>
          ↻ إعادة
        </button>
        {next.slice(0, 2).map(g => (
          <button type="button" key={g} className="ur2-btn" onClick={() => onAgain(g)}>
            {GAME_INFO[g].icon} {GAME_INFO[g].name}
          </button>
        ))}
        <button type="button" className="ur2-btn ghost" onClick={onExit}>
          كل الحزم
        </button>
      </div>
    </div>
  );
}

type GP = { pack: Pack; onDone: (r: Result) => void };

// 🧩 المطابقة
function MatchGame({ pack, onDone }: GP) {
  const set = useMemo(() => shuffle(pack.pairs).slice(0, 6), [pack]);
  const right = useMemo(() => shuffle(set), [set]);
  const [sel, setSel] = useState<number | null>(null);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [bad, setBad] = useState<number | null>(null);
  const [miss, setMiss] = useState(0);
  const missedRef = useRef<Set<number>>(new Set());
  const pick = (j: number) => {
    if (sel === null) return;
    if (right[j].a === set[sel].a) {
      const n = new Set(done);
      n.add(sel);
      setDone(n);
      speak(set[sel].f, 0.9);
      setSel(null);
      if (n.size === set.length) window.setTimeout(() => onDone({ correct: set.length - missedRef.current.size, total: set.length, bonus: Math.max(0, 30 - miss * 5) }), 500);
    } else {
      missedRef.current.add(sel);
      setMiss(m => m + 1);
      setBad(j);
      window.setTimeout(() => setBad(null), 500);
    }
  };
  return (
    <div>
      <p className="ur2-muted">اختر كلمة فرنسية ثم معناها. الأخطاء: {miss}</p>
      <div className="g-match">
        <div>
          {set.map((p, i) => (
            <button type="button" key={i} disabled={done.has(i)} className={'g-tile fr' + (sel === i ? ' sel' : '') + (done.has(i) ? ' done' : '')} onClick={() => setSel(i)} dir="ltr" lang="fr">
              {p.f}
            </button>
          ))}
        </div>
        <div>
          {right.map((p, j) => {
            const used = Array.from(done).some(i => set[i].a === p.a);
            return (
              <button type="button" key={j} disabled={used} className={'g-tile' + (used ? ' done' : '') + (bad === j ? ' bad' : '')} onClick={() => pick(j)}>
                {p.a}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ⚡ السباق السريع
function SpeedGame({ pack, onDone }: GP) {
  const pool = levelPool(pack.lv);
  const deck = useMemo(() => shuffle([...pack.pairs, ...pack.pairs]).slice(0, 30), [pack]);
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(60);
  const [score, setScore] = useState({ c: 0, n: 0, combo: 0, bonus: 0 });
  const [flash, setFlash] = useState<'' | 'ok' | 'bad'>('');
  const doneRef = useRef(false);
  const item = deck[i % deck.length];
  const opts = useMemo(() => choices(item, [...pack.pairs, ...pool]), [item, pack, pool]);
  useEffect(() => {
    const t = window.setInterval(() => setLeft(x => x - 1), 1000);
    return () => window.clearInterval(t);
  }, []);
  useEffect(() => {
    if (left <= 0 && !doneRef.current) {
      doneRef.current = true;
      onDone({ correct: score.c, total: Math.max(score.n, 10), bonus: score.bonus });
    }
  }, [left, score, onDone]);
  const answer = (a: string) => {
    const ok = a === item.a;
    setFlash(ok ? 'ok' : 'bad');
    window.setTimeout(() => setFlash(''), 250);
    setScore(s => ({ c: s.c + (ok ? 1 : 0), n: s.n + 1, combo: ok ? s.combo + 1 : 0, bonus: s.bonus + (ok && s.combo >= 2 ? 5 : 0) }));
    setI(x => x + 1);
  };
  return (
    <div className={'g-speed ' + flash}>
      <div className="ur2-row between">
        <span className="ur2-pill">⏱️ {Math.max(0, left)} ث</span>
        <span className="ur2-pill">
          ✓ {score.c} {score.combo >= 3 ? '🔥 ×' + score.combo : ''}
        </span>
      </div>
      <div className="g-prompt" dir="ltr" lang="fr">
        {item.f}
      </div>
      <div className="g-opts">
        {opts.map(o => (
          <button type="button" key={o} className="g-opt" onClick={() => answer(o)}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

// 🎧 اسمع واختر
function ListenGame({ pack, onDone }: GP) {
  const pool = levelPool(pack.lv);
  const items = useMemo(() => shuffle(pack.pairs).slice(0, 8), [pack]);
  const [i, setI] = useState(0);
  const [c, setC] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const item = items[i];
  const opts = useMemo(() => (item ? choices(item, [...pack.pairs, ...pool]) : []), [item, pack, pool]);
  useEffect(() => {
    if (item) window.setTimeout(() => speak(item.f, 0.85), 250);
  }, [item]);
  if (!item) return null;
  const next = () => {
    setPicked(null);
    if (i + 1 >= items.length) onDone({ correct: c, total: items.length });
    else setI(i + 1);
  };
  return (
    <div>
      <p className="ur2-muted">
        {i + 1} / {items.length} — استمع ثم اختر المعنى
      </p>
      <div className="ur2-row center">
        <button type="button" className="g-play" onClick={() => speak(item.f, 0.85)} aria-label="استمع">
          🔊
        </button>
        <button type="button" className="ur2-btn ghost sm" onClick={() => speak(item.f, 0.6)}>
          🐢 ببطء
        </button>
      </div>
      <div className="g-opts">
        {opts.map(o => (
          <button
            type="button"
            key={o}
            disabled={picked !== null}
            className={'g-opt' + (picked !== null && o === item.a ? ' ok' : '') + (picked === o && o !== item.a ? ' bad' : '')}
            onClick={() => {
              setPicked(o);
              if (o === item.a) setC(x => x + 1);
            }}
          >
            {o}
          </button>
        ))}
      </div>
      {picked !== null && (
        <div className="ur2-row center">
          <span dir="ltr" lang="fr" className="g-reveal">
            {item.f}
          </span>
          <button type="button" className="ur2-btn" onClick={next}>
            التالي ←
          </button>
        </div>
      )}
    </div>
  );
}

// ✍️ الإملاء
function DictationGame({ pack, onDone }: GP) {
  const items = useMemo(() => shuffle(pack.pairs.filter(p => p.f.split(' ').length <= 4 && !/[/…(]/.test(p.f))).slice(0, 6), [pack]);
  const [i, setI] = useState(0);
  const [c, setC] = useState(0);
  const [val, setVal] = useState('');
  const [shown, setShown] = useState<null | boolean>(null);
  const item = items[i];
  useEffect(() => {
    if (item) window.setTimeout(() => speak(item.f, 0.8), 250);
  }, [item]);
  if (!item) return <p className="ur2-muted">لا توجد كلمات مناسبة للإملاء في هذه الحزمة.</p>;
  const check = () => {
    const a = normalizeFr(val);
    const b = normalizeFr(item.f);
    const ok = a === b || a === normalizeFr(stripArticle(item.f));
    setShown(ok);
    if (ok) setC(x => x + 1);
  };
  const next = () => {
    setShown(null);
    setVal('');
    if (i + 1 >= items.length) onDone({ correct: c, total: items.length });
    else setI(i + 1);
  };
  return (
    <div>
      <p className="ur2-muted">
        {i + 1} / {items.length} — المعنى: <b>{item.a}</b>
      </p>
      <div className="ur2-row center">
        <button type="button" className="g-play" onClick={() => speak(item.f, 0.8)} aria-label="استمع">
          🔊
        </button>
        <button type="button" className="ur2-btn ghost sm" onClick={() => speak(item.f, 0.55)}>
          🐢
        </button>
      </div>
      <input
        className="ur2-input wide g-input"
        dir="ltr"
        lang="fr"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        value={val}
        disabled={shown !== null}
        placeholder="Écrivez ici…"
        onChange={e => setVal(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter') (shown === null ? check : next)();
        }}
      />
      <div className="ur2-row center">
        {shown === null ? (
          <button type="button" className="ur2-btn red" disabled={!val.trim()} onClick={check}>
            تحقّق
          </button>
        ) : (
          <>
            <span className={shown ? 'g-ok' : 'g-bad'}>
              {shown ? '✓ صحيح' : '✗ الصحيح:'} <b dir="ltr">{item.f}</b>
            </span>
            <button type="button" className="ur2-btn" onClick={next}>
              التالي ←
            </button>
          </>
        )}
      </div>
      <p className="ur2-muted small ur2-center">لا يُحتسب الخطأ في العلامات (é, è, ç) ولا الحروف الكبيرة.</p>
    </div>
  );
}

// 🔤 بعثرة الحروف
function ScrambleGame({ pack, onDone }: GP) {
  const items = useMemo(
    () => shuffle(pack.pairs.map(p => ({ w: stripArticle(p.f), a: p.a })).filter(x => /^[A-Za-zÀ-ÿœŒ’'-]{3,12}$/.test(x.w))).slice(0, 6),
    [pack],
  );
  const [i, setI] = useState(0);
  const [c, setC] = useState(0);
  const item = items[i];
  const letters = useMemo(() => {
    if (!item) return [];
    let s = shuffle(item.w.split('').map((ch, k) => ({ ch, k })));
    if (s.map(x => x.ch).join('') === item.w) s = s.reverse();
    return s;
  }, [item]);
  const [used, setUsed] = useState<number[]>([]);
  const [state, setState] = useState<null | boolean>(null);
  if (!item) return null;
  const typed = used.map(k => letters.find(l => l.k === k)!.ch).join('');
  const check = () => {
    const ok = typed.toLowerCase() === item.w.toLowerCase();
    setState(ok);
    if (ok) setC(x => x + 1);
    speak(item.w, 0.85);
  };
  const next = () => {
    setUsed([]);
    setState(null);
    if (i + 1 >= items.length) onDone({ correct: c, total: items.length });
    else setI(i + 1);
  };
  return (
    <div>
      <p className="ur2-muted">
        {i + 1} / {items.length} — كوّن الكلمة التي تعني: <b>{item.a}</b>
      </p>
      <div className="g-answer" dir="ltr">
        {typed || <span className="ur2-muted">…</span>}
      </div>
      <div className="g-letters" dir="ltr">
        {letters.map(l => (
          <button type="button" key={l.k} disabled={used.includes(l.k) || state !== null} className="g-letter" onClick={() => setUsed(u => [...u, l.k])}>
            {l.ch}
          </button>
        ))}
      </div>
      <div className="ur2-row center">
        {state === null ? (
          <>
            <button type="button" className="ur2-btn ghost sm" onClick={() => setUsed(u => u.slice(0, -1))}>
              ⌫ تراجع
            </button>
            <button type="button" className="ur2-btn red" disabled={typed.length !== item.w.length} onClick={check}>
              تحقّق
            </button>
          </>
        ) : (
          <>
            <span className={state ? 'g-ok' : 'g-bad'}>
              {state ? '✓ ' : '✗ الصحيح: '}
              <b dir="ltr">{item.w}</b>
            </span>
            <button type="button" className="ur2-btn" onClick={next}>
              التالي ←
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// 🧱 باني الجمل
function BuilderGame({ pack, onDone }: GP) {
  const items = useMemo(() => shuffle(pack.sentences).slice(0, 5), [pack]);
  const [i, setI] = useState(0);
  const [c, setC] = useState(0);
  const item = items[i];
  const tokens = useMemo(() => {
    if (!item) return [];
    const t = item.split(/\s+/).map((w, k) => ({ w, k }));
    let s = shuffle(t);
    if (s.map(x => x.k).join() === t.map(x => x.k).join()) s = s.reverse();
    return s;
  }, [item]);
  const [used, setUsed] = useState<number[]>([]);
  const [state, setState] = useState<null | boolean>(null);
  if (!item) return <p className="ur2-muted">لا توجد جمل في هذه الحزمة.</p>;
  const built = used.map(k => tokens.find(t => t.k === k)!.w).join(' ');
  const check = () => {
    const ok = normalizeFr(built) === normalizeFr(item);
    setState(ok);
    if (ok) setC(x => x + 1);
    speak(item, 0.85);
  };
  const next = () => {
    setUsed([]);
    setState(null);
    if (i + 1 >= items.length) onDone({ correct: c, total: items.length });
    else setI(i + 1);
  };
  return (
    <div>
      <p className="ur2-muted">
        {i + 1} / {items.length} — رتّب الكلمات لتكوّن جملة صحيحة
      </p>
      <div className="g-answer sentence" dir="ltr" lang="fr">
        {built || <span className="ur2-muted">…</span>}
      </div>
      <div className="g-letters" dir="ltr">
        {tokens.map(t => (
          <button type="button" key={t.k} disabled={used.includes(t.k) || state !== null} className="g-word" onClick={() => setUsed(u => [...u, t.k])}>
            {t.w}
          </button>
        ))}
      </div>
      <div className="ur2-row center">
        {state === null ? (
          <>
            <button type="button" className="ur2-btn ghost sm" onClick={() => setUsed(u => u.slice(0, -1))}>
              ⌫ تراجع
            </button>
            <button type="button" className="ur2-btn red" disabled={used.length !== tokens.length} onClick={check}>
              تحقّق
            </button>
          </>
        ) : (
          <>
            <span className={state ? 'g-ok' : 'g-bad'}>
              {state ? '✓ ' : '✗ الصحيح: '}
              <b dir="ltr">{item}</b>
            </span>
            <button type="button" className="ur2-btn" onClick={next}>
              التالي ←
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ✅ صحّ أم خطأ
function TfGame({ pack, onDone }: GP) {
  const items = useMemo(() => {
    if (pack.statements.length >= 4) return shuffle(pack.statements).slice(0, 10).map(s => ({ text: s.s, sub: '', ok: s.ok, why: s.why || '' }));
    const pool = [...pack.pairs, ...levelPool(pack.lv)];
    return shuffle(pack.pairs)
      .slice(0, 10)
      .map((p, k) => {
        const truth = k % 2 === 0;
        const wrong = shuffle(pool.filter(x => x.a !== p.a))[0];
        return { text: p.f, sub: truth || !wrong ? p.a : wrong.a, ok: truth || !wrong, why: p.f + ' = ' + p.a };
      });
  }, [pack]);
  const [i, setI] = useState(0);
  const [c, setC] = useState(0);
  const [ans, setAns] = useState<null | boolean>(null);
  const item = items[i];
  if (!item) return null;
  const answer = (v: boolean) => {
    setAns(v);
    if (v === item.ok) setC(x => x + 1);
  };
  const next = () => {
    setAns(null);
    if (i + 1 >= items.length) onDone({ correct: c, total: items.length });
    else setI(i + 1);
  };
  return (
    <div>
      <p className="ur2-muted">
        {i + 1} / {items.length}
      </p>
      <div className="g-prompt small" dir="auto">
        <Mixed text={item.text} />
        {item.sub && <div className="g-sub">= {item.sub}</div>}
      </div>
      {ans === null ? (
        <div className="ur2-row center">
          <button type="button" className="ur2-btn green big" onClick={() => answer(true)}>
            ✓ صحيح
          </button>
          <button type="button" className="ur2-btn red big" onClick={() => answer(false)}>
            ✗ خطأ
          </button>
        </div>
      ) : (
        <div className="ur2-center">
          <p className={ans === item.ok ? 'g-ok' : 'g-bad'}>{ans === item.ok ? '✓ أحسنت' : '✗ ليس كذلك'}</p>
          {item.why && (
            <p className="ur2-muted small">
              <Mixed text={item.why} />
            </p>
          )}
          <button type="button" className="ur2-btn" onClick={next}>
            التالي ←
          </button>
        </div>
      )}
    </div>
  );
}

// ⚖️ مذكّر أم مؤنّث
function GenderGame({ pack, onDone }: GP) {
  const items = useMemo(() => shuffle(pack.nouns).slice(0, 8), [pack]);
  const [i, setI] = useState(0);
  const [c, setC] = useState(0);
  const [ans, setAns] = useState<null | 'm' | 'f'>(null);
  const item = items[i];
  if (!item) return null;
  const answer = (g: 'm' | 'f') => {
    setAns(g);
    if (g === item.g) setC(x => x + 1);
    speak((item.g === 'm' ? 'le ' : 'la ') + item.w, 0.85);
  };
  const next = () => {
    setAns(null);
    if (i + 1 >= items.length) onDone({ correct: c, total: items.length });
    else setI(i + 1);
  };
  return (
    <div>
      <p className="ur2-muted">
        {i + 1} / {items.length} — {item.a}
      </p>
      <div className="g-prompt" dir="ltr" lang="fr">
        ___ {item.w}
      </div>
      {ans === null ? (
        <div className="ur2-row center">
          <button type="button" className="ur2-btn big g-m" onClick={() => answer('m')}>
            🔵 le / un — مذكّر
          </button>
          <button type="button" className="ur2-btn big g-f" onClick={() => answer('f')}>
            🌸 la / une — مؤنّث
          </button>
        </div>
      ) : (
        <div className="ur2-center">
          <p className={ans === item.g ? 'g-ok' : 'g-bad'}>
            {ans === item.g ? '✓ ' : '✗ '}
            <b dir="ltr">{(item.g === 'm' ? 'le ' : 'la ') + item.w}</b>
          </p>
          <button type="button" className="ur2-btn" onClick={next}>
            التالي ←
          </button>
        </div>
      )}
    </div>
  );
}

// 🏆 تحدّي القواعد
function QuizGame({ pack, onDone }: GP) {
  const items = useMemo(() => shuffle(pack.quiz).slice(0, 8).map(q => ({ ...q, order: shuffle(q.o.map((_, k) => k)) })), [pack]);
  const [i, setI] = useState(0);
  const [c, setC] = useState(0);
  const [ans, setAns] = useState<number | null>(null);
  const item = items[i];
  if (!item) return null;
  const next = () => {
    setAns(null);
    if (i + 1 >= items.length) onDone({ correct: c, total: items.length });
    else setI(i + 1);
  };
  return (
    <div>
      <p className="ur2-muted">
        {i + 1} / {items.length}
      </p>
      <div className="g-prompt small" dir="auto">
        <Mixed text={item.q} />
      </div>
      <div className="g-opts">
        {item.order.map(k => (
          <button
            type="button"
            key={k}
            disabled={ans !== null}
            className={'g-opt' + (ans !== null && k === item.a ? ' ok' : '') + (ans === k && k !== item.a ? ' bad' : '')}
            onClick={() => {
              setAns(k);
              if (k === item.a) setC(x => x + 1);
            }}
          >
            <Mixed text={item.o[k]} />
          </button>
        ))}
      </div>
      {ans !== null && (
        <div className="ur2-row center">
          <button type="button" className="ur2-btn" onClick={next}>
            التالي ←
          </button>
        </div>
      )}
    </div>
  );
}
