import { useEffect, useMemo, useRef, useState } from 'react';
import { PODCAST, type Episode } from './podcastData';
import { loadStore, playQueue, saveStore, speechSupported, stopSpeech, type QueueItem } from './speech';
import { recordPodcast, useTracker } from './tracker';
import { QuickQuiz, SpeakButton } from './ui';

const STORE = 'ur-podcast-v1';
type Progress = { done: Record<number, number>; last: number };

const LEVELS = ['Pré-A1', 'A1', 'A2', 'B1', 'B2', 'C1'];
const LETTERS = ['a', 'b', 'c', 'd'];
const EPISODE_COUNT = PODCAST.length;

function hn<T>(items: readonly T[], seed: number): T[] {
  const result = [...items];
  let state = seed >>> 0;
  for (let i = result.length - 1; i > 0; i -= 1) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const j = state % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// نبني نص الحلقة كاملاً: مقدمة + سؤال + حوار + الجواب + مراجعة المفردات + خاتمة
export function buildScript(ep: Episode): QueueItem[] {
  const [question, options, answer, explanation] = ep.q;
  const shuffledOptions = hn(options, ep.n);
  const guess = (ep.n * 7) % shuffledOptions.length;
  const optText = shuffledOptions.map((o, i) => LETTERS[i] + ') ' + o).join(', ');
  const lines: QueueItem[] = [
    { speaker: 'J', text: 'Bonjour et bienvenue dans « Trois minutes de français », le podcast de la plateforme Ur. Je suis Julien.' },
    { speaker: 'N', text: 'Et moi, c’est Nour. Aujourd’hui, notre sujet : ' + ep.fr + '.' },
    { speaker: 'J', text: 'Comme toujours, je commence par ma question du jour. ' + question + ' Est-ce : ' + optText + ' ?' },
    { speaker: 'N', text: 'Hmm… Je vais dire : ' + shuffledOptions[guess] + '.' },
    { speaker: 'J', text: 'Très bien, on aura la réponse à la fin de l’épisode !' },
  ];
  ep.b.forEach(line => {
    const sp = line.charAt(0) === 'J' ? 'J' : 'N';
    lines.push({ speaker: sp, text: line.slice(2) });
  });
  lines.push({ speaker: 'J', text: 'Bon, Nour, il est temps de revenir à ma question : ' + question });
  lines.push({ speaker: 'N', text: 'J’avais répondu : ' + shuffledOptions[guess] + '.' });
  lines.push({
    speaker: 'J',
    text: (shuffledOptions[guess] === options[answer] ? 'Et c’était la bonne réponse, bravo ! ' : 'Eh non ! La bonne réponse était : ' + options[answer] + '. ') + explanation,
  });
  lines.push({ speaker: 'N', text: 'Maintenant, récapitulons le vocabulaire de l’épisode.' });
  ep.v.forEach(([word]) => {
    lines.push({ speaker: 'J', text: word });
    const key = word.split(/[ /(]/)[0].toLowerCase();
    const sentence = ep.b.map(l => l.slice(2)).find(l => key.length > 2 && l.toLowerCase().includes(key));
    if (sentence) {
      const pieces = sentence.match(/[^.!?]+[.!?]*/g) || [sentence];
      const short = (pieces.find(s => s.toLowerCase().includes(key)) || sentence).trim();
      lines.push({ speaker: 'N', text: short });
    }
  });
  lines.push({ speaker: 'J', text: 'C’est tout pour aujourd’hui ! N’oubliez pas de faire le quiz pour tester votre compréhension.' });
  lines.push({ speaker: 'N', text: 'Merci de nous avoir écoutés. À bientôt dans « Trois minutes de français » !' });
  return lines;
}

function minutesOf(lines: QueueItem[]): number {
  const words = lines.reduce((s, l) => s + l.text.split(/\s+/).length, 0);
  return Math.max(1, Math.round(words / 140));
}

export default function PodcastHub() {
  const [progress, setProgress] = useState<Progress>(() => loadStore<Progress>(STORE, { done: {}, last: 1 }));
  const [level, setLevel] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [current, setCurrent] = useState<number | null>(() => {
    // فتح حلقة محددة عند القدوم من «مساري»
    try {
      const v = sessionStorage.getItem('ur-open-ep');
      if (v) {
        sessionStorage.removeItem('ur-open-ep');
        return Number(v);
      }
    } catch {
      // ignore
    }
    return null;
  });
  const st = useTracker();
  // دمج النتائج المحفوظة في الحساب (من أجهزة أخرى) مع نتائج هذا الجهاز
  const done: Record<number, number> = { ...progress.done };
  Object.entries(st.podcast).forEach(([k, v]) => {
    done[Number(k)] = Math.max(v, done[Number(k)] || 0);
  });

  useEffect(() => saveStore(STORE, progress), [progress]);
  useEffect(() => () => stopSpeech(), []);

  const list = useMemo(
    () =>
      PODCAST.filter(e => (level === 'all' || e.lv === level) && (e.fr + ' ' + e.ar + ' ' + e.n).toLowerCase().includes(search.trim().toLowerCase())),
    [level, search],
  );

  if (current !== null) {
    const ep = PODCAST.find(e => e.n === current);
    if (ep) {
      return (
        <EpisodeView
          key={ep.n}
          ep={ep}
          score={done[ep.n]}
          onBack={() => setCurrent(null)}
          onGo={n => setCurrent(n)}
          onScore={(s, total) => {
            const pct = Math.round((100 * s) / total);
            recordPodcast(ep.n, pct);
            setProgress(p => ({ ...p, done: { ...p.done, [ep.n]: Math.max(p.done[ep.n] || 0, pct) }, last: ep.n }));
          }}
        />
      );
    }
  }

  const doneCount = Object.keys(done).length;
  return (
    <div className="page ur2" dir="rtl">
      <div className="ur2-hero">
        <div>
          <span className="ur2-kicker">🎧 Podcast · بودكاست</span>
          <h1>ثلاث دقائق من الفرنسية · <bdi lang="fr" dir="ltr">Trois minutes de français</bdi></h1>
          <p>
            {EPISODE_COUNT} حلقة من Pré-A1 إلى C1 مع نور وجوليان. في كل حلقة: سؤال في البداية تُكشف إجابته في النهاية، وحوار طبيعي، و6 مفردات جديدة، ونص يمكنك
            إظهاره أو إخفاؤه، واختبار قصير في الختام.
          </p>
          <div className="ur2-row">
            <button type="button" className="ur2-btn white" onClick={() => setCurrent(progress.last || 1)}>
              ▶ {doneCount ? 'تابع من الحلقة ' + (progress.last || 1) : 'ابدأ الحلقة الأولى'}
            </button>
            <span className="ur2-pill">✅ {doneCount} / {EPISODE_COUNT}</span>
          </div>
        </div>
      </div>
      <div className="ur2-toolbar">
        {['all', ...LEVELS].map(l => (
          <button type="button" key={l} className={'ur2-chip' + (level === l ? ' on' : '')} onClick={() => setLevel(l)}>
            {l === 'all' ? 'الكل' : l}
          </button>
        ))}
        <input className="ur2-input" placeholder="ابحث عن حلقة… / Rechercher" value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div className="ur2-grid">
        {list.map(e => {
          const s = done[e.n];
          return (
            <button type="button" key={e.n} className="ur2-ep" onClick={() => setCurrent(e.n)}>
              <span className="ur2-ep-n">{e.n}</span>
              <span className="ur2-ep-t">
                <b dir="ltr" lang="fr">
                  {e.fr}
                </b>
                <small>{e.ar}</small>
              </span>
              <span className={'ur2-lv lv-' + e.lv}>{e.lv}</span>
              {s !== undefined && <span className="ur2-done">✓ {s}%</span>}
            </button>
          );
        })}
        {!list.length && <p className="ur2-muted">لا توجد حلقات مطابقة.</p>}
      </div>
    </div>
  );
}

function EpisodeView({
  ep,
  score,
  onBack,
  onGo,
  onScore,
}: {
  ep: Episode;
  score?: number;
  onBack: () => void;
  onGo: (n: number) => void;
  onScore: (s: number, total: number) => void;
}) {
  const script = useMemo(() => buildScript(ep), [ep]);
  const [playing, setPlaying] = useState(false);
  const [line, setLine] = useState(-1);
  const [rate, setRate] = useState(0.9);
  const [showText, setShowText] = useState(false);
  const [showTranslations, setShowTranslations] = useState(true);
  const [showVocab, setShowVocab] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);
  const useFile = Boolean(ep.audio) && !audioFailed;
  const stopRef = useRef<() => void>(() => undefined);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => () => stopRef.current(), []);
  useEffect(() => {
    if (showText && line >= 0) lineRefs.current[line]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [line, showText]);

  const start = (from: number) => {
    stopRef.current();
    if (!speechSupported()) return;
    setPlaying(true);
    stopRef.current = playQueue(script, from, rate, i => setLine(i), () => {
      setPlaying(false);
      setLine(-1);
      setRevealed(true);
    });
  };
  const pause = () => {
    stopRef.current();
    setPlaying(false);
  };

  const pct = line < 0 ? 0 : Math.round((100 * (line + 1)) / script.length);
  const [question, options, answer, explanation] = ep.q;
  const displayOptions = useMemo(
    () => hn(options.map((text, index) => ({ text, index })), ep.n),
    [options, ep.n]
  );
  const displayAnswer = displayOptions.findIndex(item => item.index === answer);

  return (
    <div className="page ur2" dir="rtl">
      <button type="button" className="ur2-btn ghost sm" onClick={() => { pause(); onBack(); }}>
        → كل الحلقات
      </button>
      <div className="ur2-hero ep">
        <span className="ur2-kicker">
          Épisode {ep.n} · <span className={'ur2-lv lv-' + ep.lv}>{ep.lv}</span> · ~{useFile && ep.dur ? Math.max(1, Math.round(ep.dur / 60)) : minutesOf(script)} min
        </span>
        <h1 dir="ltr" lang="fr">
          {ep.fr}
        </h1>
        <p>{ep.ar}</p>
      </div>

      <div className="ur2-card ur2-question">
        <span className="ur2-kicker">❓ سؤال الحلقة · La question</span>
        <p dir="ltr" lang="fr" className="ur2-big">
          {question}
        </p>
        <ol type="a" dir="ltr" lang="fr">
          {displayOptions.map((item, i) => (
            <li key={item.index} className={revealed && i === displayAnswer ? 'ur2-answer' : ''}>
              {item.text}
            </li>
          ))}
        </ol>
        {revealed ? (
          <p dir="ltr" lang="fr" className="ur2-okbox">
            ✅ {displayOptions[displayAnswer]?.text} — {explanation}
          </p>
        ) : (
          <p className="ur2-muted">فكّر في الإجابة، وستسمعها في نهاية الحلقة.</p>
        )}
      </div>

      {useFile && ep.audio && (
        <FilePlayer ep={ep} src={ep.audio} onFail={() => setAudioFailed(true)} onEnded={() => setRevealed(true)} />
      )}

      {!useFile && (
      <div className="ur2-card ur2-player">
        <div className="ur2-row">
          {!playing ? (
            <button type="button" className="ur2-btn red big" onClick={() => start(line >= 0 ? line : 0)}>
              ▶ {line > 0 ? 'متابعة' : 'استمع إلى الحلقة'}
            </button>
          ) : (
            <button type="button" className="ur2-btn red big" onClick={pause}>
              ⏸ إيقاف مؤقت
            </button>
          )}
          <button type="button" className="ur2-btn ghost" onClick={() => { setLine(-1); start(0); }}>
            ⏮ من البداية
          </button>
          <label className="ur2-muted">
            السرعة{' '}
            <select value={rate} onChange={e => setRate(Number(e.target.value))} className="ur2-input sm">
              <option value={0.7}>0.7×</option>
              <option value={0.8}>0.8×</option>
              <option value={0.9}>0.9×</option>
              <option value={1}>1×</option>
              <option value={1.15}>1.15×</option>
            </select>
          </label>
        </div>
        <div className="ur2-bar">
          <i style={{ width: pct + '%' }} />
        </div>
        {!speechSupported() && <p className="ur2-muted">الصوت غير مدعوم في هذا المتصفح؛ جرّب Chrome أو Safari أو Edge.</p>}
        {playing && line >= 0 && !showText && (
          <p className="ur2-now">
            {script[line].speaker === 'J' ? '🎙️ Julien' : '🎙️ Nour'}
          </p>
        )}
        <div className="ur2-row">
          <button type="button" className={'ur2-chip' + (showText ? ' on' : '')} onClick={() => setShowText(s => !s)}>
            📄 {showText ? 'إخفاء النص' : 'إظهار النص'}
          </button>
          <button type="button" className={'ur2-chip' + (showVocab ? ' on' : '')} onClick={() => setShowVocab(s => !s)}>
            🗂️ {showVocab ? 'إخفاء المفردات' : 'المفردات الجديدة'}
          </button>
        </div>
        <p className="ur2-muted small">نصيحة: استمع أولاً دون النص، ثم استمع مرة ثانية مع النص، ثم كرّر الجمل بصوت عالٍ.</p>
      </div>
      )}

      {showVocab && (
        <div className="ur2-card">
          <h2>🗂️ Vocabulaire · مفردات الحلقة</h2>
          <div className="ur2-vgrid">
            {ep.v.map(([fr, ar]) => (
              <div className="ur2-voc" key={fr}>
                <SpeakButton text={fr} />
                <div>
                  <b dir="ltr" lang="fr">
                    {fr}
                  </b>
                  <small>{ar}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!useFile && showText && (
        <div className="ur2-card">
          <h2>📄 Transcription · نص الحلقة</h2>
          <p className="ur2-muted small">اضغط أي سطر للاستماع منه.</p>
          {ep.tr?.length ? (
            <div className="ur2-row">
              <button
                type="button"
                className={'ur2-chip' + (showTranslations ? ' on' : '')}
                onClick={() => setShowTranslations(s => !s)}
              >
                {showTranslations ? 'إخفاء الترجمة' : 'إظهار الترجمة'}
              </button>
            </div>
          ) : null}
          <div className="ur2-transcript" dir="ltr" lang="fr">
            {script.map((l, i) => {
              const translationIndex = i - 5;
              const translation = translationIndex >= 0 && translationIndex < ep.b.length
                ? ep.tr?.[translationIndex]
                : undefined;
              return (
                <div
                  key={i}
                  ref={el => {
                    lineRefs.current[i] = el;
                  }}
                  className={'ur2-line' + (i === line ? ' now' : '') + (l.speaker === 'N' ? ' nour' : '')}
                  onClick={() => start(i)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => {
                    if (e.key === 'Enter') start(i);
                  }}
                >
                  <b>{l.speaker === 'J' ? 'Julien' : 'Nour'} :</b> {l.text}
                  {translation && showTranslations && (
                    <small
                      className="ur2-muted"
                      dir="rtl"
                      style={{ display: 'block', textAlign: 'right', paddingTop: 4 }}
                    >
                      {translation}
                    </small>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="ur2-card">
        <h2>✍️ Quiz · اختبار نهاية الحلقة</h2>
        {score !== undefined && <p className="ur2-muted">أفضل نتيجة سابقة: {score}%</p>}
        <div dir="ltr" lang="fr">
          <QuickQuiz items={ep.k.map(([q, o, a]) => ({ q, o, a }))} onFinish={onScore} />
        </div>
      </div>

      <div className="ur2-row between">
        {ep.n > 1 ? (
          <button type="button" className="ur2-btn ghost" onClick={() => { pause(); onGo(ep.n - 1); }}>
            → الحلقة {ep.n - 1}
          </button>
        ) : (
          <span />
        )}
        {ep.n < EPISODE_COUNT && (
          <button type="button" className="ur2-btn" onClick={() => { pause(); onGo(ep.n + 1); }}>
            الحلقة {ep.n + 1} ←
          </button>
        )}
      </div>
    </div>
  );
}
// تشغيل ملف صوتي ثابت (حلقات 101 فما بعد) مع إبراز السطر الحالي وترجمته.
// إذا تعذّر تحميل الملف نعود إلى القراءة الآلية عبر onFail.
function FilePlayer({ ep, src, onFail, onEnded }: { ep: Episode; src: string; onFail: () => void; onEnded: () => void }) {
  const [line, setLine] = useState(-1);
  const [showTr, setShowTr] = useState(true);
  const [showVocab, setShowVocab] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cues = ep.cues || [];
  const seek = (i: number) => {
    const cue = cues.find(c => c[1] === i);
    const a = audioRef.current;
    if (!cue || !a) return;
    a.currentTime = cue[0];
    void a.play();
  };
  return (
    <>
      <div className="ur2-card ur2-player">
        <audio
          ref={audioRef}
          controls
          preload="metadata"
          src={src}
          style={{ width: '100%' }}
          onError={onFail}
          onEnded={onEnded}
          onTimeUpdate={e => {
            const t = e.currentTarget.currentTime + 0.05;
            let c = -1;
            for (const [start, idx] of cues) if (start <= t) c = idx;
            setLine(c);
          }}
        />
        <div className="ur2-row">
          <button type="button" className={'ur2-chip' + (showTr ? ' on' : '')} onClick={() => setShowTr(v => !v)}>
            🌐 {showTr ? 'إخفاء الترجمة' : 'إظهار الترجمة'}
          </button>
          <button type="button" className={'ur2-chip' + (showVocab ? ' on' : '')} onClick={() => setShowVocab(v => !v)}>
            🗂️ {showVocab ? 'إخفاء المفردات' : 'المفردات الجديدة'}
          </button>
        </div>
      </div>
      {showVocab && (
        <div className="ur2-card">
          <h2>🗂️ Vocabulaire · مفردات الحلقة</h2>
          <div className="ur2-vgrid">
            {ep.v.map(([fr, ar]) => (
              <div className="ur2-voc" key={fr}>
                <SpeakButton text={fr} />
                <div>
                  <b dir="ltr" lang="fr">{fr}</b>
                  <small>{ar}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="ur2-card">
        <h2>📄 Transcription · نص الحلقة</h2>
        <p className="ur2-muted small">اضغط أي سطر لتسمعه.</p>
        <div className="ur2-transcript" dir="ltr" lang="fr">
          {ep.b.map((l, i) => (
            <div
              key={i}
              className={'ur2-line' + (i === line ? ' now' : '') + (l.charAt(0) === 'N' ? ' nour' : '')}
              onClick={() => seek(i)}
              role="button"
              tabIndex={0}
              onKeyDown={e => {
                if (e.key === 'Enter') seek(i);
              }}
            >
              <b>{l.charAt(0) === 'J' ? 'Julien' : 'Nour'} :</b> {l.slice(2)}
              {showTr && ep.tr?.[i] && (
                <small dir="rtl" lang="ar" style={{ display: 'block', textAlign: 'right' }}>
                  {ep.tr[i]}
                </small>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
