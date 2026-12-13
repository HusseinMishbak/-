export type MemoryGrade = 'forgot' | 'hard' | 'good' | 'easy';

export type MemoryReviewRec = {
  box: number;
  due: string;
  seen: number;
  correct: number;
  lapses: number;
  lastGrade: MemoryGrade;
  lastAt: number;
};

export const MEMORY_INTERVALS = [0, 1, 3, 7, 14, 30] as const;

export function normalizeMemoryText(value: string): string {
  return String(value || '')
    .normalize('NFC')
    .trim()
    .replace(/[’‘]/g, "'")
    .replace(/[.!?؟،؛,:]+$/g, '')
    .replace(/\s+/g, ' ')
    .toLocaleLowerCase('fr-FR');
}

/** Keep different Arabic meanings of the same French form separate. Use a short deterministic key. */
export function memoryId(french: string, arabic: string): string {
  const fr = normalizeMemoryText(french);
  const ar = String(arabic || '').normalize('NFC').trim().replace(/\s+/g, ' ');
  const source = fr + '\u0000' + ar;
  let hashA = 2166136261;
  let hashB = 5381;
  for (let i = 0; i < source.length; i += 1) {
    const code = source.charCodeAt(i);
    hashA = Math.imul(hashA ^ code, 16777619) >>> 0;
    hashB = (Math.imul(hashB, 33) ^ code) >>> 0;
  }
  return 'memory-v1:' + fr.length.toString(36) + '-' + ar.length.toString(36) + '-' + hashA.toString(36) + '-' + hashB.toString(36);
}

function dateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + d;
}

function addDaysKey(from: Date, days: number): string {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return dateKey(d);
}

export function scheduleMemoryReview(
  previous: MemoryReviewRec | undefined,
  grade: MemoryGrade,
  now = Date.now(),
): MemoryReviewRec {
  const currentBox = Math.max(0, Math.min(5, Number(previous?.box) || 0));
  let box = currentBox;
  let delay = 1;

  if (grade === 'forgot') {
    box = 0;
    delay = 0;
  } else if (grade === 'hard') {
    box = Math.max(0, currentBox - 1);
    delay = Math.max(1, Math.floor(MEMORY_INTERVALS[Math.max(1, box)] / 2));
  } else if (grade === 'good') {
    box = Math.min(5, currentBox + 1);
    delay = MEMORY_INTERVALS[box];
  } else {
    box = Math.min(5, currentBox + 2);
    delay = MEMORY_INTERVALS[box];
  }

  return {
    box,
    due: addDaysKey(new Date(now), delay),
    seen: (previous?.seen || 0) + 1,
    correct: (previous?.correct || 0) + (grade === 'forgot' ? 0 : 1),
    lapses: (previous?.lapses || 0) + (grade === 'forgot' ? 1 : 0),
    lastGrade: grade,
    lastAt: now,
  };
}

export function isMemoryDue(record: MemoryReviewRec | undefined, today: string): boolean {
  return !!record && record.due <= today;
}
