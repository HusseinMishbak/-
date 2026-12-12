import { useState } from 'react';
import { DELF_OFFICIAL } from './delfData';
import { DELF_EXTRA } from './delfExtra';
import { DELF_MORE } from './delfMore';
import { DELF_A1_MOCKS } from './delfA1Mocks';
import { LESSONS_PLUS } from './lessonData';
import { PODCAST } from './podcastData';
import LearnerOverview from './LearnerOverview';
import {
  exportCode,
  importCode,
  knownWords,
  lastDays,
  lessonAverage,
  linkTeacher,
  linkedTeacher,
  streak,
  syncStatus,
  useTracker,
  weekMinutes,
} from './tracker';

const LEVELS = ['Pré-A1', 'A1', 'A2', 'B1', 'B2', 'C1'];
const EXAMS = [...DELF_A1_MOCKS, ...DELF_OFFICIAL, ...DELF_EXTRA, ...DELF_MORE];
const WEEK_GOAL = 240;

export function WeekBars({ days = 7 }: { days?: number }) {
  useTracker();
  const d = lastDays(days);
  const max = Math.max(20, ...d.map(x => x.min));
  return (
    <div className="ur2-chart">
      {d.map(x => (
        <div key={x.day} title={x.day + ' · ' + x.min + ' د'}>
          <span className="ur2-chart-v">{x.min || ''}</span>
          <i style={{ height: Math.round((70 * x.min) / max) + 4 + 'px' }} />
          <small>{x.label}</small>
        </div>
      ))}
    </div>
  );
}

export function LevelBars() {
  const st = useTracker();
  return (
    <div>
      {LEVELS.map(lv => {
        const ls = LESSONS_PLUS.filter(l => l.lv === lv);
        const d = ls.filter(l => st.lessons[l.id]).length;
        return (
          <div className="ur2-lvbar" key={lv}>
            <span className={'ur2-lv lv-' + lv.replace('é-', 'e-')}>{lv}</span>
            <div className="ur2-bar" style={{ flex: 1, margin: 0 }}>
              <i style={{ width: (ls.length ? (100 * d) / ls.length : 0) + '%' }} />
            </div>
            <small className="ur2-muted">
              {d}/{ls.length}
            </small>
          </div>
        );
      })}
    </div>
  );
}

