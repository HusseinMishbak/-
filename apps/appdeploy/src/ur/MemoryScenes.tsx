import { useState } from 'react';
import { ArrowRight, Headphones, MapPin, RotateCcw, Volume2 } from 'lucide-react';

export type MemorySceneKey = 'room' | 'kitchen' | 'market';

export type MemorySceneWord = {
  id: string;
  fr: string;
  ar: string;
  emoji: string;
  level: string;
  category: string;
  context: string;
  exampleFr: string;
  exampleAr: string;
  top: number;
  left: number;
};

type SceneDefinition = {
  label: string;
  french: string;
  subtitle: string;
  instruction: string;
  items: MemorySceneWord[];
};

export const MEMORY_SCENES: Record<MemorySceneKey, SceneDefinition> = {
  room: {
    label: 'غرفة المعيشة',
    french: 'Le salon',
    subtitle: 'في المنزل · À la maison',
    instruction: 'ابحث عن الأشياء في الغرفة، ثم اضغط على كل شيء لاكتشاف اسمه واستخدامه.',
    items: [
      { id: 'room-door', fr: 'une porte', ar: 'باب', emoji: '🚪', level: 'A1', category: 'المنزل', context: 'تدخل من الباب إلى الغرفة وتغلقه عند الخروج.', exampleFr: 'Je ferme la porte.', exampleAr: 'أغلق الباب.', top: 57, left: 91 },
      { id: 'room-window', fr: 'une fenêtre', ar: 'نافذة', emoji: '🪟', level: 'A1', category: 'المنزل', context: 'تسمح النافذة بدخول الضوء والهواء.', exampleFr: 'J’ouvre la fenêtre le matin.', exampleAr: 'أفتح النافذة صباحاً.', top: 18, left: 19 },
      { id: 'room-sofa', fr: 'un canapé', ar: 'أريكة', emoji: '🛋️', level: 'A1', category: 'الأثاث', context: 'نجلس على الأريكة للراحة أو مشاهدة التلفاز.', exampleFr: 'Le livre est sur le canapé.', exampleAr: 'الكتاب على الأريكة.', top: 70, left: 48 },
      { id: 'room-lamp', fr: 'une lampe', ar: 'مصباح', emoji: '💡', level: 'A1', category: 'الأثاث', context: 'يضيء المصباح الغرفة عندما يحل المساء.', exampleFr: 'J’allume la lampe.', exampleAr: 'أشغّل المصباح.', top: 34, left: 68 },
      { id: 'room-table', fr: 'une table', ar: 'طاولة', emoji: '🪑', level: 'A1', category: 'الأثاث', context: 'نضع الكتب أو الطعام على الطاولة.', exampleFr: 'La tasse est sur la table.', exampleAr: 'الفنجان على الطاولة.', top: 77, left: 23 },
      { id: 'room-chair', fr: 'une chaise', ar: 'كرسي', emoji: '🪑', level: 'A1', category: 'الأثاث', context: 'نجلس على الكرسي أثناء القراءة أو تناول الطعام.', exampleFr: 'La chaise est près de la table.', exampleAr: 'الكرسي قرب الطاولة.', top: 67, left: 10 },
      { id: 'room-book', fr: 'un livre', ar: 'كتاب', emoji: '📕', level: 'A1', category: 'أشياء يومية', context: 'نقرأ الكتاب لتعلم شيء جديد أو للاستمتاع.', exampleFr: 'Je lis un livre.', exampleAr: 'أقرأ كتاباً.', top: 53, left: 42 },
      { id: 'room-rug', fr: 'un tapis', ar: 'سجادة', emoji: '🟫', level: 'A1', category: 'المنزل', context: 'تغطي السجادة جزءاً من أرضية الغرفة.', exampleFr: 'Le tapis est rouge.', exampleAr: 'السجادة حمراء.', top: 89, left: 53 },
    ],
  },
  kitchen: {
    label: 'المطبخ',
    french: 'La cuisine',
    subtitle: 'في المنزل · À la maison',
    instruction: 'تجوّل بعينيك في المطبخ. اختر الأدوات والأطعمة لتربط الاسم الفرنسي بمكانه الحقيقي.',
    items: [
      { id: 'kitchen-fridge', fr: 'un réfrigérateur', ar: 'ثلاجة', emoji: '🧊', level: 'A1', category: 'أجهزة المطبخ', context: 'نحفظ الطعام والحليب داخل الثلاجة.', exampleFr: 'Le lait est dans le réfrigérateur.', exampleAr: 'الحليب في الثلاجة.', top: 55, left: 9 },
      { id: 'kitchen-plate', fr: 'une assiette', ar: 'صحن', emoji: '🍽️', level: 'A1', category: 'أدوات الطعام', context: 'نضع الطعام في الصحن قبل تناوله.', exampleFr: 'L’assiette est sur la table.', exampleAr: 'الصحن على الطاولة.', top: 67, left: 48 },
      { id: 'kitchen-cup', fr: 'une tasse', ar: 'فنجان', emoji: '☕', level: 'A1', category: 'أدوات الطعام', context: 'نشرب القهوة أو الشاي في الفنجان.', exampleFr: 'Je bois un café dans une tasse.', exampleAr: 'أشرب القهوة في فنجان.', top: 50, left: 66 },
      { id: 'kitchen-glass', fr: 'un verre', ar: 'كوب زجاجي', emoji: '🥛', level: 'A1', category: 'أدوات الطعام', context: 'نستخدم الكوب لشرب الماء أو العصير.', exampleFr: 'Je voudrais un verre d’eau.', exampleAr: 'أريد كوب ماء.', top: 51, left: 83 },
      { id: 'kitchen-spoon', fr: 'une cuillère', ar: 'ملعقة', emoji: '🥄', level: 'A1', category: 'أدوات الطعام', context: 'نأكل الحساء أو نحرك السكر بالملعقة.', exampleFr: 'Une cuillère, s’il vous plaît.', exampleAr: 'ملعقة من فضلك.', top: 72, left: 80 },
      { id: 'kitchen-knife', fr: 'un couteau', ar: 'سكين', emoji: '🔪', level: 'A1', category: 'أدوات الطعام', context: 'نستخدم السكين لتقطيع الطعام بحذر.', exampleFr: 'Le couteau est sur la table.', exampleAr: 'السكين على الطاولة.', top: 78, left: 64 },
      { id: 'kitchen-bread', fr: 'du pain', ar: 'خبز', emoji: '🥖', level: 'A1', category: 'الطعام', context: 'نشتري الخبز من المخبز ونتناوله مع الوجبات.', exampleFr: 'J’achète du pain frais.', exampleAr: 'أشتري خبزاً طازجاً.', top: 71, left: 29 },
      { id: 'kitchen-apple', fr: 'une pomme', ar: 'تفاحة', emoji: '🍎', level: 'A1', category: 'الفواكه', context: 'التفاحة فاكهة يمكن تناولها كوجبة خفيفة.', exampleFr: 'Je mange une pomme.', exampleAr: 'آكل تفاحة.', top: 58, left: 37 },
    ],
  },
  market: {
    label: 'السوق',
    french: 'Au marché',
    subtitle: 'التسوّق · Faire les courses',
    instruction: 'أنت في سوق فرنسي. اضغط على المنتجات التي تريد شراءها وتعلّم كيف تطلبها.',
    items: [
      { id: 'market-apple', fr: 'une pomme', ar: 'تفاحة', emoji: '🍎', level: 'A1', category: 'الفواكه', context: 'يمكنك طلب تفاحة واحدة أو عدة تفاحات.', exampleFr: 'Je voudrais trois pommes, s’il vous plaît.', exampleAr: 'أريد ثلاث تفاحات من فضلك.', top: 39, left: 18 },
      { id: 'market-tomato', fr: 'une tomate', ar: 'حبة طماطم', emoji: '🍅', level: 'A1', category: 'الخضروات', context: 'تُباع الطماطم في قسم الخضروات.', exampleFr: 'Je prends un kilo de tomates.', exampleAr: 'سآخذ كيلوغراماً من الطماطم.', top: 39, left: 39 },
      { id: 'market-bread', fr: 'une baguette', ar: 'خبز باغيت فرنسي', emoji: '🥖', level: 'A1', category: 'المخبوزات', context: 'الباغيت خبز فرنسي طويل ومقرمش.', exampleFr: 'Une baguette bien cuite, s’il vous plaît.', exampleAr: 'خبز باغيت مخبوز جيداً من فضلك.', top: 39, left: 61 },
      { id: 'market-milk', fr: 'du lait', ar: 'حليب', emoji: '🥛', level: 'A1', category: 'منتجات الألبان', context: 'تجد الحليب عادة في الثلاجة في المتجر.', exampleFr: 'Où est le lait ?', exampleAr: 'أين الحليب؟', top: 39, left: 82 },
      { id: 'market-cheese', fr: 'du fromage', ar: 'جبن', emoji: '🧀', level: 'A1', category: 'منتجات الألبان', context: 'يمكنك طلب قطعة من الجبن عند البائع.', exampleFr: 'Je voudrais un morceau de fromage.', exampleAr: 'أريد قطعة جبن.', top: 72, left: 19 },
      { id: 'market-water', fr: 'une bouteille d’eau', ar: 'زجاجة ماء', emoji: '💧', level: 'A1', category: 'المشروبات', context: 'تستخدم الزجاجة لحمل الماء.', exampleFr: 'Une bouteille d’eau, s’il vous plaît.', exampleAr: 'زجاجة ماء من فضلك.', top: 72, left: 42 },
      { id: 'market-bag', fr: 'un sac', ar: 'كيس / حقيبة', emoji: '🛍️', level: 'A1', category: 'التسوّق', context: 'تضع مشترياتك في الكيس بعد الدفع.', exampleFr: 'Vous avez un sac ?', exampleAr: 'هل لديكم كيس؟', top: 72, left: 64 },
      { id: 'market-price', fr: 'le prix', ar: 'السعر', emoji: '🏷️', level: 'A1', category: 'التسوّق', context: 'تسأل عن السعر قبل الشراء.', exampleFr: 'Quel est le prix ?', exampleAr: 'ما السعر؟', top: 72, left: 83 },
    ],
  },
};

