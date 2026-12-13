// منهج B1 — يستعمل واجهة المنهج نفسها (A13Course) مع بيانات B1 وتقدّم منفصل (مفاتيح b1-*)
import A13Course, { type CourseCfg } from './A13Course';
import { B1_UNITS } from './b1Data';

const B1_CFG: CourseCfg = {
  units: B1_UNITS,
  key: 'b1',
  label: 'B1',
  kicker: 'PARCOURS B1 · VERS LE DELF B1',
  title: 'المستوى B1 — الاستقلالية: الحكي والرأي والمراسلة',
  intro:
    'ست وحدات تنقلك من A2 إلى B1: الحكي عن مسارك وتجاربك، المشاريع والمستقبل وgérondif، الرأي والحجاج، العمل والرسالة الرسمية وplus-que-parfait، الإعلام ونقل الكلام، ثم البيئة وsubjonctif والاستعداد لـ DELF B1. في كل وحدة مراجعة، وأخطاء المتعلم العربي، ومهام بنمط DELF B1 (كتابة 160 كلمة)، واختبار إتقان.',
  finalName: 'الاختبار النهائي B1',
  finalFr: 'Bilan final B1',
  finalText:
    '18 سؤالاً من وحدات B1 كلها (ثلاثة أسئلة من كل وحدة: قواعد، مفردات، إملاء، قراءة). بلا تصحيح أثناء الحل، ثم تحليل لأخطائك. 80% فأكثر = أنت جاهز للتدرّب على امتحان DELF B1.',
  finalCta: '🎓 انتقل إلى قسم الامتحانات',
  finalTarget: 'delf-official',
  cls: 'b1',
  delfLevel: 'B1',
};

export default function B1Course({ onGo }: { onGo?: (section: string) => void }) {
  return <A13Course onGo={onGo} cfg={B1_CFG} />;
}
