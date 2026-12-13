// أدوات الصوت: نطق فرنسي بصوتين، وتعرّف على الكلام لتقييم النطق

export type Speaker = 'J' | 'N' | 'X';

import { frenchVoiceList, getVoicePref, installVoiceGuard, preferredFrench } from './voiceGuard';

installVoiceGuard();

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

export function frenchVoices(): SpeechSynthesisVoice[] {
  return frenchVoiceList();
}

// جوليان = الصوت الرئيسي، نور = الصوت الثاني (يختارهما الدارس من نافذة الصوت)
export function voiceFor(speaker: Speaker): { voice: SpeechSynthesisVoice | null; pitch: number } {
  const main = preferredFrench('main');
  const second = preferredFrench('second');
  const distinct = Boolean(main && second && main !== second);
  if (!main) return { voice: null, pitch: speaker === 'N' ? 1.15 : speaker === 'J' ? 0.9 : 1 };
  if (speaker === 'N') return { voice: second || main, pitch: distinct ? 1 : 1.2 };
  if (speaker === 'J') return { voice: main, pitch: distinct ? 1 : 0.88 };
  return { voice: main, pitch: 1 };
}

export function stopSpeech(): void {
  if (speechSupported()) window.speechSynthesis.cancel();
}

export function speak(text: string, rate = 0.9, speaker: Speaker = 'X', onEnd?: () => void): void {
  if (!speechSupported()) {
    onEnd?.();
    return;
  }
  const engine = window.speechSynthesis;
  engine.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const { voice, pitch } = voiceFor(speaker);
  u.lang = 'fr-FR';
  if (voice) u.voice = voice;
  u.pitch = pitch;
  u.rate = Math.max(0.5, Math.min(1.5, rate * ((getVoicePref().rate || 0.9) / 0.9)));
  (u as unknown as { __urKeep?: boolean }).__urKeep = true;
  u.onend = () => onEnd?.();
  u.onerror = () => onEnd?.();
  engine.resume();
  engine.speak(u);
}

export type QueueItem = { text: string; speaker: Speaker };

// تشغيل سلسلة جمل بالتتابع؛ تُرجع دالة للإيقاف
export function playQueue(
  items: QueueItem[],
  start: number,
  rate: number,
  onLine: (index: number) => void,
  onDone: () => void,
): () => void {
  let cancelled = false;
  let i = start;
  const next = () => {
    if (cancelled) return;
    if (i >= items.length) {
      onDone();
      return;
    }
    const item = items[i];
    onLine(i);
    i += 1;
    speak(item.text, rate, item.speaker, () => {
      if (!cancelled) window.setTimeout(next, 250);
    });
  };
  next();
  return () => {
    cancelled = true;
    stopSpeech();
  };
}

// ---------- التعرّف على الكلام (Chrome / Edge) ----------
type RecognitionLike = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

export function recognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function listenOnce(onText: (text: string) => void, onError: (code: string) => void, onEnd: () => void): () => void {
  const w = window as unknown as Record<string, new () => RecognitionLike>;
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!Ctor) {
    onError('unsupported');
    onEnd();
    return () => undefined;
  }
  const rec = new Ctor();
  rec.lang = 'fr-FR';
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  rec.onresult = e => {
    const parts: string[] = [];
    for (let i = 0; i < e.results.length; i += 1) parts.push(e.results[i][0].transcript);
    onText(parts.join(' '));
  };
  rec.onerror = e => onError(e.error);
  rec.onend = () => onEnd();
  try {
    rec.start();
  } catch {
    onError('start');
    onEnd();
  }
  return () => {
    try {
      rec.stop();
    } catch {
      // ignore
    }
  };
}

export function normalizeFr(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, ' ')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// مقارنة كلمة بكلمة (أطول تتابع مشترك)
export function compareSpeech(target: string, heard: string): { pct: number; marks: { w: string; ok: boolean }[] } {
  const words = target.split(/\s+/).filter(Boolean);
  const a: string[] = [];
  const owner: number[] = [];
  words.forEach((w, wi) => {
    normalizeFr(w).split(' ').filter(Boolean).forEach(part => {
      a.push(part);
      owner.push(wi);
    });
  });
  const b = normalizeFr(heard).split(' ').filter(Boolean);
  const n = a.length;
  const m = b.length;
  const L: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      L[i][j] = a[i] === b[j] ? 1 + L[i + 1][j + 1] : Math.max(L[i + 1][j], L[i][j + 1]);
    }
  }
  const hit = new Array<boolean>(n).fill(false);
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      hit[i] = true;
      i += 1;
      j += 1;
    } else if (L[i + 1][j] >= L[i][j + 1]) i += 1;
    else j += 1;
  }
  const wordOk = words.map(() => true);
  owner.forEach((wi, k) => {
    if (!hit[k]) wordOk[wi] = false;
  });
  return {
    pct: n ? Math.round((100 * L[0][0]) / n) : 0,
    marks: words.map((w, wi) => ({ w, ok: wordOk[wi] })),
  };
}

export function loadStore<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function saveStore(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}
