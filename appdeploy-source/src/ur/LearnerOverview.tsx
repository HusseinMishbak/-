import { LESSONS_PLUS } from './lessonData';
import { reviewStats, streak, today, useTracker, vocabStats, weekMinutes } from './tracker';

// «أين أنا؟» — لوحة مبنية على بيانات الطالب الفعلية فقط؛ ما لا بيانات له يظهر «لا بيانات بعد» بدل رقم شكلي
const A12: [string, string][] = [
  ['u01', 'الروتين اليومي والوقت'], ['u02', 'العائلة ووصف الأشخاص'], ['u03', 'المنزل والغرف'], ['u04', 'المدينة والاتجاهات'],
  ['u05', 'التسوق والملابس'], ['u06', 'الطعام والمطعم'], ['u07', 'الأيام والمواعيد'], ['u08', 'الصحة والجسم والصيدلية'],
  ['u09', 'الطقس والهوايات'], ['u10', 'السفر والفندق'], ['u11', 'الدراسة والعمل'], ['u12', 'التواصل والرسائل والمراجعة'],
];
const A13: [string, string][] = [
  ['u01', 'أنا ومساري'], ['u02', 'عطلة نهاية الأسبوع (الماضي مع avoir)'], ['u03', 'رحلة ومغامرة (الماضي مع être)'], ['u04', 'الخطط والدعوات'],
  ['u05', 'المقارنة والاختيار'], ['u06', 'الضمائر في الحياة اليومية'], ['u07', 'المعاملات العملية والاستمارات'], ['u08', 'الأذواق والآراء والتبرير'],
  ['u09', 'التعليمات والنصائح (الأمر)'], ['u10', 'المراجعة الشاملة والتحضير لـ DELF A1'],
];
import { getJourney } from './journey';
// عناوين وحدات A2 فقط (دون تحميل محتوى المنهج كاملاً في الصفحة الرئيسية)
const A2: [string, string][] = [
  ['u01', 'ذكريات الطفولة'], ['u02', 'أحكي قصة'], ['u03', 'سكني وحيّي'], ['u04', 'الصحة والعافية'], ['u05', 'المستقبل والمشاريع'],
  ['u06', 'العمل والسيرة الذاتية'], ['u07', 'الخدمات والشكاوى'], ['u08', 'الإعلام والمقارنة'], ['u09', 'البيئة والرأي'], ['u10', 'المراجعة الشاملة والتحضير لـ DELF A2'],
];
const SKILLS = ['🎧 الاستماع', '📖 القراءة', '✍️ الكتابة', '🗣️ المحادثة'];
const SKILL_TARGETS = ['podcast100', 'a12-course', 'ai-teacher', 'pron-lab'];

function a12DoneList(): string[] {
  try {
    return JSON.parse(localStorage.getItem('urf-a12-done') || '[]') as string[];
  } catch {
    return [];
  }
}
function dailyGoal(): number {
  try {
    const m = Number((JSON.parse(localStorage.getItem('ur-onboard-v1') || '{}') as { minutes?: number }).minutes);
    return m > 0 ? m : 20;
  } catch {
    return 20;
  }
}

