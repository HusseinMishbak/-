// «رحلتي»: خريطة المسار الموحّد — كل محطة بحالتها الحقيقية، والمحطة الحالية مميّزة
import type { JStep } from './journey';

export default function JourneyMap({ steps, onOpen }: { steps: JStep[]; onOpen: (s: JStep) => void }) {
  const curIdx = steps.findIndex(s => s.done < s.total);
  return (
    <section className="ur2 jm" dir="rtl" aria-label="رحلتي في المنصة">
      <div className="jm-head">
        <b>🗺️ رحلتي من Pré-A1 إلى C1</b>
        <small className="ur2-muted">
          {curIdx === -1 ? 'أكملت كل المحطات 🎉' : 'محطتك الحالية: ' + steps[curIdx].label + ' — المحطة ' + (curIdx + 1) + ' من ' + steps.length}
        </small>
      </div>
      <ol className="jm-steps">
        {steps.map((s, i) => {
          const state = s.done >= s.total ? 'done' : i === curIdx ? 'now' : i < curIdx ? 'open' : 'next';
          return (
            <li key={s.id}>
              <button type="button" className={'jm-step ' + state} onClick={() => onOpen(s)} aria-current={state === 'now' ? 'step' : undefined}>
                <span className="jm-dot">{state === 'done' ? '✓' : i + 1}</span>
                <span className="jm-t">
                  <b dir="auto">{s.label}</b>
                  <small>{s.desc}</small>
                  <span className="ur2-bar">
                    <i style={{ width: (100 * s.done) / s.total + '%' }} />
                  </span>
                  <small>
                    {s.done}/{s.total} {s.unitKey ? 'مكتمل (وحدات ودروس)' : s.kind === 'course' ? 'وحدة متقنة' : 'درس مكتمل'}
                    {state === 'now' ? ' · ابدأ من هنا ←' : ''}
                  </small>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
