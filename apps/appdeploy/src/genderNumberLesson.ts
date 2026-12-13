export type GenderNoun = { fr: string; ar: string; gender: 'm' | 'f' };
export const GENDER_NOUNS: GenderNoun[] = [
  {fr:'le livre',ar:'الكتاب',gender:'m'},{fr:'la table',ar:'الطاولة',gender:'f'},{fr:'l’école',ar:'المدرسة',gender:'f'},{fr:'l’hôtel',ar:'الفندق',gender:'m'},
  {fr:'le village',ar:'القرية',gender:'m'},{fr:'le bateau',ar:'القارب',gender:'m'},{fr:'le fromage',ar:'الجبن',gender:'m'},{fr:'le mouvement',ar:'الحركة',gender:'m'},
  {fr:'le bâtiment',ar:'المبنى',gender:'m'},{fr:'le microscope',ar:'المجهر',gender:'m'},{fr:'le téléphone',ar:'الهاتف',gender:'m'},{fr:'le tourisme',ar:'السياحة',gender:'m'},
  {fr:'le miroir',ar:'المرآة',gender:'m'},{fr:'la fourchette',ar:'الشوكة',gender:'f'},{fr:'la liberté',ar:'الحرية',gender:'f'},{fr:'la décision',ar:'القرار',gender:'f'},
  {fr:'la nation',ar:'الأمة / الدولة',gender:'f'},{fr:'la maison',ar:'المنزل',gender:'f'},{fr:'la philosophie',ar:'الفلسفة',gender:'f'},{fr:'la culture',ar:'الثقافة',gender:'f'},
  {fr:'la différence',ar:'الاختلاف',gender:'f'},{fr:'la route',ar:'الطريق',gender:'f'},{fr:'le musée',ar:'المتحف',gender:'m'},{fr:'le problème',ar:'المشكلة',gender:'m'},
  {fr:'la porte',ar:'الباب',gender:'f'},{fr:'la fenêtre',ar:'النافذة',gender:'f'},{fr:'la page',ar:'الصفحة',gender:'f'},{fr:'la plage',ar:'الشاطئ',gender:'f'},
  {fr:'la cage',ar:'القفص',gender:'f'},{fr:'l’image',ar:'الصورة',gender:'f'},{fr:'le silence',ar:'الصمت',gender:'m'},{fr:'le comité',ar:'اللجنة',gender:'m'},
  {fr:'le côté',ar:'الجانب',gender:'m'},{fr:'le médecin',ar:'الطبيب',gender:'m'},{fr:'la voiture',ar:'السيارة',gender:'f'},{fr:'le pays',ar:'البلد',gender:'m'},
  {fr:'la ville',ar:'المدينة',gender:'f'},{fr:'le journal',ar:'الجريدة',gender:'m'},{fr:'le cheval',ar:'الحصان',gender:'m'},{fr:'l’animal',ar:'الحيوان',gender:'m'},
  {fr:'le travail',ar:'العمل',gender:'m'},{fr:'le détail',ar:'التفصيل',gender:'m'},{fr:'le genou',ar:'الركبة',gender:'m'},{fr:'le bijou',ar:'الجوهرة',gender:'m'},
  {fr:'le chou',ar:'الملفوف',gender:'m'},{fr:'le caillou',ar:'الحصاة',gender:'m'},{fr:'le pneu',ar:'الإطار',gender:'m'},{fr:'le festival',ar:'المهرجان',gender:'m'},
  {fr:'le bal',ar:'الحفل الراقص',gender:'m'},{fr:'le carnaval',ar:'الكرنفال',gender:'m'},{fr:'le prix',ar:'السعر',gender:'m'},{fr:'le nez',ar:'الأنف',gender:'m'},
  {fr:'le paysan',ar:'الفلاح',gender:'m'},{fr:'la chanson',ar:'الأغنية',gender:'f'},{fr:'la nation',ar:'الأمة',gender:'f'},{fr:'la région',ar:'المنطقة',gender:'f'},
  {fr:'la leçon',ar:'الدرس',gender:'f'},{fr:'la saison',ar:'الفصل',gender:'f'},{fr:'la maison',ar:'المنزل',gender:'f'},{fr:'la question',ar:'السؤال',gender:'f'},
  {fr:'la réponse',ar:'الإجابة',gender:'f'},{fr:'la santé',ar:'الصحة',gender:'f'},{fr:'la beauté',ar:'الجمال',gender:'f'},{fr:'la qualité',ar:'الجودة',gender:'f'},
  {fr:'la sécurité',ar:'السلامة',gender:'f'},{fr:'la possibilité',ar:'الإمكانية',gender:'f'},{fr:'la liberté',ar:'الحرية',gender:'f'},{fr:'la décision',ar:'القرار',gender:'f'},
  {fr:'la fourchette',ar:'الشوكة',gender:'f'},{fr:'la chaussure',ar:'الحذاء',gender:'f'},{fr:'la peinture',ar:'اللوحة / الطلاء',gender:'f'},{fr:'la musique',ar:'الموسيقى',gender:'f'},
  {fr:'la police',ar:'الشرطة',gender:'f'},{fr:'la méthode',ar:'الطريقة',gender:'f'},{fr:'la fenêtre',ar:'النافذة',gender:'f'},{fr:'la soirée',ar:'الأمسية',gender:'f'},
  {fr:'le musée',ar:'المتحف',gender:'m'},{fr:'le silence',ar:'الصمت',gender:'m'},{fr:'le courage',ar:'الشجاعة',gender:'m'},{fr:'le message',ar:'الرسالة',gender:'m'},
  {fr:'le garage',ar:'المرآب',gender:'m'},{fr:'le fromage',ar:'الجبن',gender:'m'},{fr:'le voyage',ar:'السفر',gender:'m'},{fr:'le langage',ar:'اللغة',gender:'m'}
];

