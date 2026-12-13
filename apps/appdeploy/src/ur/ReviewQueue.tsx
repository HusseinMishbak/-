import { useMemo, useState } from 'react';
import type { PEx } from './a12Plus';
import { Exercises } from './PlusPractice';
import { SRS_DAYS, addDays, reviewStats, today, useTracker, vocabStats } from './tracker';

// المراجعة الذكية: كل سؤال أخطأ فيه الطالب في A1.2 وA1.3 يدخل الطابور ويعود بفواصل متزايدة
// (اليوم ← يوم ← 3 أيام ← أسبوع ← أسبوعان ← شهر). الكلمات تأتي من بطاقات المفردات.
const BOX_AR = ['جديد/خطأ', 'يوم', '3 أيام', 'أسبوع', 'أسبوعان', 'متقن'];

export default function ReviewQueue({ onGo }: { onGo?: (s: string) => void }) {
  const st = useTracker();
  const [session, setSession] = useState<PEx[] | null>(null);
  const [round, setRound] = useState(0);
  const rs = reviewStats();
  const vs = vocabStats();
  const t = today();

  const dueItems = useMemo(
    () =>
      rs.due
        .sort(([, a], [, b]) => a.box - b.box || a.due.localeCompare(b.due))
        .slice(0, 15)
        .map(([, r]) => r.item as unknown as PEx),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [st, round],
  );

  const bySrc = useMemo(() => {
    const m: Record<string, { n: number; due: number; ko: number }> = {};
    rs.all.forEach(([, r]) => {
      const x = (m[r.src] = m[r.src] || { n: 0, due: 0, ko: 0 });
      x.n += 1;
      x.ko += r.ko;
      if (r.due <= t && r.box < 5) x.due += 1;
    });
    return Object.entries(m).sort((a, b) => b[1].due - a[1].due || b[1].ko - a[1].ko);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [st]);

  const week = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(i);
    const q = rs.all.filter(([, r]) => r.box < 5 && (i === 0 ? r.due <= d : r.due === d)).length;
    const w = Object.entries(st.srsMeta || {}).filter(([, m]) => (i === 0 ? m.due <= d : m.due === d)).length;
    return { d, q, w, label: i === 0 ? 'اليوم' : i === 1 ? 'غداً' : d.slice(5) };
  });
  const maxW = Math.max(1, ...week.map(x => x.q + x.w));
  const nextDue = rs.all.filter(([, r]) => r.box < 5 && r.due > t).map(([, r]) => r.due).sort()[0];

  return (
    <div className="page ur2 rv" dir="rtl">
      <div className="ur2-hero rv-hero">
        <span className="ur2-kicker" dir="ltr">RÉVISION ESPACÉE · SPACED REPETITION</span>
        <h1>🔁 المراجعة الذكية</h1>
        <p>كل سؤال تخطئ فيه في تمارين A1.2 وA1.3 واختباراتها يدخل هنا تلقائياً، ويعود إليك بعد يوم، ثم 3 أيام، ثم أسبوع، ثم أسبوعين، ثم شهر. إذا أخطأت فيه مرة أخرى يرجع إلى البداية. الكلمات تتبع النظام نفسه في بطاقات المفردات.</p>
      </div>

      <div className="ur2-grid ur2-stats">
        <Stat icon="⏰" label="أسئلة حان موعدها" value={rs.due.length} />
        <Stat icon="📈" label="قيد التعلّم" value={rs.learning} />
        <Stat icon="🏅" label="أسئلة متقنة" value={rs.mastered} />
        <Stat icon="🃏" label="كلمات تحتاج مراجعة" value={vs.due.length} />
      </div>

      <div className="ur2-card rv-session">
        <h2 style={{ margin: 0 }}>🎯 جلسة مراجعة اليوم</h2>
        {session ? (
          <>
            <Exercises
              key={'rv' + round}
              items={session}
              mode="practice"
              src="مراجعة"
              onFinish={() => {
                setRound(r => r + 1);
              }}
            />
            <button type="button" className="ur2-btn ghost" onClick={() => setSession(null)}>
              ← العودة إلى لوحة المراجعة
            </button>
          </>
        ) : dueItems.length ? (
          <>
            <p>
              لديك <b>{rs.due.length}</b> سؤالاً للمراجعة اليوم. الجلسة تضم {dueItems.length} سؤالاً، تبدأ بالأضعف (حوالي {Math.max(3, Math.round(dueItems.length * 0.6))} دقائق).
            </p>
            <button type="button" className="ur2-btn red" onClick={() => setSession(dueItems)}>
              ابدأ المراجعة ←
            </button>
          </>
        ) : rs.all.length ? (
          <p className="ur2-okbox">✅ لا توجد أسئلة مستحقة الآن. {nextDue ? 'المراجعة القادمة: ' + nextDue + '.' : 'كل أسئلتك متقنة!'}</p>
        ) : (
          <p className="ur2-muted">
            طابور المراجعة فارغ حتى الآن. حلّ تمارين وحدات A1.2 أو A1.3 واختبارات الإتقان: كل خطأ سيظهر هنا تلقائياً للمراجعة في الوقت المناسب.
          </p>
        )}
      </div>

      <div className="ur2-grid two">
        <div className="ur2-card">
          <h3 style={{ marginTop: 0 }}>📅 جدول المراجعة (7 أيام)</h3>
          <div className="rv-week">
            {week.map(x => (
              <div key={x.d} title={x.q + ' سؤال · ' + x.w + ' كلمة'}>
                <span>{x.q + x.w || ''}</span>
                <i className="q" style={{ height: (60 * x.q) / maxW + 'px' }} />
                <i className="w" style={{ height: (60 * x.w) / maxW + 'px' }} />
                <small>{x.label}</small>
              </div>
            ))}
          </div>
          <small className="ur2-muted">
            <span className="rv-dot q" /> أسئلة · <span className="rv-dot w" /> كلمات
          </small>
        </div>
        <div className="ur2-card">
          <h3 style={{ marginTop: 0 }}>🃏 حالة مفرداتك</h3>
          <div className="rv-vocab">
            <div>
              <b>{vs.learned}</b>
              <small>تعلّمتها</small>
            </div>
            <div className="ok">
              <b>{vs.remembered.length}</b>
              <small>تتذكرها</small>
            </div>
            <div className="bad">
              <b>{vs.weak.length}</b>
              <small>تخطئ بها</small>
            </div>
            <div className="warn">
              <b>{vs.forgotten.length}</b>
              <small>نسيتها</small>
            </div>
          </div>
          {[...vs.forgotten, ...vs.weak].length > 0 && (
            <p className="rv-words" dir="ltr" lang="fr">
              {[...vs.forgotten, ...vs.weak].slice(0, 14).join(' · ')}
            </p>
          )}
          {onGo && (
            <button type="button" className="ur2-btn" onClick={() => onGo('flashcards')}>
              جلسة اليوم: {Math.min(20, vs.due.length)} كلمة من {vs.due.length} مستحقة ←
            </button>
          )}
        </div>
      </div>

      {bySrc.length > 0 && (
        <div className="ur2-card">
          <h3 style={{ marginTop: 0 }}>🧭 أين تقع أخطاؤك؟</h3>
          <table className="ur2-table">
            <tbody>
              <tr>
                <td>
                  <b>المصدر</b>
                </td>
                <td>في الطابور</td>
                <td>مستحق اليوم</td>
                <td>مرات الخطأ</td>
              </tr>
              {bySrc.map(([src, x]) => (
                <tr key={src}>
                  <td dir="auto">{src}</td>
                  <td>{x.n}</td>
                  <td>{x.due ? <b>{x.due}</b> : '—'}</td>
                  <td>{x.ko}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <details>
            <summary className="ur2-muted">كيف تعمل الصناديق؟</summary>
            <p className="small">
              {BOX_AR.map((b, i) => 'الصندوق ' + i + ': ' + b + (i < 5 ? ' (يعود بعد ' + SRS_DAYS[i] + ' يوم)' : '')).join(' · ')}
            </p>
          </details>
        </div>
      )}
    </div>
  );
}

function Stat({ icon, label, value }: { icon: string; label: string; value: number }) {
  return (
    <div className="ur2-card ur2-stat">
      <div>
        <small className="ur2-muted">{label}</small>
        <div className="ur2-part">{value}</div>
      </div>
      <span className="ur2-stat-ic">{icon}</span>
    </div>
  );
}