export default function ProgressDashboard({ courseDone, courseTotal, onGo }: { courseDone: number; courseTotal: number; onGo?: (s: string) => void }) {
  const st = useTracker();
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const [tcode, setTcode] = useState('');
  const [tmsg, setTmsg] = useState('');
  const sync = syncStatus();
  const teacher = linkedTeacher();
  const done = Object.keys(st.lessons).length;
  const pods = Object.keys(st.podcast).length;
  const wm = weekMinutes();
  const exams = EXAMS.filter(x => st.delf[x.id]);

  const copy = () => {
    const c = exportCode();
    navigator.clipboard?.writeText(c).then(
      () => setMsg('✓ تم نسخ رمز التقدّم'),
      () => {
        setCode(c);
        setMsg('انسخ الرمز من الحقل');
      },
    );
  };

  return (
    <div className="ur2" dir="rtl" style={{ marginBottom: 18 }}>
      <p className={sync === 'on' ? 'ur2-okbox' : 'ur2-note'} style={{ display: 'block' }}>
        {sync === 'on'
          ? '☁️ تقدّمك محفوظ في حسابك ويتزامن تلقائياً بين أجهزتك.'
          : sync === 'loading'
            ? '⏳ جارٍ مزامنة تقدّمك مع حسابك…'
            : '💾 تقدّمك محفوظ في هذا المتصفح، وسيُرفع إلى حسابك عند عودة الاتصال.'}
      </p>
      <LearnerOverview onGo={onGo} />
      <h3 className="lo-sec">📋 كل الإحصاءات</h3>
      <div className="ur2-grid ur2-stats">
        <Stat label="دروس المنهج المكتملة" value={courseDone + ' / ' + courseTotal} icon="📚" />
        <Stat label="اختبارات الشرح الموسّع" value={done + ' / ' + LESSONS_PLUS.length} sub={'المتوسط ' + lessonAverage() + '%'} icon="✅" />
        <Stat label="أيام متتالية" value={String(streak())} icon="🔥" />
        <Stat label="دقائق هذا الأسبوع" value={String(wm)} sub={'الهدف ' + WEEK_GOAL + ' دقيقة'} icon="⏱️" />
        <Stat label="كلمات محفوظة" value={String(knownWords())} icon="🃏" />
        <Stat label="حلقات بودكاست" value={pods + ' / ' + PODCAST.length} icon="🎧" />
        <Stat label="محاولات النطق" value={String(st.pron.n)} sub={'الأفضل ' + st.pron.best + '%'} icon="🎙️" />
        <Stat label="المستوى المقترح" value={st.level || '—'} sub={st.level ? 'من اختبار تحديد المستوى' : 'أجرِ اختبار تحديد المستوى'} icon="🎯" />
      </div>
      <div className="ur2-grid two" style={{ marginTop: 14 }}>
        <div className="ur2-card">
          <h3 style={{ marginTop: 0 }}>⏱️ دقائق الدراسة الفعلية (آخر 14 يوماً)</h3>
          <WeekBars days={14} />
          <div className="ur2-bar">
            <i style={{ width: Math.min(100, (100 * wm) / WEEK_GOAL) + '%' }} />
          </div>
          <small className="ur2-muted">تُحتسب الدقائق تلقائياً أثناء نشاطك في المنصة (القراءة، التمارين، الاستماع).</small>
        </div>
        <div className="ur2-card">
          <h3 style={{ marginTop: 0 }}>📈 التقدّم حسب المستوى</h3>
          <LevelBars />
        </div>
      </div>
      <div className="ur2-card">
        <h3 style={{ marginTop: 0 }}>🎓 نتائج امتحانات DELF</h3>
        {exams.length ? (
          <table className="ur2-table" dir="ltr">
            <tbody>
              <tr>
                <td>
                  <b>Examen</b>
                </td>
                <td>CO</td>
                <td>CE</td>
                <td>PE</td>
                <td>PO</td>
                <td>
                  <b>Total</b>
                </td>
              </tr>
              {exams.map(x => {
                const r = st.delf[x.id];
                return (
                  <tr key={x.id}>
                    <td>{x.title}</td>
                    {r.parts.map((p, i) => (
                      <td key={i}>{p}</td>
                    ))}
                    <td>
                      <b>{r.total}</b> {r.pass ? '✅' : '❌'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <p className="ur2-muted">لم تُجرِ أي امتحان DELF بعد.</p>
        )}
      </div>
      <div className="ur2-grid two">
        <div className="ur2-card">
          <h3 style={{ marginTop: 0 }}>👩‍🏫 الارتباط بمدرّسك</h3>
          {teacher ? (
            <p className="ur2-okbox">أنت مرتبط بالمدرّس: <b>{teacher}</b>. يرى مدرّسك ملخص تقدّمك.</p>
          ) : (
            <p className="ur2-muted small">إن أعطاك مدرّسك رمزاً، أدخله هنا ليتابع تقدّمك (الدروس، الدقائق، نتائج DELF).</p>
          )}
          <div className="ur2-row">
            <input className="ur2-input" style={{ flex: 1 }} dir="ltr" placeholder="ABC123" value={tcode} onChange={e => setTcode(e.target.value)} />
            <button
              type="button"
              className="ur2-btn"
              disabled={tcode.trim().length < 4 || sync !== 'on'}
              onClick={() => {
                setTmsg('');
                linkTeacher(tcode).then(
                  n => setTmsg('✓ تم الربط بالمدرّس ' + n),
                  () => setTmsg('رمز غير صحيح. تحقّق منه مع مدرّسك.'),
                );
              }}
            >
              ربط
            </button>
          </div>
          {sync !== 'on' && <small className="ur2-muted">الربط يحتاج اتصالاً بالحساب.</small>}
          {tmsg && <p className="small">{tmsg}</p>}
        </div>
        <div className="ur2-card">
          <h3 style={{ marginTop: 0 }}>💾 نقل التقدّم يدوياً</h3>
          <p className="ur2-muted small">انسخ رمز تقدّمك لإرساله إلى مدرّس لا يستخدم المنصة، أو الصق رمزاً لدمجه مع تقدّمك الحالي.</p>
          <div className="ur2-row">
            <button type="button" className="ur2-btn sm" onClick={copy}>
              📋 نسخ الرمز
            </button>
            <input className="ur2-input" style={{ flex: 1 }} dir="ltr" placeholder="…" value={code} onChange={e => setCode(e.target.value)} />
            <button type="button" className="ur2-btn ghost sm" disabled={!code.trim()} onClick={() => setMsg(importCode(code) ? '✓ تم دمج التقدّم' : 'رمز غير صالح')}>
              دمج
            </button>
          </div>
          {msg && <p className="small">{msg}</p>}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, sub, icon }: { label: string; value: string; sub?: string; icon: string }) {
  return (
    <div className="ur2-card ur2-stat">
      <div>
        <small className="ur2-muted">{label}</small>
        <div className="ur2-part" dir="ltr" style={{ textAlign: 'right' }}>
          {value}
        </div>
        {sub && <small className="ur2-muted">{sub}</small>}
      </div>
      <span className="ur2-stat-ic">{icon}</span>
    </div>
  );
}
