import { useMemo, useState } from 'react';
import { Brain, BookOpen, Check, Image, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { LESSONS_PLUS } from './lessonData';
import { PODCAST } from './podcastData';
import { VOCABULARY_LIBRARY } from '../vocabularyLibrary';
import { recordMemoryReview, today, useTracker } from './tracker';
import { memoryId, normalizeMemoryText, type MemoryGrade } from './memoryEngine';
import { speak } from './speech';
import MemoryScenes, { MEMORY_SCENES, type MemorySceneWord } from './MemoryScenes';
import './memory-studio.css';
import './memory-scenes.css';

type MemoryCard = {
  id: string;
  fr: string;
  ar: string;
  level: string;
  emoji: string;
  categoryEmoji: string;
  category: string;
  context: string;
  exampleFr?: string;
  exampleAr?: string;
  sources: string[];
};

const LEVELS = ['Pré-A1', 'A1', 'A2', 'B1', 'B2', 'C1'];

function buildMemoryCards(extraVocab: Record<string, { ar: string; level: string; sources: string[] }> = {}): MemoryCard[] {
  const map = new Map<string, MemoryCard>();
  const add = (entry: Omit<MemoryCard, 'id' | 'sources'> & { source: string }) => {
    const fr = entry.fr.trim();
    const ar = entry.ar.trim();
    if (!fr || !ar) return;
    const id = memoryId(fr, ar);
    const previous = map.get(id);
    if (!previous) {
      map.set(id, { ...entry, id, sources: [entry.source] });
      return;
    }
    map.set(id, {
      ...previous,
      emoji: previous.emoji === '📘' || previous.emoji === '🎧' ? entry.emoji : previous.emoji,
      exampleFr: previous.exampleFr || entry.exampleFr,
      exampleAr: previous.exampleAr || entry.exampleAr,
      sources: Array.from(new Set([...previous.sources, entry.source])),
    });
  };

  VOCABULARY_LIBRARY.forEach(category => category.words.forEach(word => add({
    fr: word.fr, ar: word.ar, level: category.level, emoji: word.emoji,
    categoryEmoji: category.emoji, category: category.title, context: category.purpose,
    exampleFr: word.example, exampleAr: word.meaning, source: 'مكتبة المفردات',
  })));

  LESSONS_PLUS.forEach(lesson => lesson.voc.forEach(([fr, ar]) => add({
    fr, ar, level: lesson.lv, emoji: '📘', categoryEmoji: '📚',
    category: lesson.title, context: 'مفردة من درس ضمن مسارك التعليمي.', source: 'الدروس',
  })));

  PODCAST.forEach(episode => episode.v.forEach(([fr, ar]) => add({
    fr, ar, level: episode.lv, emoji: '🎧', categoryEmoji: '🎙️',
    category: 'البودكاست · الحلقة ' + episode.n, context: 'استمع إلى المفردة ضمن سياق الحلقة.',
    source: 'البودكاست',
  })));

  Object.values(MEMORY_SCENES).forEach(scene => scene.items.forEach(item => add({
    fr: item.fr, ar: item.ar, level: item.level, emoji: item.emoji,
    categoryEmoji: '📍', category: item.category, context: item.context,
    exampleFr: item.exampleFr, exampleAr: item.exampleAr, source: 'مشاهد الحياة اليومية',
  }))));

  Object.entries(extraVocab).forEach(([fr, entry]) => add({
    fr, ar: entry.ar, level: entry.level || 'A1', emoji: '✍️', categoryEmoji: '⭐',
    category: 'مفرداتي الخاصة', context: 'مفردة أضافها المتعلم بنفسه.', source: 'مفرداتي',
  }));

  return Array.from(map.values());
}

function levelRank(level: string): number {
  const rank = LEVELS.indexOf(level);
  return rank < 0 ? 1 : rank;
}

function makeSession(
  cards: MemoryCard[],
  memory: Record<string, { box: number; due: string; lapses: number }> | undefined,
  filter: string,
  currentLevel: string,
  day: string,
): string[] {
  const learnerRank = levelRank(currentLevel);
  const filtered = cards.filter(card => filter === 'all'
    || (filter === 'mine' ? levelRank(card.level) <= learnerRank : card.level === filter));

  const due = filtered
    .filter(card => {
      const record = memory?.[card.id];
      return !!record && record.due <= day;
    })
    .sort((a, b) => {
      const left = memory?.[a.id];
      const right = memory?.[b.id];
      return (left?.due || '').localeCompare(right?.due || '')
        || (right?.lapses || 0) - (left?.lapses || 0);
    })
    .slice(0, 20);

  const newWords = filtered.filter(card => !memory?.[card.id]);
  const freshLimit = Math.min(8, Math.max(0, 20 - due.length));
  return [...due, ...newWords.slice(0, freshLimit)].map(card => card.id);
}

