export const PLACE_PREPOSITIONS = [
  {
    word: 'dans',
    meaning: 'داخل',
    rule: 'نستعملها عندما يكون الشخص أو الشيء داخل مكان أو حاوية.',
    examples: [
      { fr: 'Le personnage est dans le carton.', ar: 'الشخصية داخل الصندوق.' },
      { fr: 'Je suis dans la maison.', ar: 'أنا داخل المنزل.' }
    ]
  },
  {
    word: 'sur',
    meaning: 'على / فوق سطح',
    rule: 'تدل على وجود الشيء فوق سطح أو ملامساً له.',
    examples: [
      { fr: 'Le livre est sur la table.', ar: 'الكتاب على الطاولة.' },
      { fr: 'Les clés sont sur le bureau.', ar: 'المفاتيح على المكتب.' }
    ]
  },
  {
    word: 'sous',
    meaning: 'تحت',
    rule: 'تدل على وجود شيء أسفل شيء آخر.',
    examples: [
      { fr: 'Le chat est sous la chaise.', ar: 'القط تحت الكرسي.' },
      { fr: 'Le sac est sous la table.', ar: 'الحقيبة تحت الطاولة.' }
    ]
  },
  {
    word: 'devant',
    meaning: 'أمام',
    rule: 'تدل على وجود شيء في الجهة الأمامية.',
    examples: [
      { fr: 'Il est devant la maison.', ar: 'هو أمام المنزل.' },
      { fr: 'La voiture est devant le garage.', ar: 'السيارة أمام المرآب.' }
    ]
  },
  {
    word: 'derrière',
    meaning: 'خلف / وراء',
    rule: 'تدل على وجود شيء في الجهة الخلفية.',
    examples: [
      { fr: 'Le jardin est derrière la maison.', ar: 'الحديقة خلف المنزل.' },
      { fr: 'Le vélo est derrière la porte.', ar: 'الدراجة خلف الباب.' }
    ]
  },
  {
    word: 'entre',
    meaning: 'بين',
    rule: 'نستعملها عندما يقع شيء بين شخصين أو شيئين أو مكانين.',
    examples: [
      { fr: 'La table est entre les deux chaises.', ar: 'الطاولة بين الكرسيين.' },
      { fr: 'La pharmacie est entre la banque et la poste.', ar: 'الصيدلية بين المصرف ومكتب البريد.' }
    ]
  },
  {
    word: 'à côté de',
    meaning: 'بجانب',
    rule: 'تصف القرب المباشر أو المجاورة.',
    examples: [
      { fr: 'La chaise est à côté de la table.', ar: 'الكرسي بجانب الطاولة.' },
      { fr: 'J’habite à côté de la gare.', ar: 'أسكن بجانب المحطة.' }
    ]
  },
  {
    word: 'près de',
    meaning: 'قريب من',
    rule: 'تدل على القرب، وليس بالضرورة على المجاورة المباشرة.',
    examples: [
      { fr: 'L’école est près du parc.', ar: 'المدرسة قريبة من الحديقة.' },
      { fr: 'Nous habitons près du centre-ville.', ar: 'نسكن بالقرب من مركز المدينة.' }
    ]
  },
  {
    word: 'loin de',
    meaning: 'بعيد عن',
    rule: 'تدل على المسافة أو البعد عن مكان.',
    examples: [
      { fr: 'L’aéroport est loin du centre.', ar: 'المطار بعيد عن المركز.' },
      { fr: 'La plage est loin de ma maison.', ar: 'الشاطئ بعيد عن منزلي.' }
    ]
  },
  {
    word: 'en face de',
    meaning: 'مقابل',
    rule: 'تستعمل عندما يكون مكان أو شيء في الجهة المقابلة.',
    examples: [
      { fr: 'La banque est en face de l’école.', ar: 'المصرف مقابل المدرسة.' },
      { fr: 'Le café est en face de la gare.', ar: 'المقهى مقابل المحطة.' }
    ]
  },
  {
    word: 'à droite de',
    meaning: 'على يمين',
    rule: 'تحدد الموقع بالنسبة إلى الجهة اليمنى لشيء آخر.',
    examples: [
      { fr: 'La pharmacie est à droite de la banque.', ar: 'الصيدلية على يمين المصرف.' },
      { fr: 'Le musée est à droite de la place.', ar: 'المتحف على يمين الساحة.' }
    ]
  },
  {
    word: 'à gauche de',
    meaning: 'على يسار',
    rule: 'تحدد الموقع بالنسبة إلى الجهة اليسرى لشيء آخر.',
    examples: [
      { fr: 'La poste est à gauche de la mairie.', ar: 'مكتب البريد على يسار مبنى البلدية.' },
      { fr: 'Le jardin est à gauche de la maison.', ar: 'الحديقة على يسار المنزل.' }
    ]
  },
  {
    word: 'au-dessus de',
    meaning: 'فوق / أعلى من دون ملامسة بالضرورة',
    rule: 'تدل على موقع أعلى من شيء آخر، وقد لا يكون هناك تماس.',
    examples: [
      { fr: 'La lampe est au-dessus de la table.', ar: 'المصباح فوق الطاولة.' }
    ]
  },
  {
    word: 'au-dessous de',
    meaning: 'أسفل / أدنى من دون ملامسة بالضرورة',
    rule: 'تدل على موقع أدنى من شيء آخر.',
    examples: [
      { fr: 'Le garage est au-dessous de l’appartement.', ar: 'المرآب أسفل الشقة.' }
    ]
  }
];