export default function LearnerOverview({ onGo }: { onGo?: (s: string) => void }) {
  const st = useTracker();
  const sc = (k: string) => st.lessons[k]?.score;
  const done12 = Array.from(new Set([...a12DoneList(), ...(st.courseDone?.a12 || [])]));
  const a12ok = A12.filter(([id]) => (sc('a12-' + id) ?? 0) >= 80);
  const a13ok = A13.filter(([id]) => (sc('a13-' + id) ?? 0) >= 80);
  const next12 = A12.find(([id]) => !a12ok.some(x => x[0] === id));
  const next13 = A13.find(([id]) => !a13ok.some(x => x[0] === id));
  const a2ok = A2.filter(([id]) => (sc('a2-' + id) ?? 0) >= 80);
  const next2 = A2.find(([id]) => !a2ok.some(x => x[0] === id));
  const cur0 = next12 ? { course: 'A1.2', id: next12[0], title: next12[1], n: A12.indexOf(next12) + 1, total: 12, sec: 'a12-course' } : next13 ? { course: 'A1.3', id: next13[0], title: next13[1], n: A13.indexOf(next13) + 1, total: 10, sec: 'a13-course' } : next2 ? { course: 'A2', id: next2[0], title: next2[1], n: A2.indexOf(next2) + 1, total: A2.length, sec: 'a2-course' } : null;
  // المسار الموحّد: إن كانت المحطة الحالية دروساً حسب المستوى (Pré-A1، A1.1، B1…) فهي التالية
  const jc = getJourney().current;
  const cur = jc && jc.kind === 'track' ? { course: jc.label, id: '', title: jc.desc, n: Math.min(jc.done + 1, jc.total), total: jc.total, sec: 'course', track: jc.cefr } : cur0 ? { ...cur0, track: '' } : null;
  const curScore = cur && cur.sec !== 'course' ? sc((cur.course === 'A1.2' ? 'a12-' : cur.course === 'A1.3' ? 'a13-' : 'a2-') + cur.id) : undefined;

  // المهارات الأربع من امتحانات DELF المحفوظة (كل جزء من 25)
  const delf = Object.values(st.delf).filter(r => Array.isArray(r.parts) && r.parts.length === 4);
  const skill = [0, 1, 2, 3].map(i => (delf.length ? Math.round((delf.reduce((s, r) => s + (Number(r.parts[i]) || 0), 0) / delf.length) * 4) : null));
  const weakestSkillIndex = skill.reduce<number>((best, value, index) => {
    if (value === null) return best;
    return best < 0 || value < (skill[best] ?? 101) ? index : best;
  }, -1);
  const pronAvg = st.pron.n ? Math.round((st.pron.sum || 0) / st.pron.n) : null;
  const vs = vocabStats();
  const rs = reviewStats();
  const unitScores = Object.entries(st.lessons).filter(([k]) => /^(a1[23]|a2)-u\d\d$/.test(k)).map(([, v]) => v.score);
  const unitAvg = unitScores.length ? Math.round(unitScores.reduce((a, b) => a + b, 0) / unitScores.length) : null;
  const reviewAcc = rs.all.length ? Math.round((100 * rs.all.reduce((s, [, r]) => s + r.ok, 0)) / Math.max(1, rs.all.reduce((s, [, r]) => s + r.ok + r.ko, 0))) : null;

  const mocks = Array.from({ length: 10 }, (_, i) => 'a1-m' + (i + 1));
  const mocksDone = mocks.filter(id => st.delf[id]);
  const mocksPass = mocksDone.filter(id => st.delf[id].pass);
  const finalScore = sc('a13-final');
  const nextTest =
    finalScore === undefined && a13ok.length >= 8
      ? { t: 'الاختبار النهائي A1 (30 سؤالاً)', sec: 'a13-course', final: true }
      : mocksDone.length < 10
        ? { t: 'DELF A1 — Mock ' + (mocks.indexOf(mocks.find(id => !st.delf[id]) || 'a1-m1') + 1), sec: 'delf-official', final: false }
        : { t: 'امتحان DELF جديد من المولّد', sec: 'delf-official', final: false };

  // نقاط الضعف: من بيانات فعلية فقط
  const weak: string[] = [];
  const valid = skill.filter((x): x is number => x !== null);
  if (valid.length) {
    const w = skill.indexOf(Math.min(...valid));
    if ((skill[w] ?? 100) < 70) weak.push(SKILLS[w] + ': ' + skill[w] + '% في امتحانات DELF');
  }
  [...A12.map(([id, t]) => ['a12-' + id, 'A1.2 · ' + t]), ...A13.map(([id, t]) => ['a13-' + id, 'A1.3 · ' + t]), ...A2.map(([id, t]) => ['a2-' + id, 'A2 · ' + t])]
    .filter(([k]) => sc(k) !== undefined && (sc(k) ?? 0) < 80)
    .slice(0, 3)
    .forEach(([k, t]) => weak.push(t + ': ' + sc(k) + '% في اختبار الإتقان'));
  if (rs.due.length) weak.push(rs.due.length + ' سؤالاً أخطأت فيه ينتظر المراجعة');
  if (vs.forgotten.length) weak.push(vs.forgotten.length + ' كلمة كنت تعرفها ثم نسيتها');
  LESSONS_PLUS.filter(l => st.lessons[l.id] && st.lessons[l.id].score < 70)
    .slice(0, 2)
    .forEach(l => weak.push('درس «' + l.fr + '»: ' + st.lessons[l.id].score + '%'));

  const goal = dailyGoal();
  const todayMin = st.minutes[today()] || 0;

  const go = (sec: string, unit?: string, course?: string) => {
    try {
      if (unit && course === 'A1.2') sessionStorage.setItem('ur-a12-unit', unit);
      if (unit && course === 'A1.3') localStorage.setItem('ur-a13-unit', unit);
      if (unit && course === 'A2') localStorage.setItem('ur-a2-unit', unit);
    } catch {
      // ignore
    }
    onGo?.(sec);
  };

  return (
    <div className="lo" dir="rtl">
      <div className="lo-top">
        <div className="ur2-card lo-where">
          <small className="ur2-muted">📍 أين أنا؟</small>
          <h2>
            المستوى {st.level || 'A1'} · {cur ? (cur.sec === 'course' ? cur.course + ' — الدرس ' : 'منهج ' + cur.course + ' — الوحدة ') + cur.n + '/' + cur.total : 'أنهيت كل محطات المسار 🎉'}
          </h2>
          {cur ? (
            <>
              <p>
                <b>الدرس التالي المقترح:</b> {cur.title}
                {curScore !== undefined && <span className="ur2-muted"> (آخر نتيجة إتقان {curScore}% — المطلوب 80%)</span>}
              </p>
              <div className="ur2-row">
                <button type="button" className="ur2-btn red" onClick={() => { if (cur.track) { try { sessionStorage.setItem('ur-open-track', cur.track); } catch { /* ignore */ } } go(cur.sec, cur.id, cur.course); }}>
                  ▶ تابع التعلّم
                </button>
                {rs.due.length > 0 && (
                  <button type="button" className="ur2-btn" onClick={() => go('review')}>
                    🔁 راجع أولاً ({rs.due.length})
                  </button>
                )}
              </div>
            </>
          ) : (
            <p>
              انتقل إلى امتحانات DELF A1 التجريبية ثم إلى مستوى A2.
            </p>
          )}
        </div>
        <div className="ur2-card lo-today">
          <small className="ur2-muted">🎯 هدف اليوم</small>
          <b className="lo-big">
            {todayMin}/{goal} د
          </b>
          <div className="ur2-bar">
            <i style={{ width: Math.min(100, (100 * todayMin) / goal) + '%' }} />
          </div>
          <small>
            🔥 {streak()} يوم متتالٍ · {weekMinutes()} دقيقة هذا الأسبوع
          </small>
        </div>
      </div>

      <div className="ur2-card">
        <h3 style={{ marginTop: 0 }}>🚀 الطريق إلى DELF A1</h3>
        <Path label="منهج A1.2 (وحدات متقنة في اختبار ≥ 80%)" v={a12ok.length} max={12} />
        <Path label="وحدات A1.2 المكتملة بالأنشطة أو السجل السابق" v={done12.filter(id => A12.some(([unitId]) => unitId === id)).length} max={12} />
        <Path label="منهج A1.3 (وحدات متقنة في اختبار ≥ 80%)" v={a13ok.length} max={10} />
        <Path label="الاختبار النهائي A1" v={finalScore ?? 0} max={100} suffix="%" empty={finalScore === undefined ? 'لم يُجرَ بعد' : ''} />
        <Path label="امتحانات DELF A1 التجريبية (ناجح / مُجرى)" v={mocksPass.length} max={10} extra={' · مُجرى ' + mocksDone.length} />
        <Path label="ثم: منهج A2 (وحدات متقنة ≥ 80%)" v={a2ok.length} max={A2.length} />
        <p className="ur2-muted small">
          📝 الاختبار القادم: <b>{nextTest.t}</b>{' '}
          {onGo && (
            <button type="button" className="ur2-btn ghost sm" onClick={() => go(nextTest.sec)}>
              اذهب ←
            </button>
          )}
        </p>
      </div>

      <div className="ur2-grid two">
        <div className="ur2-card">
          <h3 style={{ marginTop: 0 }}>📊 تقدّم المهارات</h3>
          {SKILLS.map((s, i) => (
            <Skill key={s} label={s} v={skill[i]} note={delf.length ? 'من ' + delf.length + ' امتحان DELF' : 'أجرِ امتحان DELF واحداً لقياسها'} />
          ))}
          <Skill label="🔊 النطق" v={pronAvg} note={st.pron.n ? st.pron.n + ' محاولة في مختبر النطق' : 'تدرّب في مختبر النطق'} />
          <Skill label="🃏 المفردات" v={vs.learned ? Math.round((100 * vs.remembered.length) / vs.learned) : null} note={vs.learned ? vs.remembered.length + ' كلمة محفوظة من ' + vs.learned : 'ابدأ بطاقات المفردات'} />
          <Skill label="📐 القواعد والتمارين" v={unitAvg} note={unitScores.length ? 'متوسط ' + unitScores.length + ' اختبار إتقان' + (reviewAcc !== null ? ' · دقة المراجعة ' + reviewAcc + '%' : '') : 'أنجز اختبار إتقان وحدة'} />
        </div>
        <div className="ur2-card">
          <h3 style={{ marginTop: 0 }}>⚠️ ما يحتاج إلى تحسين</h3>
          {weak.length ? (
            <ul className="lo-weak">
              {weak.slice(0, 6).map(w => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          ) : (
            <p className="ur2-muted">لا توجد بيانات كافية بعد لتحديد نقاط ضعفك. أنجز اختبار إتقان أو امتحاناً تجريبياً.</p>
          )}
          {onGo && (
            <div className="ur2-row">
              <button type="button" className="ur2-btn sm" onClick={() => go('review')}>
                🔁 المراجعة الذكية
              </button>
              <button type="button" className="ur2-btn ghost sm" onClick={() => {
                  try {
                    sessionStorage.setItem('ur-ai-mode', 'review');
                  } catch {
                    // ignore
                  }
                  go('ai-teacher');
                }}>
                🤖 حلّل أخطائي مع المدرّس
              </button>
              {weakestSkillIndex >= 0 && (
                <button
                  type="button"
                  className="ur2-btn ghost sm"
                  onClick={() => go(SKILL_TARGETS[weakestSkillIndex])}
                >
                  🎯 جلسة تحسين: {SKILLS[weakestSkillIndex].split(' ').slice(1).join(' ')}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Path({ label, v, max, suffix = '', empty = '', extra = '' }: { label: string; v: number; max: number; suffix?: string; empty?: string; extra?: string }) {
  return (
    <div className="lo-path">
      <span>{label}</span>
      <div className="ur2-bar">
        <i style={{ width: Math.min(100, (100 * v) / max) + '%' }} />
      </div>
      <b>{empty || (suffix ? v + suffix : v + '/' + max) + extra}</b>
    </div>
  );
}

function Skill({ label, v, note }: { label: string; v: number | null; note: string }) {
  return (
    <div className="lo-skill">
      <span>{label}</span>
      {v === null ? (
        <small className="ur2-muted">لا بيانات بعد</small>
      ) : (
        <>
          <div className="ur2-bar">
            <i style={{ width: v + '%' }} className={v >= 70 ? 'ok' : v >= 50 ? '' : 'bad'} />
          </div>
          <b>{v}%</b>
        </>
      )}
      <small className="ur2-muted lo-note">{note}</small>
    </div>
  );
}
