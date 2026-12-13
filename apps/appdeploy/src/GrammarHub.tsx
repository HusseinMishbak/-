import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock3,
  GraduationCap,
  Search,
  SlidersHorizontal,
  Sparkles
} from 'lucide-react';

type GrammarExample = {
  fr: string;
  ar: string;
};

type GrammarItem = {
  id: string;
  level: string;
  topic: string;
  title: string;
  subtitle: string;
  explanation: string;
  steps: string[];
  examples: GrammarExample[];
  daily: string;
  errors: string;
  exercise: {
    question: string;
    options: string[];
    answer: number;
    explanation: string;
  };
  lesson?: string;
  legacy?: string;
};

type GrammarLink = {
  title: string;
  subtitle: string;
  detail: string;
  lesson?: string;
  legacy?: string;
};

const levels = ['كل المستويات', 'Pré-A1', 'A1', 'A2', 'B1', 'B2', 'C1'];

const items: GrammarItem[] = [
  {
    id: 'greetings',
    level: 'Pré-A1',
    topic: 'التواصل الأساسي',
    title: 'التحية والتعريف بالنفس',
    subtitle: 'Saluer et se présenter',
    explanation: 'ابدأ التحية بـ Bonjour خلال النهار، وBonsoir في المساء. للتعريف بنفسك استخدم Je m’appelle ثم اسمك. أما Salut فهي تحية غير رسمية بين الأصدقاء.',
    steps: [
      'اختر التحية المناسبة للوقت والموقف.',
      'قل Je m’appelle ثم اسمك.',
      'اسأل الطرف الآخر Comment vous appelez-vous ? في الموقف الرسمي.',
      'اختم بـ Enchanté(e) أو Au revoir.'
    ],
    examples: [
      { fr: 'Bonjour, je m’appelle Lina.', ar: 'مرحباً، اسمي لينا.' },
      { fr: 'Bonsoir, comment allez-vous ?', ar: 'مساء الخير، كيف حالكم؟' },
      { fr: 'Salut ! Ça va ?', ar: 'أهلاً! كيف الحال؟' },
      { fr: 'Je suis étudiant.', ar: 'أنا طالب.' },
      { fr: 'J’habite à Nancy.', ar: 'أسكن في نانسي.' }
    ],
    daily: 'عند دخول متجر: Bonjour, madame. وعند التعارف: Je m’appelle… Et vous ?',
    errors: 'لا تقل Je suis appelle. الصحيح Je m’appelle. وتذكّر أن Salut غير رسمية.',
    exercise: {
      question: 'كيف تقول «اسمي سامي»؟',
      options: ['Je suis appelle Sami.', 'Je m’appelle Sami.', 'Moi appelle Sami.'],
      answer: 1,
      explanation: 'التركيب الصحيح هو Je m’appelle + الاسم.'
    },
    lesson: 'pre-a1-07'
  },
  {
    id: 'alphabet',
    level: 'Pré-A1',
    topic: 'النطق والأصوات',
    title: 'الحروف والأصوات الأولى',
    subtitle: 'L’alphabet et les premiers sons',
    explanation: 'تتكوّن الأبجدية الفرنسية من 26 حرفاً. اسم الحرف ليس دائماً صوته داخل الكلمة. تعلّم اسم الحرف أولاً، ثم استمع إلى صوته في كلمات مختلفة. الكتابة العربية للنطق تقريبية فقط.',
    steps: [
      'استمع إلى اسم الحرف منفرداً.',
      'استمع إلى الحرف داخل كلمة قصيرة.',
      'قارن الأصوات المتشابهة مثل U وOU.',
      'كرّر الكلمة كاملة بدلاً من نطق الحروف منفصلة.'
    ],
    examples: [
      { fr: 'U ≠ OU', ar: 'صوتان مختلفان؛ U فرنسي وOU قريب من صوت «و».' },
      { fr: 'Tu – tout', ar: 'أنت – كلّ / تماماً.' },
      { fr: 'Rue – roue', ar: 'شارع – عجلة.' },
      { fr: 'École – ami', ar: 'مدرسة – صديق.' },
      { fr: 'Bonjour – merci', ar: 'مرحباً – شكراً.' }
    ],
    daily: 'عند تهجئة اسمك اسأل: Comment ça s’écrit ? ثم انطق الحروف بوضوح.',
    errors: 'لا تعتمد على الكتابة العربية وحدها لتعلّم النطق؛ استمع إلى الصوت الفرنسي وكرّره.',
    exercise: {
      question: 'أي زوج يوضح فرقاً صوتياً مهماً في الفرنسية؟',
      options: ['U وOU', 'B وD في كل الكلمات', 'لا يوجد اختلاف بينهما'],
      answer: 0,
      explanation: 'U وOU صوتان مختلفان ويغيّران معنى الكلمة.'
    },
    lesson: 'pre-a1-04'
  },
  {
    id: 'simple-sentence',
    level: 'Pré-A1',
    topic: 'بناء الجملة',
    title: 'تركيب جملة تعريف بسيطة',
    subtitle: 'Construire une phrase simple',
    explanation: 'الجملة الفرنسية البسيطة تتكوّن غالباً من فاعل ثم فعل ثم تكملة. ابدأ بضمير Je أو Tu أو Il أو Elle، ثم فعل مناسب، ثم أضف معلومة قصيرة.',
    steps: [
      'اختر الفاعل: Je أو Tu أو Il أو Elle.',
      'اختر فعلاً مناسباً مثل suis أو habite أو parle.',
      'أضف المعلومة أو المكان.',
      'ابدأ بحرف كبير وأنهِ الجملة بنقطة.'
    ],
    examples: [
      { fr: 'Je suis étudiant.', ar: 'أنا طالب.' },
      { fr: 'Tu parles français.', ar: 'أنت تتحدث الفرنسية.' },
      { fr: 'Elle habite à Paris.', ar: 'هي تسكن في باريس.' },
      { fr: 'Nous sommes à la maison.', ar: 'نحن في المنزل.' },
      { fr: 'Il aime le café.', ar: 'هو يحب القهوة.' }
    ],
    daily: 'قدّم نفسك في ثلاثة أسطر: Je m’appelle… Je suis… J’habite à…',
    errors: 'لا تحذف الفاعل كما يحدث أحياناً في العربية؛ الجملة الفرنسية تحتاج غالباً إلى فاعل ظاهر.',
    exercise: {
      question: 'رتّب الجملة: «أنا أسكن في باريس».',
      options: ['Habite je Paris.', 'Je habite à Paris.', 'J’habite à Paris.'],
      answer: 2,
      explanation: 'قبل صوت متحرك تتحول Je إلى J’: J’habite à Paris.'
    },
    lesson: 'pre-a1-07'
  },
  {
    id: 'gender',
    level: 'A1',
    topic: 'الأسماء والأدوات',
    title: 'جنس الاسم: المذكر والمؤنث',
    subtitle: 'Le genre des noms',
    explanation: 'كل اسم فرنسي له جنس نحوي: مذكر أو مؤنث. احفظ الاسم مع أداته، مثل le livre وla table. قد تساعد نهاية الاسم أحياناً، لكنها لا تكفي وحدها لمعرفة جنسه.',
    steps: [
      'احفظ كل اسم مع le أو la أو l’.',
      'استعمل un للمذكر وune للمؤنث عند تقديم اسم مفرد.',
      'انتبه إلى الأسماء التي تبدأ بصوت متحرك؛ قد نستخدم l’.',
      'راجع الاستثناءات ولا تعتمد على نهاية الكلمة وحدها.'
    ],
    examples: [
      { fr: 'un livre intéressant', ar: 'كتاب ممتع.' },
      { fr: 'une table ronde', ar: 'طاولة مستديرة.' },
      { fr: 'un étudiant français', ar: 'طالب فرنسي.' },
      { fr: 'une étudiante française', ar: 'طالبة فرنسية.' },
      { fr: 'le problème est difficile', ar: 'المشكلة صعبة؛ وكلمة problème مذكّرة.' }
    ],
    daily: 'في المتجر قل: Je cherche une pharmacie أو Je cherche un supermarché.',
    errors: 'ليس كل اسم ينتهي بـ e مؤنثاً؛ le problème وle musée اسمان مذكران.',
    exercise: {
      question: 'اختر الأداة الصحيحة: ___ maison est grande.',
      options: ['un', 'une', 'des'],
      answer: 1,
      explanation: 'maison اسم مؤنث مفرد: une maison.'
    },
    lesson: 'a1-03'
  },
  {
    id: 'articles',
    level: 'A1',
    topic: 'الأسماء والأدوات',
    title: 'أدوات التعريف والتنكير',
    subtitle: 'Articles définis et indéfinis',
    explanation: 'نستعمل un أو une أو des عندما نقدّم شيئاً غير محدد. ونستعمل le أو la أو l’ أو les عندما يكون الشيء معروفاً أو محدداً في السياق.',
    steps: [
      'عند تقديم اسم مفرد غير محدد اختر un أو une.',
      'عند تقديم جمع غير محدد استخدم des.',
      'عندما يصبح الاسم معروفاً استخدم le أو la أو l’.',
      'مع الجمع المعروف استخدم les.'
    ],
    examples: [
      { fr: 'J’ai un livre. Le livre est intéressant.', ar: 'لدي كتاب. الكتاب ممتع.' },
      { fr: 'Une voiture est devant la maison.', ar: 'سيارة أمام المنزل.' },
      { fr: 'L’université est grande.', ar: 'الجامعة كبيرة.' },
      { fr: 'Les étudiants arrivent.', ar: 'الطلاب يصلون.' },
      { fr: 'Je cherche des clés.', ar: 'أبحث عن مفاتيح.' }
    ],
    daily: 'في المكتبة: Je cherche un dictionnaire. ثم عندما تشير إليه: Le dictionnaire est ici.',
    errors: 'لا تخلط بين تقديم شيء لأول مرة والحديث عن شيء معروف، ولا تنسَ l’ قبل صوت متحرك.',
    exercise: {
      question: 'أكمل: ___ école est près de la gare.',
      options: ['Le', 'La', 'L’'],
      answer: 2,
      explanation: 'نستعمل l’ قبل اسم يبدأ بصوت متحرك: l’école.'
    },
    lesson: 'a1-03'
  },
  {
    id: 'adjectives',
    level: 'A1',
    topic: 'الأسماء والأدوات',
    title: 'توافق الصفة مع الاسم',
    subtitle: 'L’accord des adjectifs',
    explanation: 'الصفة تتبع الاسم في الجنس والعدد غالباً. نضيف e للمؤنث وs للجمع في كثير من الحالات، لكن بعض الصفات يتغير شكلها أكثر من ذلك.',
    steps: [
      'حدّد الاسم الذي تصفه الصفة.',
      'اسأل: هل الاسم مذكر أم مؤنث؟ مفرد أم جمع؟',
      'غيّر نهاية الصفة لتوافق الاسم.',
      'راجع الأشكال الخاصة مثل beau/belle وheureux/heureuse.'
    ],
    examples: [
      { fr: 'un petit garçon', ar: 'ولد صغير.' },
      { fr: 'une petite fille', ar: 'بنت صغيرة.' },
      { fr: 'un étudiant sérieux / une étudiante sérieuse', ar: 'طالب جاد / طالبة جادة.' },
      { fr: 'un homme heureux / une femme heureuse', ar: 'رجل سعيد / امرأة سعيدة.' },
      { fr: 'un beau quartier / une belle ville', ar: 'حي جميل / مدينة جميلة.' }
    ],
    daily: 'صف منزلك أو مدينتك: Mon appartement est petit. Ma ville est agréable.',
    errors: 'لا تطابق الصفة مع المتحدث؛ طابقها مع الاسم الذي تصفه.',
    exercise: {
      question: 'اختر الصفة المناسبة: une maison ___.',
      options: ['grand', 'grande', 'grands'],
      answer: 1,
      explanation: 'maison مؤنث مفرد؛ لذلك نقول grande.'
    },
    lesson: 'a1-03'
  },
  {
    id: 'present',
    level: 'A1',
    topic: 'الأفعال والأزمنة',
    title: 'المضارع وتصريف أفعال -ER',
    subtitle: 'Le présent des verbes en -ER',
    explanation: 'يتغير الفعل حسب الفاعل. في أفعال -ER المنتظمة نحذف -er ونضيف النهايات e وes وe وons وez وent.',
    steps: [
      'حدّد الفاعل في الجملة.',
      'احذف -er من مصدر الفعل.',
      'أضف النهاية المناسبة للضمير.',
      'انتبه إلى أن -ent في نهاية ils/elles لا تُنطق عادةً.'
    ],
    examples: [
      { fr: 'Je parle français.', ar: 'أتحدث الفرنسية.' },
      { fr: 'Tu travailles le lundi.', ar: 'تعمل يوم الاثنين.' },
      { fr: 'Elle étudie la médecine.', ar: 'تدرس الطب.' },
      { fr: 'Nous habitons à Nancy.', ar: 'نسكن في نانسي.' },
      { fr: 'Vous écoutez le professeur.', ar: 'تستمعون إلى الأستاذ.' },
      { fr: 'Ils regardent un film.', ar: 'يشاهدون فيلماً.' }
    ],
    daily: 'تحدث عن روتينك: Je travaille, j’étudie et je prends le bus.',
    errors: 'لا تكتب nous parlez أو ils parle؛ كل ضمير له نهاية مختلفة.',
    exercise: {
      question: 'أكمل: Nous ___ français. (parler)',
      options: ['parlez', 'parlons', 'parlent'],
      answer: 1,
      explanation: 'مع nous نستخدم النهاية -ons: nous parlons.'
    },
    legacy: 'verbs'
  },
  {
    id: 'etre-avoir',
    level: 'A1',
    topic: 'الأفعال والأزمنة',
    title: 'الفعلان être و avoir',
    subtitle: 'Les verbes être et avoir',
    explanation: 'être يعني يكون، وavoir يعني يملك أو لديه. هما فعلان أساسيان وغير منتظمين، ويستعملان في التعريف بالنفس والعمر والملكية وتكوين الأزمنة الماضية.',
    steps: [
      'احفظ التصريف مع كل ضمير.',
      'استعمل être للمهنة أو الصفة أو الهوية.',
      'استعمل avoir للعمر والملكية.',
      'راجع الفرق بين Je suis étudiant وJ’ai vingt ans.'
    ],
    examples: [
      { fr: 'Je suis étudiant.', ar: 'أنا طالب.' },
      { fr: 'Elle est ingénieure.', ar: 'هي مهندسة.' },
      { fr: 'J’ai vingt ans.', ar: 'عمري عشرون سنة.' },
      { fr: 'Nous avons un cours.', ar: 'لدينا درس.' },
      { fr: 'Ils sont à la maison.', ar: 'هم في المنزل.' }
    ],
    daily: 'في استمارة شخصية: Je suis irakien. J’ai trente ans. J’ai trois enfants.',
    errors: 'لا تقل Je suis vingt ans؛ العمر في الفرنسية مع avoir: J’ai vingt ans.',
    exercise: {
      question: 'أكمل: Elle ___ une voiture.',
      options: ['est', 'a', 'as'],
      answer: 1,
      explanation: 'مع elle نصرف avoir إلى a: Elle a une voiture.'
    },
    legacy: 'verbs'
  },
  {
    id: 'negation',
    level: 'A1',
    topic: 'بناء الجملة',
    title: 'النفي في الجملة الفرنسية',
    subtitle: 'La négation avec ne…pas',
    explanation: 'لتحويل الجملة إلى النفي نضع ne قبل الفعل المصرف وpas بعده. إذا بدأ الفعل بصوت متحرك تتحول ne إلى n’.',
    steps: [
      'حدّد الفعل المصرف في الجملة.',
      'ضع ne قبله.',
      'ضع pas بعده.',
      'اختصر ne إلى n’ قبل صوت متحرك.'
    ],
    examples: [
      { fr: 'Je parle français.', ar: 'أتحدث الفرنسية.' },
      { fr: 'Je ne parle pas français.', ar: 'لا أتحدث الفرنسية.' },
      { fr: 'Il est étudiant.', ar: 'هو طالب.' },
      { fr: 'Il n’est pas étudiant.', ar: 'هو ليس طالباً.' },
      { fr: 'Nous n’habitons pas à Paris.', ar: 'نحن لا نسكن في باريس.' }
    ],
    daily: 'في المطعم: Je ne prends pas de sucre. أي لا أتناول السكر.',
    errors: 'في الكتابة لا تحذف ne في الأسلوب الرسمي أو في الامتحان، حتى إن كان يُحذف كثيراً في الكلام اليومي.',
    exercise: {
      question: 'اختر النفي الصحيح لـ Je comprends.',
      options: ['Je pas comprends.', 'Je ne comprends pas.', 'Je comprends ne pas.'],
      answer: 1,
      explanation: 'الترتيب هو ne + الفعل + pas.'
    },
    legacy: 'verbs'
  },
  {
    id: 'questions',
    level: 'A1',
    topic: 'بناء الجملة',
    title: 'تكوين السؤال وأدوات الاستفهام',
    subtitle: 'Poser une question',
    explanation: 'يمكن السؤال بالتنغيم في الكلام، أو باستخدام Est-ce que، أو بقلب الفعل والفاعل في الأسلوب الرسمي. اختر أداة الاستفهام بحسب المعلومة المطلوبة.',
    steps: [
      'لسؤال نعم أو لا استخدم التنغيم أو Est-ce que.',
      'استخدم Où للمكان وQuand للوقت وPourquoi للسبب.',
      'استخدم Qui للشخص وCombien للعدد أو السعر.',
      'في الكتابة ضع علامة الاستفهام.'
    ],
    examples: [
      { fr: 'Est-ce que vous parlez français ?', ar: 'هل تتحدث الفرنسية؟' },
      { fr: 'Où est la gare ?', ar: 'أين المحطة؟' },
      { fr: 'À quelle heure commence le cours ?', ar: 'في أي ساعة يبدأ الدرس؟' },
      { fr: 'Pourquoi apprends-tu le français ?', ar: 'لماذا تتعلم الفرنسية؟' },
      { fr: 'Combien coûte ce billet ?', ar: 'كم سعر هذه التذكرة؟' }
    ],
    daily: 'في محطة القطار: À quelle heure part le train ? وفي المتجر: Combien ça coûte ?',
    errors: 'Où تعني أين، أما Ou دون accent فتعني أو. لا تنسَ العلامة فوق ù.',
    exercise: {
      question: 'أي أداة نستخدم للسؤال عن المكان؟',
      options: ['Quand', 'Où', 'Pourquoi'],
      answer: 1,
      explanation: 'Où تعني أين وتُستخدم للسؤال عن المكان.'
    },
    legacy: 'questions'
  },
  {
    id: 'cest',
    level: 'A1',
    topic: 'بناء الجملة',
    title: 'الفرق بين C’est و Il/Elle est',
    subtitle: 'Identifier et décrire',
    explanation: 'نستعمل C’est للتعريف بشخص أو شيء، وغالباً يأتي بعدها اسم مع أداة. ونستعمل Il est أو Elle est للوصف أو لذكر المهنة مباشرة من دون un أو une.',
    steps: [
      'عرّف شخصاً أو شيئاً باستخدام C’est + اسم.',
      'صف الشخص باستخدام Il est أو Elle est + صفة.',
      'اذكر المهنة بعد Il est أو Elle est من دون أداة غالباً.',
      'استعمل Ce sont عند التعريف بجمع.'
    ],
    examples: [
      { fr: 'C’est un médecin.', ar: 'هذا طبيب.' },
      { fr: 'Il est sympathique.', ar: 'هو لطيف.' },
      { fr: 'Elle est ingénieure.', ar: 'هي مهندسة.' },
      { fr: 'C’est ma sœur.', ar: 'هذه أختي.' },
      { fr: 'Ce sont mes amis.', ar: 'هؤلاء أصدقائي.' }
    ],
    daily: 'تعرّف إلى شخص: C’est Nadia. ثم صفها: Elle est gentille et intelligente.',
    errors: 'في صيغة المهنة المعتادة قل Il est médecin لا Il est un médecin.',
    exercise: {
      question: 'أكمل: Paul ___ médecin.',
      options: ['C’est un', 'Il est', 'Elle est'],
      answer: 1,
      explanation: 'مع المهنة بعد Il est لا نضع أداة تنكير عادةً.'
    },
    legacy: 'cest-il-est'
  },
  {
    id: 'place',
    level: 'A1',
    topic: 'حروف الجر',
    title: 'حروف الجر المكانية',
    subtitle: 'Les prépositions de lieu',
    explanation: 'تخبرنا حروف الجر أين يوجد الشيء: dans داخل، sur على سطح، sous تحت، devant أمام، derrière خلف، entre بين، à côté de بجانب، en face de مقابل.',
    steps: [
      'حدّد الشيء الذي تريد وصف مكانه.',
      'حدّد علاقته بالمكان الآخر: داخل، فوق، تحت، أمام أو خلف.',
      'اختر حرف الجر المناسب.',
      'استخدم Où se trouve…? للسؤال عن الموقع.'
    ],
    examples: [
      { fr: 'Le livre est sur la table.', ar: 'الكتاب على الطاولة.' },
      { fr: 'Le sac est sous la chaise.', ar: 'الحقيبة تحت الكرسي.' },
      { fr: 'Les clés sont dans le tiroir.', ar: 'المفاتيح داخل الدرج.' },
      { fr: 'La gare est près du centre.', ar: 'المحطة قريبة من المركز.' },
      { fr: 'La pharmacie est en face de la banque.', ar: 'الصيدلية مقابل المصرف.' }
    ],
    daily: 'اسأل عن عنوان: Où se trouve la pharmacie ? ثم اشرح موقعها بالنسبة إلى محطة أو شارع.',
    errors: 'sur تعني على سطح مع وجود تماس غالباً، أما au-dessus de فتعني أعلى من دون ضرورة التلامس.',
    exercise: {
      question: 'Le chat est ___ la chaise. (تحت)',
      options: ['sur', 'sous', 'dans'],
      answer: 1,
      explanation: 'sous تعني تحت.'
    },
    legacy: 'places'
  },
  {
    id: 'partitive',
    level: 'A1',
    topic: 'الأسماء والأدوات',
    title: 'أدوات التجزئة والكميات',
    subtitle: 'Les articles partitifs',
    explanation: 'نستخدم du للمذكر، وde la للمؤنث، وde l’ قبل صوت متحرك، وdes للجمع عندما نتحدث عن كمية غير محددة. في النفي تتحول غالباً إلى de أو d’.',
    steps: [
      'حدّد جنس الاسم وعدده.',
      'اختر du أو de la أو de l’ أو des.',
      'بعد النفي استعمل de أو d’ غالباً.',
      'بعد تعبير كمية مثل beaucoup أو un peu استعمل de أو d’.'
    ],
    examples: [
      { fr: 'Je mange du pain.', ar: 'آكل بعض الخبز.' },
      { fr: 'Nous prenons de la soupe.', ar: 'نتناول بعض الحساء.' },
      { fr: 'Il boit de l’eau.', ar: 'يشرب بعض الماء.' },
      { fr: 'Elle achète des pommes.', ar: 'تشتري بعض التفاح.' },
      { fr: 'Je ne bois pas d’eau.', ar: 'لا أشرب الماء.' }
    ],
    daily: 'في المطعم: Je voudrais de la soupe et de l’eau, s’il vous plaît.',
    errors: 'بعد beaucoup نقول beaucoup de lait لا beaucoup du lait.',
    exercise: {
      question: 'أكمل: Je bois ___ eau.',
      options: ['du', 'de la', 'de l’'],
      answer: 2,
      explanation: 'eau تبدأ بصوت متحرك: de l’eau.'
    },
    legacy: 'partitives'
  },
  {
    id: 'possessive',
    level: 'A1',
    topic: 'الضمائر',
    title: 'صفات الملكية',
    subtitle: 'Les adjectifs possessifs',
    explanation: 'توضح صفات الملكية صاحب الشيء، وتأتي قبل الاسم. نختار الصيغة بحسب جنس الاسم وعدده، لا بحسب جنس الشخص الذي يملك الشيء.',
    steps: [
      'حدّد الاسم الذي يأتي بعد الصفة.',
      'اختر mon/ma/mes أو ton/ta/tes أو son/sa/ses.',
      'مع الجمع استعمل mes أو tes أو ses.',
      'قبل اسم مؤنث يبدأ بصوت متحرك قد نستعمل mon أو ton أو son.'
    ],
    examples: [
      { fr: 'Mon frère est étudiant.', ar: 'أخي طالب.' },
      { fr: 'Ma sœur habite à Nancy.', ar: 'أختي تسكن في نانسي.' },
      { fr: 'Mes enfants parlent arabe.', ar: 'أطفالي يتحدثون العربية.' },
      { fr: 'Son école est près d’ici.', ar: 'مدرسته / مدرستها قريبة من هنا.' },
      { fr: 'Nos amis arrivent demain.', ar: 'أصدقاؤنا يصلون غداً.' }
    ],
    daily: 'عند الحديث عن الأسرة: Ma famille, mon père, ma mère et mes enfants.',
    errors: 'لا تختَر ma لمجرد أن المالك امرأة؛ الصفة تتبع الاسم المملوك.',
    exercise: {
      question: 'أكمل: ___ sœur est médecin. (أختي)',
      options: ['Mon', 'Ma', 'Mes'],
      answer: 1,
      explanation: 'sœur مؤنث مفرد ويبدأ بصامت: ma sœur.'
    },
    legacy: 'pronouns'
  },
  {
    id: 'future-proche',
    lesson: 'a2-05',
    level: 'A2',
    topic: 'الأفعال والأزمنة',
    title: 'المستقبل القريب',
    subtitle: 'Le futur proche',
    explanation: 'نستخدم aller في المضارع ثم نضع الفعل الثاني في المصدر. هذه الصيغة مناسبة للخطط والأحداث المتوقعة قريباً.',
    steps: [
      'صرّف aller مع الفاعل.',
      'ضع الفعل الثاني في المصدر دون تغيير.',
      'أضف ظرف الوقت إذا احتجت.',
      'راجع أن الفعل الثاني لم يُصرّف.'
    ],
    examples: [
      { fr: 'Je vais étudier ce soir.', ar: 'سأدرس هذا المساء.' },
      { fr: 'Nous allons prendre le train.', ar: 'سنستقل القطار.' },
      { fr: 'Elle va passer un examen.', ar: 'ستجتاز امتحاناً.' },
      { fr: 'Ils vont déménager demain.', ar: 'سينتقلون غداً.' },
      { fr: 'Tu vas appeler le médecin.', ar: 'ستتصل بالطبيب.' }
    ],
    daily: 'عند التخطيط للغد: Demain, je vais aller à l’université puis je vais étudier.',
    errors: 'الفعل الثاني يبقى مصدراً: je vais étudier وليس je vais étudie.',
    exercise: {
      question: 'أكمل: Elle ___ travailler demain.',
      options: ['va', 'vas', 'vont'],
      answer: 0,
      explanation: 'مع elle نستخدم va ثم نضع المصدر travailler.'
    },
    legacy: 'verbs'
  },
  {
    id: 'passe-compose',
    lesson: 'a2-04',
    level: 'A2',
    topic: 'الأفعال والأزمنة',
    title: 'الماضي المركب',
    subtitle: 'Le passé composé',
    explanation: 'نستخدم الماضي المركب لحدث وقع وانتهى. يتكون غالباً من avoir أو être في المضارع، ثم اسم المفعول participe passé.',
    steps: [
      'حدّد الفعل المساعد: avoir أو être.',
      'صرّف الفعل المساعد في المضارع.',
      'أضف اسم المفعول.',
      'مع être انتبه إلى مطابقة اسم المفعول مع الفاعل.'
    ],
    examples: [
      { fr: 'J’ai visité Paris.', ar: 'زرت باريس.' },
      { fr: 'Elle est arrivée hier.', ar: 'وصلت أمس.' },
      { fr: 'Nous avons réservé une chambre.', ar: 'حجزنا غرفة.' },
      { fr: 'Il a oublié ses clés.', ar: 'نسي مفاتيحه.' },
      { fr: 'Elles sont parties tôt.', ar: 'غادرن مبكراً.' }
    ],
    daily: 'احكِ عن عطلة انتهت: Le week-end, j’ai visité un musée et j’ai pris des photos.',
    errors: 'لا تنسَ الفعل المساعد. ومع être غالباً نطابق اسم المفعول مع الفاعل.',
    exercise: {
      question: 'أكمل: Hier, nous ___ mangé au restaurant.',
      options: ['sommes', 'avons', 'êtes'],
      answer: 1,
      explanation: 'manger يأخذ avoir: nous avons mangé.'
    },
    legacy: 'verbs'
  },
  {
    id: 'pronouns',
    level: 'A2',
    topic: 'الضمائر',
    title: 'ضمائر المفعول وY وEN',
    subtitle: 'Les pronoms compléments',
    explanation: 'الضمير يحل محل الاسم حتى لا نكرره. COD للمفعول المباشر، وCOI للمفعول الذي يسبقه à، وy يعوض غالباً عن à + مكان أو شيء، وen عن de أو كمية.',
    steps: [
      'اسأل qui أو quoi بعد الفعل لتحديد COD.',
      'إذا كان الفعل يتطلب à + شخص، فقد نستخدم lui أو leur.',
      'استخدم y للمكان أو الشيء الذي يسبقه à.',
      'استخدم en مع de أو كمية، وضع الضمير غالباً قبل الفعل المصرف.'
    ],
    examples: [
      { fr: 'Je regarde Marie. → Je la regarde.', ar: 'أنظر إلى ماري. → أنظر إليها.' },
      { fr: 'Je téléphone à Paul. → Je lui téléphone.', ar: 'أتصل بباول. → أتصل به.' },
      { fr: 'Nous allons à Paris. → Nous y allons.', ar: 'نذهب إلى باريس. → نذهب إليها.' },
      { fr: 'Tu veux du café ? Oui, j’en veux.', ar: 'هل تريد قهوة؟ نعم، أريد بعضاً منها.' },
      { fr: 'Je connais ces étudiants. Je les connais.', ar: 'أعرف هؤلاء الطلاب. أعرفهم.' }
    ],
    daily: 'Tu vas à la banque ? Oui, j’y vais. وTu veux du pain ? Oui, j’en veux.',
    errors: 'لا تستخدم lui للمفعول المباشر: Je la vois، لكن Je lui parle.',
    exercise: {
      question: 'Je vais à Paris → J’___ vais.',
      options: ['en', 'y', 'lui'],
      answer: 1,
      explanation: 'y يعوض عن à + مكان.'
    },
    legacy: 'pronouns'
  },
  {
    id: 'imparfait',
    lesson: 'b1-01',
    level: 'B1',
    topic: 'الأفعال والأزمنة',
    title: 'الماضي الناقص',
    subtitle: 'L’imparfait',
    explanation: 'نستعمل imparfait للعادات والوصف والحالات المستمرة في الماضي. نأخذ صيغة nous في المضارع، نحذف -ons، ثم نضيف النهايات المناسبة.',
    steps: [
      'اكتب صيغة nous في المضارع.',
      'احذف -ons من نهاية الفعل.',
      'أضف ais أو ais أو ait أو ions أو iez أو aient.',
      'استخدمه للخلفية والعادة، وقارن بينه وبين passé composé للحدث المنتهي.'
    ],
    examples: [
      { fr: 'Quand j’étais petit, je jouais au football.', ar: 'عندما كنت صغيراً، كنت ألعب كرة القدم.' },
      { fr: 'Il faisait froid.', ar: 'كان الطقس بارداً.' },
      { fr: 'Nous habitions près de la mer.', ar: 'كنا نسكن قرب البحر.' },
      { fr: 'Chaque été, elle visitait sa famille.', ar: 'كانت تزور عائلتها كل صيف.' },
      { fr: 'Je lisais quand tu as appelé.', ar: 'كنت أقرأ عندما اتصلت.' }
    ],
    daily: 'صف حياتك سابقاً: Avant, j’habitais à Bagdad et je travaillais à l’université.',
    errors: 'لا تستخدم imparfait لكل حدث مكتمل؛ الحدث المحدد قد يحتاج passé composé.',
    exercise: {
      question: 'Quand elle était jeune, elle ___ à Lyon.',
      options: ['habite', 'habitait', 'a habité'],
      answer: 1,
      explanation: 'العادة أو الحالة المستمرة في الماضي تناسب imparfait.'
    }
  },
  {
    id: 'relative',
    lesson: 'b1-07',
    level: 'B1',
    topic: 'الضمائر',
    title: 'الضمائر الموصولة',
    subtitle: 'Les pronoms relatifs',
    explanation: 'تربط qui وque وoù وdont بين جملتين وتمنع تكرار الاسم. qui فاعل، وque مفعول مباشر، وoù للمكان أو الزمان، وdont يعوض عن de.',
    steps: [
      'حدّد وظيفة الاسم في الجملة الثانية.',
      'إذا كان فاعلاً استخدم qui.',
      'إذا كان مفعولاً مباشراً استخدم que.',
      'للمكان أو الزمان استخدم où، ومع de استخدم dont.'
    ],
    examples: [
      { fr: 'La femme qui parle est médecin.', ar: 'المرأة التي تتحدث طبيبة.' },
      { fr: 'Le livre que je lis est intéressant.', ar: 'الكتاب الذي أقرؤه ممتع.' },
      { fr: 'C’est la ville où je suis né.', ar: 'هذه المدينة التي وُلدت فيها.' },
      { fr: 'Voici le collègue dont je t’ai parlé.', ar: 'هذا الزميل الذي حدثتك عنه.' },
      { fr: 'La personne que tu attends arrive.', ar: 'الشخص الذي تنتظره قادم.' }
    ],
    daily: 'عند وصف شخص: C’est la collègue qui travaille avec moi. وعند وصف مكان: C’est le quartier où j’habite.',
    errors: 'لا تختَر qui أو que عشوائياً؛ حدّد هل الاسم يقوم بالفعل أم يقع عليه الفعل.',
    exercise: {
      question: 'Le film ___ je regarde est excellent.',
      options: ['qui', 'que', 'où'],
      answer: 1,
      explanation: 'الفيلم مفعول به للفعل regarder، لذلك نستخدم que.'
    },
    legacy: 'pronouns'
  },
  {
    id: 'conditional',
    lesson: 'b1-04',
    level: 'B1',
    topic: 'الأفعال والأزمنة',
    title: 'الشرط والطلب المهذب',
    subtitle: 'Le conditionnel présent',
    explanation: 'نستخدم conditionnel للطلب المهذب والرغبة والنصيحة والنتيجة الافتراضية. في الطلبات الرسمية تبدو Je voudrais ألطف من Je veux.',
    steps: [
      'حدّد هل تريد طلباً مهذباً أم نتيجة افتراضية.',
      'استخدم جذر المستقبل غالباً.',
      'أضف نهايات imparfait: ais, ais, ait, ions, iez, aient.',
      'في الفرضية استعمل si + imparfait ثم conditionnel.'
    ],
    examples: [
      { fr: 'Je voudrais un café, s’il vous plaît.', ar: 'أود قهوة من فضلك.' },
      { fr: 'Pourriez-vous répéter ?', ar: 'هل يمكنكم الإعادة؟' },
      { fr: 'J’aimerais visiter Lyon.', ar: 'أود زيارة ليون.' },
      { fr: 'À ta place, je prendrais le train.', ar: 'لو كنت مكانك لاستقللت القطار.' },
      { fr: 'Si j’avais le temps, je voyagerais.', ar: 'لو كان لدي وقت لسافرت.' }
    ],
    daily: 'في مكتب رسمي: Pourriez-vous m’aider, s’il vous plaît ?',
    errors: 'بعد si في الفرضية القياسية نقول Si j’avais… je voyagerais، لا Si j’aurais.',
    exercise: {
      question: 'أي طلب أكثر تهذيباً؟',
      options: ['Donnez-moi un café !', 'Je voudrais un café, s’il vous plaît.', 'Je donne un café.'],
      answer: 1,
      explanation: 'Je voudrais صيغة شرطية مهذبة للطلب.'
    }
  },
  {
    id: 'comparison',
    lesson: 'a2-05',
    level: 'B1',
    topic: 'بناء الجملة',
    title: 'المقارنة والتفضيل',
    subtitle: 'Le comparatif et le superlatif',
    explanation: 'للمقارنة نستعمل plus أكثر، moins أقل، aussi بقدر، ثم que. وللتفضيل نستعمل le أو la أو les plus. مع bon نستعمل meilleur، ومع bien نستعمل mieux.',
    steps: [
      'حدّد هل تقارن صفة أم طريقة أداء.',
      'اختر plus أو moins أو aussi.',
      'أضف que للمقارنة بين شيئين.',
      'للتفضيل استخدم le/la/les plus، وتذكّر meilleur وmieux.'
    ],
    examples: [
      { fr: 'Nancy est moins grande que Paris.', ar: 'نانسي أصغر من باريس.' },
      { fr: 'Ce livre est aussi utile que celui-ci.', ar: 'هذا الكتاب مفيد بقدر هذا الكتاب.' },
      { fr: 'C’est le meilleur restaurant du quartier.', ar: 'إنه أفضل مطعم في الحي.' },
      { fr: 'Elle parle mieux qu’avant.', ar: 'هي تتحدث بشكل أفضل من السابق.' },
      { fr: 'C’est la solution la plus simple.', ar: 'إنه الحل الأبسط.' }
    ],
    daily: 'قارن السكن: Cet appartement est moins cher que l’autre.',
    errors: 'meilleur صفة تصف اسماً، أما mieux فتصف طريقة حدوث الفعل.',
    exercise: {
      question: 'Ce restaurant est ___ que l’autre.',
      options: ['plus bon', 'meilleur', 'mieux'],
      answer: 1,
      explanation: 'meilleur صفة تصف restaurant؛ وهي صيغة المقارنة الشائعة من bon.'
    }
  },
  {
    id: 'subjunctive',
    lesson: 'b1-06',
    level: 'B2',
    topic: 'التراكيب المتقدمة',
    title: 'صيغة Subjonctif',
    subtitle: 'Le subjonctif présent',
    explanation: 'تأتي هذه الصيغة غالباً بعد تعبيرات الضرورة والرغبة والشك والمشاعر. لا يكفي وجود que؛ يجب النظر إلى التعبير الذي يسبقها ومعناه.',
    steps: [
      'ابحث عن التعبير السابق مثل il faut que أو bien que.',
      'تحقق هل يدل على ضرورة أو رغبة أو شك أو شعور.',
      'اختر صيغة subjonctif المناسبة.',
      'احفظ الأفعال الشائعة مثل être: soit/soyons، avoir: ait، faire: fasse.'
    ],
    examples: [
      { fr: 'Il faut que tu sois à l’heure.', ar: 'يجب أن تكون في الموعد.' },
      { fr: 'Je souhaite qu’il réussisse.', ar: 'أتمنى أن ينجح.' },
      { fr: 'Bien que ce soit difficile, je continue.', ar: 'رغم أن الأمر صعب، أواصل.' },
      { fr: 'Il est possible qu’elle vienne demain.', ar: 'من الممكن أن تأتي غداً.' },
      { fr: 'Il faut que nous prenions une décision.', ar: 'يجب أن نتخذ قراراً.' }
    ],
    daily: 'في العمل: Il est important que nous terminions ce projet à temps.',
    errors: 'ليس كل que يتبعه subjonctif؛ بعد Je pense que المثبتة يأتي indicatif غالباً.',
    exercise: {
      question: 'أكمل: Il faut que vous ___ prêts.',
      options: ['êtes', 'soyez', 'être'],
      answer: 1,
      explanation: 'بعد il faut que نستخدم subjonctif: soyez.'
    }
  },
  {
    id: 'passive',
    lesson: 'b2-07',
    level: 'B2',
    topic: 'بناء الجملة',
    title: 'المبني للمجهول',
    subtitle: 'La voix passive',
    explanation: 'نستعمل المبني للمجهول عندما نريد التركيز على الحدث أو النتيجة بدلاً من الفاعل. يتكون من être في الزمن المطلوب ثم اسم المفعول مع المطابقة.',
    steps: [
      'اجعل المفعول به في بداية الجملة.',
      'صرّف être في الزمن نفسه.',
      'أضف participe passé وطابقه مع الاسم.',
      'يمكن ذكر الفاعل بعد par إذا كان مهماً.'
    ],
    examples: [
      { fr: 'Le rapport est rédigé par l’équipe.', ar: 'يُكتب التقرير من قبل الفريق.' },
      { fr: 'La décision a été annoncée hier.', ar: 'أُعلن القرار أمس.' },
      { fr: 'Les résultats seront publiés demain.', ar: 'ستُنشر النتائج غداً.' },
      { fr: 'Cette loi est appliquée dans tout le pays.', ar: 'يُطبّق هذا القانون في البلاد كلها.' },
      { fr: 'Le bâtiment a été construit en 1990.', ar: 'شُيّد المبنى عام 1990.' }
    ],
    daily: 'في التقارير الرسمية: Les résultats ont été publiés ce matin.',
    errors: 'لا تنسَ être في الزمن الصحيح، ولا تهمل مطابقة اسم المفعول مع الاسم.',
    exercise: {
      question: 'Le rapport a été ___.',
      options: ['publier', 'publié', 'publie'],
      answer: 1,
      explanation: 'التركيب هو être + participe passé: a été publié.'
    }
  },
  {
    id: 'reported',
    lesson: 'b1-09',
    level: 'B2',
    topic: 'بناء الجملة',
    title: 'الكلام المنقول',
    subtitle: 'Le discours indirect',
    explanation: 'ننقل كلام شخص دون اقتباسه حرفياً. نستعمل que للخبر، وsi لسؤال نعم أو لا، وأداة الاستفهام نفسها للسؤال المفتوح.',
    steps: [
      'حدّد هل الكلام الأصلي خبر أم سؤال.',
      'استخدم que للخبر وsi لسؤال نعم أو لا.',
      'احتفظ بأداة الاستفهام في السؤال المفتوح.',
      'غيّر الضمائر والأزمنة عند الحاجة، خاصة إذا كان فعل القول في الماضي.'
    ],
    examples: [
      { fr: 'Il dit qu’il est prêt.', ar: 'يقول إنه مستعد.' },
      { fr: 'Elle demande si je viens.', ar: 'تسأل إن كنت آتي.' },
      { fr: 'Il demande où se trouve la gare.', ar: 'يسأل أين تقع المحطة.' },
      { fr: 'Elle a expliqué qu’elle était malade.', ar: 'شرحت أنها كانت مريضة.' },
      { fr: 'Le professeur a dit que l’examen commencerait à neuf heures.', ar: 'قال الأستاذ إن الامتحان سيبدأ الساعة التاسعة.' }
    ],
    daily: 'في اجتماع: Le directeur a annoncé que la réunion était reportée.',
    errors: 'سؤال نعم أو لا يحتاج si وليس que: Il demande si…',
    exercise: {
      question: 'حوّل السؤال: «Tu viens ?» Il demande…',
      options: ['qu’il vient', 'si je viens', 'où je viens'],
      answer: 1,
      explanation: 'سؤال نعم أو لا يتحول إلى si.'
    }
  },
  {
    id: 'plus-que-parfait',
    lesson: 'b1-08',
    level: 'B2',
    topic: 'الأفعال والأزمنة',
    title: 'الماضي الأسبق',
    subtitle: 'Le plus-que-parfait',
    explanation: 'نستخدم plus-que-parfait لحدث وقع قبل حدث آخر في الماضي. يتكون من avoir أو être في imparfait ثم اسم المفعول.',
    steps: [
      'حدّد الحدث الأقدم زمنياً.',
      'صرّف avoir أو être في imparfait.',
      'أضف participe passé.',
      'استخدم passé composé أو imparfait للحدث الآخر بحسب المعنى.'
    ],
    examples: [
      { fr: 'J’avais déjà mangé quand il est arrivé.', ar: 'كنت قد تناولت الطعام عندما وصل.' },
      { fr: 'Elle était partie avant midi.', ar: 'كانت قد غادرت قبل الظهر.' },
      { fr: 'Nous avions réservé avant le voyage.', ar: 'كنا قد حجزنا قبل الرحلة.' },
      { fr: 'Ils avaient terminé le travail.', ar: 'كانوا قد أنهوا العمل.' },
      { fr: 'Je n’avais jamais vu ce film.', ar: 'لم أكن قد شاهدت هذا الفيلم من قبل.' }
    ],
    daily: 'عند شرح سبب التأخر: Le train était déjà parti quand je suis arrivé.',
    errors: 'لا تخلط بين plus-que-parfait والـ passé composé؛ الأول يوضح أن الحدث أقدم من حدث ماضٍ آخر.',
    exercise: {
      question: 'Avant son arrivée, nous ___ déjà réservé.',
      options: ['avons', 'avions', 'aurons'],
      answer: 1,
      explanation: 'الحدث الأقدم يحتاج avoir في imparfait: nous avions réservé.'
    }
  },
  {
    id: 'concession',
    lesson: 'b2-06',
    level: 'C1',
    topic: 'التراكيب المتقدمة',
    title: 'التنازل والربط الحجاجي',
    subtitle: 'La concession et les connecteurs',
    explanation: 'تساعد أدوات التنازل على الاعتراف بفكرة مقابلة مع الحفاظ على موقفك. bien que وquoique يتبعهما غالباً subjonctif، أما néanmoins وtoutefois فظرفا ربط.',
    steps: [
      'اعرض الفكرة الأساسية بوضوح.',
      'اعترف بالاعتراض أو القيد.',
      'اختر الرابط الذي يناسب التركيب النحوي.',
      'اربط الاعتراض بالنتيجة أو الموقف النهائي.'
    ],
    examples: [
      { fr: 'Bien qu’il soit tard, nous continuons.', ar: 'رغم أن الوقت متأخر، فإننا نواصل.' },
      { fr: 'Le projet est coûteux ; néanmoins, il est nécessaire.', ar: 'المشروع مكلف؛ ومع ذلك فهو ضروري.' },
      { fr: 'Certes, la solution est ambitieuse ; toutefois, elle reste réalisable.', ar: 'لا شك أن الحل طموح؛ ومع ذلك يظل قابلاً للتنفيذ.' },
      { fr: 'Encore faut-il que les moyens soient disponibles.', ar: 'لكن لا بد أيضاً من توافر الوسائل.' },
      { fr: 'Non seulement cette mesure est efficace, mais elle est durable.', ar: 'هذا الإجراء ليس فعالاً فحسب، بل هو مستدام أيضاً.' }
    ],
    daily: 'في مقال رسمي اعرض الرأي المقابل ثم وضّح موقفك باستخدام toutefois أو bien que.',
    errors: 'بعد bien que يأتي subjonctif عادةً؛ أما néanmoins فلا يفرض صيغة فعل خاصة.',
    exercise: {
      question: 'اختر الجملة الصحيحة.',
      options: ['Bien qu’il est tard…', 'Bien qu’il soit tard…', 'Bien que tard il est…'],
      answer: 1,
      explanation: 'بعد bien que نستخدم subjonctif: soit.'
    }
  },
  {
    id: 'hypothesis',
    lesson: 'b2-03',
    level: 'C1',
    topic: 'التراكيب المتقدمة',
    title: 'الفرضيات المتقدمة',
    subtitle: 'L’hypothèse',
    explanation: 'نختار زمن الشرط بحسب درجة الواقعية: احتمال ممكن، فرضية غير واقعية في الحاضر، أو ندم على حدث لم يقع في الماضي.',
    steps: [
      'للاحتمال الواقعي: si + présent ثم futur.',
      'لفرضية غير واقعية الآن: si + imparfait ثم conditionnel présent.',
      'لحدث لم يقع في الماضي: si + plus-que-parfait ثم conditionnel passé.',
      'لا تضع futur أو conditionnel مباشرة بعد si في جملة الشرط القياسية.'
    ],
    examples: [
      { fr: 'Si tu viens, nous partirons ensemble.', ar: 'إذا أتيت، سننطلق معاً.' },
      { fr: 'Si j’avais plus de temps, je lirais davantage.', ar: 'لو كان لدي وقت أكثر، لقرأت أكثر.' },
      { fr: 'Si elle avait étudié, elle aurait réussi.', ar: 'لو درست لكانت نجحت.' },
      { fr: 'À condition que tu sois libre, nous pouvons nous voir.', ar: 'بشرط أن تكون متفرغاً، يمكننا اللقاء.' }
    ],
    daily: 'في التخطيط: À condition que le budget soit validé, nous lancerons le projet.',
    errors: 'لا تقل Si j’aurais le temps؛ الصحيح Si j’avais le temps, je voyagerais.',
    exercise: {
      question: 'أي صيغة صحيحة لفرضية غير واقعية الآن؟',
      options: ['Si j’aurais le temps…', 'Si j’avais le temps, je voyagerais.', 'Si j’ai eu le temps, je voyagerais.'],
      answer: 1,
      explanation: 'الفرضية الحالية غير الواقعية: si + imparfait ثم conditionnel.'
    }
  },
  {
    id: 'nominalisation',
    lesson: 'b2-07',
    level: 'C1',
    topic: 'التراكيب المتقدمة',
    title: 'تحويل الأفعال إلى أسماء',
    subtitle: 'La nominalisation',
    explanation: 'نحوّل الفعل أو الصفة إلى اسم لتكثيف الأسلوب في الكتابة الأكاديمية والرسمية. مثال: décider تصبح décision، وdévelopper تصبح développement.',
    steps: [
      'حدّد الفعل أو الصفة التي تريد تحويلها.',
      'اختر الاسم المقابل الصحيح؛ فالأوزان ليست واحدة دائماً.',
      'راجع أداة الاسم وجنسه.',
      'انتبه إلى حروف الجر والتراكيب التي تأتي مع الاسم الجديد.'
    ],
    examples: [
      { fr: 'Le gouvernement décide → la décision du gouvernement.', ar: 'تقرر الحكومة → قرار الحكومة.' },
      { fr: 'L’entreprise développe le projet → le développement du projet.', ar: 'تطور الشركة المشروع → تطوير المشروع.' },
      { fr: 'Nous analysons les données → notre analyse des données.', ar: 'نحلل البيانات → تحليلنا للبيانات.' },
      { fr: 'La population augmente → l’augmentation de la population.', ar: 'يزداد السكان → زيادة السكان.' },
      { fr: 'Le système est efficace → l’efficacité du système.', ar: 'النظام فعال → فعالية النظام.' }
    ],
    daily: 'في التقارير استعمل كلمات مثل l’amélioration وla réduction وla mise en œuvre وl’évaluation.',
    errors: 'لا تحوّل كل فعل آلياً؛ احفظ الاسم الصحيح مع أداته وحرف الجر المصاحب له.',
    exercise: {
      question: 'ما الاسم الشائع من développer؟',
      options: ['développation', 'développement', 'développe'],
      answer: 1,
      explanation: 'الاسم الصحيح هو développement.'
    }
  },
  {
    id: 'futur-simple',
    level: 'A2',
    topic: 'الأفعال والأزمنة',
    title: 'المستقبل البسيط',
    subtitle: 'Le futur simple',
    explanation: 'نستعمل futur simple للمستقبل الأبعد والوعود والتوقعات. نأخذ المصدر كاملاً (ونحذف e من أفعال ‑re) ونضيف النهايات ‑ai، ‑as، ‑a، ‑ons، ‑ez، ‑ont.',
    steps: [
      'خذ المصدر: parler، finir؛ ومع ‑re احذف e: prendre → prendr‑.',
      'أضف النهاية حسب الضمير: je parlerai، nous finirons.',
      'احفظ الجذور الشاذة: être → ser‑، avoir → aur‑، aller → ir‑، faire → fer‑، venir → viendr‑، pouvoir → pourr‑.',
      'بعد quand وdès que للحديث عن المستقبل استعمل futur أيضاً.'
    ],
    examples: [
      { fr: 'Demain, je travaillerai à la maison.', ar: 'غداً سأعمل في البيت.' },
      { fr: 'Nous finirons le projet en mai.', ar: 'سننهي المشروع في مايو.' },
      { fr: 'Ils prendront le train de sept heures.', ar: 'سيأخذون قطار السابعة.' },
      { fr: 'Tu seras content du résultat.', ar: 'ستكون راضياً عن النتيجة.' },
      { fr: 'Quand j’aurai le temps, je t’appellerai.', ar: 'عندما يكون لدي وقت سأتصل بك.' }
    ],
    daily: 'تحدّث عن خطتك للعام القادم: L’année prochaine, j’étudierai le français et je voyagerai en France.',
    errors: 'لا تقل quand j’ai le temps للمستقبل؛ الصحيح quand j’aurai le temps.',
    exercise: {
      question: 'Demain, nous ___ au musée.',
      options: ['irions', 'irons', 'allerons'],
      answer: 1,
      explanation: 'aller جذره الشاذ ir‑: nous irons.'
    },
    lesson: 'b1-10'
  },
  {
    id: 'coi',
    level: 'A2',
    topic: 'الضمائر',
    title: 'ضمائر المفعول غير المباشر',
    subtitle: 'Les pronoms COI : lui, leur',
    explanation: 'تحل lui وleur محل شخص مسبوق بـ à: parler à Marie → lui parler. lui للمفرد مذكراً ومؤنثاً، وleur للجمع. يأتي الضمير قبل الفعل، وقبل المصدر إذا اجتمع فعلان.',
    steps: [
      'ابحث عن à + شخص بعد الفعل: téléphoner à، donner à، répondre à.',
      'اختر lui للمفرد وleur للجمع.',
      'ضع الضمير قبل الفعل: Je lui téléphone.',
      'في passé composé يأتي قبل الفعل المساعد: Je lui ai répondu.'
    ],
    examples: [
      { fr: 'Je téléphone à ma mère. → Je lui téléphone.', ar: 'أتصل بأمي ← أتصل بها.' },
      { fr: 'Tu parles aux voisins ? → Tu leur parles ?', ar: 'هل تتكلم مع الجيران؟ ← هل تتكلم معهم؟' },
      { fr: 'Il lui a offert un livre.', ar: 'أهداه (أو أهداها) كتاباً.' },
      { fr: 'Je vais leur écrire demain.', ar: 'سأكتب لهم غداً.' },
      { fr: 'Ne leur réponds pas tout de suite.', ar: 'لا تردّ عليهم فوراً.' }
    ],
    daily: 'عند الطبيب: Je lui explique mes symptômes.',
    errors: 'leur ضميراً لا يأخذ s: Je leur parle، وليس leurs.',
    exercise: {
      question: 'Tu as écrit à tes parents ? — Oui, je ___ ai écrit.',
      options: ['les', 'leur', 'lui'],
      answer: 1,
      explanation: 'écrire à + جمع → leur.'
    }
  },
  {
    id: 'superlatif',
    level: 'A2',
    topic: 'الصفات والمقارنة',
    title: 'صيغة التفضيل',
    subtitle: 'Le superlatif',
    explanation: 'للدلالة على الأعلى أو الأدنى في مجموعة نستعمل le / la / les + plus أو moins + الصفة، مع اتفاق الصفة مع الاسم. الشواذ: bon → le meilleur، bien → le mieux.',
    steps: [
      'حدّد الاسم وجنسه وعدده.',
      'اختر الأداة: le، la، les.',
      'أضف plus أو moins ثم الصفة المتفقة.',
      'لذكر المجموعة استعمل de: le plus grand de la ville.'
    ],
    examples: [
      { fr: 'C’est la plus belle ville de France.', ar: 'إنها أجمل مدينة في فرنسا.' },
      { fr: 'Ce sont les élèves les plus sérieux.', ar: 'هؤلاء أكثر الطلاب جدية.' },
      { fr: 'C’est le moins cher du magasin.', ar: 'إنه الأرخص في المتجر.' },
      { fr: 'C’est le meilleur restaurant du quartier.', ar: 'إنه أفضل مطعم في الحي.' },
      { fr: 'C’est elle qui chante le mieux.', ar: 'هي الأفضل غناءً.' }
    ],
    daily: 'عند التسوق: C’est le modèle le plus pratique.',
    errors: 'لا تقل le plus bon؛ الصحيح le meilleur.',
    exercise: {
      question: 'C’est ___ film de l’année.',
      options: ['le plus bon', 'le meilleur', 'le mieux'],
      answer: 1,
      explanation: 'bon → meilleur في التفضيل.'
    },
    lesson: 'a2-05'
  },
  {
    id: 'negation-avancee',
    level: 'A2',
    topic: 'بناء الجملة',
    title: 'النفي المتقدم',
    subtitle: 'ne… jamais / rien / personne / plus',
    explanation: 'تحيط أدوات النفي بالفعل المصرّف: ne + فعل + jamais أو rien أو personne أو plus. في passé composé تأتي jamais وrien وplus قبل participe، أما personne فتأتي بعده.',
    steps: [
      'ne… jamais = أبداً، ne… rien = لا شيء، ne… personne = لا أحد، ne… plus = لم يعد.',
      'ضع ne قبل الفعل والجزء الثاني بعده: Je ne mange jamais de viande.',
      'في passé composé: Je n’ai rien vu، لكن Je n’ai vu personne.',
      'بعد النفي تصبح un وune وdes: de. Je n’ai plus de pain.'
    ],
    examples: [
      { fr: 'Il ne fume plus.', ar: 'لم يعد يدخّن.' },
      { fr: 'Je ne comprends rien.', ar: 'لا أفهم شيئاً.' },
      { fr: 'Nous ne connaissons personne ici.', ar: 'لا نعرف أحداً هنا.' },
      { fr: 'Elle n’est jamais en retard.', ar: 'لا تتأخر أبداً.' },
      { fr: 'Je n’ai vu personne.', ar: 'لم أرَ أحداً.' }
    ],
    daily: 'في الكلام اليومي قد يسقط ne: je sais pas بدل je ne sais pas، لكن اكتبه دائماً في الرسائل والامتحان.',
    errors: 'لا تضع personne قبل participe: الصحيح Je n’ai vu personne.',
    exercise: {
      question: 'Il n’y a ___ dans la salle. (لا أحد)',
      options: ['jamais', 'personne', 'plus'],
      answer: 1,
      explanation: 'personne = لا أحد.'
    }
  },
  {
    id: 'gerondif',
    level: 'B1',
    topic: 'الأفعال والأزمنة',
    title: 'الصيغة الظرفية',
    subtitle: 'Le gérondif',
    explanation: 'gérondif = en + participe présent، ويعبّر عن التزامن أو الوسيلة أو الشرط. نشتقه من صيغة nous في المضارع بحذف ‑ons وإضافة ‑ant.',
    steps: [
      'خذ nous في المضارع: nous faisons.',
      'احذف ‑ons وأضف ‑ant: faisant.',
      'ضع en قبله: en faisant.',
      'يجب أن يكون الفاعل واحداً في الفعلين.'
    ],
    examples: [
      { fr: 'Il chante en travaillant.', ar: 'يغني وهو يعمل.' },
      { fr: 'On apprend en pratiquant.', ar: 'نتعلم بالممارسة.' },
      { fr: 'En partant tôt, tu éviteras les bouchons.', ar: 'إذا غادرت مبكراً تجنبت الازدحام.' },
      { fr: 'Elle est tombée en courant.', ar: 'سقطت وهي تجري.' },
      { fr: 'J’ai trouvé ce livre en rangeant ma chambre.', ar: 'وجدت هذا الكتاب وأنا أرتّب غرفتي.' }
    ],
    daily: 'صف عاداتك: J’écoute des podcasts en conduisant.',
    errors: 'احفظ الشواذ: être → en étant، avoir → en ayant، savoir → en sachant.',
    exercise: {
      question: 'Il lit le journal ___ son café.',
      options: ['en buvant', 'en boire', 'buvant en'],
      answer: 0,
      explanation: 'en + participe présent: en buvant (من nous buvons).'
    },
    lesson: 'b1-10'
  },
  {
    id: 'dont',
    level: 'B1',
    topic: 'الضمائر',
    title: 'اسم الوصل dont',
    subtitle: 'Le pronom relatif dont',
    explanation: 'dont يحل محل اسم مسبوق بـ de، مع أفعال مثل parler de وavoir besoin de وse souvenir de، ومع الملكية: l’ami dont le frère est médecin.',
    steps: [
      'ابحث عن de بعد الفعل أو الاسم: parler de ce film.',
      'احذف de مع الاسم وضع dont: le film dont je parle.',
      'للملكية: la femme dont le fils… = المرأة التي ابنها….',
      'بعد حرف جر مركب لا نستعمل dont بل duquel (مستوى B2).'
    ],
    examples: [
      { fr: 'Voici le livre dont je t’ai parlé.', ar: 'هذا هو الكتاب الذي حدّثتك عنه.' },
      { fr: 'C’est l’outil dont j’ai besoin.', ar: 'هذه هي الأداة التي أحتاجها.' },
      { fr: 'C’est le voyage dont je me souviens le mieux.', ar: 'إنها الرحلة التي أتذكرها أكثر من غيرها.' },
      { fr: 'J’ai un ami dont la sœur habite à Lyon.', ar: 'لي صديق تسكن أخته في ليون.' },
      { fr: 'C’est un projet dont nous sommes fiers.', ar: 'إنه مشروع نفخر به.' }
    ],
    daily: 'في العمل: Voici le dossier dont vous avez besoin.',
    errors: 'لا تقل le livre que je parle؛ الفعل parler de يتطلب dont.',
    exercise: {
      question: 'C’est la personne ___ je t’ai parlé.',
      options: ['que', 'dont', 'où'],
      answer: 1,
      explanation: 'parler de → dont.'
    },
    lesson: 'b1-07'
  },
  {
    id: 'conditionnel-passe',
    level: 'B2',
    topic: 'الأفعال والأزمنة',
    title: 'الشرط الماضي',
    subtitle: 'Le conditionnel passé',
    explanation: 'conditionnel passé = avoir أو être في conditionnel présent + participe passé. يعبّر عن الندم واللوم والنتيجة غير الواقعية في الماضي، وعن الخبر غير المؤكد في الإعلام.',
    steps: [
      'صرّف avoir أو être في conditionnel présent: j’aurais، je serais.',
      'أضف participe passé مع قواعد التطابق المعتادة.',
      'مع si: si + plus-que-parfait ثم conditionnel passé.',
      'للندم: j’aurais dû + مصدر؛ وللوم: tu aurais pu + مصدر.'
    ],
    examples: [
      { fr: 'J’aurais aimé venir.', ar: 'كنت أودّ أن آتي.' },
      { fr: 'Si tu m’avais appelé, je t’aurais aidé.', ar: 'لو اتصلت بي لساعدتك.' },
      { fr: 'Elle serait partie plus tôt.', ar: 'كانت لتغادر أبكر.' },
      { fr: 'Vous auriez dû réserver.', ar: 'كان ينبغي أن تحجزوا.' },
      { fr: 'Selon la presse, le ministre aurait démissionné.', ar: 'حسب الصحافة، يُرجَّح أن الوزير استقال.' }
    ],
    daily: 'للاعتذار: J’aurais dû vous prévenir plus tôt.',
    errors: 'لا تضع conditionnel بعد si: لا تقل si j’aurais su؛ الصحيح si j’avais su.',
    exercise: {
      question: 'Si j’avais eu le temps, je ___ ce livre.',
      options: ['lirais', 'aurais lu', 'avais lu'],
      answer: 1,
      explanation: 'si + plus-que-parfait → conditionnel passé: aurais lu.'
    },
    lesson: 'b2-08'
  },
  {
    id: 'relatifs-composes',
    level: 'B2',
    topic: 'الضمائر',
    title: 'الضمائر الموصولة المركّبة',
    subtitle: 'lequel, auquel, duquel',
    explanation: 'بعد حرف جر نستعمل lequel وlaquelle وlesquels وlesquelles للأشياء. مع à تصبح auquel وauxquels وauxquelles، ومع de بعد حرف جر مركب تصبح duquel وdesquels وdesquelles.',
    steps: [
      'حدّد حرف الجر المطلوب: avec، pour، sur، grâce à، près de…',
      'اختر الصيغة حسب جنس الاسم وعدده: lequel، laquelle، lesquels، lesquelles.',
      'ادمج à: auquel وauxquels؛ وادمج de: duquel وdesquels.',
      'للأشخاص يُفضَّل qui بعد حرف الجر: la collègue avec qui je travaille.'
    ],
    examples: [
      { fr: 'L’ordinateur avec lequel je travaille est lent.', ar: 'الحاسوب الذي أعمل به بطيء.' },
      { fr: 'La raison pour laquelle il est parti reste floue.', ar: 'السبب الذي غادر من أجله غير واضح.' },
      { fr: 'Le projet auquel je participe avance bien.', ar: 'المشروع الذي أشارك فيه يتقدم جيداً.' },
      { fr: 'Les questions auxquelles vous avez répondu sont difficiles.', ar: 'الأسئلة التي أجبتم عنها صعبة.' },
      { fr: 'Le parc près duquel j’habite est calme.', ar: 'الحديقة التي أسكن قربها هادئة.' }
    ],
    daily: 'في الرسائل الرسمية: le dossier auquel vous faites référence.',
    errors: 'لا تستعمل duquel بعد de البسيطة: le livre dont je parle، وليس duquel.',
    exercise: {
      question: 'Voici la table ___ j’ai posé les clés.',
      options: ['sur laquelle', 'sur lequel', 'dont'],
      answer: 0,
      explanation: 'table مؤنث مفرد + sur → sur laquelle.'
    },
    lesson: 'b2-10'
  }
];

