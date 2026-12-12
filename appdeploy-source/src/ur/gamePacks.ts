// حزم الألعاب: تُبنى تلقائياً من محتوى الدروس الموسّعة وحلقات البودكاست
import { LESSONS_PLUS, LESSON_ERRORS } from './lessonData';
import { PODCAST } from './podcastData';

export type Pair = { f: string; a: string };
export type MCQ = { q: string; o: string[]; a: number };
export type GameId = 'match' | 'speed' | 'listen' | 'dictation' | 'scramble' | 'builder' | 'tf' | 'gender' | 'quiz';
export type Pack = {
  id: string;
  lv: string;
  kind: 'voc' | 'sent' | 'gram' | 'pod';
  title: string;
  sub: string;
  pairs: Pair[];
  sentences: string[];
  quiz: MCQ[];
  statements: { s: string; ok: boolean; why?: string }[];
  nouns: { w: string; g: 'm' | 'f'; a: string }[];
  games: GameId[];
};

export const LEVELS = ['Pré-A1', 'A1', 'A2', 'B1', 'B2', 'C1'];

export const GAME_INFO: Record<GameId, { name: string; icon: string; desc: string }> = {
  match: { name: 'المطابقة', icon: '🧩', desc: 'صِل الكلمة بمعناها بأقل عدد من الأخطاء' },
  speed: { name: 'السباق السريع', icon: '⚡', desc: '60 ثانية: أجب بسرعة، والإجابات المتتالية تضاعف النقاط' },
  listen: { name: 'اسمع واختر', icon: '🎧', desc: 'تسمع الكلمة دون أن تراها، فاختر معناها' },
  dictation: { name: 'الإملاء', icon: '✍️', desc: 'اسمع واكتب الكلمة بالفرنسية' },
  scramble: { name: 'بعثرة الحروف', icon: '🔤', desc: 'رتّب الحروف لتكوّن الكلمة الفرنسية' },
  builder: { name: 'باني الجمل', icon: '🧱', desc: 'رتّب الكلمات لتكوّن جملة صحيحة' },
  tf: { name: 'صحّ أم خطأ', icon: '✅', desc: 'احكم بسرعة: هل العبارة صحيحة؟' },
  gender: { name: 'مذكّر أم مؤنّث', icon: '⚖️', desc: 'le أم la؟ اختر جنس الاسم' },
  quiz: { name: 'تحدّي القواعد', icon: '🏆', desc: 'أسئلة قواعد ومعنى مع شرح بعد كل إجابة' },
};

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean);
const cleanSentence = (s: string) => s.replace(/^[—–-]\s*/, '').trim();

function nounOf(f: string, a: string): { w: string; g: 'm' | 'f'; a: string } | null {
  const m = f.match(/^(le|la|un|une)\s+([^/,…(]+)$/i);
  if (!m) return null;
  const art = m[1].toLowerCase();
  const w = m[2].trim();
  if (w.split(' ').length > 3) return null;
  return { w, g: art === 'le' || art === 'un' ? 'm' : 'f', a };
}

function buildPacks(): Pack[] {
  const out: Pack[] = [];
  LESSONS_PLUS.forEach(l => {
    const voc = l.voc.map(([f, a]) => ({ f, a }));
    const nouns = voc.map(p => nounOf(p.f, p.a)).filter((x): x is NonNullable<typeof x> => !!x);
    const vocGames: GameId[] = ['match', 'speed', 'listen', 'dictation'];
    if (voc.filter(p => /^[A-Za-zÀ-ÿœŒ’'-]{3,12}$/.test(p.f.replace(/^(le|la|les|un|une|l’|l')\s*/i, ''))).length >= 4) vocGames.push('scramble');
    if (nouns.length >= 4) vocGames.push('gender');
    out.push({ id: l.id + '-voc', lv: l.lv, kind: 'voc', title: l.ar, sub: 'المفردات · ' + l.fr, pairs: voc, sentences: [], quiz: [], statements: [], nouns, games: vocGames });

    const sentPairs = [...l.ex.map(([f, a]) => ({ f: cleanSentence(f), a })), ...voc.filter(p => words(p.f).length >= 3)];
    const sentences = [...l.ex.map(([f]) => cleanSentence(f)), ...l.sp].filter(s => words(s).length >= 3 && words(s).length <= 12);
    const sentGames: GameId[] = ['builder', 'listen', 'tf'];
    if (sentPairs.length >= 4) sentGames.push('match');
    out.push({ id: l.id + '-sent', lv: l.lv, kind: 'sent', title: l.ar, sub: 'الجمل والتعبيرات', pairs: sentPairs, sentences: Array.from(new Set(sentences)), quiz: [], statements: [], nouns: [], games: sentGames });

    const errs = LESSON_ERRORS[l.id] || [];
    const quiz: MCQ[] = [
      ...l.q.map(([q, o, a]) => ({ q, o, a })),
      ...errs.map(([wrong, right]) => ({ q: 'أي العبارتين صحيحة؟', o: [right, wrong], a: 0 })),
    ];
    const statements = [
      ...errs.flatMap(([wrong, right, why]) => [
        { s: wrong, ok: false, why: 'الصحيح: ' + right + ' — ' + why },
        { s: right, ok: true, why },
      ]),
      ...l.g.p.slice(0, 2).map(p => ({ s: p, ok: true })),
    ];
    out.push({ id: l.id + '-gram', lv: l.lv, kind: 'gram', title: l.ar, sub: 'القاعدة: ' + l.g.t, pairs: [], sentences: l.sp.filter(s => words(s).length >= 3 && words(s).length <= 12), quiz, statements, nouns: [], games: ['quiz', 'tf', 'builder'] });
  });

  PODCAST.forEach(e => {
    const pairs = e.v.map(([f, a]) => ({ f, a }));
    const lines = e.b.map(x => x.slice(2).trim()).flatMap(x => x.match(/[^.!?]+[.!?]+/g) || [x]).map(s => s.trim());
    const sentences = lines.filter(s => words(s).length >= 4 && words(s).length <= 10).slice(0, 6);
    const [q, o, a] = e.q;
    const quiz: MCQ[] = [{ q, o, a }, ...e.k.map(([kq, ko, ka]) => ({ q: kq, o: ko, a: ka }))];
    const games: GameId[] = ['match', 'listen', 'quiz', 'dictation'];
    if (sentences.length >= 3) games.push('builder');
    out.push({ id: 'pod-' + e.n, lv: e.lv, kind: 'pod', title: 'حلقة ' + e.n + ' · ' + e.ar, sub: e.fr, pairs, sentences, quiz, statements: [], nouns: [], games });
  });
  return out;
}

export const PACKS: Pack[] = buildPacks();

export function packsOf(lv: string): Pack[] {
  return PACKS.filter(p => p.lv === lv);
}

// أزواج المستوى كله: تُستعمل لصنع خيارات خاطئة مقنعة
const POOLS: Record<string, Pair[]> = {};
export function levelPool(lv: string): Pair[] {
  if (!POOLS[lv]) POOLS[lv] = PACKS.filter(p => p.lv === lv).flatMap(p => p.pairs);
  return POOLS[lv];
}
