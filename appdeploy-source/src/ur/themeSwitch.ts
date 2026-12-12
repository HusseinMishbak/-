// مفتاح الهوية المطوَّرة (v2): معاينة آمنة قبل اعتمادها للجميع.
// ?theme=v2 يفعّلها ويحفظ الاختيار على هذا الجهاز، و?theme=classic يعيد الهوية الحالية.
import './theme-v2.css';

const KEY = 'ur-theme';
const FONTS =
  'https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,500;1,9..144,400;1,9..144,500&display=swap';

export function installTheme() {
  let theme = 'classic';
  try {
    const q = new URLSearchParams(window.location.search).get('theme');
    if (q === 'v2' || q === 'classic') localStorage.setItem(KEY, q);
    theme = localStorage.getItem(KEY) || 'classic';
  } catch {
    // التخزين غير متاح: نبقى على الهوية الحالية
  }
  if (theme !== 'v2') return;
  document.documentElement.dataset.theme = 'v2';
  if (!document.querySelector('link[data-ur-theme-fonts]')) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = FONTS;
    l.setAttribute('data-ur-theme-fonts', '');
    document.head.appendChild(l);
  }
}

export function themeIsV2() {
  return typeof document !== 'undefined' && document.documentElement.dataset.theme === 'v2';
}