export const PLACE_CONTRACTED_ARTICLES = [
  {
    title: 'مع حرف الجر à',
    explanation: 'عندما يأتي حرف الجر à قبل le أو les يندمج معهما. أما la و l’ فتبقيان كما هما.',
    rows: [
      ['à + le', 'au', 'Je vais au cinéma.', 'أذهب إلى السينما.'],
      ['à + les', 'aux', 'Nous allons aux toilettes.', 'نذهب إلى دورات المياه.'],
      ['à + la', 'à la', 'Je vais à la bibliothèque.', 'أذهب إلى المكتبة.'],
      ['à + l’', 'à l’', 'Je vais à l’université.', 'أذهب إلى الجامعة.']
    ]
  },
  {
    title: 'مع حرف الجر de',
    explanation: 'يندمج de مع le وles، ولا يندمج مع la أو l’. وقد يكون المعنى «من» أو «لـ / الخاص بـ» حسب الجملة.',
    rows: [
      ['de + le', 'du', 'Le livre du professeur.', 'كتاب الأستاذ.'],
      ['de + les', 'des', 'La porte des maisons.', 'باب المنازل.'],
      ['de + la', 'de la', 'La porte de la maison.', 'باب المنزل.'],
      ['de + l’', 'de l’', 'La porte de l’école.', 'باب المدرسة.']
    ]
  }
];

export const PLACE_USAGE_NOTES = [
  {
    title: 'السؤال عن المكان',
    explanation: 'نستعمل Où ? للسؤال عن المكان، ويمكن أن نجيب باستعمال être مع حرف الجر المكاني.',
    examples: [
      ['Où est le livre ?', 'أين الكتاب؟'],
      ['Le livre est sur la table.', 'الكتاب على الطاولة.'],
      ['Où se trouve la pharmacie ?', 'أين تقع الصيدلية؟'],
      ['Elle se trouve en face de la banque.', 'تقع مقابل المصرف.']
    ]
  },
  {
    title: 'الذهاب إلى المدن والدول',
    explanation: 'مع أسماء المدن نستعمل غالباً à. أما أسماء الدول فتختلف بحسب جنس الاسم وعدده.',
    examples: [
      ['Je vais à Paris.', 'أذهب إلى باريس. (مدينة)'],
      ['J’habite en France.', 'أسكن في فرنسا. (دولة مؤنثة)'],
      ['Je vais au Japon.', 'أذهب إلى اليابان. (دولة مذكرة)'],
      ['Nous allons aux États-Unis.', 'نذهب إلى الولايات المتحدة. (اسم جمع)'],
      ['Il va aux Comores.', 'هو يذهب إلى جزر القمر. (اسم جمع)'],
      ['Nous allons aux Antilles.', 'نذهب إلى جزر الأنتيل.']
    ]
  },
  {
    title: 'تمييز du في القواعد المختلفة',
    explanation: 'انتبه: du قد تكون أداة تجزئة بمعنى «بعض»، أو أداة تعريف مركّبة ناتجة من de + le. نعرف وظيفتها من معنى الجملة.',
    examples: [
      ['Je mange du pain.', 'آكل بعض الخبز. (أداة تجزئة)'],
      ['Le livre du professeur est ici.', 'كتاب الأستاذ هنا. (de + le)'],
      ['Je vais au parc.', 'أذهب إلى الحديقة. (à + le = au)']
    ]
  }
];

