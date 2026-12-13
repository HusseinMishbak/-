export const PRONOUN_GROUPS = [
 {id:'subject',title:'ضمائر الفاعل · Pronoms sujets',intro:'تقوم بالفعل وتأتي غالباً قبل الفعل المصرف.',rows:[
 ['Je','أنا','Je parle français.','أنا أتحدث الفرنسية.'],
 ['Je','أنا','Je travaille à la bibliothèque.','أنا أعمل في المكتبة.'],
 ['Tu','أنتَ / أنتِ','Tu écoutes la radio.','أنت تستمع إلى الراديو.'],
 ['Tu','أنتَ / أنتِ','Tu habites à Nancy.','أنت تسكن في نانسي.'],
 ['Il','هو','Il travaille dans un hôpital.','هو يعمل في مستشفى.'],
 ['Elle','هي','Elle étudie la médecine.','هي تدرس الطب.'],
 ['On','نحن / المرء','On apprend le français ensemble.','نتعلم الفرنسية معاً.'],
 ['On','الناس / المرء','On ne parle pas fort ici.','لا يتحدث الناس بصوت مرتفع هنا.'],
 ['Nous','نحن','Nous habitons en France.','نحن نسكن في فرنسا.'],
 ['Nous','نحن','Nous prenons le train demain.','سنستقل القطار غداً.'],
 ['Vous','أنتم / حضرتك','Vous êtes très gentil.','حضرتك لطيف جداً.'],
 ['Vous','أنتم','Vous comprenez la question.','أنتم تفهمون السؤال.'],
 ['Ils','هم (مذكر أو مختلط)','Ils jouent au football le samedi.','هم يلعبون كرة القدم يوم السبت.'],
 ['Elles','هنّ','Elles parlent trois langues.','هنّ يتحدثن ثلاث لغات.']
 ],rule:'On يُستخدم كثيراً بمعنى نحن في الكلام اليومي ويأخذ فعلاً مفرداً: On va. أما vous فيُستخدم للجمع أو للمخاطبة الرسمية. مع مجموعة مختلطة نستخدم ils.'},
 {id:'cod',title:'المفعول المباشر · COD',intro:'يحل محل مفعول به يأتي مباشرة بعد الفعل دون حرف جر.',rows:[
 ['me / m’','إياي','Il me connaît bien.','هو يعرفني جيداً.'],
 ['te / t’','إياك','Je t’invite au cinéma.','أدعوك إلى السينما.'],
 ['le / l’','إياه / ـه','Je le vois tous les jours.','أراه كل يوم.'],
 ['la / l’','إياها / ـها','Nous la cherchons.','نحن نبحث عنها.'],
 ['nous','إيانا','Le professeur nous écoute.','الأستاذ يستمع إلينا.'],
 ['vous','إياكم','Je vous attends devant la gare.','أنتظركم أمام المحطة.'],
 ['les','إياهم / ـهم','Elle les achète au marché.','هي تشتريها من السوق.'],
 ['l’','إياه / إياها','Tu aimes cette chanson ? Oui, je l’aime.','هل تحب هذه الأغنية؟ نعم، أحبها.'],
 ['les','إياهم / إياهن','Je connais ces étudiants. Je les connais.','أعرف هؤلاء الطلاب. أنا أعرفهم.']
 ],rule:'اسأل: مَن؟ أو ماذا؟ بعد الفعل دون حرف جر. ضمير COD يسبق الفعل المصرف: Je regarde Marie → Je la regarde. وفي passé composé قد يتفق اسم المفعول مع COD إذا سبق الفعل: Je les ai vus / vues.'},
 {id:'coi',title:'المفعول غير المباشر · COI',intro:'يحل محل مفعول يسبقه غالباً à، خصوصاً مع أفعال مثل parler à وtéléphoner à.',rows:[
 ['me / m’','لي / إليّ','Mon ami me téléphone.','صديقي يتصل بي.'],
 ['te / t’','لك / إليك','Je te réponds demain.','سأجيبك غداً.'],
 ['lui','له / لها','Je lui donne un conseil.','أعطيه / أعطيها نصيحة.'],
 ['lui','له / لها','Nous écrivons à Sara → Nous lui écrivons.','نكتب إلى سارة → نكتب إليها.'],
 ['nous','لنا / إلينا','Le médecin nous parle.','الطبيب يتحدث إلينا.'],
 ['vous','لكم / إليكم','Je vais vous expliquer.','سأشرح لكم.'],
 ['leur','لهم / لهنّ','Elle leur téléphone chaque semaine.','هي تتصل بهم كل أسبوع.'],
 ['leur','لهم / لهنّ','Le professeur leur pose une question.','الأستاذ يطرح عليهم سؤالاً.']
 ],rule:'اسأل: à qui ? (إلى مَن؟). lui للمفرد المذكر والمؤنث معاً، وleur للجمع. لا تخلط بين Je le vois (أراه، COD) وJe lui parle (أتحدث إليه، COI).'},
 {id:'y',title:'الضمير Y',intro:'يعوّض غالباً عن à + مكان أو عن à + شيء.',rows:[
 ['y','هناك / إليه','Je vais à Paris → J’y vais.','أذهب إلى باريس → أذهب إليها.'],
 ['y','هناك','Nous restons à la maison → Nous y restons.','نبقى في المنزل → نبقى هناك.'],
 ['y','به / فيها','Je pense à mon travail → J’y pense.','أفكر في عملي → أفكر فيه.'],
 ['y','هناك','Tu es à la maison ? Oui, j’y suis.','هل أنت في المنزل؟ نعم، أنا هناك.'],
 ['y','إليه / فيها','Il participe à la réunion → Il y participe.','يشارك في الاجتماع → يشارك فيه.']
 ],rule:'Y لا يحل عادة محل شخص بعد à؛ نقول Je pense à lui وليس J’y pense عندما نتحدث عن شخص.'},
 {id:'en',title:'الضمير EN',intro:'يعوّض عن de + اسم، أو كمية، أو أداة تجزئة مثل du / de la / des.',rows:[
 ['en','منه / منها','Je parle de ce livre → J’en parle.','أتحدث عن هذا الكتاب → أتحدث عنه.'],
 ['en','بعض منه','Tu veux du café ? Oui, j’en veux.','هل تريد قهوة؟ نعم، أريد بعضاً منها.'],
 ['en','ثلاثة منها','J’ai trois frères → J’en ai trois.','لدي ثلاثة إخوة → لدي ثلاثة منهم.'],
 ['en','منها','Elle achète des pommes → Elle en achète.','تشتري تفاحاً → تشتري منه.'],
 ['en','اثنان منها','Nous avons acheté deux billets → Nous en avons acheté deux.','اشترينا تذكرتين → اشترينا اثنتين منها.']
 ],rule:'مع الكمية يبقى الرقم أو المقدار: J’en veux deux (أريد اثنين منها). ويأتي EN قبل الفعل المصرف، أما في passé composé فيأتي قبله ويبقى اسم المفعول غالباً دون مطابقة: J’en ai acheté.'},
 {id:'tonic',title:'الضمائر المنفصلة / المشددة · Toniques',intro:'تأتي بعد حروف الجر، وللتأكيد، أو في الإجابات القصيرة.',rows:[
 ['moi','أنا','Ce cadeau est pour moi.','هذه الهدية لي.'],
 ['toi','أنت','Et toi, qu’est-ce que tu préfères ?','وأنت، ماذا تفضّل؟'],
 ['lui','هو','Je travaille avec lui.','أعمل معه.'],
 ['elle','هي','Le directeur parle avec elle.','المدير يتحدث معها.'],
 ['nous','نحن','Venez avec nous !','تعالوا معنا!'],
 ['vous','أنتم / حضرتك','Cette lettre est pour vous.','هذه الرسالة لكم.'],
 ['eux','هم','Je pars avec eux.','سأسافر معهم.'],
 ['elles','هنّ','Je déjeune chez elles.','أتناول الغداء في بيتِهنّ.'],
 ['moi','أنا للتأكيد','Moi, je préfère le thé.','أما أنا فأفضّل الشاي.']
 ],rule:'بعد حرف الجر استخدم moi, toi, lui, elle, nous, vous, eux, elles: avec moi, pour elle. وللتأكيد: Moi, je préfère le thé.'},
 {id:'reflexive',title:'الضمائر الانعكاسية · Réfléchis',intro:'تُستخدم عندما يعود الفعل على الفاعل نفسه، مع الأفعال الضميرية.',rows:[
 ['me / m’','نفسي','Je me lave chaque matin.','أغتسل كل صباح.'],
 ['te / t’','نفسك','Tu te réveilles à sept heures.','تستيقظ في الساعة السابعة.'],
 ['se / s’','نفسه / نفسها','Il se repose après le travail.','هو يستريح بعد العمل.'],
 ['se / s’','نفسه / نفسها','Elle s’habille rapidement.','هي ترتدي ملابسها بسرعة.'],
 ['nous','أنفسنا','Nous nous promenons dans le parc.','نحن نتمشى في الحديقة.'],
 ['vous','أنفسكم','Vous vous appelez comment ?','ما أسماؤكم؟ / ما اسم حضرتك؟'],
 ['se / s’','أنفسهم','Ils se lèvent tôt.','هم ينهضون مبكراً.'],
 ['me / m’','نفسي','Je ne me couche pas tard.','لا أذهب إلى النوم متأخراً.']
 ],rule:'احفظ الفعل مع ضميره: se lever, s’appeler, se coucher. في النفي: Je ne me lève pas. وفي passé composé تستخدم غالباً être: Elle s’est levée.'},
 {id:'relative',title:'الضمائر الموصولة · Relatifs',intro:'تربط جملتين وتمنع تكرار الاسم.',rows:[
 ['qui','الذي / التي (فاعل)','La femme qui parle est médecin.','المرأة التي تتحدث طبيبة.'],
 ['qui','الذي / التي (فاعل)','J’ai un ami qui habite à Lyon.','لدي صديق يسكن في ليون.'],
 ['que / qu’','الذي / التي (مفعول)','Le livre que je lis est intéressant.','الكتاب الذي أقرؤه ممتع.'],
 ['que / qu’','الذي / التي (مفعول)','C’est le film que nous aimons.','هذا هو الفيلم الذي نحبه.'],
 ['où','حيث / الذي فيه','La ville où j’habite est calme.','المدينة التي أسكن فيها هادئة.'],
 ['où','حين / الذي فيه','Le jour où je suis arrivé, il pleuvait.','في اليوم الذي وصلت فيه، كانت السماء تمطر.'],
 ['dont','الذي منه / عنه','Le sujet dont je parle est important.','الموضوع الذي أتحدث عنه مهم.'],
 ['dont','الذي يملك / التي تملك','La femme dont le fils étudie ici est ma voisine.','المرأة التي يدرس ابنها هنا جارتي.']
 ],rule:'QUI يتبعه فعل لأنه فاعل. QUE يتبعه غالباً فاعل ثم فعل لأنه مفعول: le film que tu regardes. DONT يعوّض عن de، وOÙ للمكان أو الزمان.'},
 {id:'demonstrative',title:'ضمائر الإشارة · Pronoms démonstratifs',intro:'تحل محل الاسم وتشير إلى شخص أو شيء سبق ذكره.',rows:[
 ['celui','هذا / ذلك (مذكر مفرد)','Celui-ci est neuf.','هذا جديد.'],
 ['celui','هذا / ذلك (مذكر مفرد)','Je préfère celui de Paul.','أفضّل ذلك الذي يخص بول.'],
 ['celle','هذه / تلك (مؤنث مفرد)','Celle-là est belle.','تلك جميلة.'],
 ['celle','هذه / تلك (مؤنث مفرد)','La mienne est rouge, mais celle de Sara est bleue.','سيارتي حمراء، أما سيارة سارة فزرقاء.'],
 ['ceux','هؤلاء / أولئك (مذكر جمع)','Ceux que je connais sont gentils.','الذين أعرفهم لطفاء.'],
 ['ceux','هؤلاء / أولئك (مذكر جمع)','Je prends ceux du magasin.','سآخذ تلك الموجودة في المتجر.'],
 ['celles','هؤلاء / أولئك (مؤنث جمع)','Celles de Marie sont très jolies.','تلك الخاصة بماري جميلة جداً.'],
 ['celles','هؤلاء / أولئك (مؤنث جمع)','Celles qui arrivent sont mes amies.','اللواتي يصلن صديقاتي.'],
 ['ce / c’','هذا / إنه','C’est important.','هذا مهم.']
 ],rule:'ضمير الإشارة يحل محل الاسم، وغالباً يتبعه -ci أو -là، أو de، أو جملة موصولة: celui-ci, celle de Paul, ceux que je connais. لا تخلطه بصفة الإشارة التي تسبق الاسم: ce livre.'},
 {id:'demonstrative-adj',title:'صفات الإشارة · Adjectifs démonstratifs',intro:'تسبق الاسم وتحدد شخصاً أو شيئاً: ce للمذكر، cet للمذكر قبل صوت متحرك أو h صامت، cette للمؤنث، ces للجمع.',rows:[
 ['ce','مذكر مفرد','Ce livre est intéressant.','هذا الكتاب ممتع.'],
 ['ce','مذكر مفرد','Je connais ce professeur.','أعرف هذا الأستاذ.'],
 ['cet','مذكر مفرد قبل حرف متحرك / h صامت','Cet homme parle français.','هذا الرجل يتحدث الفرنسية.'],
 ['cet','مذكر مفرد قبل حرف متحرك','Nous visitons cet hôtel.','نزور هذا الفندق.'],
 ['cette','مؤنث مفرد','Cette maison est grande.','هذا المنزل كبير.'],
 ['cette','مؤنث مفرد','J’aime cette chanson.','أحب هذه الأغنية.'],
 ['ces','جمع مذكر أو مؤنث','Ces étudiants apprennent le français.','هؤلاء الطلاب يتعلمون الفرنسية.'],
 ['ces','جمع مذكر أو مؤنث','Ces fleurs sont magnifiques.','هذه الزهور رائعة.'],
 ['ce …-ci','هذا تحديداً','Je préfère ce pantalon-ci.','أفضّل هذا البنطال تحديداً.'],
 ['cette …-là','تلك تحديداً','Regarde cette voiture-là !','انظر إلى تلك السيارة!'],
 ['ces …-ci / -là','هؤلاء / تلك','Ces chaussures-ci sont plus confortables.','هذا الحذاء هنا أكثر راحة.']
 ],rule:'تتطابق صفة الإشارة مع الاسم بعدها في الجنس والعدد: ce livre (مذكر مفرد)، cet arbre (مذكر مفرد يبدأ بصوت متحرك)، cette table (مؤنث مفرد)، ces livres (جمع). نستخدم -ci للقريب و-là للبعيد أو للمقارنة، وتأتي اللاحقة بعد الاسم. انتبه: ce livre صفة إشارة، أما celui-ci فيحل محل الاسم وهو ضمير إشارة.'},
 {id:'possessive',title:'ضمائر الملكية · Pronoms possessifs',intro:'تحل محل الاسم وتبين لمن يعود الشيء.',rows:[
 ['le mien / la mienne','لي / ملكي','Ce livre est le mien.','هذا الكتاب لي.'],
 ['les miens / les miennes','لي / ملكي (جمع)','Ces clés sont les miennes.','هذه المفاتيح لي.'],
 ['le tien / la tienne','لك / ملكك','Cette place est la tienne.','هذا المقعد لك.'],
 ['les tiens / les tiennes','لك (جمع)','Où sont les tiennes ?','أين الأشياء الخاصة بك؟'],
 ['le sien / la sienne','له / لها','La voiture est la sienne.','السيارة له / لها.'],
 ['les siens / les siennes','له / لها (جمع)','Ces enfants sont les siens.','هؤلاء الأطفال أطفاله / أطفالها.'],
 ['le nôtre / la nôtre','لنا','Cette maison est la nôtre.','هذا البيت لنا.'],
 ['le vôtre / la vôtre','لكم','Le choix est le vôtre.','الاختيار لكم.'],
 ['le leur / la leur','لهم','Cette idée est la leur.','هذه الفكرة لهم.']
 ],rule:'يتطابق ضمير الملكية مع الشيء المملوك في الجنس والعدد، وليس مع مالكه: le sien قد تعني له أو لها. لا تخلط بين mon livre (صفة ملكية + اسم) وle mien (ضمير يحل محل الاسم).'},
 {id:'interrogative',title:'ضمائر الاستفهام · Interrogatifs',intro:'تُستخدم للسؤال عن هوية شخص أو شيء.',rows:[
 ['qui ?','مَن؟','Qui vient ce soir ?','مَن سيأتي هذا المساء؟'],
 ['qui ?','مَن؟','Avec qui tu travailles ?','مع مَن تعمل؟'],
 ['que / qu’ ?','ماذا؟','Que fais-tu demain ?','ماذا ستفعل غداً؟'],
 ['quoi ?','ماذا؟','Tu veux quoi ?','ماذا تريد؟ (شفهي)'],
 ['lequel / laquelle','أيّ واحد؟','Lequel préfères-tu ?','أيّ واحد تفضّل؟'],
 ['lesquels / lesquelles','أيّها؟','Lesquelles sont à vous ?','أيّها يخصكم؟']
 ],rule:'QUI للأشخاص، QUE/QUOI للأشياء أو الأفعال، وLEQUEL يتغير حسب الجنس والعدد: lequel, laquelle, lesquels, lesquelles.'},
 {id:'indefinite',title:'ضمائر غير محددة · Indéfinis',intro:'تشير إلى شخص أو شيء دون تحديده بدقة.',rows:[
 ['quelqu’un','شخص ما','Quelqu’un frappe à la porte.','شخص ما يطرق الباب.'],
 ['quelque chose','شيء ما','Je veux quelque chose à boire.','أريد شيئاً أشربه.'],
 ['personne','لا أحد (مع ne)','Je ne connais personne ici.','لا أعرف أحداً هنا.'],
 ['rien','لا شيء (مع ne)','Je ne comprends rien.','لا أفهم شيئاً.'],
 ['tout','كل شيء','Tout va bien aujourd’hui.','كل شيء على ما يرام اليوم.'],
 ['chacun / chacune','كل واحد / كل واحدة','Chacun doit apporter son livre.','على كل واحد أن يحضر كتابه.'],
 ['plusieurs','عدة / العديد','Plusieurs sont déjà partis.','غادر عدد منهم بالفعل.'],
 ['certains / certaines','بعضهم / بعضهنّ','Certains préfèrent le café.','بعضهم يفضّل القهوة.']
 ],rule:'في النفي: ne… personne وne… rien. لا تضع pas معهما في النفي العادي: Je ne vois personne. وQuelqu’un / quelque chose يستعملان غالباً في الجمل المثبتة.'}
];

