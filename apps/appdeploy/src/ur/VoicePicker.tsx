import { useEffect, useState } from 'react';
import { allVoices, frenchVoiceList, getVoicePref, preferredFrench, setVoicePref, voiceId, type VoicePref } from './voiceGuard';
import './ur2.css';

const SAMPLE = 'Bonjour ! Je m’appelle Nour. J’apprends le français avec la plateforme Ur.';

function uniqueVoices(list: SpeechSynthesisVoice[]) {
  const map = new Map<string, SpeechSynthesisVoice>();
  for (const voice of list) {
    const key = `${voice.name.trim().toLocaleLowerCase()}|${voice.lang.toLowerCase()}|${voice.voiceURI}`;
    if (!map.has(key)) map.set(key, voice);
  }
  return Array.from(map.values()).sort((a, b) => a.lang.localeCompare(b.lang) || a.name.localeCompare(b.name));
}

function test(v: SpeechSynthesisVoice | null, rate: number) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(SAMPLE);
  u.lang = v?.lang || 'fr-FR';
  if (v) u.voice = v;
  u.rate = rate;
  (u as unknown as { __urKeep?: boolean }).__urKeep = true;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

// إعدادات الصوت اختيارية؛ لا تظهر تلقائياً، وتُفتح عند طلب المتعلم.
export default function VoicePicker() {
  const [open, setOpen] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [systemVoices, setSystemVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [showOtherVoices, setShowOtherVoices] = useState(false);
  const [total, setTotal] = useState(0);
  const [pref, setPref] = useState<VoicePref>(() => getVoicePref());
  const [noFrench, setNoFrench] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const refreshVoices = () => {
    if (!('speechSynthesis' in window)) return;
    setRefreshing(true);
    window.speechSynthesis.getVoices();
    const update = () => {
      const all = uniqueVoices(allVoices());
      const available = frenchVoiceList();
      setSystemVoices(all);
      setVoices(available);
      setTotal(all.length);
      setRefreshing(false);
      setNoFrench(available.length === 0);
    };
    update();
    window.setTimeout(update, 500);
    window.setTimeout(update, 1400);
  };

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const load = () => {
      const all = uniqueVoices(allVoices());
      setSystemVoices(all);
      setVoices(frenchVoiceList());
      setTotal(all.length);
    };
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    const first = window.setTimeout(() => {
      load();
      // لا تفتح نافذة الصوت تلقائياً؛ يختارها المتعلم عند الطلب من إعدادات الصوت.
    }, 900);
    const warn = () => setNoFrench(true);
    const reopen = () => setOpen(true);
    window.addEventListener('ur-no-french-voice', warn);
    window.addEventListener('ur-open-voice-picker', reopen);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', load);
      window.removeEventListener('ur-no-french-voice', warn);
      window.removeEventListener('ur-open-voice-picker', reopen);
      window.clearTimeout(first);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const rate = pref.rate || 0.9;
  const main = voices.find(v => voiceId(v) === pref.fr) || preferredFrench('main');
  const second = voices.find(v => voiceId(v) === pref.fr2) || preferredFrench('second');
  const mainId = main ? voiceId(main) : '';
  const secondId = second ? voiceId(second) : '';
  const save = () => {
    const p = { ...pref, fr: main ? voiceId(main) : undefined, fr2: second ? voiceId(second) : undefined, rate, chosen: true };
    setVoicePref(p);
    setPref(p);
    setOpen(false);
  };

  return (
    <div className="ur2" dir="rtl">
      <button type="button" className="ur2-voice-fab" onClick={() => setOpen(true)} aria-label="إعدادات الصوت الفرنسي" title="إعدادات الصوت الفرنسي">
        ⚙️
      </button>
      {noFrench && !open && (
        <div className="ur2-voice-warn" role="status">
          ⚠️ لا يوجد صوت فرنسي على هذا الجهاز، لذلك قد يُقرأ النص بلكنة إنجليزية.{' '}
          <button type="button" className="ur2-btn sm" onClick={() => setOpen(true)}>
            كيف أضيف صوتاً فرنسياً؟
          </button>{' '}
          <button type="button" className="ur2-btn ghost sm" onClick={() => setNoFrench(false)}>
            ✕
          </button>
        </div>
      )}
      {open && (
        <div className="ur2-modal-back" onClick={() => setOpen(false)}>
          <div className="ur2-modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="إعدادات الصوت">
            <div className="ur2-row between ur2-modal-title">
              <h2>🔊 إعدادات الصوت الفرنسي</h2>
              <button type="button" className="ur2-btn ghost sm" onClick={() => setOpen(false)} aria-label="إغلاق إعدادات الصوت">✕ إغلاق</button>
            </div>
            <p className="ur2-muted">
              اختر الصوت الذي سيُستعمل في كل المنصة: الدروس والمفردات والاختبارات والبودكاست. اضغط ▶ لتجربة كل صوت. يمكنك تغييره لاحقاً من زر إعدادات الصوت ⚙️ في
              أسفل الشاشة. Audrey (Premium) هو الصوت الافتراضي عند توفره، ويمكنك اختيار أي صوت فرنسي للصوت الرئيسي أو الثاني. القائمة تعرض الأصوات الفرنسية المتاحة للاستخدام، ويمكنك فتح «أصوات أخرى من الهاتف» لعرض بقية اللغات التي يكشفها المتصفح. قد لا يعرض iPhone كل الأصوات التي تم تنزيلها من إعدادات النظام.
            </p>
            <div className="ur2-row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
              <small className="ur2-muted">{voices.length} صوت فرنسي متاح · {total} صوتاً يتيحه المتصفح إجمالاً</small>
              <button type="button" className="ur2-btn ghost sm" onClick={refreshVoices} disabled={refreshing}>
                {refreshing ? 'جارٍ تحديث الأصوات…' : '⟳ تحديث الأصوات من الهاتف'}
              </button>
            </div>
            {!('speechSynthesis' in window) && <p className="ur2-note">هذا المتصفح لا يدعم النطق الصوتي. جرّب Chrome أو Edge أو Safari.</p>}
            {voices.length > 0 ? (
              <>
                <h3>الصوت الرئيسي (جوليان في البودكاست)</h3>
                <div className="ur2-voice-list">
                  {voices.map(v => (
                    <label key={voiceId(v)} className={'ur2-voice-item' + (mainId === voiceId(v) ? ' on' : '')}>
                      <input type="radio" name="ur-main" checked={mainId === voiceId(v)} onChange={() => setPref(p => ({ ...p, fr: voiceId(v) }))} />
                      <span dir="ltr">
                        {v.name} <small>({v.lang}{v.localService ? '' : ' · online'})</small>
                      </span>
                      <button type="button" className="ur2-spk" onClick={e => { e.preventDefault(); test(v, rate); }}>
                        ▶
                      </button>
                    </label>
                  ))}
                </div>
                <div className="ur2-row" style={{ justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
                  <h3 style={{ margin: 0 }}>أصوات أخرى من الهاتف</h3>
                  <button type="button" className="ur2-btn ghost sm" onClick={() => setShowOtherVoices(v => !v)}>
                    {showOtherVoices ? 'إخفاء الأصوات الأخرى' : `عرض ${Math.max(0, systemVoices.filter(v => !/^fr([_-]|$)/i.test(v.lang)).length)} صوتاً آخر`}
                  </button>
                </div>
                {showOtherVoices && (
                  <div className="ur2-note">
                    <p>هذه جميع الأصوات غير الفرنسية التي أتاحها المتصفح. يمكنك الاستماع إليها للتجربة، لكنها لن تُحفظ كصوت للمنصة؛ لأن المدرّس والدروس الفرنسية تحتاج إلى صوت فرنسي حتى لا يتغير النطق أو اللكنة.</p>
                    {systemVoices.filter(v => !/^fr([_-]|$)/i.test(v.lang)).length ? (
                      <div className="ur2-voice-list">
                        {systemVoices.filter(v => !/^fr([_-]|$)/i.test(v.lang)).map(v => (
                          <div key={voiceId(v)} className="ur2-voice-item">
                            <span dir="ltr">{v.name} <small>({v.lang}{v.localService ? '' : ' · online'})</small></span>
                            <button type="button" className="ur2-spk" aria-label={`تجربة ${v.name}`} onClick={() => test(v, rate)}>▶</button>
                          </div>
                        ))}
                      </div>
                    ) : <p>لا توجد أصوات أخرى غير فرنسية في القائمة التي يتيحها المتصفح حالياً.</p>}
                  </div>
                )}
                {voices.length > 1 && (
                  <>
                    <h3>الصوت الثاني (نور في البودكاست)</h3>
                    <select className="ur2-input" value={secondId} onChange={e => setPref(p => ({ ...p, fr2: e.target.value }))} dir="ltr">
                      {voices.map(v => (
                        <option key={voiceId(v)} value={voiceId(v)}>
                          {v.name} ({v.lang})
                        </option>
                      ))}
                    </select>{' '}
                    <button type="button" className="ur2-btn ghost sm" onClick={() => test(second, rate)}>
                      ▶ جرّب
                    </button>
                  </>
                )}
                <h3>سرعة النطق: {rate.toFixed(2)}×</h3>
                <input type="range" min={0.6} max={1.15} step={0.05} value={rate} onChange={e => setPref(p => ({ ...p, rate: Number(e.target.value) }))} style={{ width: '100%' }} />
              </>
            ) : (
              <div className="ur2-note">
                <b>{total ? 'لم يعثر المتصفح على صوت فرنسي متاح حالياً.' : 'جارٍ تحميل قائمة الأصوات من النظام…'}</b>
                <p>اضغط «تحديث الأصوات من الهاتف» بعد تنزيل الصوت وإغلاق إعدادات iPhone. إذا لم يظهر، فغالباً لا يتيحه Safari للصفحة رغم وجوده في إعدادات الهاتف.</p>
                <p>لكي يكون النطق فرنسياً صحيحاً، أضف صوتاً فرنسياً مجانياً ثم أعد فتح المنصة:</p>
                <ul>
                  <li>
                    <b>Windows:</b> الإعدادات ← الوقت واللغة ← الكلام ← إضافة أصوات ← Français (France).
                  </li>
                  <li>
                    <b>Android:</b> الإعدادات ← إمكانية الوصول ← تحويل النص إلى كلام ← محرك Google ← تثبيت بيانات الصوت ← Français.
                  </li>
                  <li>
                    <b>iPhone / iPad:</b> الإعدادات ← تسهيلات الاستخدام ← المحتوى المنطوق ← الأصوات ← Français.
                  </li>
                  <li>
                    <b>Mac:</b> إعدادات النظام ← تسهيلات الاستخدام ← المحتوى المنطوق ← صوت النظام ← إدارة الأصوات ← Français.
                  </li>
                  <li>
                    <b>أسهل حل:</b> متصفح Google Chrome على الحاسوب يوفّر صوت «Google français» تلقائياً.
                  </li>
                </ul>
              </div>
            )}
            <div className="ur2-row">
              <button type="button" className="ur2-btn red" onClick={save}>
                ✓ حفظ واستخدام هذا الصوت
              </button>
              <button type="button" className="ur2-btn ghost" onClick={() => test(main, rate)}>
                ▶ تجربة
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