export const PLACE_TEXTBOOK_EXERCISE = [
  { prompt: 'Nous allons ___ parc du Mont-Royal.', answer: 'au', explanation: 'à + le parc = au parc.' },
  { prompt: 'Ce soir, je vais ___ brasserie Espace Public.', answer: 'à la', explanation: 'brasserie اسم مؤنث: à la brasserie.' },
  { prompt: 'Je vais ___ université puis ___ bibliothèque après les cours.', answer: 'à l’ / à la', explanation: 'université تبدأ بصوت متحرك: à l’université. bibliothèque مؤنث: à la bibliothèque.' },
  { prompt: 'Cette année, nous allons ___ Antilles en vacances.', answer: 'aux', explanation: 'Antilles اسم جمع: à + les = aux.' },
  { prompt: 'Je vais ___ plage de la Pointe Rouge. Elle est ___ sud de la ville.', answer: 'à la / au', explanation: 'à la plage لأن plage مؤنث، وau sud لأن sud مذكر ويأتي بعد à + le.' },
  { prompt: '___ États-Unis, il y a beaucoup de villes à visiter.', answer: 'Aux', explanation: 'États-Unis اسم جمع، لذلك نقول aux États-Unis.' }
];

export const PLACE_QUIZ = [
  { q: 'Le chat est ___ la table. (القط تحت الطاولة)', o: ['dans', 'sur', 'sous'], a: 2, e: 'sous تعني تحت.' },
  { q: 'Le livre est ___ la table. (الكتاب على الطاولة)', o: ['sur', 'derrière', 'entre'], a: 0, e: 'sur تعني على سطح الشيء.' },
  { q: 'Le personnage est ___ le carton. (الشخصية داخل الصندوق)', o: ['devant', 'dans', 'loin de'], a: 1, e: 'dans تعني داخل، وهي الجملة الظاهرة في تمرين الكتاب.' },
  { q: 'La voiture est ___ la maison. (السيارة أمام المنزل)', o: ['devant', 'sous', 'entre'], a: 0, e: 'devant تعني أمام.' },
  { q: 'Le vélo est ___ la porte. (الدراجة خلف الباب)', o: ['sur', 'derrière', 'dans'], a: 1, e: 'derrière تعني خلف.' },
  { q: 'La table est ___ les deux chaises. (بين الكرسيين)', o: ['entre', 'à droite de', 'loin de'], a: 0, e: 'entre تعني بين شيئين أو مكانين.' },
  { q: 'La chaise est ___ la table. (الكرسي بجانب الطاولة)', o: ['en face de', 'à côté de', 'au-dessus de'], a: 1, e: 'à côté de تعني بجانب.' },
  { q: 'La banque est ___ l’école. (المصرف مقابل المدرسة)', o: ['en face de', 'sous', 'dans'], a: 0, e: 'en face de تعني مقابل.' },
  { q: 'L’aéroport est ___ du centre. (المطار بعيد عن المركز)', o: ['près', 'loin', 'sur'], a: 1, e: 'loin de تعني بعيد عن.' },
  { q: 'La pharmacie est ___ la banque, du côté droit. (على يمين المصرف)', o: ['à gauche de', 'à droite de', 'derrière'], a: 1, e: 'à droite de تعني على يمين.' },
  { q: 'Je vais ___ cinéma.', o: ['à le', 'au', 'à la'], a: 1, e: 'à + le تتحول إلى au: au cinéma.' },
  { q: 'Je vais ___ bibliothèque.', o: ['au', 'aux', 'à la'], a: 2, e: 'bibliothèque مؤنث، لذلك نقول à la bibliothèque.' },
  { q: 'Je vais ___ université.', o: ['à l’', 'au', 'aux'], a: 0, e: 'université تبدأ بصوت متحرك: à l’université.' },
  { q: 'Nous allons ___ États-Unis.', o: ['au', 'à la', 'aux'], a: 2, e: 'États-Unis اسم جمع: à + les = aux.' },
  { q: 'Je vais ___ Japon.', o: ['en', 'au', 'à la'], a: 1, e: 'Japon دولة مذكرة: au Japon.' },
  { q: 'J’habite ___ Paris.', o: ['à', 'en', 'aux'], a: 0, e: 'مع أسماء المدن نستعمل غالباً à: à Paris.' },
  { q: 'Nous habitons ___ France.', o: ['au', 'aux', 'en'], a: 2, e: 'France دولة مؤنثة: en France.' },
  { q: 'Il va ___ Comores.', o: ['à la', 'aux', 'au'], a: 1, e: 'Comores اسم جمع: aux Comores.' },
  { q: 'Le livre ___ professeur est intéressant.', o: ['du', 'au', 'des'], a: 0, e: 'هنا du = de + le؛ أي كتاب الأستاذ، وليست أداة تجزئة.' },
  { q: 'La porte ___ école est ouverte.', o: ['du', 'de l’', 'aux'], a: 1, e: 'école تبدأ بصوت متحرك، فنقول de l’école.' },
  { q: 'Je mange ___ pain.', o: ['du', 'au', 'aux'], a: 0, e: 'هنا du أداة تجزئة بمعنى بعض الخبز، وليست de + le.' },
  { q: 'Nous allons ___ Antilles en vacances.', o: ['au', 'aux', 'à la'], a: 1, e: 'Antilles اسم جمع: aux Antilles.' }
];
