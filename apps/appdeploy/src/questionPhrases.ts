export type QuestionPhrase={category:string;fr:string;ar:string;pronunciation:string;note:string};
export const QUESTION_CATEGORIES=["كل العبارات","السؤال الأساسي","أدوات الاستفهام","السؤال المهذب","المطار والسفر","التسوق والتنقل"];
export const QUESTION_PHRASES:QuestionPhrase[]=[
  {
    "category": "السؤال الأساسي",
    "fr": "Est-ce que vous parlez français ?",
    "ar": "هل تتحدث الفرنسية؟",
    "pronunciation": "إس كُ ڤو پارلي فرانسي",
    "note": "Est-ce que + الفاعل + الفعل: طريقة سهلة لتكوين سؤال نعم أو لا."
  },
  {
    "category": "السؤال الأساسي",
    "fr": "Vous parlez français ?",
    "ar": "هل تتحدث الفرنسية؟",
    "pronunciation": "ڤو پارلي فرانسي",
    "note": "ارفع نبرة الصوت في نهاية الجملة؛ شائع في الحديث اليومي."
  },
  {
    "category": "السؤال الأساسي",
    "fr": "Parlez-vous français ?",
    "ar": "هل تتحدثون الفرنسية؟",
    "pronunciation": "پارلي ڤو فرانسي",
    "note": "قلب الفعل والضمير؛ أسلوب رسمي أكثر."
  },
  {
    "category": "السؤال الأساسي",
    "fr": "Qu’est-ce que c’est ?",
    "ar": "ما هذا؟",
    "pronunciation": "كيس كُ سي",
    "note": "سؤال أساسي للتعرف إلى شيء."
  },
  {
    "category": "السؤال الأساسي",
    "fr": "Qu’est-ce que vous cherchez ?",
    "ar": "عمّاذا تبحثون؟",
    "pronunciation": "كيس كُ ڤو شيرشي",
    "note": "للسؤال عن الشيء الذي يبحث عنه شخص."
  },
  {
    "category": "أدوات الاستفهام",
    "fr": "Qui ?",
    "ar": "مَن؟",
    "pronunciation": "كي",
    "note": "للسؤال عن شخص."
  },
  {
    "category": "أدوات الاستفهام",
    "fr": "Où ?",
    "ar": "أين؟",
    "pronunciation": "أو",
    "note": "للسؤال عن المكان."
  },
  {
    "category": "أدوات الاستفهام",
    "fr": "Quand ?",
    "ar": "متى؟",
    "pronunciation": "كون",
    "note": "للسؤال عن الوقت أو التاريخ."
  },
  {
    "category": "أدوات الاستفهام",
    "fr": "Pourquoi ?",
    "ar": "لماذا؟",
    "pronunciation": "پوركوا",
    "note": "للسؤال عن السبب."
  },
  {
    "category": "أدوات الاستفهام",
    "fr": "Comment ?",
    "ar": "كيف؟",
    "pronunciation": "كومان",
    "note": "للسؤال عن الطريقة أو الحال."
  },
  {
    "category": "أدوات الاستفهام",
    "fr": "Combien ?",
    "ar": "كم؟",
    "pronunciation": "كومبيان",
    "note": "للسؤال عن العدد أو الكمية أو السعر."
  },
  {
    "category": "أدوات الاستفهام",
    "fr": "Quel ?",
    "ar": "أيّ؟ / ما؟ للمذكر",
    "pronunciation": "كيل",
    "note": "تتغير حسب الاسم: quel, quelle, quels, quelles."
  },
  {
    "category": "أدوات الاستفهام",
    "fr": "Quelle ?",
    "ar": "أيّ؟ / ما؟ للمؤنث",
    "pronunciation": "كيل",
    "note": "تُستخدم مع اسم مؤنث مفرد."
  },
  {
    "category": "أدوات الاستفهام",
    "fr": "À quelle heure ?",
    "ar": "في أي ساعة؟",
    "pronunciation": "آ كيل أور",
    "note": "للسؤال عن الساعة."
  },
  {
    "category": "أدوات الاستفهام",
    "fr": "Depuis quand ?",
    "ar": "منذ متى؟",
    "pronunciation": "دُپوي كون",
    "note": "للسؤال عن بداية مدة."
  },
  {
    "category": "أدوات الاستفهام",
    "fr": "Avec qui ?",
    "ar": "مع مَن؟",
    "pronunciation": "أڤيك كي",
    "note": "للسؤال عن الشخص المرافق."
  },
  {
    "category": "أدوات الاستفهام",
    "fr": "D’où venez-vous ?",
    "ar": "من أين أتيتم؟",
    "pronunciation": "دو ڤُني ڤو",
    "note": "D’où تعني من أين."
  },
  {
    "category": "السؤال المهذب",
    "fr": "Excusez-moi, s’il vous plaît.",
    "ar": "عذراً، من فضلكم.",
    "pronunciation": "إكسكوزي موا سيل ڤو پلي",
    "note": "ابدأ بها لجذب الانتباه بأدب."
  },
  {
    "category": "السؤال المهذب",
    "fr": "Est-ce que vous pouvez m’aider ?",
    "ar": "هل يمكنكم مساعدتي؟",
    "pronunciation": "إس كُ ڤو پوڤي ميدي",
    "note": "طلب مساعدة رسمي ومهذب."
  },
  {
    "category": "السؤال المهذب",
    "fr": "Pourriez-vous répéter, s’il vous plaît ?",
    "ar": "هل يمكنكم إعادة الكلام من فضلكم؟",
    "pronunciation": "پوريي ڤو ريپيتي سيل ڤو پلي",
    "note": "Pourriez-vous صيغة شرطية أكثر تهذيباً."
  },
  {
    "category": "السؤال المهذب",
    "fr": "Pouvez-vous parler plus lentement ?",
    "ar": "هل يمكنكم التحدث ببطء أكثر؟",
    "pronunciation": "پوڤي ڤو پارلي پلو لونتمان",
    "note": "مهمة جداً لمتعلم اللغة."
  },
  {
    "category": "السؤال المهذب",
    "fr": "Comment dit-on … en français ?",
    "ar": "كيف نقول … بالفرنسية؟",
    "pronunciation": "كومان ديتون أون فرانسي",
    "note": "ضع الكلمة التي تريد ترجمتها مكان النقاط."
  },
  {
    "category": "السؤال المهذب",
    "fr": "Qu’est-ce que cela signifie ?",
    "ar": "ماذا يعني ذلك؟",
    "pronunciation": "كيس كُ سُلا سينيڤي",
    "note": "للسؤال عن معنى كلمة أو عبارة."
  },
  {
    "category": "السؤال المهذب",
    "fr": "Est-ce que je peux vous poser une question ?",
    "ar": "هل يمكنني أن أطرح عليكم سؤالاً؟",
    "pronunciation": "إس كُ ژُ پو ڤو پوزي أون كيستيون",
    "note": "مقدمة مهذبة قبل الاستفسار."
  },
  {
    "category": "المطار والسفر",
    "fr": "Où se trouve l’aéroport ?",
    "ar": "أين يقع المطار؟",
    "pronunciation": "أو سُ تروڤ لاييروپور",
    "note": "Où se trouve للسؤال عن موقع مكان."
  },
  {
    "category": "المطار والسفر",
    "fr": "Où est la porte d’embarquement ?",
    "ar": "أين بوابة الصعود إلى الطائرة؟",
    "pronunciation": "أو إيه لا پورت دامباركمان",
    "note": "للسؤال عن بوابة الصعود."
  },
  {
    "category": "المطار والسفر",
    "fr": "À quelle heure part le vol ?",
    "ar": "في أي ساعة تقلع الرحلة؟",
    "pronunciation": "آ كيل أور پار لُ ڤول",
    "note": "part تعني يغادر."
  },
  {
    "category": "المطار والسفر",
    "fr": "Le vol est-il en retard ?",
    "ar": "هل الرحلة متأخرة؟",
    "pronunciation": "لُ ڤول إيتيل أون غوتار",
    "note": "صيغة رسمية باستخدام القلب."
  },
  {
    "category": "المطار والسفر",
    "fr": "Où puis-je récupérer mes bagages ?",
    "ar": "أين يمكنني استلام أمتعتي؟",
    "pronunciation": "أو پوي ژُ غيكيپيري مي باگاژ",
    "note": "puis-je صيغة مهذبة بمعنى هل يمكنني."
  },
  {
    "category": "المطار والسفر",
    "fr": "Combien coûte un billet pour Paris ?",
    "ar": "كم سعر تذكرة إلى باريس؟",
    "pronunciation": "كومبيان كوت أَن بيييه پور پاغي",
    "note": "Combien coûte للسؤال عن السعر."
  },
  {
    "category": "المطار والسفر",
    "fr": "Où se trouve la gare ?",
    "ar": "أين تقع محطة القطار؟",
    "pronunciation": "أو سُ تروڤ لا گار",
    "note": "استبدل gare باسم المكان المطلوب."
  },
  {
    "category": "المطار والسفر",
    "fr": "Quel bus va au centre-ville ?",
    "ar": "أي حافلة تذهب إلى مركز المدينة؟",
    "pronunciation": "كيل بيس ڤا أو سانتر ڤيل",
    "note": "Quel يطابق bus المذكر."
  },
  {
    "category": "المطار والسفر",
    "fr": "À quelle heure arrive le train ?",
    "ar": "في أي ساعة يصل القطار؟",
    "pronunciation": "آ كيل أور أغيڤ لُ تران",
    "note": "arrive تعني يصل."
  },
  {
    "category": "المطار والسفر",
    "fr": "Où puis-je acheter un ticket ?",
    "ar": "أين يمكنني شراء تذكرة؟",
    "pronunciation": "أو پوي ژُ أَشتي أَن تيكي",
    "note": "acheter تعني يشتري."
  },
  {
    "category": "التسوق والتنقل",
    "fr": "Combien ça coûte ?",
    "ar": "كم سعر هذا؟",
    "pronunciation": "كومبيان سا كوت",
    "note": "من أكثر الأسئلة استخداماً في التسوق."
  },
  {
    "category": "التسوق والتنقل",
    "fr": "C’est combien ?",
    "ar": "بكم هذا؟",
    "pronunciation": "سي كومبيان",
    "note": "سؤال قصير شائع في الحديث اليومي."
  },
  {
    "category": "التسوق والتنقل",
    "fr": "Où se trouve le supermarché ?",
    "ar": "أين يقع السوبر ماركت؟",
    "pronunciation": "أو سُ تروڤ لُ سوپيرمارشي",
    "note": "للسؤال عن موقع المتجر."
  },
  {
    "category": "التسوق والتنقل",
    "fr": "Avez-vous un sac, s’il vous plaît ?",
    "ar": "هل لديكم كيس من فضلكم؟",
    "pronunciation": "أڤي ڤو أَن ساك سيل ڤو پلي",
    "note": "سؤال رسمي بالفعل avoir."
  },
  {
    "category": "التسوق والتنقل",
    "fr": "Est-ce que je peux payer par carte ?",
    "ar": "هل يمكنني الدفع بالبطاقة؟",
    "pronunciation": "إس كُ ژُ پو پييه پار كارت",
    "note": "مفيدة عند صندوق الدفع."
  },
  {
    "category": "التسوق والتنقل",
    "fr": "Où sont les produits laitiers ?",
    "ar": "أين منتجات الألبان؟",
    "pronunciation": "أو سون لي پرودوي ليتييه",
    "note": "Où sont للسؤال عن مكان الجمع."
  },
  {
    "category": "التسوق والتنقل",
    "fr": "Avez-vous une autre taille ?",
    "ar": "هل لديكم قياس آخر؟",
    "pronunciation": "أڤي ڤو أون أوتر تاي",
    "note": "للتسوق وشراء الملابس."
  },
  {
    "category": "التسوق والتنقل",
    "fr": "Puis-je essayer ceci ?",
    "ar": "هل يمكنني تجربة هذا؟",
    "pronunciation": "پوي ژُ إيسيي سُسي",
    "note": "للسؤال عن تجربة منتج أو قطعة ملابس."
  },
  {
    "category": "التسوق والتنقل",
    "fr": "Est-ce près d’ici ?",
    "ar": "هل هذا قريب من هنا؟",
    "pronunciation": "إس پغي ديسي",
    "note": "للسؤال عن المسافة."
  },
  {
    "category": "التسوق والتنقل",
    "fr": "Comment aller à la gare ?",
    "ar": "كيف أذهب إلى محطة القطار؟",
    "pronunciation": "كومان ألي آ لا گار",
    "note": "Comment aller للسؤال عن الطريق."
  }
];
export const QUESTION_QUIZ=[
  {
    "q": "كيف تسأل: أين المطار؟",
    "options": [
      "Quand est l’aéroport ?",
      "Où est l’aéroport ?",
      "Pourquoi est l’aéroport ?"
    ],
    "answer": 1,
    "explain": "Où تعني أين."
  },
  {
    "q": "ما معنى Combien ça coûte ?",
    "options": [
      "كم الساعة؟",
      "أين يقع؟",
      "كم سعر هذا؟"
    ],
    "answer": 2,
    "explain": "Combien ça coûte تعني كم سعر هذا؟"
  },
  {
    "q": "أي صيغة أكثر تهذيباً لطلب إعادة الكلام؟",
    "options": [
      "Répète !",
      "Pourriez-vous répéter, s’il vous plaît ?",
      "Quoi ?"
    ],
    "answer": 1,
    "explain": "Pourriez-vous صيغة شرطية مهذبة."
  },
  {
    "q": "ما الأداة المناسبة للسؤال عن الوقت؟",
    "options": [
      "Quand / À quelle heure",
      "Où",
      "Qui"
    ],
    "answer": 0,
    "explain": "Quand وÀ quelle heure للسؤال عن الوقت."
  },
  {
    "q": "ما معنى Est-ce que vous pouvez m’aider ?",
    "options": [
      "هل يمكنكم مساعدتي؟",
      "هل وصل القطار؟",
      "كم السعر؟"
    ],
    "answer": 0,
    "explain": "Pouvez-vous m’aider تعني هل تستطيعون مساعدتي."
  },
  {
    "q": "كيف تسأل عن بوابة الصعود؟",
    "options": [
      "Où est la porte d’embarquement ?",
      "Combien est la porte ?",
      "Qui est la porte ?"
    ],
    "answer": 0,
    "explain": "Où est للسؤال عن المكان."
  },
  {
    "q": "ما السؤال الصحيح عن السعر؟",
    "options": [
      "Qui coûte ?",
      "Combien coûte ce billet ?",
      "Quand coûte ?"
    ],
    "answer": 1,
    "explain": "Combien coûte تعني كم سعر."
  },
  {
    "q": "ما معنى Pourquoi ?",
    "options": [
      "أين؟",
      "متى؟",
      "لماذا؟"
    ],
    "answer": 2,
    "explain": "Pourquoi للسؤال عن السبب."
  },
  {
    "q": "كيف تسأل: هل يمكنني الدفع بالبطاقة؟",
    "options": [
      "Est-ce que je peux payer par carte ?",
      "Où est ma carte ?",
      "Quand payer carte ?"
    ],
    "answer": 0,
    "explain": "Est-ce que je peux صيغة سهلة للسؤال."
  },
  {
    "q": "أي جملة تطلب التحدث ببطء؟",
    "options": [
      "Parlez vite.",
      "Pouvez-vous parler plus lentement ?",
      "Je ne sais pas."
    ],
    "answer": 1,
    "explain": "Plus lentement تعني ببطء أكثر."
  }
];
