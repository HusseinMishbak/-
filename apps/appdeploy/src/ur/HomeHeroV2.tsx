// واجهة الرئيسية في الهوية المطوَّرة (v2): المحطة الحالية مع زقّورة التقدّم عبر المسار، ومؤشرات اليوم.
// تُعرض فقط عند تفعيل الهوية v2؛ وإلا تبقى الواجهة الحالية كما هي.
import type { JStep } from './journey';
import { DAILY_XP, streak, todayXp, weekMinutes } from './tracker';

type Props = {
  journey: JStep[];
  current: JStep | null;
  name: string;
  onContinue: () => void;
  onOpen: (s: JStep) => void;
  onGo: (section: string) => void;
};

const CEFR = ['Pré-A1', 'A1', 'A2', 'B1', 'B2', 'C1'];

export default function HomeHeroV2({ journey, current, name, onContinue, onOpen, onGo }: Props) {
  const hour = new Date().getHours();
  const evening = hour >= 17 || hour < 4;
  const first = (name || '').trim().split(/\s+/)[0] || '';
  const curIdx = current ? journey.indexOf(current) : journey.length;
  const done = journey.reduce((a, s) => a + s.done, 0);
  const total = Math.max(1, journey.reduce((a, s) => a + s.total, 0));
  const pct = Math.round((done / total) * 100);
  const xp = todayXp();
  const xpPct = Math.min(100, Math.round((xp / DAILY_XP) * 100));
  const days = streak();
  const n = journey.length;
  const shownCefr = CEFR.filter(c => journey.some(s => s.cefr === c));

  return (
    <div className="hv2">
      <header className="hv2-greet">
        <bdi className="hv2-fr" lang="fr" dir="ltr">{evening ? 'Bonsoir' : 'Bonjour'}{first ? ', ' + first : ''}</bdi>
        <h1>{evening ? 'مساء الخير، لنواصل رحلتك' : 'صباح الخير، لنواصل رحلتك'}</h1>
      </header>

      <section className="hv2-station" aria-label="محطتك الحالية في المسار">
        <div className="hv2-station-copy">
          <span className="hv2-small">{current ? `محطتك الحالية · ${curIdx + 1} من ${n}` : 'أنهيت كل محطات المسار'}</span>
          <h2>{current ? current.label : 'مبروك! رحلتك مكتملة'}</h2>
          {current && <p>{current.desc}</p>}
          <div className="hv2-actions">
            <button type="button" className="hv2-btn-light" onClick={onContinue}>
              {current?.nextUnit ? `تابع الوحدة ${Number(current.nextUnit.replace('u', ''))} ←` : current ? 'تابع التعلّم ←' : 'راجع ما تعلّمته ←'}
            </button>
            <button type="button" className="hv2-btn-line" onClick={() => onGo('my-path')}>خريطة الرحلة</button>
          </div>
        </div>
        <div className="hv2-zig">
          <div className="hv2-steps">
            {journey.map((s, i) => {
              const state = i < curIdx ? 'past' : i === curIdx ? 'now' : 'next';
              return (
                <button
                  key={s.id}
                  type="button"
                  className={'hv2-step ' + state}
                  style={{ height: 26 + Math.round((i / Math.max(1, n - 1)) * 110) + 'px' }}
                  onClick={() => onOpen(s)}
                  aria-label={`${s.label} — ${s.done} من ${s.total}`}
                  title={s.label}
                />
              );
            })}
          </div>
          <div className="hv2-cefr" aria-hidden="true">
            {shownCefr.map(c => <span key={c}>{c}</span>)}
          </div>
        </div>
      </section>

      <section className="hv2-stats">
        <article>
          <span>أيام متتالية</span>
          <strong>{days}</strong>
          <small>{days ? 'استمر حتى الغد' : 'ابدأ سلسلتك اليوم'}</small>
        </article>
        <article>
          <span>هدف اليوم</span>
          <strong dir="ltr" style={{ textAlign: 'right' }}>{xp} / {DAILY_XP}</strong>
          <div className="hv2-bar" role="progressbar" aria-valuenow={xpPct} aria-valuemin={0} aria-valuemax={100} aria-label="هدف اليوم"><i style={{ width: xpPct + '%' }} /></div>
        </article>
        <article>
          <span>دقائق هذا الأسبوع</span>
          <strong>{weekMinutes()}</strong>
          <small>دراسة فعلية خلال 7 أيام</small>
        </article>
        <article>
          <span>إنجاز المسار</span>
          <strong>{pct}%</strong>
          <small>{done} من {total} (دروس ووحدات)</small>
        </article>
      </section>
    </div>
  );
}