export const GENDER_PROFESSIONS = [
  ['un étudiant','une étudiante','طالب / طالبة'],['un ami','une amie','صديق / صديقة'],['un acteur','une actrice','ممثل / ممثلة'],
  ['un vendeur','une vendeuse','بائع / بائعة'],['un boulanger','une boulangère','خباز / خبازة'],['un infirmier','une infirmière','ممرض / ممرضة'],
  ['un directeur','une directrice','مدير / مديرة'],['un serveur','une serveuse','نادل / نادلة'],['un chanteur','une chanteuse','مغنٍ / مغنية'],
  ['un sportif','une sportive','رياضي / رياضية'],['un employé','une employée','موظف / موظفة'],['un candidat','une candidate','مرشح / مرشحة'],
  ['un collègue','une collègue','زميل / زميلة'],['un journaliste','une journaliste','صحفي / صحفية'],['un artiste','une artiste','فنان / فنانة'],
  ['un pharmacien','une pharmacienne','صيدلي / صيدلانية'],['un cuisinier','une cuisinière','طباخ / طباخة'],['un gardien','une gardienne','حارس / حارسة'],
  ['un musicien','une musicienne','موسيقي / موسيقية'],['un professeur','une professeure','أستاذ / أستاذة']
] as const;

export const GENDER_PLURAL_GROUPS = [
  {title:'القاعدة العامة: إضافة -s',rule:'غالباً نضيف s إلى الاسم المفرد، ولا يتغير نطقه في نهاية الكلمة.',examples:[['un livre','des livres','كتاب / كتب'],['une table','des tables','طاولة / طاولات'],['un étudiant','des étudiants','طالب / طلاب'],['une voiture','des voitures','سيارة / سيارات']]},
  {title:'الأسماء المنتهية بـ -s أو -x أو -z',rule:'تبقى غالباً كما هي في الجمع؛ لا نضيف s أخرى.',examples:[['un pays','des pays','بلد / بلدان'],['un prix','des prix','سعر / أسعار'],['un nez','des nez','أنف / أنوف']]},
  {title:'الأسماء المنتهية بـ -eau و -au و -eu',rule:'تأخذ غالباً x في الجمع، مع وجود استثناءات.',examples:[['un bateau','des bateaux','قارب / قوارب'],['un bureau','des bureaux','مكتب / مكاتب'],['un cheveu','des cheveux','شعرة / شعر']]},
  {title:'الأسماء المنتهية بـ -al',rule:'يتحول كثير منها إلى -aux، لكن توجد استثناءات مهمة.',examples:[['un journal','des journaux','جريدة / جرائد'],['un animal','des animaux','حيوان / حيوانات'],['un cheval','des chevaux','حصان / خيول'],['un festival','des festivals','مهرجان / مهرجانات']]},
  {title:'بعض الأسماء المنتهية بـ -ou',rule:'غالباً نضيف s، بينما تحفظ كلمات محددة تأخذ x.',examples:[['un trou','des trous','ثقب / ثقوب'],['un bijou','des bijoux','جوهرة / جواهر'],['un genou','des genoux','ركبة / ركب'],['un chou','des choux','ملفوف / أنواع ملفوف']]},
  {title:'جمع غير منتظم أو يتغير فيه شكل الكلمة',rule:'احفظ المفرد والجمع معاً، ولا تعتمد على قاعدة واحدة.',examples:[['un œil','des yeux','عين / عيون'],['monsieur','messieurs','سيد / سادة'],['madame','mesdames','سيدة / سيدات']]}
];

