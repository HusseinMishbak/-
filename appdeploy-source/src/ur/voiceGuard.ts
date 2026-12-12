// حارس الصوت: يضمن أن كل نطق فرنسي في المنصة يستعمل صوتاً فرنسياً
// (يمنع قراءة النص الفرنسي بصوت إنجليزي عندما لا يُحدَّد الصوت أو لم تُحمَّل الأصوات بعد)

export type VoicePref = { fr?: string; fr2?: string; rate?: number; chosen?: boolean };

const KEY = 'ur-voice-v1';
let installed = false;

export function getVoicePref(): VoicePref {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}') as VoicePref;
  } catch {
    return {};
  }
}

export function setVoicePref(p: VoicePref): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // ignore
  }
  window.dispatchEvent(new Event('ur-voice-changed'));
}

export function voiceId(v: SpeechSynthesisVoice): string {
  return v.voiceURI || v.name;
}

export function allVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  return window.speechSynthesis.getVoices();
}

export function frenchVoiceList(): SpeechSynthesisVoice[] {
  const fr = allVoices().filter(v => /^fr([_-]|$)/i.test(v.lang));
  // Safari/iOS can expose the same installed voice more than once. Keep one
  // entry per visible name + language, preferring the local/default record.
  const unique = new Map<string, SpeechSynthesisVoice>();
  for (const voice of fr) {
    const key = `${voice.name.trim().toLocaleLowerCase()}|${voice.lang.toLowerCase()}`;
    const previous = unique.get(key);
    if (!previous || (voice.default && !previous.default) || (voice.localService && !previous.localService)) {
      unique.set(key, voice);
    }
  }
  const clean = Array.from(unique.values());
  const score = (v: SpeechSynthesisVoice) =>
    (/fr[-_]FR/i.test(v.lang) ? 4 : 0) +
    (/natural|neural|premium|enhanced|google/i.test(v.name) ? 3 : 0) +
    (/am[ée]lie|audrey|thomas|denise|henri|vivienne|remy|rémy|eloise|éloise|marie|hortense|julie/i.test(v.name) ? 1 : 0);
  return clean.sort((a, b) => score(b) - score(a) || a.name.localeCompare(b.name));
}

export function preferredFrench(which: 'main' | 'second' = 'main'): SpeechSynthesisVoice | null {
  const list = frenchVoiceList();
  if (!list.length) return null;
  const pref = getVoicePref();
  const id = which === 'second' ? pref.fr2 : pref.fr;
  const chosen = id ? list.find(v => voiceId(v) === id) : undefined;
  const masculine = list.find(v => /\b(thomas|henri|paul|nicolas|pierre|antoine)\b/i.test(v.name));
  const feminine = list.find(v => /\b(audrey|am[ée]lie|denise|marie|julie|claire|hortense|eloise|éloise|vivienne)\b/i.test(v.name));

  if (which === 'main') {
    if (chosen && /\b(thomas|henri|paul|nicolas|pierre|antoine)\b/i.test(chosen.name)) return chosen;
    return masculine || (chosen && !/\b(audrey|am[ée]lie|denise|marie|julie|claire|hortense|eloise|éloise|vivienne)\b/i.test(chosen.name) ? chosen : undefined) || list[0];
  }

  const main = preferredFrench('main');
  if (chosen && /\b(audrey|am[ée]lie|denise|marie|julie|claire|hortense|eloise|éloise|vivienne)\b/i.test(chosen.name)) return chosen;
  return feminine || (chosen && !/\b(thomas|henri|paul|nicolas|pierre|antoine)\b/i.test(chosen.name) ? chosen : undefined) || list.find(v => v !== main) || main;
}

const FRENCH_HINT = /[àâçéèêëîïôûùüÿœ]|\b(le|la|les|je|tu|il|elle|nous|vous|est|une|des|bonjour|merci)\b/i;

function wantsFrench(u: SpeechSynthesisUtterance): boolean {
  const lang = (u.lang || '').toLowerCase();
  if (lang.startsWith('fr')) return true;
  if (lang) return false;
  return FRENCH_HINT.test(u.text || '');
}

// تثبيت الحارس مرة واحدة: نغلّف speechSynthesis.speak
export function installVoiceGuard(): void {
  if (installed || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  installed = true;
  const engine = window.speechSynthesis;
  const original = engine.speak.bind(engine);
  const pending: SpeechSynthesisUtterance[] = [];
  let waiting = false;

  const apply = (u: SpeechSynthesisUtterance) => {
    if (!wantsFrench(u)) return;
    u.lang = 'fr-FR';
    const keep = (u as unknown as { __urKeep?: boolean }).__urKeep && u.voice && /^fr/i.test(u.voice.lang);
    if (keep) return;
    const v = preferredFrench('main');
    if (v) u.voice = v;
    else if (allVoices().length) window.dispatchEvent(new Event('ur-no-french-voice'));
  };

  const flush = () => {
    waiting = false;
    while (pending.length) {
      const u = pending.shift()!;
      apply(u);
      original(u);
    }
  };

  const guarded = (u: SpeechSynthesisUtterance) => {
    if (wantsFrench(u) && !allVoices().length) {
      // الأصوات لم تُحمَّل بعد: ننتظرها قليلاً بدل النطق بالصوت الإنجليزي الافتراضي
      pending.push(u);
      if (!waiting) {
        waiting = true;
        const done = () => {
          engine.removeEventListener('voiceschanged', done);
          flush();
        };
        engine.addEventListener('voiceschanged', done);
        window.setTimeout(done, 1200);
      }
      return;
    }
    apply(u);
    original(u);
  };

  try {
    Object.defineProperty(engine, 'speak', { value: guarded, configurable: true, writable: true });
  } catch {
    try {
      (engine as unknown as { speak: typeof guarded }).speak = guarded;
    } catch {
      // ignore
    }
  }
  // تحميل الأصوات مبكراً
  engine.getVoices();
}
