export const CEST_IL_EST_RULES = [
  {
    id: 'cest',
    title: 'C’est · للتعريف والتقديم',
    subtitle: 'من هو؟ ما هذا؟',
    summary: 'نستعمل C’est عندما نعرّف شخصاً أو شيئاً أو نقدّمه للمرة الأولى.',
    patterns: [
      {
        pattern: 'C’est + اسم علم',
        example: 'C’est Julie.',
        translation: 'هذه جولي.',
        note: 'بعد C’est يمكن أن يأتي اسم شخص أو مكان.'
      },
      {
        pattern: 'C’est + أداة تعريف/ملكية + اسم',
        example: 'C’est une maison agréable.',
        translation: 'إنه منزل لطيف.',
        note: 'مثل un, une, le, la, les, mon, ma, mes, ce, cette.'
      },
      {
        pattern: 'C’est + ضمير منفصل',
        example: 'C’est moi !',
        translation: 'إنه أنا!'
      },
      {
        pattern: 'C’est + صفة لتقييم فكرة أو موقف',
        example: 'C’est intéressant !',
        translation: 'هذا مثير للاهتمام!'
      }
    ],
    examples: [
      ['C’est mon frère.', 'هذا أخي.'],
      ['C’est une ville animée.', 'إنها مدينة حيوية.'],
      ['C’est le quartier historique.', 'هذا هو الحي التاريخي.'],
      ['C’est toi ?', 'هل هذا أنت؟'],
      ['C’est facile de parler français.', 'من السهل التحدث بالفرنسية.']
    ]
  },
  {
    id: 'il-elle',
    title: 'Il est / Elle est · للوصف',
    subtitle: 'كيف هو؟ كيف هي؟ ما صفته أو مهنتها؟',
    summary: 'نستعمل Il est أو Elle est لوصف شخص أو شيء معروف، أو لذكر المهنة مباشرة من دون أداة تنكير.',
    patterns: [
      {
        pattern: 'Il/Elle est + صفة',
        example: 'Elle est sympathique.',
        translation: 'هي لطيفة.',
        note: 'تتغير الصفة حسب المذكر والمؤنث والمفرد والجمع.'
      },
      {
        pattern: 'Il/Elle est + مهنة من دون un/une',
        example: 'Il est professeur.',
        translation: 'هو أستاذ.',
        note: 'عندما نذكر المهنة بعد Il/Elle est مباشرة لا نضع un أو une عادةً.'
      }
    ],
    examples: [
      ['Il est intelligent.', 'هو ذكي.'],
      ['Elle est agréable.', 'هي لطيفة / مريحة.'],
      ['Il est médecin.', 'هو طبيب.'],
      ['Elle est ingénieure.', 'هي مهندسة.'],
      ['La ville ? Elle est belle.', 'المدينة؟ إنها جميلة.']
    ]
  }
];

export const CEST_IL_EST_COMPARISONS = [
  {
    title: 'التعريف أولاً، ثم الوصف',
    identification: ['C’est un étudiant.', 'هذا طالب.'],
    description: ['Il est intelligent.', 'هو ذكي.'],
    explanation: 'C’est + un + اسم للتعريف بالشخص. ثم نستخدم Il est + صفة لوصفه.'
  },
  {
    title: 'المهنة',
    identification: ['C’est un médecin.', 'هذا طبيب / إنه طبيب.'],
    description: ['Il est médecin.', 'هو طبيب.'],
    explanation: 'الصيغتان صحيحتان، لكن بعد C’est نستخدم غالباً un/une + اسم المهنة، وبعد Il/Elle est نذكر المهنة من دون أداة.'
  },
  {
    title: 'المدينة أو المنزل',
    identification: ['C’est une ville agréable.', 'إنها مدينة لطيفة.'],
    description: ['Elle est agréable.', 'إنها لطيفة.'],
    explanation: 'نستعمل C’est مع أداة واسم ville، ثم Elle est لأننا نعود إلى المدينة التي تحدثنا عنها.'
  },
  {
    title: 'اسم الشخص',
    identification: ['C’est Sara.', 'هذه سارة.'],
    description: ['Elle est gentille.', 'هي لطيفة.'],
    explanation: 'الاسم يعرّف الشخص؛ والصفة تصف الشخص نفسه.'
  }
];

