// صياغة الأعداد مع المعدود بالعربية: [مفرد، مثنى، جمع 3–10، تمييز 11+]
export function arCount(n: number, f: [string, string, string, string]): string {
  if (n === 1) return f[0];
  if (n === 2) return f[1];
  if (n >= 3 && n <= 10) return n + ' ' + f[2];
  if (n === 0) return '0 ' + f[2];
  return n + ' ' + f[3];
}
export const DAYS: [string, string, string, string] = ['يوم واحد', 'يومان', 'أيام', 'يوماً'];
export const LESSONS: [string, string, string, string] = ['درس واحد', 'درسان', 'دروس', 'درساً'];
export const QUESTIONS: [string, string, string, string] = ['سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً'];
export const AXES: [string, string, string, string] = ['محور واحد', 'محوران', 'محاور', 'محوراً'];
