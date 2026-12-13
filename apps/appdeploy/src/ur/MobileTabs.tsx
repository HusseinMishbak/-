// شريط تنقّل سفلي على الهاتف لأهم خمسة أقسام — «منهجي» يفتح المنهج الذي يدرسه المتعلم الآن
import { getJourney, unitsMastered, a12DoneList } from './journey';
import { useTracker } from './tracker';

const COURSES = ['a12-course', 'a13-course', 'a2-course', 'b1-course', 'course'];

// المحطة الحالية من المسار الموحّد (يحسبه App)؛ وإلا أول منهج لم تُتقن كل وحداته
function currentCourse(lessons: Record<string, { score: number }>): string {
  const j = getJourney().current;
  if (j) return j.sec;
  if (unitsMastered(lessons, 'a12-', 12, a12DoneList()) < 12) return 'a12-course';
  if (unitsMastered(lessons, 'a13-', 10) < 10) return 'a13-course';
  return 'a2-course';
}

export default function MobileTabs({ section, onGo }: { section: string; onGo: (s: string) => void }) {
  const st = useTracker();
  const tabs: [string, string, string, string[]][] = [
    ['home', '🏠', 'الرئيسية', ['home']],
    [currentCourse(st.lessons), '📘', 'منهجي', COURSES],
    ['review', '🔁', 'المراجعة', ['review']],
    ['life-simulation', '🗣️', 'المحاكاة', ['life-simulation']],
    ['ai-teacher', '🤖', 'الأستاذ', ['ai-teacher']],
    ['my-path', '🧭', 'مساري', ['my-path', 'progress']],
  ];
  return (
    <nav className="ur2-tabbar" aria-label="التنقل السريع" dir="rtl">
      {tabs.map(([id, ic, label, act]) => {
        const on = act.includes(section);
        const open = () => {
          const j = getJourney().current;
          if (id === 'course' && j) {
            try {
              sessionStorage.setItem('ur-open-track', j.cefr);
            } catch {
              // ignore
            }
          }
          if (j && j.nextUnit && j.unitKey && id === j.sec) {
            try {
              localStorage.setItem('ur-' + j.unitKey + '-unit', j.nextUnit);
            } catch {
              // ignore
            }
          }
          onGo(id);
        };
        return (
          <button type="button" key={label} className={on ? 'on' : ''} onClick={open} aria-label={label} title={label} aria-current={on ? 'page' : undefined}>
            <span>{ic}</span>
            <small>{label}</small>
          </button>
        );
      })}
    </nav>
  );
}
