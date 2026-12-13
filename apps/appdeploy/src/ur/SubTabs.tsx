// تبويبات فرعية لصفحات مدموجة في القائمة (مساري/تقدّمي، المفردات/البطاقات)
export default function SubTabs({ items, section, onGo }: { items: [string, string][]; section: string; onGo: (s: string) => void }) {
  return (
    <div className="ur2 subtabs" dir="rtl" role="tablist">
      {items.map(([id, label]) => (
        <button type="button" key={id} role="tab" aria-selected={section === id} className={'ur2-chip' + (section === id ? ' on' : '')} onClick={() => onGo(id)}>
          {label}
        </button>
      ))}
    </div>
  );
}