const SCENE_KEYS: MemorySceneKey[] = ['room', 'kitchen', 'market'];

export default function MemoryScenes({
  onPractice,
  onSpeak,
}: {
  onPractice: (item: MemorySceneWord) => void;
  onSpeak: (text: string) => void;
}) {
  const [activeScene, setActiveScene] = useState<MemorySceneKey>('room');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [foundByScene, setFoundByScene] = useState<Record<MemorySceneKey, string[]>>({ room: [], kitchen: [], market: [] });
  const scene = MEMORY_SCENES[activeScene];
  const selected = scene.items.find(item => item.id === selectedId);
  const foundCount = foundByScene[activeScene].length;

  const changeScene = (key: MemorySceneKey) => {
    setActiveScene(key);
    setSelectedId(null);
  };

  return (
    <section className="memory-scenes" dir="rtl">
      <header className="memory-scenes-heading">
        <div>
          <span className="section-kicker">APPRENDRE EN SITUATION · A1</span>
          <h2>مشاهد من الحياة اليومية</h2>
          <p>اربط الكلمة بمكانها: اختر شيئاً في المشهد، تعرّف عليه بالفرنسية، ثم تدرّب على تذكّره.</p>
        </div>
        <span className="memory-scene-count"><MapPin size={14} /> استكشفت {foundCount} / {scene.items.length} عناصر</span>
      </header>

      <div className="memory-scene-tabs" role="tablist" aria-label="اختيار المشهد">
        {SCENE_KEYS.map(key => (
          <button type="button" role="tab" aria-selected={activeScene === key} key={key}
            className={activeScene === key ? 'active' : ''} onClick={() => changeScene(key)}>
            <span>{key === 'room' ? '🛋️' : key === 'kitchen' ? '🍽️' : '🧺'}</span>
            <span><strong>{MEMORY_SCENES[key].label}</strong><small lang="fr" dir="ltr">{MEMORY_SCENES[key].french}</small></span>
          </button>
        ))}
      </div>

      <div className={'memory-scene-stage scene-' + activeScene}>
        <div className="scene-backdrop" aria-hidden="true">
          {activeScene === 'room' && (
            <>
              <div className="room-window"><span /><i /><b /></div>
              <div className="room-picture"><span>🌿</span></div>
              <div className="room-sofa-shape"><i /><b /></div>
              <div className="room-table-shape" />
              <div className="room-rug-shape" />
              <div className="room-door-shape" />
            </>
          )}
          {activeScene === 'kitchen' && (
            <>
              <div className="kitchen-cabinet cabinet-one" /><div className="kitchen-cabinet cabinet-two" />
              <div className="kitchen-counter" /><div className="kitchen-fridge-shape"><i /></div>
              <div className="kitchen-sink"><i /></div><div className="kitchen-stove"><i /><b /><em /></div>
              <div className="kitchen-floor" />
            </>
          )}
          {activeScene === 'market' && (
            <>
              <div className="market-awning"><span>ÉPICERIE</span></div>
              <div className="market-shelf shelf-one" /><div className="market-shelf shelf-two" />
              <div className="market-counter" /><div className="market-door" />
              <div className="market-sign">🍃 PRODUITS FRAIS</div>
            </>
          )}
        </div>
        <div className="memory-scene-overlay">
          <div className="memory-scene-instruction"><span>{scene.subtitle}</span>{scene.instruction}</div>
          {scene.items.map((item, index) => (
            <button type="button" key={item.id}
              className={'memory-scene-hotspot' + (selectedId === item.id ? ' selected' : '')}
              style={{ top: item.top + '%', left: item.left + '%' }}
              aria-label={'اكشف اسم العنصر رقم ' + (index + 1)}
              aria-pressed={selectedId === item.id}
              onClick={() => { setSelectedId(item.id); setFoundByScene(current => ({ ...current, [activeScene]: Array.from(new Set([...current[activeScene], item.id])) })); }}>
              <span>{item.emoji}</span>
              <i />
            </button>
          ))}
        </div>
      </div>

      {selected ? (
        <article className="memory-scene-detail" aria-live="polite">
          <div className="memory-scene-detail-icon">{selected.emoji}</div>
          <div className="memory-scene-detail-main">
            <div className="memory-scene-detail-meta"><span>{selected.category}</span><span>{selected.level}</span></div>
            <h3 lang="fr" dir="ltr">{selected.fr}</h3>
            <p className="memory-scene-meaning">{selected.ar}</p>
            <p>{selected.context}</p>
            <div className="memory-scene-example">
              <strong lang="fr" dir="ltr">{selected.exampleFr}</strong>
              <span>{selected.exampleAr}</span>
            </div>
            <div className="memory-scene-actions">
              <button type="button" className="memory-scene-audio" onClick={() => onSpeak(selected.fr)}>
                <Volume2 size={16} /> استمع إلى الكلمة
              </button>
              <button type="button" className="memory-scene-practice" onClick={() => onPractice(selected)}>
                <Headphones size={16} /> اختبر ذاكرتك بهذه الكلمة <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </article>
      ) : (
        <div className="memory-scene-empty"><RotateCcw size={18} /> اختر أحد الرموز في المشهد ليظهر اسمه ومعناه وسياقه.</div>
      )}

      <p className="memory-scene-footnote">هذه المشاهد رسوم توضيحية مبنية داخل المنصة وليست صوراً لأماكن حقيقية. جميع العناصر قابلة للاختيار بلوحة المفاتيح أو اللمس. اختر المشهد التالي لاكتشاف مفردات جديدة.</p>
    </section>
  );
}
