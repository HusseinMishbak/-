// منهج A2 — يستعمل واجهة المنهج نفسها (A13Course) مع بيانات A2 وتقدّم منفصل (مفاتيح a2-*)
import A13Course, { type CourseCfg } from './A13Course';
import { A2_UNITS } from './a2Data';

const A2_CFG: CourseCfg = {
  units: A2_UNITS,
  key: 'a2',
  label: 'A2',
  kicker: 'PARCOURS A2 · VERS LE DELF A2',
  title: 'المستوى A2 — التواصل في مواقف الحياة والحكي عن الماضي والمستقبل',
  intro:
    'عشر وحدات تنقلك من A1 إلى A2: الماضي الناقص والحكاية، السكن والحي، الصحة والنصائح، المستقبل والشرط، العمل والمقابلة، الخدمات والشكاوى، الإعلام والمقارنة، البيئة والرأي، ثم مراجعة شاملة لـ DELF A2. في كل وحدة مراجعة لما سبق، وأخطاء المتعلم العربي، ومهام على نمط DELF A2، واختبار إتقان حقيقي.',
  finalName: 'الاختبار النهائي A2',
  finalFr: 'Bilan final A2',
  finalText:
    '30 سؤالاً من وحدات A2 كلها (ثلاثة أسئلة من كل وحدة: قواعد، مفردات، إملاء، قراءة). بلا تصحيح أثناء الحل، ثم تحليل لأخطائك. 80% فأكثر = أنت جاهز للتدرّب على امتحان DELF A2.',
  finalCta: '🎓 انتقل إلى قسم الامتحانات',
  finalTarget: 'delf-official',
  cls: 'a2',
  delfLevel: 'A2',
};

export default function A2Course({ onGo }: { onGo?: (section: string) => void }) {
  return <A13Course onGo={onGo} cfg={A2_CFG} />;
}
