import { useCallback, useEffect, useState } from 'react';
import { api } from '@appdeploy/client';
import { DELF_OFFICIAL } from './delfData';
import { DELF_EXTRA } from './delfExtra';
import { LESSONS_PLUS } from './lessonData';
import { decodeCode } from './tracker';

type Summary = { done: number; attempts?: number; avg: number; latestAvg?: number; level: string; minutes: number; streak: number; delf: Record<string, number>; podcast: number; words: number; updated: string; xp?: number; mastery?: { level: string; pct: number }; a12Done?: number; a12Mastered?: number; a13Done?: number; reviewDue?: number; weakVocab?: number; savedVocab?: number; delfSkills?: number[] | null; weakestSkill?: string };
type Student = { id: string; name: string; email: string; summary: Summary };
type Request = { userId: string; displayName: string; email: string };
type Overview = { code: string; students: Student[]; all?: Student[]; requests?: Request[]; role: string };

const TITLES: Record<string, string> = Object.fromEntries([...DELF_OFFICIAL, ...DELF_EXTRA].map(x => [x.id, x.lv + (x.id.endsWith('-s2') ? '·2' : '')]));

function Roster({ list }: { list: Student[] }) {
  if (!list.length) return <p className="ur2-muted">لا يوجد طلاب بعد.</p>;
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="ur2-table">
        <tbody>
          <tr>
            <td><b>الطالب</b></td>
            <td><b>المستوى</b></td>
            <td><b>إتقان المستوى</b></td>
            <td><b>XP</b></td>
            <td><b>وحدات متقنة</b></td>
            <td><b>المحاولات</b></td>
            <td><b>أفضل متوسط إتقان</b></td>
            <td><b>آخر متوسط إتقان</b></td>
            <td><b>A1.2 مكتمل</b></td>
            <td><b>A1.2 متقن</b></td>
            <td><b>A1.3 متقن</b></td>
            <td><b>مراجعة مستحقة</b></td>
            <td><b>مفردات ضعيفة</b></td>
            <td><b>أضعف مهارة DELF</b></td>
            <td><b>دقائق الأسبوع</b></td>
            <td><b>أيام متتالية</b></td>
            <td><b>كلمات</b></td>
            <td><b>بودكاست</b></td>
            <td><b>DELF</b></td>
            <td><b>آخر نشاط</b></td>
          </tr>
          {list.map(s => {
            const x = s.summary || ({} as Summary);
            return (
              <tr key={s.id}>
                <td>
                  {s.name}
                  <br />
                  <small className="ur2-muted" dir="ltr">{s.email}</small>
                </td>
                <td>{x.level || '—'}</td>
                <td>{x.mastery ? x.mastery.pct + '% (' + x.mastery.level + ')' : '—'}</td>
                <td>{x.xp || 0}</td>
                <td>{(x.done || 0) + '/22'}</td>
                <td>{x.attempts ?? x.done ?? 0}</td>
                <td>{(x.avg || 0) + '%'}</td>
                <td>{(x.latestAvg ?? x.avg ?? 0) + '%'}</td>
                <td>{(x.a12Done ?? 0) + '/12'}</td>
                <td>{(x.a12Mastered ?? 0) + '/12'}</td>
                <td>{(x.a13Done ?? 0) + '/10'}</td>
                <td>{x.reviewDue ?? 0}</td>
                <td>{x.weakVocab ?? 0}</td>
                <td>{x.weakestSkill || '—'}</td>
                <td>{x.minutes || 0}</td>
                <td>{x.streak || 0}</td>
                <td>{x.words || 0}<br /><small className="ur2-muted">{x.savedVocab || 0} أضيفت للمراجعة</small></td>
                <td>{x.podcast || 0}</td>
                <td dir="ltr">{Object.entries(x.delf || {}).map(([k, v]) => (TITLES[k] || k) + ' ' + v).join(' · ') || '—'}</td>
                <td dir="ltr">{String(x.updated || '').slice(0, 10)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function TeacherPanel({ role }: { role: string }) {
  const isStaff = role === 'teacher' || role === 'admin';
  const [data, setData] = useState<Overview | null>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');

  const load = useCallback(() => {
    if (!isStaff) return;
    setBusy(true);
    setErr('');
    api.get('/api/teacher/overview').then(
      r => {
        setData(r.data as Overview);
        setBusy(false);
      },
      () => {
        setErr('تعذّر تحميل بيانات الطلاب. أعد المحاولة بعد قليل.');
        setBusy(false);
      },
    );
  }, [isStaff]);
  useEffect(load, [load]);

  const decide = (userId: string, approve: boolean) => {
    api.post('/api/admin/' + (approve ? 'approve' : 'reject') + '-teacher/' + userId).then(load, () => setErr('تعذّر تنفيذ الطلب.'));
  };

  const read = decodeCode(code);
  return (
    <div className="page ur2" dir="rtl">
      <div className="ur2-hero ep">
        <span className="ur2-kicker">👩‍🏫 Espace enseignant</span>
        <h1>مساحة المدرّس</h1>
        <p>شارك رمزك مع طلابك؛ تظهر هنا مؤشرات التعلّم التي يشاركها الطالب: إتقان A1.2 وA1.3، الكلمات المحفوظة، المراجعة المستحقة، أضعف مهارة في DELF، الدقائق والنتائج. لا تعرض هذه اللوحة نصوص الكتابة أو التسجيلات الصوتية.</p>
      </div>

      {!isStaff && (
        <div className="ur2-card">
          <h3 style={{ marginTop: 0 }}>حسابك حساب طالب</h3>
          <p>لوحة متابعة الطلاب متاحة للمدرّسين بعد موافقة الإدارة. إن كنت مدرّساً، سجّل الخروج ثم أعد الدخول واختر «أرغب بطلب حساب مدرّس» عند إكمال الملف، أو تواصل مع إدارة المنصة.</p>
          <p className="ur2-muted small">إن كان لديك رمز مدرّس، أدخله في صفحة «تقدّمي» ليتابع مدرّسك تقدّمك.</p>
        </div>
      )}

      {isStaff && (
        <>
          {err && <p className="ur2-note">{err}</p>}
          <div className="ur2-card">
            <div className="ur2-row between">
              <h3 style={{ margin: 0 }}>🔑 رمزك للطلاب</h3>
              <button type="button" className="ur2-btn ghost sm" onClick={load} disabled={busy}>
                {busy ? '…' : '↻ تحديث'}
              </button>
            </div>
            {data ? (
              <div className="ur2-row">
                <span className="ur2-code" dir="ltr">{data.code}</span>
                <button type="button" className="ur2-btn sm" onClick={() => navigator.clipboard?.writeText(data.code).then(() => setMsg('✓ تم النسخ'))}>
                  📋 نسخ
                </button>
                {msg && <small>{msg}</small>}
              </div>
            ) : (
              <p className="ur2-muted">{busy ? 'جارٍ التحميل…' : '—'}</p>
            )}
          </div>

          <div className="ur2-card">
            <h3 style={{ marginTop: 0 }}>📋 طلابي ({data?.students.length || 0})</h3>
            {data && <Roster list={data.students} />}
          </div>

          {role === 'admin' && data?.requests && (
            <div className="ur2-card">
              <h3 style={{ marginTop: 0 }}>🛡️ طلبات حسابات المدرّسين ({data.requests.length})</h3>
              {data.requests.length ? (
                data.requests.map(r => (
                  <div className="ur2-row between" key={r.userId} style={{ borderBottom: '1px solid #e5e9f2', paddingBottom: 8 }}>
                    <span>
                      <b>{r.displayName}</b> <small className="ur2-muted" dir="ltr">{r.email}</small>
                    </span>
                    <span className="ur2-row" style={{ margin: 0 }}>
                      <button type="button" className="ur2-btn green sm" onClick={() => decide(r.userId, true)}>
                        ✓ موافقة
                      </button>
                      <button type="button" className="ur2-btn ghost sm" onClick={() => decide(r.userId, false)}>
                        ✕ رفض
                      </button>
                    </span>
                  </div>
                ))
              ) : (
                <p className="ur2-muted">لا توجد طلبات معلّقة.</p>
              )}
            </div>
          )}

          {role === 'admin' && data?.all && (
            <div className="ur2-card">
              <h3 style={{ marginTop: 0 }}>🌍 كل الدارسين في المنصة ({data.all.length})</h3>
              <Roster list={data.all} />
            </div>
          )}
        </>
      )}

      <div className="ur2-card">
        <h3 style={{ marginTop: 0 }}>🔍 قراءة رمز تقدّم طالب</h3>
        <p className="ur2-muted small">للطلاب الذين لا يستخدمون الحساب: يرسل الطالب «رمز التقدّم» من صفحة تقدّمي، فتلصقه هنا.</p>
        <input className="ur2-input wide" dir="ltr" placeholder="…" value={code} onChange={e => setCode(e.target.value)} />
        {code.trim() &&
          (read ? (
            <p className="ur2-okbox" style={{ display: 'block', marginTop: 10 }}>
              المستوى: <b>{read.level || '—'}</b> · وحدات A1.2/A1.3 المتقنة: <b>{Object.entries(read.lessons || {}).filter(([k, v]) => /^(a12|a13)-u\d{2}$/.test(k) && v.score >= 80).length}/22</b> · المتوسط:{' '}
              <b>
                {(() => {
                  const sc = Object.entries(read.lessons || {}).filter(([k]) => /^(a12|a13)-u\d{2}$/.test(k)).map(([, x]) => x.score);
                  return sc.length ? Math.round(sc.reduce((a, b) => a + b, 0) / sc.length) : 0;
                })()}
                %
              </b>{' '}
              · بودكاست: <b>{Object.keys(read.podcast || {}).length}</b> · DELF:{' '}
              <span dir="ltr">{Object.entries(read.delf || {}).map(([k, v]) => (TITLES[k] || k) + ' ' + v.total).join(' · ') || '—'}</span>
            </p>
          ) : (
            <p className="ur2-note">رمز غير صالح.</p>
          ))}
      </div>
    </div>
  );
}
