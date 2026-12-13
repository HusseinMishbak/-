// شريط موحّد لأقسام الامتحانات والاختبارات
export const EXAM_SECTIONS = ['placement', 'delf-official', 'a11-exams', 'practice', 'five-day-plan'];
const TABS: [string, string, string][] = [
  ['placement', '🎯', 'تحديد المستوى'],
  ['delf-official', '🎓', 'امتحانات DELF A1–B2'],
  ['a11-exams', '📝', 'نماذج A1.1'],
  ['practice', '✍️', 'تمارين الدروس'],
  ['five-day-plan', '📅', 'خطة 5 أيام قبل الامتحان'],
];

export default function ExamTabs({ section, onGo }: { section: string; onGo: (s: string) => void }) {
  return (
    <div className="ur2 ur2-examtabs" dir="rtl" role="tablist" aria-label="الامتحانات والاختبارات">
      <b className="ur2-examtabs-title">🏁 الامتحانات والاختبارات</b>
      <div className="ur2-examtabs-row">
        {TABS.map(([id, ic, label]) => (
          <button type="button" role="tab" aria-selected={section === id} key={id} className={'ur2-chip' + (section === id ? ' on' : '')} onClick={() => { onGo(id); window.scrollTo(0, 0); }}>
            {ic} {label}
          </button>
        ))}
      </div>
      <small className="ur2-muted">الاختبار الختامي لكل مستوى تجده في «المنهج» داخل بطاقة المستوى.</small>
    </div>
  );
}
