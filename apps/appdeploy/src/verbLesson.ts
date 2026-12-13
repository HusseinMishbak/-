export const VERB_INTRO = [
{title:'ما معنى تصريف الفعل؟',explanation:'الفعل في القاموس يظهر بصيغته الأصلية، مثل parler = يتحدث. عند استعماله في جملة نغيّر نهايته بحسب الفاعل: je parle، nous parlons. هذا هو la conjugaison.',example:'Je parle français. = أنا أتحدث الفرنسية.'},
{title:'الضمائر التي نصرّف معها الفعل',explanation:'je أنا، tu أنت، il/elle/on هو/هي/نحن في الكلام اليومي، nous نحن، vous أنتم أو حضرتك، ils/elles هم/هن.',example:'Je parle · Tu parles · Il parle · Nous parlons · Vous parlez · Ils parlent'},
{title:'مجموعات الأفعال الفرنسية',explanation:'المجموعة الأولى تنتهي بـ -er مثل parler. المجموعة الثانية أفعال -ir منتظمة مثل finir. المجموعة الثالثة تضم أفعالاً كثيرة غير منتظمة مثل être وavoir وaller وfaire وprendre.',example:'parler → parl- · finir → fin- · attendre → attend-'}
];
export const VERB_TABLES = [
{id:'er',title:'1. المجموعة الأولى · أفعال -ER',rule:'نحذف -er ونضيف -e, -es, -e, -ons, -ez, -ent. نهاية -ent مع ils/elles لا تُنطق عادة.',rows:[['Je','parle','أتحدث'],['Tu','parles','تتحدث'],['Il / Elle / On','parle','يتحدث / تتحدث'],['Nous','parlons','نتحدث'],['Vous','parlez','تتحدثون'],['Ils / Elles','parlent','يتحدثون']],examples:[['J’aime le café.','أحب القهوة.'],['Tu habites à Nancy.','أنت تسكن في نانسي.'],['Elle travaille dans une école.','هي تعمل في مدرسة.'],['Nous étudions le français.','نحن ندرس الفرنسية.'],['Vous écoutez le professeur.','أنتم تستمعون إلى الأستاذ.'],['Ils regardent un film.','هم يشاهدون فيلماً.']]},
{id:'ir',title:'2. المجموعة الثانية · أفعال -IR المنتظمة',rule:'مثال finir: نحذف -ir ونضيف -is, -is, -it, -issons, -issez, -issent. يظهر -iss- مع nous وvous وils/elles.',rows:[['Je','finis','أنهي'],['Tu','finis','تنهي'],['Il / Elle / On','finit','ينهي'],['Nous','finissons','ننهي'],['Vous','finissez','تنهون'],['Ils / Elles','finissent','ينهون']],examples:[['Je finis mon travail.','أنهي عملي.'],['Tu choisis un livre.','أنت تختار كتاباً.'],['Elle réussit son examen.','هي تنجح في امتحانها.'],['Nous finissons à midi.','ننتهي عند الظهر.'],['Vous choisissez le menu.','أنتم تختارون قائمة الطعام.']]},
{id:'re',title:'3. المجموعة الثالثة · مثال attendre',rule:'كثير من أفعالها غير منتظم. تصريف attendre: attends, attends, attend, attendons, attendez, attendent.',rows:[['Je','attends','أنتظر'],['Tu','attends','تنتظر'],['Il / Elle','attend','ينتظر'],['Nous','attendons','ننتظر'],['Vous','attendez','تنتظرون'],['Ils / Elles','attendent','ينتظرون']],examples:[['J’attends le bus.','أنتظر الحافلة.'],['Nous attendons le professeur.','ننتظر الأستاذ.'],['Vous répondez à la question.','تجيبون عن السؤال.']]},
{id:'etre',title:'4. الفعل être · يكون',rule:'فعل أساسي غير منتظم للتعريف بالنفس والجنسية والمهنة والوصف والموقع.',rows:[['Je','suis','أنا'],['Tu','es','أنت'],['Il / Elle / On','est','هو / هي'],['Nous','sommes','نحن'],['Vous','êtes','أنتم / حضرتك'],['Ils / Elles','sont','هم / هن']],examples:[['Je suis irakien.','أنا عراقي.'],['Elle est étudiante.','هي طالبة.'],['Nous sommes à la maison.','نحن في المنزل.'],['Vous êtes professeur ?','هل حضرتك أستاذ؟'],['Ils sont contents.','هم سعداء.']]},
{id:'avoir',title:'5. الفعل avoir · يملك / لديه',rule:'فعل غير منتظم. يُستخدم للملكية والعمر: J’ai vingt ans، وليس Je suis vingt ans.',rows:[['Je','ai','لدي'],['Tu','as','لديك'],['Il / Elle','a','لديه / لديها'],['Nous','avons','لدينا'],['Vous','avez','لديكم'],['Ils / Elles','ont','لديهم']],examples:[['J’ai vingt ans.','عمري عشرون سنة.'],['Tu as un frère.','لديك أخ.'],['Elle a une voiture.','لديها سيارة.'],['Nous avons un cours.','لدينا درس.'],['Ils ont trois enfants.','لديهم ثلاثة أطفال.']]},
{id:'aller',title:'6. الفعل aller · يذهب',rule:'فعل غير منتظم. نستخدمه أيضاً في المستقبل القريب aller + مصدر: Je vais étudier.',rows:[['Je','vais','أذهب'],['Tu','vas','تذهب'],['Il / Elle','va','يذهب / تذهب'],['Nous','allons','نذهب'],['Vous','allez','تذهبون'],['Ils / Elles','vont','يذهبون']],examples:[['Je vais à l’école.','أذهب إلى المدرسة.'],['Tu vas au marché.','تذهب إلى السوق.'],['Nous allons en France.','نذهب إلى فرنسا.'],['Elle va étudier.','هي سوف تدرس.']]},
{id:'faire',title:'7. الفعل faire · يفعل / يصنع',rule:'فعل غير منتظم يستخدم في الأنشطة والطقس.',rows:[['Je','fais','أفعل'],['Tu','fais','تفعل'],['Il / Elle','fait','يفعل / تفعل'],['Nous','faisons','نفعل'],['Vous','faites','تفعلون'],['Ils / Elles','font','يفعلون']],examples:[['Je fais du sport.','أمارس الرياضة.'],['Il fait froid.','الجو بارد.'],['Nous faisons les exercices.','نقوم بالتمارين.'],['Vous faites un gâteau.','أنتم تصنعون كعكة.']]},
{id:'prendre',title:'8. الفعل prendre · يأخذ / يستقل',rule:'فعل غير منتظم شائع لوسائل النقل والطعام.',rows:[['Je','prends','آخذ'],['Tu','prends','تأخذ'],['Il / Elle','prend','يأخذ'],['Nous','prenons','نأخذ'],['Vous','prenez','تأخذون'],['Ils / Elles','prennent','يأخذون']],examples:[['Je prends le bus.','أستقل الحافلة.'],['Nous prenons un café.','نتناول قهوة.'],['Elle prend le train.','هي تستقل القطار.']]}
];
export const VERB_RULES = [
{title:'النفي مع الفعل',explanation:'نضع ne قبل الفعل وpas بعده. إذا بدأ الفعل بصوت متحرك تختصر ne إلى n’.',examples:[['Je parle français.','أنا أتحدث الفرنسية.'],['Je ne parle pas français.','أنا لا أتحدث الفرنسية.'],['Il n’est pas étudiant.','هو ليس طالباً.']]},
{title:'تكوين السؤال',explanation:'يمكن استعمال نبرة السؤال، أو Est-ce que قبل الجملة، أو قلب الفعل والفاعل في الأسلوب الرسمي.',examples:[['Tu habites à Paris ?','هل تسكن في باريس؟'],['Est-ce que vous travaillez ?','هل تعملون؟'],['Où habites-tu ?','أين تسكن؟']]},
{title:'الأفعال الضميرية',explanation:'تأتي مع ضمير انعكاسي: me, te, se, nous, vous, se. مثال se lever.',examples:[['Je me lève à sept heures.','أنهض الساعة السابعة.'],['Tu te couches tard.','تذهب إلى النوم متأخراً.'],['Elle s’appelle Sara.','اسمها سارة.'],['Nous nous reposons.','نحن نستريح.']]},
{title:'المستقبل القريب',explanation:'نصرّف aller في المضارع ثم نضيف مصدر الفعل دون تصريفه: aller + infinitif.',examples:[['Je vais étudier.','سوف أدرس.'],['Nous allons voyager.','سوف نسافر.'],['Ils vont manger.','سوف يأكلون.']]},
{title:'أفعال يتبعها مصدر',explanation:'بعد aimer وvouloir وpouvoir وpréférer يأتي غالباً الفعل التالي بالمصدر.',examples:[['J’aime lire.','أحب القراءة.'],['Je veux apprendre.','أريد أن أتعلم.'],['Je peux parler.','أستطيع التحدث.']]},
{title:'تغييرات إملائية في بعض أفعال -ER',explanation:'في manger نكتب nous mangeons، وفي commencer نكتب nous commençons للمحافظة على الصوت.',examples:[['Nous mangeons à midi.','نتناول الطعام عند الظهر.'],['Nous commençons le cours.','نبدأ الدرس.']]}
];
export const VERB_QUIZ = [
{q:'اختر نهاية parler مع nous: Nous parl___ français.',o:['e','ons','ez'],a:1,e:'أفعال -er مع nous تأخذ -ons: nous parlons.'},
{q:'أكمل: Tu ___ étudiant.',o:['suis','es','est'],a:1,e:'être مع tu هو es.'},
{q:'أكمل: J’___ vingt ans.',o:['ai','as','a'],a:0,e:'avoir مع je هو ai.'},
{q:'أكمل: Elle ___ à Paris.',o:['habites','habitent','habite'],a:2,e:'habiter مع elle: elle habite.'},
{q:'أكمل: Nous ___ à l’école.',o:['allons','allez','vont'],a:0,e:'aller مع nous هو allons.'},
{q:'أكمل: Vous ___ du sport.',o:['fait','faisons','faites'],a:2,e:'faire مع vous هو faites.'},
{q:'أي فعل من المجموعة الثانية؟',o:['parler','finir','être'],a:1,e:'finir فعل منتظم من المجموعة الثانية.'},
{q:'اختر التصريف الصحيح: Ils ___ le français.',o:['parle','parlez','parlent'],a:2,e:'مع ils في أفعال -er نكتب -ent.'},
{q:'أكمل النفي: Je ___ comprends ___.',o:['ne / pas','pas / ne','n’ / plus de'],a:0,e:'النفي الأساسي ne + الفعل + pas.'},
{q:'أكمل: Tu ___ le bus.',o:['prend','prends','prenons'],a:1,e:'prendre مع tu هو prends.'},
{q:'أكمل: Nous ___ nos exercices.',o:['finissons','finissez','finissent'],a:0,e:'finir مع nous: finissons.'},
{q:'أكمل: Ils ___ à huit heures.',o:['arrive','arrivent','arrivez'],a:1,e:'arriver مع ils: arrivent.'},
{q:'ما المصدر في Je veux manger؟',o:['veux','manger','Je'],a:1,e:'manger هو المصدر.'},
{q:'اختر المستقبل القريب: Je ___ voyager.',o:['vais','va','allons'],a:0,e:'المستقبل القريب: je vais + مصدر.'},
{q:'أكمل: Elle ___ à sept heures.',o:['me lève','se lève','te lèves'],a:1,e:'مع elle نستخدم se: elle se lève.'},
{q:'أكمل: Vous ___ français ?',o:['parlez','parlent','parlons'],a:0,e:'مع vous نستخدم parlez.'},
{q:'Il ___ froid.',o:['fait','fais','font'],a:0,e:'التعبير عن الطقس: il fait froid.'},
{q:'Nous ___ un café.',o:['prenez','prenons','prennent'],a:1,e:'prendre مع nous هو prenons.'},
{q:'أي جملة صحيحة؟',o:['Je suis vingt ans.','J’ai vingt ans.','Je as vingt ans.'],a:1,e:'العمر مع avoir: J’ai vingt ans.'},
{q:'اختر avoir مع ils.',o:['ont','avez','avons'],a:0,e:'avoir مع ils هو ont.'}
];