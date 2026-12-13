export type SeasonalWord = {
  fr: string;
  pronunciation: string;
  ar: string;
};

export type SeasonGroup = {
  id: string;
  title: string;
  arabic: string;
  emoji: string;
  description: string;
  words: SeasonalWord[];
};

export const SEASONAL_VOCABULARY: SeasonGroup[] = [
  {
    id: 'spring',
    title: 'Le printemps',
    arabic: 'الربيع',
    emoji: '🌷',
    description: 'الأزهار والحيوانات الصغيرة وبداية الحياة في الطبيعة.',
    words: [
      { fr: 'Le papillon', pronunciation: 'لُ پاپيّون', ar: 'الفراشة' },
      { fr: 'La grenouille', pronunciation: 'لا غرونوي', ar: 'الضفدع' },
      { fr: 'Le nid', pronunciation: 'لُ ني', ar: 'العش' },
      { fr: "L'œuf", pronunciation: 'لوف', ar: 'البيضة' },
      { fr: 'Le poussin', pronunciation: 'لُ پوسان', ar: 'الصوص' },
      { fr: 'La tulipe', pronunciation: 'لا تيليب', ar: 'زهرة التوليب' },
      { fr: 'La jonquille', pronunciation: 'لا جونكي', ar: 'زهرة النرجس' },
      { fr: 'Le lièvre', pronunciation: 'لُ لييفر', ar: 'الأرنب البري' },
      { fr: 'La coccinelle', pronunciation: 'لا كوكْسينيل', ar: 'الدعسوقة' },
      { fr: "L'agneau", pronunciation: 'لانيـو', ar: 'الحمل الصغير' }
    ]
  },
  {
    id: 'summer',
    title: "L'été",
    arabic: 'الصيف',
    emoji: '☀️',
    description: 'الشاطئ والشمس والعطلة والأنشطة الصيفية.',
    words: [
      { fr: 'Le soleil', pronunciation: 'لُ سولي', ar: 'الشمس' },
      { fr: 'Les lunettes de soleil', pronunciation: 'لي لونيت دُ سولي', ar: 'النظارات الشمسية' },
      { fr: 'Le hamac', pronunciation: 'لُ أماك', ar: 'الأرجوحة الشبكية' },
      { fr: 'La chaise longue', pronunciation: 'لا شيز لونغ', ar: 'كرسي الاسترخاء' },
      { fr: 'Le palmier', pronunciation: 'لُ پالمييه', ar: 'النخلة' },
      { fr: 'Le pique-nique', pronunciation: 'لُ پيك نيك', ar: 'نزهة مع الطعام' },
      { fr: 'La crème solaire', pronunciation: 'لا كريم سولير', ar: 'كريم الوقاية من الشمس' },
      { fr: 'La glace', pronunciation: 'لا غلاس', ar: 'المثلجات' },
      { fr: 'Le ballon de plage', pronunciation: 'لُ بالون دُ پلاژ', ar: 'كرة الشاطئ' },
      { fr: 'La bouée', pronunciation: 'لا بويه', ar: 'عوامة السباحة' }
    ]
  },
  {
    id: 'autumn',
    title: "L'automne",
    arabic: 'الخريف',
    emoji: '🍂',
    description: 'الأوراق المتساقطة والمطر والثمار وأجواء الخريف.',
    words: [
      { fr: 'Le cerf-volant', pronunciation: 'لُ سير فولان', ar: 'الطائرة الورقية' },
      { fr: "L'écureuil", pronunciation: 'ليكوروي', ar: 'السنجاب' },
      { fr: 'Les feuilles mortes', pronunciation: 'لي فوي مورت', ar: 'الأوراق المتساقطة' },
      { fr: 'Le râteau à feuilles', pronunciation: 'لُ راتو آ فوي', ar: 'مشط جمع الأوراق' },
      { fr: 'Le potiron', pronunciation: 'لُ پوتيرون', ar: 'اليقطين / القرع' },
      { fr: 'La grappe de raisin', pronunciation: 'لا غراب دُ ريزان', ar: 'عنقود العنب' },
      { fr: 'Le maïs', pronunciation: 'لُ مايوس', ar: 'الذرة' },
      { fr: 'La flaque', pronunciation: 'لا فلاك', ar: 'بركة ماء صغيرة' },
      { fr: 'Le hérisson', pronunciation: 'لُ إيريسون', ar: 'القنفذ' },
      { fr: 'Le parapluie', pronunciation: 'لُ پاراپلوي', ar: 'المظلة' }
    ]
  },
  {
    id: 'winter',
    title: "L'hiver",
    arabic: 'الشتاء',
    emoji: '❄️',
    description: 'الثلج والرياضات الشتوية والأنشطة في الجبال.',
    words: [
      { fr: 'Le bonhomme de neige', pronunciation: 'لُ بونوم دُ نيژ', ar: 'رجل الثلج' },
      { fr: 'La luge', pronunciation: 'لا لوج', ar: 'الزلاجة الثلجية' },
      { fr: 'La stalactite de glace', pronunciation: 'لا ستالاكتيت دُ غلاس', ar: 'الهوابط الجليدية' },
      { fr: 'La neige', pronunciation: 'لا نيژ', ar: 'الثلج' },
      { fr: 'La boule de neige', pronunciation: 'لا بول دُ نيژ', ar: 'كرة الثلج' },
      { fr: 'Le télésiège', pronunciation: 'لُ تيليسييج', ar: 'المصعد الهوائي للتزلج' },
      { fr: 'Le patin à glace', pronunciation: 'لُ پاتان آ غلاس', ar: 'حذاء التزلج على الجليد' },
      { fr: 'Le snowboard', pronunciation: 'لُ سنوبورد', ar: 'لوح التزلج الثلجي' },
      { fr: "L'ours blanc", pronunciation: 'لورس بلان', ar: 'الدب القطبي' },
      { fr: 'Le ski', pronunciation: 'لُ سكي', ar: 'التزلج' }
    ]
  }
];

