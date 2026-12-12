// المستويات الفرعية لمستوى واحد (مثل B1.1 / B1.2 / B1.3) في صفحة الدروس — من محطات المسار الموحّد نفسها
import type { JStep } from './journey';
import './subl.css';

type Props = { cefr: string; steps: JStep[]; onOpen: (s: JStep) => void; onExam?: (id: string) => void; passed?: (id: string) => boolean };

export default function SubLevelStrip({ cefr, steps, onOpen, onExam, passed }: Props) {
  const subs = steps.filter(s => s.cefr === cefr && s.id.startsWith(cefr + '.'));
  if (!subs.length) return null;
  return (
    <section className="subl" dir="rtl" aria-label={'المستويات الفرعية لـ ' + cefr}>
      <div className="subl-head">
        <b>المستويات الفرعية لـ {cefr}</b>
        <small>ادرسها بالترتيب؛ كل مستوى فرعي يبني على ما قبله، وينتهي باختبار قصير.</small>
      </div>
      <div className="subl-grid">
        {subs.map(s => {
          const complete = s.done >= s.total;
          const ok = passed ? passed(s.id) : false;
          return (
            <div className="subl-item" key={s.id}>
              <button type="button" className={'subl-card' + (complete ? ' done' : '')} onClick={() => onOpen(s)}>
                <span className="subl-id" lang="fr">{s.id}</span>
                <b dir="auto">{s.label.split('·')[1]?.trim() || s.label}</b>
                <small>{s.desc}</small>
                <span className="subl-bar">
                  <i style={{ width: (100 * s.done) / s.total + '%' }} />
                </span>
                <small className="subl-meta">
                  {s.done}/{s.total} مكتمل · {complete ? '✓ أُنجز' : s.nextUnit ? 'تابع وحدة ' + Number(s.nextUnit.slice(1)) + ' من المنهج ←' : 'تابع الدروس ←'}
                </small>
              </button>
              {onExam && (
                <button type="button" className={'subl-exam' + (ok ? ' ok' : '')} onClick={() => onExam(s.id)}>
                  {ok ? '✓ اجتزت اختبار ' + s.id + ' · أعد المحاولة' : '📝 اختبار نهاية ' + s.id + ' (20 سؤالاً)'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
