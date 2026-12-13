export const PARTITIVE_FORMS = [
{form:'du',meaning:'اسم مذكر مفرد',rule:'du = de + le، وتدل على كمية غير محددة.',examples:[['Je mange du pain.','آكل بعض الخبز.'],['Il boit du lait.','يشرب بعض الحليب.'],['Nous achetons du fromage.','نشتري بعض الجبن.'],['Elle prend du riz.','تتناول بعض الأرز.']]},
{form:'de la',meaning:'اسم مؤنث مفرد',rule:'تُستخدم مع اسم مؤنث مفرد عندما لا نحدد الكمية.',examples:[['Je bois de la soupe.','أشرب بعض الحساء.'],['Elle achète de la confiture.','تشتري بعض المربّى.'],['Nous mangeons de la salade.','نأكل بعض السلطة.'],['Tu veux de la crème ?','هل تريد بعض القشدة؟']]},
{form:'de l’',meaning:'قبل صوت متحرك أو h صامت، مذكراً أو مؤنثاً',rule:'نستخدم de l’ قبل اسم يبدأ بصوت متحرك أو h صامت.',examples:[['Je bois de l’eau.','أشرب بعض الماء.'],['Il mange de l’ananas.','يأكل بعض الأناناس.'],['Elle achète de l’huile.','تشتري بعض الزيت.'],['Nous voulons de l’air frais.','نريد بعض الهواء النقي.']]},
{form:'des',meaning:'اسم جمع غير محدد',rule:'تُستخدم مع أسماء الجمع عندما لا نحدد العدد أو الكمية.',examples:[['J’achète des pommes.','أشتري بعض التفاح.'],['Nous mangeons des légumes.','نأكل بعض الخضروات.'],['Elle prépare des pâtes.','تحضّر بعض المعكرونة.'],['Ils prennent des biscuits.','يتناولون بعض البسكويت.']]}
];
export const PARTITIVE_RULES = [
{title:'الفرق بين أداة التجزئة وأداة التعريف',rule:'أداة التجزئة تشير إلى كمية غير محددة. أداة التعريف تشير إلى شيء معروف أو إلى التفضيل العام.',examples:[['Je mange du pain.','آكل بعض الخبز.'],['J’aime le pain.','أحب الخبز عموماً.'],['Le pain est sur la table.','الخبز على الطاولة.']]},
{title:'التحول في النفي',rule:'بعد ne…pas تتحول أدوات التجزئة غالباً إلى de أو d’ قبل الاسم.',examples:[['Je bois du café.','أشرب القهوة.'],['Je ne bois pas de café.','لا أشرب القهوة.'],['Elle mange de la viande.','تأكل اللحم.'],['Elle ne mange pas de viande.','لا تأكل اللحم.'],['Il boit de l’eau.','يشرب الماء.'],['Il ne boit pas d’eau.','لا يشرب ماءً.']]},
{title:'بعد تعابير الكمية',rule:'بعد beaucoup de وun peu de وassez de وtrop de وun kilo de وune bouteille de نستعمل de أو d’.',examples:[['Je voudrais un peu de sucre.','أريد قليلاً من السكر.'],['Elle boit beaucoup d’eau.','تشرب الكثير من الماء.'],['Nous achetons un kilo de pommes.','نشتري كيلوغراماً من التفاح.'],['Il y a trop de sel.','هناك الكثير من الملح.']]},
{title:'مع أفعال التفضيل',rule:'مع aimer وadorer وdétester وpréférer نستخدم غالباً أداة التعريف عند الكلام عن شيء بصفة عامة.',examples:[['J’aime le fromage.','أحب الجبن عموماً.'],['Elle adore les fraises.','تعشق الفراولة.'],['Nous préférons l’eau minérale.','نفضل المياه المعدنية.'],['Je déteste la soupe froide.','أكره الحساء البارد.']]},
{title:'الفرق بينها وبين un / une',rule:'un وune لشيء مفرد معدود، أما du وde la وde l’ لكمية غير محددة من مادة أو طعام. des للجمع غير المحدد.',examples:[['Je mange une pomme.','آكل تفاحة واحدة.'],['Je mange du fromage.','آكل بعض الجبن.'],['J’achète des pommes.','أشتري بعض التفاح.'],['Je bois de l’eau.','أشرب بعض الماء.']]}
];
export const PARTITIVE_QUIZ = [
{q:'Je mange ___ pain.',o:['du','de la','des'],a:0,e:'pain مذكر مفرد: du pain.'},
{q:'Elle boit ___ eau.',o:['du','de la','de l’'],a:2,e:'eau تبدأ بصوت متحرك: de l’eau.'},
{q:'Nous achetons ___ salade.',o:['du','de la','des'],a:1,e:'salade مؤنث مفرد: de la salade.'},
{q:'Il mange ___ légumes.',o:['de la','du','des'],a:2,e:'légumes جمع: des légumes.'},
{q:'Je ne bois pas ___ café.',o:['du','de','des'],a:1,e:'في النفي تتحول أداة التجزئة غالباً إلى de.'},
{q:'Elle ne mange pas ___ viande.',o:['de','du','la'],a:0,e:'في النفي نقول ne mange pas de viande.'},
{q:'Il ne boit pas ___ eau.',o:['de la','d’','du'],a:1,e:'قبل صوت متحرك نكتب d’eau.'},
{q:'Je voudrais un kilo ___ pommes.',o:['des','de','du'],a:1,e:'بعد تعبير الكمية un kilo نستخدم de.'},
{q:'Elle boit beaucoup ___ eau.',o:['d’','de la','du'],a:0,e:'beaucoup de + اسم، وقبل eau نكتب d’eau.'},
{q:'أي جملة تعبر عن التفضيل العام؟',o:['J’aime du café.','J’aime le café.','Je mange le café.'],a:1,e:'مع aimer للتفضيل العام نستخدم le café.'},
{q:'اختر الجملة الصحيحة: آكل تفاحة واحدة.',o:['Je mange du pomme.','Je mange une pomme.','Je mange de la pomme.'],a:1,e:'تفاحة واحدة شيء معدود مؤنث: une pomme.'},
{q:'Tu veux ___ fromage ?',o:['de la','du','des'],a:1,e:'fromage مذكر مفرد: du fromage.'},
{q:'Nous prenons ___ huile.',o:['de l’','du','des'],a:0,e:'huile تبدأ بصوت متحرك: de l’huile.'},
{q:'ما الصيغة الصحيحة بعد un peu de؟',o:['un peu du sucre','un peu de sucre','un peu des sucre'],a:1,e:'بعد un peu نستخدم de.'},
{q:'ما الجملة الصحيحة؟',o:['Je n’achète pas des pommes.','Je n’achète pas de pommes.','Je ne pas achète pommes.'],a:1,e:'في النفي نستخدم de قبل الاسم.'},
{q:'Ils mangent ___ riz.',o:['de la','du','des'],a:1,e:'riz مذكر مفرد: du riz.'},
{q:'Je voudrais ___ soupe.',o:['de la','du','des'],a:0,e:'soupe مؤنث مفرد: de la soupe.'},
{q:'ما معنى Je prends des biscuits؟',o:['أشتري قطعة واحدة','أتناول بعض البسكويت','لا أتناول البسكويت'],a:1,e:'des biscuits جمع غير محدد.'},
{q:'اختر الصيغة الصحيحة.',o:['beaucoup du lait','beaucoup de lait','beaucoup le lait'],a:1,e:'بعد beaucoup نستخدم de.'},
{q:'Elle adore ___ fraises.',o:['des','les','de la'],a:1,e:'مع adorer للتفضيل العام نستخدم أداة التعريف les.'}
];