export const SEASONAL_QUIZ = [
  { word: 'Le papillon', options: ['الفراشة', 'الضفدع', 'العش'], answer: 0, explanation: 'Le papillon تعني الفراشة.' },
  { word: 'La grenouille', options: ['السنجاب', 'الضفدع', 'القنفذ'], answer: 1, explanation: 'La grenouille تعني الضفدع.' },
  { word: 'Le soleil', options: ['الشمس', 'النخلة', 'المطر'], answer: 0, explanation: 'Le soleil تعني الشمس.' },
  { word: 'La bouée', options: ['كرة الشاطئ', 'المظلة', 'عوامة السباحة'], answer: 2, explanation: 'La bouée تعني عوامة السباحة.' },
  { word: "L'écureuil", options: ['الأرنب البري', 'السنجاب', 'القنفذ'], answer: 1, explanation: "L'écureuil تعني السنجاب." },
  { word: 'Les feuilles mortes', options: ['الأوراق المتساقطة', 'الأزهار', 'ثمار العنب'], answer: 0, explanation: 'Les feuilles mortes تعني الأوراق المتساقطة.' },
  { word: 'Le parapluie', options: ['الطائرة الورقية', 'الزلاجة', 'المظلة'], answer: 2, explanation: 'Le parapluie تعني المظلة.' },
  { word: 'Le bonhomme de neige', options: ['الدب القطبي', 'رجل الثلج', 'كرة الثلج'], answer: 1, explanation: 'Le bonhomme de neige تعني رجل الثلج.' },
  { word: 'La luge', options: ['الزلاجة الثلجية', 'المصعد الهوائي', 'لوح التزلج'], answer: 0, explanation: 'La luge تعني الزلاجة الثلجية.' },
  { word: 'Le ski', options: ['التزلج', 'الثلج', 'حذاء التزلج'], answer: 0, explanation: 'Le ski يعني التزلج.' }
];
