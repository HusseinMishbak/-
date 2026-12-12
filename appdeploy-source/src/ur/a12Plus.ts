// محتوى موسّع لمنهج A1.2 — مخطط محتوى منفصل عن الواجهة (يُستعمل أيضاً لـ A1.3)
// لكل وحدة: أهداف Can-do، النطق، أخطاء المتعلم العربي، القراءة، تمارين تفاعلية متنوعة.

export type PEx =
  | { t: 'gap'; s: string; a: string[]; hint?: string; why: string }
  | { t: 'order'; w: string[]; a: string; ar: string; why: string }
  | { t: 'match'; pairs: [string, string][] }
  | { t: 'dict'; s: string; ar: string }
  | { t: 'mcq'; q: string; o: string[]; a: number; why: string };

export type Pitfall = { wrong: string; right: string; why: string; arab: string };
export type UnitPlus = {
  canDo: [string, string][];
  pron: { title: string; ar: string; pairs: [string, string][] };
  pitfalls: Pitfall[];
  reading: { title: string; kind: string; text: string; q: { q: string; o: string[]; a: number; why: string }[] };
  ex: PEx[];
};

export const A12_PLUS: Record<string, UnitPlus> = {
  u01: {
    canDo: [
      ['Je peux parler de ma journée.', 'أستطيع أن أتحدث عن يومي.'],
      ['Je peux demander et dire l’heure.', 'أستطيع أن أسأل عن الوقت وأقوله.'],
      ['Je peux ordonner mes actions : d’abord, ensuite, enfin.', 'أستطيع ترتيب أفعالي بالروابط الزمنية.'],
    ],
    pron: {
      title: 'الحرف الأخير الصامت في الأفعال: je travaille / ils travaillent',
      ar: 'في أفعال المجموعة الأولى (-er)، النهايات ‎-e و-es و-ent صامتة؛ لذلك صيغ الفعل travaille /tʁa.vaj/ وtravailles /tʁa.vaj/ وtravaillent /tʁa.vaj/ لها النطق نفسه. لكن الضمائر مختلفة: je /ʒə/، tu /ty/، ils /il/. أما travaillons /tʁa.vajɔ̃/ وtravaillez /tʁa.vaje/ فتُسمع نهايتاهما.',
      pairs: [['je parle', 'ils parlent'], ['tu manges', 'il mange'], ['nous mangeons', 'vous mangez']],
    },
    pitfalls: [
      { wrong: 'Je lève à sept heures.', right: 'Je me lève à sept heures.', why: 'الفعل se lever انعكاسي: نحتاج الضمير me قبل الفعل.', arab: 'في العربية «أنهض» فعل واحد بلا ضمير منفصل، فينسى المتعلم الضمير الانعكاسي.' },
      { wrong: 'Ils travaillent (نطق: ترافايّينت)', right: 'Ils travaillent (نطق: ترافاي)', why: 'نهاية ‎-ent في الفعل صامتة.', arab: 'العربية تنطق كل الحروف المكتوبة تقريباً، فيميل المتعلم إلى نطق الحروف الصامتة.' },
    ],
    reading: {
      title: 'Message de Sami à sa sœur',
      kind: 'رسالة قصيرة',
      text: 'Salut Rania ! Ma nouvelle routine est très chargée. Je me lève à six heures, je prends une douche et je pars à sept heures moins le quart. Je commence le travail à huit heures. À midi, je mange à la cantine. Le soir, je rentre vers dix-huit heures et je me repose. Le week-end, je me lève tard ! Bisous, Sami',
      q: [
        { q: 'Sami se lève à quelle heure ?', o: ['À six heures', 'À sept heures', 'À huit heures'], a: 0, why: '«Je me lève à six heures».' },
        { q: 'Où mange-t-il à midi ?', o: ['À la maison', 'À la cantine', 'Au restaurant'], a: 1, why: '«À midi, je mange à la cantine».' },
        { q: 'Le week-end, Sami…', o: ['travaille', 'se lève tôt', 'se lève tard'], a: 2, why: '«Le week-end, je me lève tard».' },
      ],
    },
    ex: [
      { t: 'gap', s: 'Le matin, je ___ à sept heures. (se réveiller)', a: ['me réveille'], hint: 'ضمير انعكاسي + فعل', why: 'je + me + réveille.' },
      { t: 'gap', s: 'Nous ___ le petit-déjeuner ensemble. (prendre)', a: ['prenons'], why: 'prendre: nous prenons.' },
      { t: 'order', w: ['je', 'me', 'couche', 'à', 'onze', 'heures'], a: 'je me couche à onze heures', ar: 'أنام الساعة الحادية عشرة.', why: 'الضمير الانعكاسي يأتي مباشرة قبل الفعل.' },
      { t: 'match', pairs: [['se lever', 'ينهض'], ['se coucher', 'ينام'], ['déjeuner', 'يتغدّى'], ['rentrer', 'يعود']] },
      { t: 'dict', s: 'Je pars à huit heures.', ar: 'أغادر الساعة الثامنة.' },
      { t: 'mcq', q: '«Il est sept heures et quart» =', o: ['7:15', '7:45', '6:45'], a: 0, why: 'et quart = ربع ساعة بعد الساعة.' },
      { t: 'mcq', q: 'D’abord je me lave, ___ je m’habille.', o: ['ensuite', 'hier', 'parce que'], a: 0, why: 'ensuite = ثم، رابط زمني للترتيب.' },
    ],
  },
  u02: {
    canDo: [
      ['Je peux présenter ma famille.', 'أستطيع أن أقدّم أفراد عائلتي.'],
      ['Je peux décrire une personne (physique et caractère).', 'أستطيع أن أصف شخصاً شكلاً وطبعاً.'],
      ['Je peux utiliser mon, ma, mes correctement.', 'أستطيع استعمال صفات الملكية بشكل صحيح.'],
    ],
    pron: {
      title: 'المذكر والمؤنث بالسمع: grand / grande',
      ar: 'grand /ɡʁɑ̃/ وgrande /ɡʁɑ̃d/: في المذكر لا يُنطق الحرف d النهائي، وفي المؤنث يُنطق /d/ بسبب e النهائية. وكذلك petit /pə.ti/ وpetite /pə.tit/.',
      pairs: [['grand', 'grande'], ['petit', 'petite'], ['gentil', 'gentille']],
    },
    pitfalls: [
      { wrong: 'Ma ami', right: 'Mon amie', why: 'أمام كلمة مؤنثة تبدأ بحرف متحرك نستعمل mon لتسهيل النطق.', arab: 'يربط المتعلم ma بالمؤنث دائماً كما في العربية، ولا يعرف قاعدة النطق هذه.' },
      { wrong: 'Elle est grand.', right: 'Elle est grande.', why: 'الصفة تتبع الموصوف في التأنيث: grand + e.', arab: 'العربية تؤنث الصفة أيضاً، لكن الحرف ‎-e لا يُرى في النطق دائماً، فيُنسى عند الكتابة.' },
    ],
    reading: {
      title: 'La famille de Yasmine',
      kind: 'وصف أشخاص',
      text: 'Je m’appelle Yasmine. J’ai une grande famille. Mon père s’appelle Omar ; il est grand et très calme. Ma mère, Leïla, est petite et souriante. J’ai deux frères et une sœur. Mon frère Adam a quinze ans ; il est sportif. Ma sœur Inès est étudiante ; elle a les cheveux longs et les yeux verts. Mes grands-parents habitent à Lyon.',
      q: [
        { q: 'Comment est le père de Yasmine ?', o: ['Petit et souriant', 'Grand et calme', 'Sportif'], a: 1, why: '«il est grand et très calme».' },
        { q: 'Combien de frères a Yasmine ?', o: ['Un', 'Deux', 'Trois'], a: 1, why: '«J’ai deux frères».' },
        { q: 'Inès a les yeux…', o: ['bleus', 'marron', 'verts'], a: 2, why: '«les yeux verts».' },
      ],
    },
    ex: [
      { t: 'gap', s: 'C’est ___ sœur. Elle s’appelle Nora. (mon / ma / mes)', a: ['ma'], why: 'sœur مؤنث مفرد → ma.' },
      { t: 'gap', s: 'Mes parents sont ___. (gentil)', a: ['gentils'], why: 'parents جمع مذكر → gentils.' },
      { t: 'order', w: ['mon', 'frère', 'a', 'les', 'yeux', 'bleus'], a: 'mon frère a les yeux bleus', ar: 'أخي عيناه زرقاوان.', why: 'مع العيون والشعر نستعمل avoir وليس être.' },
      { t: 'match', pairs: [['le père', 'الأب'], ['la sœur', 'الأخت'], ['le fils', 'الابن'], ['les grands-parents', 'الجدّان']] },
      { t: 'dict', s: 'Ma mère est petite et souriante.', ar: 'أمي قصيرة ومبتسمة.' },
      { t: 'mcq', q: 'Il ___ les cheveux noirs.', o: ['est', 'a', 'fait'], a: 1, why: 'avoir les cheveux… (نقول بالفرنسية: «له شعر»).' },
      { t: 'mcq', q: 'Le féminin de «sérieux» :', o: ['sérieuse', 'sérieuxe', 'sérieusse'], a: 0, why: '-eux → -euse.' },
    ],
  },
  u03: {
    canDo: [
      ['Je peux décrire mon logement.', 'أستطيع أن أصف مسكني.'],
      ['Je peux dire où se trouvent les objets.', 'أستطيع أن أحدد مكان الأشياء.'],
      ['Je peux utiliser il y a / il n’y a pas de.', 'أستطيع استعمال il y a وصيغة نفيها.'],
    ],
    pron: {
      title: 'تمييز الأصوات الأنفية الثلاثة [ɑ̃] / [ɔ̃] / [ɛ̃]',
      ar: 'لا تمثل الكتابات الفرنسية صوتاً أنفياً واحداً: an/en/am/em تُنطق غالباً [ɑ̃] مثل sans وchambre؛ وon/om تُنطق [ɔ̃] مثل son وsalon؛ وin/im/ain/ein تُنطق [ɛ̃] مثل vin وmatin وpain. يبقى الهواء مارّاً من الأنف، ولا ننطق n أو m حرفاً مستقلاً في هذه الحالات.',
      pairs: [['sans [sɑ̃]', 'son [sɔ̃]'], ['son [sɔ̃]', 'sain [sɛ̃]'], ['vin [vɛ̃]', 'vent [vɑ̃]']],
    },
    pitfalls: [
      { wrong: 'Il n’y a pas une table.', right: 'Il n’y a pas de table.', why: 'بعد النفي تتحول un/une/des إلى de.', arab: 'العربية لا تغيّر أداة التنكير بعد النفي، فيُبقي المتعلم une.' },
      { wrong: 'Le livre est sur le table.', right: 'Le livre est sur la table.', why: 'table مؤنث → la.', arab: 'جنس الأسماء الفرنسية لا يطابق العربية دائماً؛ يجب حفظ الأداة مع الكلمة.' },
    ],
    reading: {
      title: 'Annonce : appartement à louer',
      kind: 'إعلان',
      text: 'À louer : appartement de 3 pièces au centre-ville. Grand salon lumineux, deux chambres, cuisine équipée et salle de bains avec douche. Il y a un balcon, mais il n’y a pas de garage. L’appartement est au deuxième étage, à côté d’une boulangerie et en face du parc. Loyer : 650 € par mois.',
      q: [
        { q: 'Combien de chambres ?', o: ['Une', 'Deux', 'Trois'], a: 1, why: '«deux chambres».' },
        { q: 'Est-ce qu’il y a un garage ?', o: ['Oui', 'Non', 'On ne sait pas'], a: 1, why: '«il n’y a pas de garage».' },
        { q: 'L’appartement est en face…', o: ['du parc', 'de la boulangerie', 'de la gare'], a: 0, why: '«en face du parc».' },
      ],
    },
    ex: [
      { t: 'gap', s: 'Dans ma chambre, il n’y a pas ___ télévision.', a: ['de'], why: 'النفي: pas de.' },
      { t: 'gap', s: 'Le chat est ___ le lit. (تحت)', a: ['sous'], why: 'sous = تحت، sur = فوق.' },
      { t: 'order', w: ['la', 'cuisine', 'est', 'à', 'côté', 'du', 'salon'], a: 'la cuisine est à côté du salon', ar: 'المطبخ بجانب الصالون.', why: 'à côté de + le = à côté du.' },
      { t: 'match', pairs: [['le salon', 'الصالون'], ['la chambre', 'غرفة النوم'], ['la cuisine', 'المطبخ'], ['la salle de bains', 'الحمّام']] },
      { t: 'dict', s: 'Il y a un balcon et une grande cuisine.', ar: 'توجد شرفة ومطبخ كبير.' },
      { t: 'mcq', q: 'La lampe est ___ la table. (فوق، دون تلامس)', o: ['au-dessus de', 'sous', 'derrière'], a: 0, why: 'au-dessus de = فوق مع مسافة.' },
      { t: 'mcq', q: 'Choisissez la phrase correcte :', o: ['Il n’y a pas des chaises.', 'Il n’y a pas de chaises.', 'Il n’y a pas les chaises.'], a: 1, why: 'des → de بعد النفي.' },
    ],
  },
  u04: {
    canDo: [
      ['Je peux demander mon chemin.', 'أستطيع أن أسأل عن الطريق.'],
      ['Je peux comprendre des indications simples.', 'أستطيع فهم إرشادات بسيطة.'],
      ['Je peux parler des transports.', 'أستطيع التحدث عن وسائل النقل.'],
    ],
    pron: {
      title: 'u مقابل ou: rue / roue',
      ar: 'ou /u/ هو صوت «و» الطويل. أما u /y/ فقرّب اللسان من وضعية /i/ كما في «ي»، مع تدوير الشفتين؛ جرّب rue /ʁy/ مقابل roue /ʁu/ وbus /bys/.',
      pairs: [['rue', 'roue'], ['tu', 'tout'], ['dessus', 'dessous']],
    },
    pitfalls: [
      { wrong: 'Je vais à le musée.', right: 'Je vais au musée.', why: 'à + le = au، و à + les = aux.', arab: 'العربية لا تدمج حرف الجر مع «ال»، فيكتب المتعلم الكلمتين منفصلتين.' },
      { wrong: 'Je prends le bus à la gare (نطق bus = «بوس»)', right: 'bus [بْيُوس]', why: 'حرف u ليس ou.', arab: 'غياب صوت u في العربية يجعل المتعلم يستبدله بـ ou فيتغير المعنى أحياناً (dessus/dessous).' },
    ],
    reading: {
      title: 'Message : rendez-vous au musée',
      kind: 'تعليمات طريق',
      text: 'Pour venir au musée, prends le métro ligne 2 et descends à la station Victor-Hugo. À la sortie, tourne à gauche et va tout droit jusqu’à la place. Traverse la place : le musée est en face de la mairie, à côté d’une pharmacie. C’est à cinq minutes à pied. Je t’attends devant l’entrée à quatorze heures !',
      q: [
        { q: 'Quelle ligne de métro ?', o: ['Ligne 1', 'Ligne 2', 'Ligne 5'], a: 1, why: '«ligne 2».' },
        { q: 'À la sortie du métro, on tourne…', o: ['à droite', 'à gauche', 'on traverse'], a: 1, why: '«tourne à gauche».' },
        { q: 'Le musée est en face…', o: ['de la pharmacie', 'de la mairie', 'de la gare'], a: 1, why: '«en face de la mairie».' },
      ],
    },
    ex: [
      { t: 'gap', s: 'Je vais ___ supermarché. (à + le)', a: ['au'], why: 'à + le = au.' },
      { t: 'gap', s: 'Pour aller à la gare, ___ tout droit. (aller, vous)', a: ['allez'], why: 'الأمر مع vous: allez.' },
      { t: 'order', w: ['où', 'est', 'la', 'pharmacie', 's’il', 'vous', 'plaît'], a: 'où est la pharmacie s’il vous plaît', ar: 'أين الصيدلية من فضلك؟', why: 'Où + être + المكان.' },
      { t: 'match', pairs: [['à droite', 'يميناً'], ['à gauche', 'يساراً'], ['tout droit', 'إلى الأمام مباشرة'], ['traverser', 'يعبر']] },
      { t: 'dict', s: 'Tournez à droite après la banque.', ar: 'انعطفوا يميناً بعد البنك.' },
      { t: 'mcq', q: 'Je vais ___ toilettes.', o: ['à les', 'aux', 'au'], a: 1, why: 'à + les = aux.' },
      { t: 'mcq', q: '«C’est loin ?» — «Non, c’est ___.»', o: ['près', 'tard', 'cher'], a: 0, why: 'près = قريب.' },
    ],
  },
  u05: {
    canDo: [
      ['Je peux demander un prix et une taille.', 'أستطيع أن أسأل عن السعر والمقاس.'],
      ['Je peux décrire des vêtements avec les couleurs.', 'أستطيع وصف الملابس بالألوان.'],
      ['Je peux utiliser ce, cet, cette, ces.', 'أستطيع استعمال أسماء الإشارة.'],
    ],
    pron: {
      title: 'الأعداد والأسعار: vingt, cent, euros',
      ar: 'في IPA: vingt /vɛ̃/ وcent /sɑ̃/؛ حرف t في vingt صامت عند نطق العدد منفرداً. وفي الوصل: deux euros /dø.z‿ø.ʁo/ وtrois euros /tʁwaz‿ø.ʁo/؛ يتحول s النهائي إلى /z/ قبل صوت متحرك.',
      pairs: [['deux euros', 'dix euros'], ['vingt', 'vin'], ['cent', 'sans']],
    },
    pitfalls: [
      { wrong: 'Ce chemise est jolie.', right: 'Cette chemise est jolie.', why: 'chemise مؤنث → cette.', arab: 'العربية تفرّق بين «هذا/هذه» بسهولة، لكن جنس الكلمة الفرنسية نفسه مختلف أحياناً عن العربية (قميص مذكر بالعربية).' },
      { wrong: 'Ce anorak', right: 'Cet anorak', why: 'أمام اسم مذكر يبدأ بحرف متحرك نستعمل cet.', arab: 'قاعدة صوتية غير موجودة في العربية.' },
    ],
    reading: {
      title: 'Soldes chez Mode Plus',
      kind: 'إعلان تجاري',
      text: 'Grandes soldes chez Mode Plus ! Du 10 au 25 janvier. Pantalons : 25 € au lieu de 40 €. Chemises blanches et bleues : 15 €. Robes d’été : moins 50 %. Chaussures de sport : 35 €. Paiement par carte ou en espèces. Les cabines d’essayage sont au premier étage. Ouvert du lundi au samedi, de 10 h à 19 h.',
      q: [
        { q: 'Combien coûte un pantalon en soldes ?', o: ['40 €', '25 €', '15 €'], a: 1, why: '«25 € au lieu de 40 €».' },
        { q: 'Où sont les cabines ?', o: ['Au rez-de-chaussée', 'Au premier étage', 'Au sous-sol'], a: 1, why: '«au premier étage».' },
        { q: 'Le magasin est ouvert…', o: ['le dimanche', 'du lundi au samedi', 'tous les jours'], a: 1, why: '«du lundi au samedi».' },
      ],
    },
    ex: [
      { t: 'gap', s: 'Je voudrais essayer ___ pantalon. (هذا)', a: ['ce'], why: 'pantalon مذكر يبدأ بحرف ساكن → ce.' },
      { t: 'gap', s: 'Combien coûtent ___ chaussures ? (هذه)', a: ['ces'], why: 'جمع → ces.' },
      { t: 'order', w: ['vous', 'avez', 'cette', 'robe', 'en', 'bleu'], a: 'vous avez cette robe en bleu', ar: 'هل لديكم هذا الفستان باللون الأزرق؟', why: 'en + اللون = بلون كذا.' },
      { t: 'match', pairs: [['la taille', 'المقاس'], ['le prix', 'السعر'], ['cher', 'غالٍ'], ['bon marché', 'رخيص']] },
      { t: 'dict', s: 'C’est combien, ce manteau ?', ar: 'بكم هذا المعطف؟' },
      { t: 'mcq', q: 'Une chemise ___ (blanc)', o: ['blanc', 'blanche', 'blanques'], a: 1, why: 'blanc → blanche (مؤنث غير منتظم).' },
      { t: 'mcq', q: '___ ordinateur est neuf.', o: ['Ce', 'Cet', 'Cette'], a: 1, why: 'مذكر يبدأ بحرف متحرك → cet.' },
    ],
  },
  u06: {
    canDo: [
      ['Je peux commander au restaurant.', 'أستطيع الطلب في المطعم.'],
      ['Je peux exprimer mes goûts.', 'أستطيع التعبير عن أذواقي.'],
      ['Je peux utiliser du, de la, des.', 'أستطيع استعمال أدوات التبعيض.'],
    ],
    pron: {
      title: 'e المفتوحة والمغلقة: le / les, du / des',
      ar: 'في IPA: le /lə/ مقابل les /le/، وdu /dy/ مقابل des /de/. انتبه إلى أن /y/ في du صوت فرنسي مدوّر؛ لا تستبدله بـ /u/ أو /i/.',
      pairs: [['le pain', 'les pains'], ['du poisson', 'des poissons'], ['je', 'j’ai']],
    },
    pitfalls: [
      { wrong: 'Je mange le pain chaque matin.', right: 'Je mange du pain chaque matin.', why: 'لكمية غير محددة نستعمل أداة التبعيض du/de la.', arab: 'العربية تقول «آكل الخبز» بأل التعريف، فينقلها المتعلم حرفياً إلى le.' },
      { wrong: 'Je ne mange pas du poisson.', right: 'Je ne mange pas de poisson.', why: 'بعد النفي du/de la/des → de.', arab: 'نفس قاعدة النفي في الوحدة 3.' },
    ],
    reading: {
      title: 'Menu du Petit Bistrot',
      kind: 'قائمة طعام',
      text: 'Le Petit Bistrot — Menu du jour : 16 €. Entrée : salade de tomates ou soupe de légumes. Plat : poulet rôti avec du riz ou poisson du jour avec des légumes. Dessert : tarte aux pommes ou yaourt. Boissons : eau minérale 2 €, jus d’orange 3 €, café 1,50 €. Plat végétarien sur demande.',
      q: [
        { q: 'Combien coûte le menu du jour ?', o: ['16 €', '2 €', '3 €'], a: 0, why: '«Menu du jour : 16 €».' },
        { q: 'Avec le poulet, il y a…', o: ['des légumes', 'du riz', 'des frites'], a: 1, why: '«poulet rôti avec du riz».' },
        { q: 'Un végétarien peut…', o: ['demander un plat spécial', 'manger le poulet', 'ne rien manger'], a: 0, why: '«Plat végétarien sur demande».' },
      ],
    },
    ex: [
      { t: 'gap', s: 'Je voudrais ___ eau, s’il vous plaît. (de l’ / du)', a: ['de l’', "de l'"], why: 'eau مؤنث يبدأ بحرف متحرك → de l’.' },
      { t: 'gap', s: 'Je n’aime pas ___ viande. (la / de la)', a: ['la'], why: 'بعد أفعال الذوق (aimer, détester) نستعمل أداة التعريف.' },
      { t: 'order', w: ['je', 'voudrais', 'un', 'café', 's’il', 'vous', 'plaît'], a: 'je voudrais un café s’il vous plaît', ar: 'أريد قهوة من فضلك.', why: 'je voudrais = صيغة مهذبة للطلب.' },
      { t: 'match', pairs: [['l’addition', 'الحساب'], ['le plat', 'الطبق الرئيسي'], ['l’entrée', 'المقبّلات'], ['avoir soif', 'يعطش']] },
      { t: 'dict', s: 'Je prends du poulet avec du riz.', ar: 'آخذ دجاجاً مع أرز.' },
      { t: 'mcq', q: 'Au café : «Je voudrais ___ thé.»', o: ['un', 'une', 'des'], a: 0, why: 'كوب واحد معدود: un thé.' },
      { t: 'mcq', q: 'Je ne bois pas ___ alcool.', o: ['de l’', 'd’', 'du'], a: 1, why: 'بعد النفي: de → d’ أمام حرف متحرك.' },
    ],
  },
  u07: {
    canDo: [
      ['Je peux fixer un rendez-vous.', 'أستطيع تحديد موعد.'],
      ['Je peux dire la date.', 'أستطيع قول التاريخ.'],
      ['Je peux parler de mes projets avec aller + infinitif.', 'أستطيع التحدث عن خططي بالمستقبل القريب.'],
    ],
    pron: {
      title: 'التنغيم في السؤال: Tu es libre ?',
      ar: 'في السؤال بلا أداة يرتفع الصوت في آخر الجملة: Tu es libre ? ↗ وفي الخبر ينخفض: Tu es libre. ↘. التنغيم وحده يحوّل الجملة إلى سؤال.',
      pairs: [['Tu viens.', 'Tu viens ?'], ['C’est lundi.', 'C’est lundi ?'], ['Il est libre.', 'Il est libre ?']],
    },
    pitfalls: [
      { wrong: 'Le lundi 3 mars, je vais à aller au médecin.', right: 'Lundi 3 mars, je vais aller chez le médecin.', why: 'aller + المصدر مباشرة؛ ومع الأشخاص نستعمل chez.', arab: 'المتعلم يضيف à بعد aller كما يقول «سأذهب إلى…»، وينسى chez مع الأشخاص.' },
      { wrong: 'Je suis 25 ans.', right: 'J’ai 25 ans.', why: 'العمر بالفعل avoir.', arab: 'العربية تقول «عمري/أنا ابن 25» فيُترجم بـ être.' },
    ],
    reading: {
      title: 'SMS entre collègues',
      kind: 'رسائل نصية',
      text: '— Salut Marc, tu es libre jeudi après-midi pour la réunion ? — Jeudi, je ne peux pas, je vais aller chez le dentiste. Vendredi matin, ça te va ? — Vendredi, c’est le 14, non ? D’accord, à dix heures ? — Parfait. On se retrouve dans la salle 3. À vendredi !',
      q: [
        { q: 'Pourquoi Marc n’est pas libre jeudi ?', o: ['Il travaille', 'Il va chez le dentiste', 'Il est en vacances'], a: 1, why: '«je vais aller chez le dentiste».' },
        { q: 'La réunion est…', o: ['jeudi à 10 h', 'vendredi à 10 h', 'vendredi après-midi'], a: 1, why: '«Vendredi … à dix heures».' },
        { q: 'Vendredi, c’est le…', o: ['13', '14', '15'], a: 1, why: '«Vendredi, c’est le 14».' },
      ],
    },
    ex: [
      { t: 'gap', s: 'Demain, nous ___ visiter le musée. (aller)', a: ['allons'], why: 'المستقبل القريب: nous allons + المصدر.' },
      { t: 'gap', s: 'Mon anniversaire est ___ mai. (في)', a: ['en'], why: 'مع الشهور: en mai.' },
      { t: 'order', w: ['tu', 'es', 'libre', 'samedi', 'soir'], a: 'tu es libre samedi soir', ar: 'هل أنت متفرغ مساء السبت؟', why: 'سؤال بالتنغيم مع ترتيب الخبر نفسه.' },
      { t: 'match', pairs: [['lundi', 'الإثنين'], ['mercredi', 'الأربعاء'], ['vendredi', 'الجمعة'], ['dimanche', 'الأحد']] },
      { t: 'dict', s: 'Le rendez-vous est mardi à quinze heures.', ar: 'الموعد يوم الثلاثاء الساعة الثالثة عصراً.' },
      { t: 'mcq', q: 'Ce soir, je ___ regarder un film.', o: ['vais', 'suis', 'ai'], a: 0, why: 'je vais + المصدر.' },
      { t: 'mcq', q: 'Le 1er janvier se dit :', o: ['le un janvier', 'le premier janvier', 'le premier de janvier'], a: 1, why: 'اليوم الأول: le premier.' },
    ],
  },
  u08: {
    canDo: [
      ['Je peux dire où j’ai mal.', 'أستطيع أن أقول أين أشعر بالألم.'],
      ['Je peux comprendre une posologie simple.', 'أستطيع فهم تعليمات دواء بسيطة.'],
      ['Je peux donner un conseil avec il faut.', 'أستطيع إعطاء نصيحة بـ il faut.'],
    ],
    pron: {
      title: 'R الفرنسية: rhume, ordonnance',
      ar: 'R الفرنسية /ʁ/ صوت احتكاكي أو تقريبي لهويّ، يُنطق في مؤخرة الفم قرب اللهاة. قد يشبه الغين العربية تقريباً عند بعض المتحدثين، لكنه ليس غيناً مطابقة ولا راءً مكررة. تدرّب على rhume /ʁym/، repos /ʁə.po/، ordonnance /ɔʁ.dɔ.nɑ̃s/.',
      pairs: [['rhume', 'rue'], ['repos', 'rapide'], ['fièvre', 'frère']],
    },
    pitfalls: [
      { wrong: 'J’ai mal à le dos.', right: 'J’ai mal au dos.', why: 'à + le = au.', arab: 'نفس دمج حرف الجر مع أداة التعريف.' },
      { wrong: 'Je suis froid.', right: 'J’ai froid.', why: 'الإحساس بالبرد والجوع والعطش بالفعل avoir.', arab: 'العربية تقول «أنا بردان» فيُترجم بـ être.' },
    ],
    reading: {
      title: 'Notice : comprimés contre la fièvre',
      kind: 'نشرة دواء',
      text: 'Adultes : un comprimé trois fois par jour, après les repas. Ne pas dépasser trois comprimés par jour. Boire un grand verre d’eau. Ne pas donner aux enfants de moins de 12 ans. Si la fièvre continue plus de trois jours, il faut consulter un médecin.',
      q: [
        { q: 'Combien de comprimés par jour au maximum ?', o: ['Deux', 'Trois', 'Quatre'], a: 1, why: '«Ne pas dépasser trois comprimés».' },
        { q: 'Quand prendre le comprimé ?', o: ['Avant les repas', 'Après les repas', 'La nuit'], a: 1, why: '«après les repas».' },
        { q: 'Après trois jours de fièvre, il faut…', o: ['arrêter de boire', 'consulter un médecin', 'prendre plus de comprimés'], a: 1, why: '«il faut consulter un médecin».' },
      ],
    },
    ex: [
      { t: 'gap', s: 'J’ai mal ___ tête. (à la / au)', a: ['à la'], why: 'tête مؤنث → à la.' },
      { t: 'gap', s: 'Tu as de la fièvre ? Il ___ te reposer. (falloir)', a: ['faut'], why: 'il faut + المصدر = يجب.' },
      { t: 'order', w: ['j’ai', 'mal', 'à', 'la', 'gorge', 'depuis', 'hier'], a: 'j’ai mal à la gorge depuis hier', ar: 'أشعر بألم في حلقي منذ الأمس.', why: 'depuis = منذ.' },
      { t: 'match', pairs: [['la fièvre', 'الحمّى'], ['un rhume', 'زكام'], ['une ordonnance', 'وصفة طبية'], ['un comprimé', 'حبّة دواء']] },
      { t: 'dict', s: 'Il faut boire beaucoup d’eau.', ar: 'يجب شرب الكثير من الماء.' },
      { t: 'mcq', q: 'J’ai mal ___ dents.', o: ['aux', 'au', 'à les'], a: 0, why: 'à + les = aux.' },
      { t: 'mcq', q: '«Je suis fatigué» ou «J’ai fatigué» ?', o: ['Je suis fatigué', 'J’ai fatigué', 'Les deux'], a: 0, why: 'fatigué صفة مع être.' },
    ],
  },
  u09: {
    canDo: [
      ['Je peux parler du temps qu’il fait.', 'أستطيع الحديث عن الطقس.'],
      ['Je peux parler de mes loisirs.', 'أستطيع الحديث عن هواياتي.'],
      ['Je peux utiliser faire du / jouer au.', 'أستطيع استعمال faire du وjouer au.'],
    ],
    pron: {
      title: 'الوصل (liaison): ils aiment, nous avons',
      ar: 'الوصل (liaison) لا يحدث بعد كل حرف صامت ولا في كل موضع. من أمثلته الشائعة والواجبة في هذه التراكيب: les‿amis /le.z‿a.mi/، vous‿avez /vu.z‿a.ve/، un‿ami /œ̃.n‿a.mi/. تعلّم مواضعه مع الأمثلة، ولا تُضف وصلاً بعد كل كلمة.',
      pairs: [['ils aiment', 'il aime'], ['nous avons', 'nous savons'], ['les amis', 'les parcs']],
    },
    pitfalls: [
      { wrong: 'Je joue le football.', right: 'Je joue au football.', why: 'jouer à + الرياضة، faire de + النشاط.', arab: 'العربية تقول «ألعب كرة القدم» بلا حرف جر.' },
      { wrong: 'Il est froid aujourd’hui.', right: 'Il fait froid aujourd’hui.', why: 'الطقس يُعبَّر عنه بـ il fait.', arab: 'العربية: «الجو بارد» → يُترجم حرفياً بـ être.' },
    ],
    reading: {
      title: 'Bulletin météo et sorties du week-end',
      kind: 'نشرة جوية',
      text: 'Samedi, il fera beau sur toute la région, avec du soleil et 24 degrés. C’est parfait pour faire du vélo ou une promenade au parc. Dimanche, attention : il va pleuvoir l’après-midi et il y aura du vent. Pensez au parapluie ! Le cinéma Lumière propose deux films pour toute la famille.',
      q: [
        { q: 'Quel temps est prévu samedi ?', o: ['Il pleut', 'Il fait beau', 'Il neige'], a: 1, why: '«il fera beau».' },
        { q: 'Dimanche après-midi…', o: ['il va pleuvoir', 'il fait chaud', 'il neige'], a: 0, why: '«il va pleuvoir l’après-midi».' },
        { q: 'Que conseille le bulletin pour dimanche ?', o: ['Un parapluie', 'Un vélo', 'Des lunettes de soleil'], a: 0, why: '«Pensez au parapluie».' },
      ],
    },
    ex: [
      { t: 'gap', s: 'En hiver, il ___ froid. (faire)', a: ['fait'], why: 'الطقس: il fait.' },
      { t: 'gap', s: 'Le samedi, je fais ___ natation. (du / de la)', a: ['de la'], why: 'natation مؤنث → de la.' },
      { t: 'order', w: ['nous', 'jouons', 'au', 'tennis', 'le', 'dimanche'], a: 'nous jouons au tennis le dimanche', ar: 'نلعب التنس أيام الأحد.', why: 'le dimanche = كل يوم أحد.' },
      { t: 'match', pairs: [['il pleut', 'تمطر'], ['il neige', 'تثلج'], ['le vent', 'الريح'], ['le soleil', 'الشمس']] },
      { t: 'dict', s: 'Quand il fait beau, je fais du vélo.', ar: 'عندما يكون الطقس جميلاً أركب الدراجة.' },
      { t: 'mcq', q: 'Il joue ___ guitare.', o: ['à la', 'de la', 'au'], a: 1, why: 'jouer de + آلة موسيقية.' },
      { t: 'mcq', q: 'Au printemps, il fait…', o: ['doux', 'neige', 'pleut'], a: 0, why: 'il fait doux = الجو معتدل.' },
    ],
  },
  u10: {
    canDo: [
      ['Je peux réserver une chambre d’hôtel.', 'أستطيع حجز غرفة في فندق.'],
      ['Je peux acheter un billet de train.', 'أستطيع شراء تذكرة قطار.'],
      ['Je peux raconter un voyage simple au passé composé.', 'أستطيع رواية رحلة بسيطة بالماضي.'],
    ],
    pron: {
      title: 'é و è: été / père',
      ar: 'في IPA: é /e/ كما في été /e.te/، وè أو ê /ɛ/ كما في père /pɛʁ/ وfenêtre /fə.nɛtʁ/. الفرق بين /e/ و/ɛ/ في حركة الفم؛ لا تعتمد على كتابة عربية تقريبية فقط.',
      pairs: [['été', 'père'], ['réservé', 'réserve'], ['clé', 'clair']],
    },
    pitfalls: [
      { wrong: 'J’ai allé à Paris.', right: 'Je suis allé à Paris.', why: 'أفعال الحركة (aller, partir, arriver…) مع être في الماضي المركب.', arab: 'المتعلم يعمّم avoir على كل الأفعال.' },
      { wrong: 'Je suis arrivé hier (وهي امرأة)', right: 'Je suis arrivée hier.', why: 'مع être يتفق اسم المفعول مع الفاعل.', arab: 'الاتفاق لا يُسمع في النطق فيُنسى في الكتابة.' },
    ],
    reading: {
      title: 'E-mail de réservation',
      kind: 'بريد إلكتروني',
      text: 'Madame, Monsieur, je voudrais réserver une chambre double pour deux nuits, du 12 au 14 juin. Nous arrivons en train vers 18 heures. Est-ce que le petit-déjeuner est inclus ? Y a-t-il un parking près de l’hôtel ? Merci de votre réponse. Cordialement, Karim Haddad',
      q: [
        { q: 'Karim réserve combien de nuits ?', o: ['Une', 'Deux', 'Trois'], a: 1, why: '«pour deux nuits».' },
        { q: 'Comment voyage-t-il ?', o: ['En voiture', 'En train', 'En avion'], a: 1, why: '«Nous arrivons en train».' },
        { q: 'Quelle question pose-t-il ?', o: ['Le prix du taxi', 'Le petit-déjeuner', 'La météo'], a: 1, why: '«le petit-déjeuner est inclus ?».' },
      ],
    },
    ex: [
      { t: 'gap', s: 'Hier, nous ___ arrivés à l’hôtel. (être)', a: ['sommes'], why: 'arriver مع être: nous sommes arrivés.' },
      { t: 'gap', s: 'J’___ réservé une chambre simple. (avoir)', a: ['ai'], why: 'réserver مع avoir: j’ai réservé.' },
      { t: 'order', w: ['je', 'voudrais', 'un', 'billet', 'pour', 'Lyon'], a: 'je voudrais un billet pour lyon', ar: 'أريد تذكرة إلى ليون.', why: 'billet pour + المدينة.' },
      { t: 'match', pairs: [['la clé', 'المفتاح'], ['la valise', 'الحقيبة'], ['le quai', 'رصيف القطار'], ['un aller-retour', 'ذهاب وعودة']] },
      { t: 'dict', s: 'Le petit-déjeuner est inclus.', ar: 'الفطور مشمول.' },
      { t: 'mcq', q: 'Elle ___ partie à huit heures.', o: ['a', 'est', 'était'], a: 1, why: 'partir مع être.' },
      { t: 'mcq', q: 'Une chambre pour deux personnes =', o: ['une chambre simple', 'une chambre double', 'une suite'], a: 1, why: 'double = لشخصين.' },
    ],
  },
  u11: {
    canDo: [
      ['Je peux parler de mes études ou de mon travail.', 'أستطيع الحديث عن دراستي أو عملي.'],
      ['Je peux exprimer l’obligation et la capacité.', 'أستطيع التعبير عن الوجوب والاستطاعة.'],
      ['Je peux comprendre un emploi du temps.', 'أستطيع فهم جدول زمني.'],
    ],
    pron: {
      title: 'الأصوات الأنفية الثلاثة: un / an / on',
      ar: 'الأصوات الأنفية الثلاثة: in/ain غالباً /ɛ̃/ كما في vin /vɛ̃/؛ an/en /ɑ̃/ كما في vent /vɑ̃/؛ on /ɔ̃/ كما في vont /vɔ̃/. أما un فيُنطق /œ̃/ في بعض اللهجات، ويقترب أو يندمج مع /ɛ̃/ في لهجات فرنسية حديثة كثيرة. لا تُضف n أو m كحرف مستقل في نهاية الصوت الأنفي.',
      pairs: [['vin', 'vent'], ['vent', 'vont'], ['bain', 'bon']],
    },
    pitfalls: [
      { wrong: 'Je dois de travailler.', right: 'Je dois travailler.', why: 'devoir وpouvoir يتبعهما المصدر مباشرة.', arab: 'العربية: «يجب أن أعمل» فيضيف المتعلم de بمقابل «أن».' },
      { wrong: 'Je suis professeur de français (صحيح) / Je suis un professeur', right: 'Je suis professeur.', why: 'في الجملة البسيطة غالباً لا نضع أداة قبل اسم المهنة بعد être؛ ويمكن استعمال أداة مع وصف أو تحديد، مثل un professeur expérimenté.', arab: 'المتعلم يضيف un لأنه يقول «أنا مدرّس» ويظن أن التنكير يحتاج أداة.' },
    ],
    reading: {
      title: 'Emploi du temps de Lina',
      kind: 'جدول',
      text: 'Lundi : 9 h – 12 h cours de français ; 14 h – 16 h travaux pratiques. Mardi : 8 h 30 – 12 h 30 stage à la mairie. Mercredi : libre le matin ; 15 h examen de grammaire. Jeudi : 10 h réunion avec le professeur. Vendredi : 9 h – 11 h cours d’informatique.',
      q: [
        { q: 'Quand est l’examen de grammaire ?', o: ['Lundi', 'Mercredi', 'Vendredi'], a: 1, why: '«Mercredi … 15 h examen».' },
        { q: 'Où fait-elle son stage ?', o: ['À la mairie', 'À l’université', 'À la banque'], a: 0, why: '«stage à la mairie».' },
        { q: 'Jeudi, elle a…', o: ['un cours', 'une réunion', 'un examen'], a: 1, why: '«réunion avec le professeur».' },
      ],
    },
    ex: [
      { t: 'gap', s: 'Je ___ finir ce travail ce soir. (devoir)', a: ['dois'], why: 'devoir: je dois.' },
      { t: 'gap', s: 'Vous ___ répéter, s’il vous plaît ? (pouvoir)', a: ['pouvez'], why: 'pouvoir: vous pouvez.' },
      { t: 'order', w: ['elle', 'est', 'infirmière', 'à', 'l’hôpital'], a: 'elle est infirmière à l’hôpital', ar: 'هي ممرضة في المستشفى.', why: 'المهنة بعد être بلا أداة.' },
      { t: 'match', pairs: [['un stage', 'تدريب عملي'], ['une réunion', 'اجتماع'], ['un collègue', 'زميل'], ['un examen', 'امتحان']] },
      { t: 'dict', s: 'Je commence à neuf heures et je finis à cinq heures.', ar: 'أبدأ الساعة التاسعة وأنهي الساعة الخامسة.' },
      { t: 'mcq', q: 'Nous ___ apprendre le vocabulaire.', o: ['devons', 'doivent', 'doit'], a: 0, why: 'nous devons.' },
      { t: 'mcq', q: 'Il est ___ médecin.', o: ['un', '—', 'le'], a: 1, why: 'Il est médecin (بلا أداة).' },
    ],
  },
  u12: {
    canDo: [
      ['Je peux écrire un message court.', 'أستطيع كتابة رسالة قصيرة.'],
      ['Je peux inviter, accepter ou refuser poliment.', 'أستطيع الدعوة والقبول والرفض بلباقة.'],
      ['Je peux justifier avec parce que.', 'أستطيع التبرير بـ parce que.'],
    ],
    pron: {
      title: 'الحذف (élision): je + ai = j’ai',
      ar: 'أمام حرف متحرك تحذف e من je, me, te, le, de, ne: j’accepte، je t’invite، je n’ai pas. لا تقل «جُو إِي» بل «جِي».',
      pairs: [['j’accepte', 'je refuse'], ['je t’invite', 'je te dis'], ['je n’ai pas', 'je ne peux pas']],
    },
    pitfalls: [
      { wrong: 'Je ne peux pas venir parce que je suis travaille.', right: 'Je ne peux pas venir parce que je travaille.', why: 'لا نجمع être مع فعل آخر في الحاضر.', arab: 'المتعلم يترجم «أنا أعمل» كلمة بكلمة: je suis + travaille.' },
      { wrong: 'Je ne pas aime…', right: 'Je n’aime pas…', why: 'النفي يحيط بالفعل: ne + فعل + pas.', arab: 'العربية تضع أداة النفي قبل الفعل فقط («لا أحب»).' },
    ],
    reading: {
      title: 'Invitation d’anniversaire',
      kind: 'دعوة',
      text: 'Coucou tout le monde ! Je fête mes 30 ans samedi 18 mai à partir de 20 heures, chez moi, 5 rue des Lilas. Il y aura de la musique et un buffet. Apportez juste votre bonne humeur ! Merci de répondre avant mercredi. — Réponse de Sara : Merci beaucoup ! Je suis désolée, je ne peux pas venir parce que je suis en voyage. Bonne fête !',
      q: [
        { q: 'L’anniversaire a lieu…', o: ['vendredi 18 mai', 'samedi 18 mai', 'samedi 8 mai'], a: 1, why: '«samedi 18 mai».' },
        { q: 'Il faut répondre avant…', o: ['lundi', 'mercredi', 'samedi'], a: 1, why: '«avant mercredi».' },
        { q: 'Pourquoi Sara refuse ?', o: ['Elle est malade', 'Elle travaille', 'Elle est en voyage'], a: 2, why: '«parce que je suis en voyage».' },
      ],
    },
    ex: [
      { t: 'gap', s: 'Je ne viens pas ___ je suis malade. (لأن)', a: ['parce que', 'parce qu’'], why: 'parce que = لأن.' },
      { t: 'gap', s: 'Je ___ invite à dîner samedi. (te)', a: ['t’', "t'"], why: 'te + invite → t’invite (حذف).' },
      { t: 'order', w: ['je', 'n’', 'aime', 'pas', 'le', 'café'], a: 'je n’ aime pas le café', ar: 'لا أحب القهوة.', why: 'ne … pas حول الفعل.' },
      { t: 'match', pairs: [['accepter', 'يقبل'], ['refuser', 'يرفض'], ['désolé(e)', 'آسف'], ['avec plaisir', 'بكل سرور']] },
      { t: 'dict', s: 'Merci pour l’invitation, j’accepte avec plaisir.', ar: 'شكراً على الدعوة، أقبل بكل سرور.' },
      { t: 'mcq', q: 'Pour refuser poliment :', o: ['Non.', 'Désolé, je ne peux pas.', 'Je ne veux pas venir.'], a: 1, why: 'الاعتذار + السبب صيغة مهذبة.' },
      { t: 'mcq', q: 'Je ___ ai pas le temps.', o: ['ne', 'n’', 'pas'], a: 1, why: 'ne → n’ أمام حرف متحرك.' },
    ],
  },
};
