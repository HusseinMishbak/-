import { useEffect, useState } from 'react';
import { getVoicePref } from './voiceGuard';

const FEATURES: [string, string, string][] = [
  ['📘', '43 درساً مشروحاً بالعربية', 'من Pré-A1 حتى C1، لكل درس أهداف واضحة وشرح خطوة بخطوة وأمثلة منطوقة وأخطاء شائعة.'],
  ['🤖', 'مدرّس ذكي يتابعك', 'اسأله عن أي قاعدة، واطلب منه تصحيح كتابتك كمصحّح DELF، وتحدّث معه بالفرنسية.'],
  ['🎮', '229 حزمة ألعاب', 'تسع ألعاب تثبّت المفردات والقواعد: مطابقة، سباق سريع، إملاء، باني الجمل وغيرها.'],
  ['🧭', 'مسار شخصي لكل مستوى', 'نسبة إتقانك، وجلسة يومية من 15 دقيقة، وتوصيات مبنية على أدائك الفعلي.'],
  ['🎧', 'بودكاست من 100 حلقة', 'حوارات قصيرة من A1 إلى B2 مع النص والمفردات وأسئلة الفهم.'],
  ['🎓', 'امتحانات DELF كاملة', 'من A1 إلى B2 بالأجزاء الأربعة وتصحيح تلقائي من 100.'],
];

const STEPS: [string, string][] = [
  ['حدّد مستواك', 'اختبار من 12 سؤالاً يقترح عليك من أين تبدأ.'],
  ['اتبع مسارك اليومي', 'درس، ثم لعبة تثبيت، ثم استماع: 15–20 دقيقة يومياً.'],
  ['اختبر نفسك', 'امتحان DELF تجريبي عندما تنهي 80% من دروس المستوى.'],
];

export default function Landing({ onGuest, onLogin, error }: { onGuest: () => void; onLogin: () => void; error?: string }) {
  const [privacy, setPrivacy] = useState(false);
  // عند دخول المنصة نعرض نافذة اختيار الصوت إن لم يُختر بعد
  useEffect(
    () => () => {
      if (!getVoicePref().chosen) window.setTimeout(() => window.dispatchEvent(new Event('ur-open-voice-picker')), 400);
    },
    [],
  );
  return (
    <div className="ur2 l-page" dir="rtl">
      <header className="l-top">
        <div className="l-brand">
          <span className="l-mark">أور</span>
          <b>منصة أور لتعلّم الفرنسية</b>
        </div>
        <button type="button" className="ur2-btn ghost sm" onClick={onLogin}>
          تسجيل الدخول
        </button>
      </header>

      <section className="l-hero">
        <span className="ur2-kicker">Apprendre le français · مجاناً وبالعربية</span>
        <h1>
          تعلّم الفرنسية من الصفر حتى <span dir="ltr">C1</span>
          <br />
          بمسار واضح ومدرّس يتابعك
        </h1>
        <p>دروس مشروحة بالعربية، وألعاب تعليمية، وبودكاست، وامتحانات DELF، ومدرّس ذكي يعرف مستواك ويقترح عليك ما تدرسه اليوم.</p>
        <div className="l-cta">
          <button type="button" className="ur2-btn red big" onClick={onGuest}>
            ابدأ الآن مجاناً ←
          </button>
          <button type="button" className="ur2-btn white big" onClick={onLogin}>
            أنشئ حساباً لحفظ تقدّمك
          </button>
        </div>
        {error && <p className="auth-error">{error}</p>}
        <div className="l-levels" dir="ltr">
          {['Pré-A1', 'A1', 'A2', 'B1', 'B2', 'C1'].map(l => (
            <span key={l}>{l}</span>
          ))}
        </div>
      </section>

      <section className="l-section">
        <h2>كل ما تحتاجه في مكان واحد</h2>
        <div className="l-grid">
          {FEATURES.map(([ic, t, d]) => (
            <div className="l-card" key={t}>
              <span className="l-ic">{ic}</span>
              <b>{t}</b>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="l-section">
        <h2>كيف تتعلّم معنا؟</h2>
        <ol className="l-steps">
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <span className="l-num">{i + 1}</span>
              <div>
                <b>{t}</b>
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="l-cta center">
          <button type="button" className="ur2-btn red big" onClick={onGuest}>
            جرّب المنصة دون حساب
          </button>
        </div>
      </section>

      <footer className="l-foot">
        <span>© منصة أور لتعلّم الفرنسية</span>
        <button type="button" className="l-link" onClick={() => setPrivacy(true)}>
          الخصوصية وشروط الاستخدام
        </button>
      </footer>

      {privacy && (
        <div className="ur2-modal-back" onClick={() => setPrivacy(false)}>
          <div className="ur2-modal l-privacy" onClick={e => e.stopPropagation()} role="dialog" aria-label="الخصوصية وشروط الاستخدام">
            <h2>الخصوصية وشروط الاستخدام</h2>
            <h3>البيانات التي نحفظها</h3>
            <ul>
              <li>للزائر دون حساب: يُحفظ تقدّمك في متصفحك فقط ولا يُرسل إلى خوادمنا.</li>
              <li>لصاحب الحساب: بريدك الإلكتروني واسمك ونتائجك في الدروس والألعاب والامتحانات، لمزامنة تقدّمك بين أجهزتك.</li>
              <li>إذا ربطت حسابك بمدرّس عبر رمزه، يرى المدرّس ملخص تقدّمك فقط (المستوى والنتائج ووقت الدراسة).</li>
            </ul>
            <h3>المدرّس الذكي</h3>
            <ul>
              <li>تُرسل رسائلك إلى المدرّس الذكي مع ملخص تقدّمك إلى خدمة ذكاء اصطناعي لتوليد الرد، ولا تُستعمل لغير ذلك.</li>
              <li>لا تكتب في المحادثة معلومات حساسة كأرقام الهوية أو الحسابات المصرفية.</li>
              <li>قد يخطئ المدرّس الذكي أحياناً، وتقديره لدرجات DELF تقريبي وليس رسمياً.</li>
            </ul>
            <h3>شروط الاستخدام</h3>
            <ul>
              <li>المنصة للتعلّم الشخصي وغير التجاري، والمحتوى محمي ولا يجوز نسخه أو إعادة نشره دون إذن.</li>
              <li>امتحانات DELF في المنصة محاكاة تدريبية، وليست صادرة عن France Éducation international.</li>
              <li>يمكنك طلب حذف حسابك وبياناتك في أي وقت عبر مراسلة إدارة المنصة.</li>
            </ul>
            <button type="button" className="ur2-btn" onClick={() => setPrivacy(false)}>
              إغلاق
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