export const GENDER_ADJECTIVE_EXAMPLES = [
  ['un petit garçon','une petite fille','ولد صغير / بنت صغيرة'],
  ['un étudiant sérieux','une étudiante sérieuse','طالب جاد / طالبة جادة'],
  ['un homme heureux','une femme heureuse','رجل سعيد / امرأة سعيدة'],
  ['un sportif actif','une sportive active','رياضي نشيط / رياضية نشيطة'],
  ['un vendeur travailleur','une vendeuse travailleuse','بائع مجتهد / بائعة مجتهدة'],
  ['un beau quartier','une belle ville','حي جميل / مدينة جميلة'],
  ['un vieux bâtiment','une vieille maison','مبنى قديم / منزل قديم'],
  ['un nouvel appartement','une nouvelle école','شقة جديدة / مدرسة جديدة']
];

const makeQuestion = (q: string, options: string[], answer: number, explain: string) => ({q, options, answer, explain});
const articleQuestions = GENDER_NOUNS.slice(0, 24).map(item => {
  const elided = item.fr.startsWith('l’');
  const correct = elided ? 'l’' : item.gender === 'm' ? 'le' : 'la';
  const options = ['le', 'la', 'l’'];
  const answer = options.indexOf(correct);
  const noun = item.fr.replace(/^(le|la|l’)\s*/, '');
  const explain = elided
    ? `${item.fr}: نستخدم l’ قبل حرف صوتي أو h صامت، سواء كان الاسم مذكراً أم مؤنثاً.`
    : `${item.fr} اسم ${item.gender === 'm' ? 'مذكر' : 'مؤنث'}؛ لذلك نستخدم ${correct}.`;
  return makeQuestion(`اختر أداة التعريف المناسبة: ___ ${noun}`, options, answer, explain);
});
const professionQuestions = GENDER_PROFESSIONS.slice(0, 12).map((item, index) => {
  const options = [item[1], item[0], GENDER_PROFESSIONS[(index + 2) % GENDER_PROFESSIONS.length][1]];
  return makeQuestion(`ما صيغة المؤنث من ${item[0]}؟`, options, 0, `الصيغة المؤنثة هي ${item[1]}: ${item[2]}.`);
});
const wrongPlural: Record<string, string> = {
  'un prix': 'des prixs',
  'un bateau': 'des bateaus',
  'un bureau': 'des bureaus',
  'un journal': 'des journals',
  'un animal': 'des animals',
  'un bijou': 'des bijous',
  'un œil': 'des œils',
};
const pluralQuestions = GENDER_PLURAL_GROUPS.flatMap(group => group.examples.slice(0, 2).map(example => {
  const wrong = wrongPlural[example[0]] ?? (example[1] + 'x');
  return makeQuestion(
    `اختر جمع «${example[0]}» الصحيح:`,
    [example[1], example[0], wrong],
    0,
    `${group.title}: ${group.rule} الصيغة الصحيحة هي ${example[1]}.`
  );
}));
const adjectiveQuestions = GENDER_ADJECTIVE_EXAMPLES.slice(0, 6).map((example, index) =>
  makeQuestion(`اختر الصيغة الصحيحة للمؤنث: ${example[0]} → ?`, [example[1], example[0], GENDER_ADJECTIVE_EXAMPLES[(index + 1) % GENDER_ADJECTIVE_EXAMPLES.length][1]], 0, `الصيغة الصحيحة: ${example[1]}. لاحظ توافق الصفة مع الاسم في الجنس والعدد.`)
);
export const GENDER_NUMBER_QUIZ = [...articleQuestions, ...professionQuestions, ...pluralQuestions, ...adjectiveQuestions].slice(0, 50);