export const PRONOUN_QUIZ = [
 {q:'اختر ضمير الفاعل المناسب: ___ suis étudiant.',o:['Je','Me','Moi'],a:0,e:'Je هو ضمير الفاعل الذي يقوم بالفعل suis.'},
 {q:'استبدل Marie في: Je regarde Marie.',o:['Je lui regarde.','Je la regarde.','J’y regarde.'],a:1,e:'regarder يأخذ مفعولاً مباشراً؛ Marie مؤنث مفرد، إذن la.'},
 {q:'استبدل à Paul في: Je parle à Paul.',o:['Je le parle.','Je lui parle.','J’en parle.'],a:1,e:'parler à quelqu’un يأخذ COI؛ lui للمفرد.'},
 {q:'اختر الضمير: Nous allons à Paris → Nous ___ allons.',o:['en','y','leur'],a:1,e:'Y يعوض عن à + مكان.'},
 {q:'اختر الضمير: Tu veux du thé ? Oui, j’___ veux.',o:['y','le','en'],a:2,e:'EN يعوض عن du + اسم.'},
 {q:'ما الضمير الصحيح بعد avec؟',o:['je','moi','me'],a:1,e:'بعد حرف الجر نستخدم الضمير المنفصل: avec moi.'},
 {q:'أكمل: Elle ___ appelle Sophie.',o:['se','la','lui'],a:0,e:'s’appeler فعل ضميري انعكاسي: Elle s’appelle.'},
 {q:'اختر الضمير الموصول: La fille ___ parle est ma sœur.',o:['que','qui','dont'],a:1,e:'الفتاة هي التي تقوم بفعل الكلام؛ نستخدم qui قبل الفعل.'},
 {q:'اختر الضمير الموصول: Le film ___ je regarde est beau.',o:['qui','où','que'],a:2,e:'الفيلم مفعول به للفعل regarder؛ نستخدم que.'},
 {q:'اختر ضمير الإشارة المؤنث المفرد.',o:['celui','celle','ceux'],a:1,e:'Celle مؤنث مفرد، وتحل محل اسم مؤنث.'},
 {q:'أي عبارة تعني «لا أرى أحداً»؟',o:['Je ne vois rien.','Je ne vois personne.','Je vois quelqu’un.'],a:1,e:'personne تعني لا أحد في تركيب النفي ne… personne.'},
 {q:'في الجملة Je les ai vues، لماذا أضيفت e وs؟',o:['لأن les ضمير فاعل','لأن COD سبق الفعل ويتطابق معه اسم المفعول','لأن الجملة في المستقبل'],a:1,e:'مع avoir يتفق participe passé مع COD إذا سبق الفعل، وvues مؤنث جمع.'},
 {q:'اختر صفة الإشارة الصحيحة: ___ livre est nouveau.',o:['Cette','Ce','Ces'],a:1,e:'livre اسم مذكر مفرد، لذلك نستخدم ce.'},
 {q:'اختر الصيغة الصحيحة: ___ homme est médecin.',o:['Ce','Cet','Cette'],a:1,e:'homme مذكر مفرد ويبدأ بحرف متحرك بصوت متحرك، لذلك نستخدم cet.'},
 {q:'اختر صفة الإشارة: ___ maison est ancienne.',o:['Cet','Ces','Cette'],a:2,e:'maison مؤنث مفرد، لذلك نستخدم cette.'},
 {q:'أكمل: ___ enfants jouent dans le jardin.',o:['Ce','Cette','Ces'],a:2,e:'enfants جمع، وصفة الإشارة للجمع هي ces.'},
 {q:'ما الفرق بين ce livre وcelui-ci؟',o:['لا فرق','ce livre صفة تسبق الاسم، وcelui-ci ضمير يحل محل الاسم','كلاهما صفة ملكية'],a:1,e:'ce يرافق الاسم مباشرة، أما celui-ci فيحل محل اسم مذكر مفرد سبق ذكره أو مفهوم من السياق.'},
 {q:'أكمل: Je préfère ce pantalon-___.',o:['ci','cet','ce'],a:0,e:'نضع -ci بعد الاسم للإشارة إلى هذا الشيء تحديداً: ce pantalon-ci.'}
];