export const CEST_IL_EST_TONIC_PRONOUNS = [
  ['moi', 'أنا', 'C’est moi.'],
  ['toi', 'أنت', 'C’est toi.'],
  ['lui', 'هو', 'C’est lui.'],
  ['elle', 'هي', 'C’est elle.'],
  ['nous', 'نحن', 'C’est nous.'],
  ['vous', 'أنتم / حضرتك', 'C’est vous.'],
  ['eux', 'هم', 'C’est eux.'],
  ['elles', 'هنّ', 'C’est elles.']
];

export const CEST_IL_EST_QUIZ = [
  { q: '___ Julie. (هذه جولي.)', o: ['C’est', 'Elle est', 'Il est'], a: 0, e: 'نستعمل C’est قبل اسم علم للتعريف بالشخص.' },
  { q: '___ une ville animée. (إنها مدينة حيوية.)', o: ['Elle est', 'C’est', 'Il est'], a: 1, e: 'C’est يأتي قبل أداة واسم: une ville.' },
  { q: 'Mon frère ? ___ sympathique. (أخي؟ إنه لطيف.)', o: ['C’est', 'Il est', 'Elle est'], a: 1, e: 'Mon frère مذكر؛ نستخدم Il est + صفة.' },
  { q: '___ moi ! (إنه أنا!)', o: ['C’est', 'Il est', 'Elle est'], a: 0, e: 'C’est يأتي قبل الضمير المنفصل moi.' },
  { q: 'Paul ___ médecin. (بول طبيب.)', o: ['C’est', 'est', 'il est un'], a: 1, e: 'مع Paul نستخدم Il est médecin؛ والمهنة تأتي بلا un/une.' },
  { q: 'La maison ? ___ agréable. (المنزل؟ إنه لطيف.)', o: ['C’est', 'Elle est', 'Il est'], a: 1, e: 'maison مؤنث، لذلك نعود إليها بضمير Elle: Elle est agréable.' },
  { q: '___ mon professeur. (هذا أستاذي.)', o: ['C’est', 'Il est', 'Elle est'], a: 0, e: 'mon professeur أداة ملكية + اسم؛ نستخدم C’est.' },
  { q: 'Ahmed ? ___ ingénieur. (أحمد مهندس.)', o: ['C’est un', 'Il est', 'Elle est'], a: 1, e: 'مع المهنة بعد Il est لا نضع أداة تنكير عادةً.' },
  { q: '___ une bonne idée. (هذه فكرة جيدة.)', o: ['Elle est', 'C’est', 'Il est'], a: 1, e: 'C’est + une + صفة + اسم.' },
  { q: 'Sara ? ___ intelligente. (سارة ذكية.)', o: ['Il est', 'C’est', 'Elle est'], a: 2, e: 'نستخدم Elle est + صفة مع شخص مؤنث معروف.' },
  { q: '___ facile de comprendre. (من السهل أن نفهم.)', o: ['C’est', 'Il est un', 'Elle est'], a: 0, e: 'C’est facile تعبير عام لتقييم أمر أو نشاط.' },
  { q: 'Qui est-ce ? — ___ Nadia.', o: ['Elle est', 'C’est', 'Il est'], a: 1, e: 'للتعريف باسم الشخص نجيب: C’est Nadia.' },
  { q: 'Qu’est-ce que c’est ? — ___ stylo.', o: ['C’est un', 'Il est un', 'Elle est une'], a: 0, e: 'للتعريف بشيء: C’est + أداة + اسم.' },
  { q: 'Mon père ? ___ professeur.', o: ['C’est un', 'Il est', 'Elle est'], a: 1, e: 'المهنة بعد Il est تأتي من دون أداة تنكير.' },
  { q: 'C’est ___ ! (إنها هي!)', o: ['elle', 'elle est', 'un elle'], a: 0, e: 'بعد C’est نستعمل الضمير المنفصل elle، لا ضمير الفاعل elle.' },
  { q: 'Le quartier ? ___ moderne.', o: ['Elle est', 'Il est', 'C’est une'], a: 1, e: 'quartier مذكر؛ نستخدم Il est moderne.' },
  { q: 'أي جملة صحيحة للتعريف بالمهنة؟', o: ['Il est un médecin.', 'Il est médecin.', 'C’est médecin.'], a: 1, e: 'الصيغة المعتادة للمهنة بعد Il est هي من دون أداة: Il est médecin.' },
  { q: 'أي جملة تعرّف الشخص ثم تصفه؟', o: ['C’est un étudiant. Il est sérieux.', 'Il est un étudiant. C’est sérieux.', 'C’est sérieux étudiant.'], a: 0, e: 'C’est un étudiant للتعريف، ثم Il est sérieux للوصف.' }
];