const originalModules: GrammarLink[] = [
  {
    title: 'التمهيد والأبجد الفرنسي',
    subtitle: 'Pré-A1 · الحروف والأصوات',
    detail: 'شرح الحروف، النطق، والعبارات الأولى.',
    lesson: 'pre-a1-03'
  },
  {
    title: 'جنس الاسم والعدد',
    subtitle: 'A1 · 50 سؤالاً',
    detail: 'الأسماء والمهن والصفات والجمع والاستثناءات.',
    lesson: 'a1-03'
  },
  {
    title: 'تصريف الأفعال',
    subtitle: 'A1.1–A2 · جداول واختبار',
    detail: 'الجداول الكاملة للأفعال المنتظمة وغير المنتظمة.',
    legacy: 'verbs'
  },
  {
    title: 'الضمائر وصفات الإشارة',
    subtitle: 'A1–B2 · اختبار شامل',
    detail: 'مجموعات الضمائر والشرح الصوتي والتمارين.',
    legacy: 'pronouns'
  },
  {
    title: 'حروف الجر والمكان',
    subtitle: 'A1 · أمثلة وتمارين',
    detail: 'المكان، المدن والدول، والأدوات المركبة.',
    legacy: 'places'
  },
  {
    title: 'أدوات التجزئة',
    subtitle: 'A1 · 20 سؤالاً',
    detail: 'du وde la وde l’ وdes والنفي والكميات.',
    legacy: 'partitives'
  },
  {
    title: 'تكوين الأسئلة',
    subtitle: 'A1 · عبارات صوتية',
    detail: 'عبارات السؤال والسفر والتسوق والطلبات المهذبة.',
    legacy: 'questions'
  },
  {
    title: 'C’est وIl/Elle est',
    subtitle: 'A1 · درس تفصيلي',
    detail: 'التعريف والوصف والمهن والضمائر المنفصلة.',
    legacy: 'cest-il-est'
  }
];