const GRADE_OPTIONS: { grade: MemoryGrade; title: string; detail: string; icon: string }[] = [
  { grade: 'forgot', title: 'نسيتها', detail: 'إعادة قريبة', icon: '↺' },
  { grade: 'hard', title: 'صعبة', detail: 'فاصل قصير', icon: '◔' },
  { grade: 'good', title: 'تذكرتها', detail: 'الفاصل التالي', icon: '✓' },
  { grade: 'easy', title: 'سهلة', detail: 'فاصل أطول', icon: '✦' },
];

export default function MemoryStudio() {
  const st = useTracker();
  const cards = useMemo(() => buildMemoryCards(st.extraVocab || {}), [st.extraVocab]);
  const [levelFilter, setLevelFilter] = useState('mine');
  const [mode, setMode] = useState<'meaning' | 'visual' | 'scenes'>('meaning');
  const [sessionIds, setSessionIds] = useState<string[]>([]);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [answer, setAnswer] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [answerChecked, setAnswerChecked] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);

  const byId = useMemo(() => new Map<string, MemoryCard>(cards.map(card => [card.id, card] as const)), [cards]);
  const currentLevel = st.level || 'A1';
  const reviewState = st.memory || {};
  const day = today();
  const activeId = sessionIds.find(id => !completedIds.includes(id));
  const card = activeId ? byId.get(activeId) : undefined;
  const dueCount = cards.filter(item => {
    const record = reviewState[item.id];
    return !!record && record.due <= day;
  }).length;
  const learnedCount = Object.keys(reviewState).filter(id => !!byId.get(id)).length;
  const masteredCount = Object.values(reviewState).filter(record => record.box >= 5).length;
  const progress = sessionIds.length ? Math.round((completedIds.length / sessionIds.length) * 100) : 0;
  const answerMatches = !!card && normalizeMemoryText(answer) === normalizeMemoryText(card.fr);

  const startSession = (filter = levelFilter) => {
    const ids = makeSession(cards, reviewState, filter, currentLevel, day);
    setLevelFilter(filter);
    setSessionIds(ids);
    setCompletedIds([]);
    setAnswer('');
    setRevealed(false);
    setAnswerChecked(false);
    setSessionStarted(true);
  };

  const startSceneRecall = (item: MemorySceneWord) => {
    const id = memoryId(item.fr, item.ar);
    setLevelFilter(item.level);
    setMode('meaning');
    setSessionIds([id]);
    setCompletedIds([]);
    setAnswer('');
    setRevealed(false);
    setAnswerChecked(false);
    setSessionStarted(true);
  };

  const reveal = () => {
    setRevealed(true);
    setAnswerChecked(!!answer.trim());
  };

  const grade = (value: MemoryGrade) => {
    if (!card) return;
    recordMemoryReview(card.id, value);
    setCompletedIds(current => [...current, card.id]);
    setAnswer('');
    setRevealed(false);
    setAnswerChecked(false);
  };

  const sessionFinished = sessionStarted && sessionIds.length > 0 && !card;

  return (
    <main className="page memory-studio" dir="rtl">
      <header className="memory-header">
        <div>
          <span className="section-kicker">UR MEMORY STUDIO · ACTIVE RECALL</span>
          <h1><Brain size={27} /> مختبر الذاكرة</h1>
          <p>لا نكتفي بعرض الكلمة؛ استدعِها من معناها أو من إشارتها البصرية، ثم قيّم صعوبة تذكّرها.</p>
        </div>
        <span className="memory-level-pill">{currentLevel}</span>
      </header>

      <section className="memory-stats" aria-label="إحصاءات المفردات">
        <article><span>المفردات المتصلة</span><strong>{cards.length}</strong></article>
        <article><span>مراجعة مستحقة</span><strong>{dueCount}</strong></article>
        <article><span>بدأت تذكرها</span><strong>{learnedCount}</strong></article>
        <article><span>إتقان طويل الأمد</span><strong>{masteredCount}</strong></article>
      </section>

      <section className="memory-controls">
        <div className="memory-filter-group" aria-label="اختيار المستوى">
          {['mine', 'all', ...LEVELS].map(level => (
            <button type="button" key={level} className={levelFilter === level ? 'active' : ''}
              onClick={() => startSession(level)}>
              {level === 'mine' ? 'حتى مستواي' : level === 'all' ? 'كل المستويات' : level}
            </button>
          ))}
        </div>
        <div className="memory-filter-group" aria-label="طريقة الاستدعاء">
          <button type="button" className={mode === 'meaning' ? 'active' : ''} onClick={() => setMode('meaning')}>
            <BookOpen size={15} /> المعنى
          </button>
          <button type="button" className={mode === 'visual' ? 'active' : ''} onClick={() => setMode('visual')}>
            <Image size={15} /> التلميح البصري
          </button>
          <button type="button" className={mode === 'scenes' ? 'active' : ''} onClick={() => setMode('scenes')}>
            <span aria-hidden="true">🏠</span> مشاهد الحياة
          </button>
        </div>
      </section>

      {mode === 'scenes' ? (
        <MemoryScenes onPractice={startSceneRecall} onSpeak={text => speak(text, 0.82)} />
      ) : !sessionStarted ? (
        <section className="memory-start-card">
          <div className="memory-start-icon"><Brain size={35} /></div>
          <h2>جلسة قصيرة تبني ذاكرة طويلة الأمد</h2>
          <p>تبدأ بالمفردات المستحقة، ثم تضيف حتى ثماني مفردات جديدة في الجلسة. اختر طريقة الاستدعاء واضغط ابدأ.</p>
          <button type="button" className="memory-primary" onClick={() => startSession()}>
            ابدأ جلسة الذاكرة <Sparkles size={17} />
          </button>
        </section>
      ) : sessionFinished || sessionIds.length === 0 ? (
        <section className="memory-start-card">
          <div className="memory-start-icon"><Check size={35} /></div>
          <h2>{sessionIds.length ? 'أكملت جلسة اليوم!' : 'لا توجد بطاقات جاهزة في هذا المسار'}</h2>
          <p>{sessionIds.length ? ('راجعت ' + completedIds.length + ' مفردة. عد غداً أو ابدأ جولة تدريبية جديدة.') : 'يمكنك تغيير المستوى أو العودة بعد استحقاق المراجعات التالية.'}</p>
          <button type="button" className="memory-primary" onClick={() => startSession()}>
            <RotateCcw size={17} /> جلسة جديدة
          </button>
        </section>
      ) : card ? (
        <section className="memory-workspace" aria-live="polite">
          <div className="memory-session-bar">
            <span>البطاقة {completedIds.length + 1} / {sessionIds.length}</span>
            <span>{progress}% من الجلسة</span>
          </div>
          <div className="memory-progress"><i style={{ width: progress + '%' }} /></div>

          <article className="memory-card">
            <div className="memory-card-meta">
              <span>{card.categoryEmoji} {card.category}</span>
              <span>{card.level}</span>
            </div>

            {mode === 'meaning' ? (
              <div className="memory-prompt">
                <span>استدعِ المقابل الفرنسي</span>
                <h2>{card.ar}</h2>
              </div>
            ) : (
              <div className="memory-visual-prompt">
                <span>تلميح بصري أولي · الرمز والسياق</span>
                <strong aria-hidden="true">{card.emoji}</strong>
                <h2>{card.category}</h2>
                <p>{card.context}</p>
              </div>
            )}

            <label className="memory-answer-label" htmlFor="ur-memory-answer">اكتب المفردة بالفرنسية دون النظر إلى الحل</label>
            <div className="memory-answer-row">
              <input id="ur-memory-answer" dir="ltr" lang="fr" autoComplete="off" value={answer}
                onChange={event => { setAnswer(event.target.value); setAnswerChecked(false); }}
                onKeyDown={event => { if (event.key === 'Enter' && answer.trim()) reveal(); }}
                placeholder="Écris le mot en français…" />
              <button type="button" onClick={reveal} disabled={!answer.trim()}>تحقق</button>
            </div>
            {!revealed && <button type="button" className="memory-reveal-link" onClick={() => reveal()}>
              أظهر الإجابة ثم قيّم تذكّرك
            </button>}

            {revealed && (
              <div className="memory-answer-reveal">
                {answerChecked && (
                  <strong className={answerMatches ? 'correct' : 'incorrect'}>
                    {answerMatches ? '✓ إجابة مطابقة' : 'راجع الحل النموذجي'}
                  </strong>
                )}
                <div className="memory-answer-fr" lang="fr" dir="ltr">{card.fr}</div>
                <div className="memory-answer-ar">{card.ar}</div>
                {card.exampleFr && <div className="memory-example">
                  <p lang="fr" dir="ltr">{card.exampleFr}</p>
                  {card.exampleAr && <small>{card.exampleAr}</small>}
                </div>}
                <button type="button" className="memory-audio-button" onClick={() => speak(card.fr, 0.82)}>
                  <Volume2 size={16} /> استمع إلى اللفظ
                </button>
                <div className="memory-grade-heading">كيف كان استدعاؤك للكلمة؟</div>
                <div className="memory-grade-grid">
                  {GRADE_OPTIONS.map(option => (
                    <button type="button" key={option.grade} className={'grade-' + option.grade}
                      onClick={() => grade(option.grade)}>
                      <strong>{option.icon} {option.title}</strong>
                      <small>{option.detail}</small>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </article>
          <p className="memory-footnote">التلميح الرمزي وسيلة مساعدة، ويمكنك استخدام مشاهد الحياة اليومية لاكتساب الكلمة في سياق مكاني.</p>
        </section>
      ) : null}
    </main>
  );
}