const countByLevel = (level: string) => items.filter(item => item.level === level).length;

export default function GrammarHub({
  onOpenSection,
  onOpenLesson
}: {
  onOpenSection: (id: string) => void;
  onOpenLesson: (id: string) => void;
}) {
  const [level, setLevel] = useState('كل المستويات');
  const [topic, setTopic] = useState('كل الموضوعات');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string | null>('gender');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const topics = useMemo(
    () => ['كل الموضوعات', ...Array.from(new Set(items.map(item => item.topic)))],
    []
  );

  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return items.filter(item => {
      const matchesLevel = level === 'كل المستويات' || item.level === level;
      const matchesTopic = topic === 'كل الموضوعات' || item.topic === topic;
      const searchable = [
        item.title,
        item.subtitle,
        item.topic,
        item.explanation,
        item.daily,
        item.errors,
        ...item.steps,
        ...item.examples.flatMap(example => [example.fr, example.ar])
      ].join(' ').toLocaleLowerCase();
      return matchesLevel && matchesTopic && searchable.includes(query);
    });
  }, [level, topic, search]);

  const openOriginal = (link: GrammarLink | GrammarItem) => {
    if (link.lesson) {
      onOpenLesson(link.lesson);
      return;
    }
    if (link.legacy) onOpenSection(link.legacy);
  };

  const resetFilters = () => {
    setLevel('كل المستويات');
    setTopic('كل الموضوعات');
    setSearch('');
  };

  return (
    <div className="page grammar-hub" dir="rtl">
      <section className="grammar-hero">
        <div className="grammar-hero-copy">
          <span className="section-kicker">ORR LEARNING PATH · CEFR A1 → C1</span>
          <h1>القواعد المبسّطة <span>/ Grammaire facile</span></h1>
          <p>
            تعلّم القاعدة خطوة بخطوة: افهمها بالعربية، لاحظ تركيبها بالفرنسية،
            اقرأ أمثلة مترجمة من الحياة اليومية، ثم اختبر فهمك وتابع إلى الدرس الكامل.
          </p>
          <div className="grammar-hero-actions">
            <span><BookOpen size={16}/> {items.length} قاعدة مشروحة</span>
            <span><GraduationCap size={16}/> 6 مستويات</span>
            <span><Clock3 size={16}/> دروس قصيرة وتطبيق مباشر</span>
          </div>
        </div>
        <div className="grammar-level-summary" aria-label="التصفية حسب المستوى">
          {levels.slice(1).map(value => (
            <button
              type="button"
              key={value}
              className={level === value ? 'active' : ''}
              onClick={() => setLevel(level === value ? 'كل المستويات' : value)}
              aria-pressed={level === value}
            >
              <b>{value}</b>
              <small>{countByLevel(value)} قواعد</small>
            </button>
          ))}
        </div>
      </section>

      <section className="grammar-learning-path panel">
        <div className="grammar-section-heading">
          <span className="grammar-heading-icon"><Sparkles size={19}/></span>
          <div>
            <h2>طريقة أور في تعلّم القاعدة</h2>
            <p>لا تحفظ القاعدة وحدها؛ افهمها ثم استخدمها.</p>
          </div>
        </div>
        <div className="grammar-method-steps">
          <div><span>01</span><b>افهم</b><small>شرح عربي واضح</small></div>
          <div><span>02</span><b>لاحظ</b><small>تركيب الجملة</small></div>
          <div><span>03</span><b>اقرأ</b><small>أمثلة مترجمة</small></div>
          <div><span>04</span><b>طبّق</b><small>موقف من الحياة</small></div>
          <div><span>05</span><b>اختبر</b><small>تصحيح فوري</small></div>
        </div>
      </section>

      <section className="grammar-filters panel">
        <div className="grammar-filter-topline">
          <div>
            <h2>ابحث عن القاعدة التي تحتاجها</h2>
            <p>اكتب بالعربية أو الفرنسية، ثم صفِّ حسب المستوى والموضوع.</p>
          </div>
          <button type="button" className="grammar-reset" onClick={resetFilters}>إعادة ضبط البحث</button>
        </div>
        <label className="grammar-search">
          <Search size={18}/>
          <input
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="مثلاً: الماضي المركب، الضمائر، subjonctif…"
            aria-label="البحث في القواعد"
          />
        </label>
        <label className="grammar-topic-filter">
          <SlidersHorizontal size={17}/>
          <select value={topic} onChange={event => setTopic(event.target.value)} aria-label="تصفية حسب الموضوع">
            {topics.map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
        <div className="grammar-filter-levels">
          {levels.map(value => (
            <button
              type="button"
              key={value}
              className={level === value ? 'active' : ''}
              onClick={() => setLevel(value)}
              aria-pressed={level === value}
            >
              {value}
            </button>
          ))}
        </div>
        <p className="grammar-result-count" aria-live="polite">
          تظهر {filtered.length} قاعدة من أصل {items.length}. يمكنك الجمع بين البحث والمستوى والموضوع.
        </p>
      </section>

      <section className="grammar-list" aria-label="قواعد اللغة الفرنسية">
        {filtered.map(item => {
          const isOpen = expanded === item.id;
          const isCorrect = answers[item.id] === item.exercise.answer;
          return (
            <article className={'grammar-card panel ' + (isOpen ? 'expanded' : '')} key={item.id}>
              <button
                type="button"
                className="grammar-card-toggle"
                onClick={() => setExpanded(isOpen ? null : item.id)}
                aria-expanded={isOpen}
              >
                <span className="grammar-card-level">{item.level}</span>
                <span className="grammar-card-title">
                  <strong>{item.title}</strong>
                  <small><span lang="fr" dir="ltr">{item.subtitle}</span> · {item.topic}</small>
                </span>
                <ChevronDown className={isOpen ? 'rotated' : ''} size={20}/>
              </button>

              {isOpen && (
                <div className="grammar-card-body">
                  <div className="grammar-explain-block">
                    <span className="grammar-content-label">الفكرة ببساطة</span>
                    <p className="grammar-explanation">{item.explanation}</p>
                  </div>

                  <div className="grammar-steps">
                    <div className="grammar-content-label">كيف أطبّق القاعدة؟</div>
                    <ol>{item.steps.map(step => <li key={step}>{step}</li>)}</ol>
                  </div>

                  <div className="grammar-example-heading">
                    <div>
                      <span className="grammar-content-label">أمثلة مشروحة ومترجمة</span>
                      <p>اقرأ الجملة الفرنسية أولاً، ثم راجع معناها.</p>
                    </div>
                    <span className="grammar-example-count">{item.examples.length} أمثلة</span>
                  </div>

                  <div className="grammar-example-grid">
                    {item.examples.map(example => (
                      <div className="grammar-example" key={example.fr}>
                        <strong dir="ltr" lang="fr">{example.fr}</strong>
                        <span>{example.ar}</span>
                      </div>
                    ))}
                  </div>

                  <div className="grammar-detail-grid">
                    <div className="grammar-daily">
                      <b>من الحياة اليومية</b>
                      <p>{item.daily}</p>
                    </div>
                    <div className="grammar-errors">
                      <b>خطأ شائع انتبه إليه</b>
                      <p>{item.errors}</p>
                    </div>
                  </div>

                  <div className="grammar-exercise">
                    <div className="grammar-exercise-heading">
                      <b>جرّب بنفسك · Mini-exercice</b>
                      <span>سؤال قصير مع تفسير الإجابة</span>
                    </div>
                    <p>{item.exercise.question}</p>
                    <div className="grammar-options">
                      {item.exercise.options.map((option, index) => (
                        <button
                          type="button"
                          key={option}
                          disabled={!!checked[item.id]}
                          className={answers[item.id] === index ? 'chosen' : ''}
                          onClick={() => setAnswers(old => ({ ...old, [item.id]: index }))}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    {!checked[item.id] ? (
                      <button
                        type="button"
                        className="button button-primary grammar-check-button"
                        disabled={answers[item.id] === undefined}
                        onClick={() => setChecked(old => ({ ...old, [item.id]: true }))}
                      >
                        تصحيح الإجابة
                      </button>
                    ) : (
                      <div className={'grammar-feedback ' + (isCorrect ? 'correct' : 'incorrect')} aria-live="polite">
                        <CheckCircle2 size={18}/>
                        <span>
                          {isCorrect ? 'إجابة صحيحة، أحسنت!' : 'الإجابة الصحيحة: ' + item.exercise.options[item.exercise.answer] + '. '}
                          {item.exercise.explanation}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setAnswers(old => {
                              const next = { ...old };
                              delete next[item.id];
                              return next;
                            });
                            setChecked(old => ({ ...old, [item.id]: false }));
                          }}
                        >
                          إعادة المحاولة
                        </button>
                      </div>
                    )}
                  </div>

                  {(item.legacy || item.lesson) && (
                    <button type="button" className="grammar-original-link" onClick={() => openOriginal(item)}>
                      <BookOpen size={17}/>
                      فتح الدرس الأصلي وجميع تمارينه
                      <ArrowLeft size={15}/>
                    </button>
                  )}
                </div>
              )}
            </article>
          );
        })}

        {filtered.length === 0 && (
          <div className="grammar-empty panel">
            <strong>لم نعثر على قاعدة مطابقة.</strong>
            <p>جرّب كلمة أخرى أو غيّر المستوى والموضوع.</p>
            <button type="button" className="button button-primary" onClick={resetFilters}>إظهار جميع القواعد</button>
          </div>
        )}
      </section>

      <section className="grammar-originals panel">
        <div className="grammar-section-heading">
          <span className="grammar-heading-icon"><BookOpen size={19}/></span>
          <div>
            <h2>الدروس الأصلية والتمارين الكاملة</h2>
            <p>لم نحذف الدروس التفصيلية؛ يمكنك فتح جداولها وموادها الصوتية واختباراتها الأصلية من هنا.</p>
          </div>
        </div>
        <div className="grammar-original-grid">
          {originalModules.map(link => (
            <button type="button" className="grammar-original-card" key={link.title} onClick={() => openOriginal(link)}>
              <span className="grammar-original-card-level">{link.subtitle}</span>
              <strong>{link.title}</strong>
              <small>{link.detail}</small>
              <span className="grammar-original-card-action">فتح الدرس <ArrowLeft size={14}/></span>
            </button>
          ))}
        </div>
      </section>

      <p className="grammar-note">
        القواعد هنا مرجع موحّد وسريع. فتح الدرس الأصلي ينقلك إلى محتواه الكامل، بما في ذلك الجداول والأمثلة والنطق والاختبارات السابقة.
      </p>
    </div>
  );
}
