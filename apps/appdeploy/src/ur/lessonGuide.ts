// أهداف «أستطيع أن…» لكل درس، وشرح خطوة بخطوة لدروس A2 إلى C1
export type GuideStep = { t: string; d: string; ex: [string, string] };
export type LessonGuide = { can: string[]; steps?: GuideStep[]; pitfall?: string };

export const LESSON_GUIDE: Record<string, LessonGuide> = {
  'pa1-01': { can: ['أفهم تعليمات الصف الأساسية مثل Écoutez و Répétez.', 'أطلب التكرار أو أقول إني لا أفهم.', 'أعرف طريقة الدراسة في المنصة: استمع ← كرّر ← اختبر نفسك.'] },
  'pa1-02': { can: ['أحيّي الناس صباحاً ومساءً بصيغة رسمية وغير رسمية.', 'أودّع بعبارة مناسبة للموقف.', 'أسأل «كيف حالك؟» وأجيب عنه.'] },
  'pa1-03': { can: ['أسمّي حروف الأبجدية الفرنسية الـ26.', 'أهجّي اسمي واسم مدينتي.', 'أسأل Comment ça s’écrit ? وأفهم الجواب.'] },
  'pa1-04': { can: ['أميّز أصوات الحروف المتحركة الأساسية a, é, è, i, o, u, ou.', 'أفرّق في النطق بين u و ou.', 'أقرأ كلمات قصيرة بنطق مفهوم.'] },
  'pa1-05': { can: ['أعدّ من 0 إلى 20.', 'أقول عمري وأرقاماً بسيطة.', 'أفهم الأرقام الصغيرة عند سماعها.'] },
  'pa1-06': { can: ['أعدّ حتى 100، ومنها 70 و80 و90.', 'أفهم الأسعار والأعمار.', 'أقرأ رقم هاتف بالطريقة الفرنسية (رقمين رقمين).'] },
  'pa1-07': { can: ['أقول اسمي وأسأل عن اسم الآخر.', 'أستعمل tu و vous في الموقف المناسب.', 'أردّ على التعارف بـ Enchanté(e).'] },
  'pa1-08': { can: ['أستعمل s’il vous plaît و merci و pardon.', 'أعتذر وأقبل الاعتذار.', 'أطلب شيئاً بأدب.'] },
  'pa1-09': { can: ['أسمّي أدوات الصف مع أداتها un / une.', 'أسأل Qu’est-ce que c’est ?', 'أجيب بـ C’est un… / C’est une…'] },
  'pa1-10': { can: ['أقول أيام الأسبوع والشهور.', 'أذكر تاريخ اليوم.', 'أحدد موعداً بسيطاً باليوم والشهر.'] },
  'pa1-11': { can: ['أسمّي أفراد الأسرة.', 'أستعمل mon / ma / mes بشكل صحيح.', 'أقدّم أسرتي في جمل قصيرة.'] },
  'pa1-12': { can: ['أقدّم نفسي في خمس جمل.', 'أجيب عن أسئلة التعارف الأساسية دون قراءة.', 'أعرف ما أحتاج إليه لأبدأ المستوى A1.'] },

  'a1-01': { can: ['أنطق الحروف والأصوات الفرنسية الخاصة.', 'أعرف الحروف التي لا تُنطق في آخر الكلمة.', 'أهجّي الكلمات والأسماء.'] },
  'a1-02': { can: ['أقدّم نفسي: الاسم والجنسية والمهنة والسكن.', 'أصرّف être وأؤنّث الصفات.', 'أسأل الآخرين عن هذه المعلومات.'] },
  'a1-03': { can: ['أستعمل ضمائر الفاعل كلها.', 'أصرّف أفعال -er في المضارع.', 'أتحدث عن عاداتي وما أحب (j’aime, j’habite…).'] },
  'a1-04': { can: ['أختار الأداة المناسبة le / la / les / un / une / des.', 'أحفظ جنس الاسم مع أداته.', 'أكوّن جمع الأسماء.'] },
  'a1-05': { can: ['أقدّم أسرتي.', 'أقول العمر بالفعل avoir.', 'أعطي معلومات شخصية: العنوان والهاتف.'] },
  'a1-06': { can: ['أسمّي أماكن المدينة.', 'أسأل عن الطريق وأفهم الاتجاهات.', 'أستعمل حروف المكان مثل à côté de و en face de.'] },
  'a1-07': { can: ['أطلب طعاماً وشراباً في المقهى.', 'أستعمل je voudrais وأدوات التجزئة du / de la.', 'أسأل عن الحساب وأدفع.'] },
  'a1-08': { can: ['أقول الساعة وأسأل عنها.', 'أحدد موعداً وأقبله أو أعتذر عنه.', 'أتحدث عن برنامجي الأسبوعي.'] },
  'a1-09': { can: ['أسأل عن السعر والمقاس واللون.', 'أصف الملابس بالصفات.', 'أشتري وأدفع بعبارات مهذّبة.'] },
  'a1-10': { can: ['أصرّف avoir في المضارع.', 'أستعمل صفات الملكية كلها.', 'أميّز بين il a و ils ont.'] },

  'a2-01': {
    can: ['أصف يومي بالأفعال الانعكاسية.', 'أرتّب أحداث اليوم بروابط الزمن.', 'أتحدث عن عاداتي المتكررة.'],
    steps: [
      { t: 'الفعل الانعكاسي = ضمير إضافي يعود على الفاعل', d: 'نضع قبل الفعل ضميراً يطابق الفاعل: je me, tu te, il/elle se, nous nous, vous vous, ils se.', ex: ['Je me lève à sept heures.', 'أستيقظ في السابعة.'] },
      { t: 'قبل الحرف المتحرك يُختصر الضمير', d: 'me → m’ و te → t’ و se → s’ إذا بدأ الفعل بحرف متحرك أو h صامتة.', ex: ['Elle s’habille vite.', 'هي ترتدي ملابسها بسرعة.'] },
      { t: 'رتّب يومك بالروابط', d: 'd’abord (أولاً)، ensuite / puis (ثم)، après (بعد ذلك)، enfin (أخيراً)، d’habitude (عادةً).', ex: ['D’abord je me douche, ensuite je prends le petit-déjeuner.', 'أولاً أستحم، ثم أتناول الفطور.'] },
    ],
    pitfall: 'لا تحذف الضمير الانعكاسي: Je lève à 7 h خطأ، والصحيح Je me lève à 7 h.',
  },
  'a2-02': {
    can: ['أحجز غرفة فندق أو تذكرة.', 'أسأل عن مواعيد الانطلاق ووسائل النقل.', 'أتعامل مع مشكلة بسيطة أثناء السفر.'],
    steps: [
      { t: 'صيغة الحجز المهذّبة', d: 'Je voudrais réserver + الشيء + pour + المدة أو عدد الأشخاص.', ex: ['Je voudrais réserver une chambre pour deux nuits.', 'أود حجز غرفة لليلتين.'] },
      { t: 'السؤال عن المواعيد', d: 'À quelle heure + الفعل + الفاعل؟ و Combien de temps dure le trajet ? لمدة الرحلة.', ex: ['À quelle heure part le train pour Lyon ?', 'متى ينطلق القطار إلى ليون؟'] },
      { t: 'وسائل النقل: en أو à', d: 'نقول en train, en bus, en avion, en voiture، لكن à pied و à vélo.', ex: ['Je vais au travail à vélo.', 'أذهب إلى العمل بالدراجة.'] },
    ],
    pitfall: 'dans le train تعني «داخل القطار» (مكان)، أما en train فتعني «بالقطار» (وسيلة).',
  },
  'a2-03': {
    can: ['أسمّي أجزاء الجسم وأصف الألم.', 'أحجز موعداً عند الطبيب.', 'أفهم النصائح البسيطة مثل il faut…'],
    steps: [
      { t: 'avoir mal à + العضو', d: 'مع الأداة: à la tête، و à + le = au (au dos)، و à + les = aux (aux dents).', ex: ['J’ai mal au ventre depuis hier.', 'بطني يؤلمني منذ أمس.'] },
      { t: 'depuis + مدة = «منذ»', d: 'تُستعمل مع المضارع لحالة بدأت في الماضي وما زالت مستمرة.', ex: ['Je tousse depuis trois jours.', 'أسعل منذ ثلاثة أيام.'] },
      { t: 'النصيحة والتعليمات', d: 'Il faut + مصدر (يجب)، و Vous devez + مصدر، و Évitez de + مصدر.', ex: ['Il faut boire beaucoup d’eau.', 'يجب شرب الكثير من الماء.'] },
    ],
    pitfall: 'لا تقل J’ai mal de tête، فبعد mal نستعمل à: J’ai mal à la tête.',
  },
  'a2-04': {
    can: ['أروي حدثاً ماضياً بالـ passé composé.', 'أختار المساعد avoir أو être.', 'أرتّب القصة بـ d’abord, ensuite, enfin.'],
    steps: [
      { t: 'التكوين', d: 'avoir أو être في المضارع + اسم المفعول: -er → -é، -ir → -i، وأفعال تُحفظ مثل fait, pris, vu, eu, été.', ex: ['J’ai mangé une pizza.', 'أكلت بيتزا.'] },
      { t: 'متى نستعمل être؟', d: 'مع أفعال الحركة والتحوّل (aller, venir, arriver, partir, naître, mourir, rester…) ومع الأفعال الانعكاسية، ويتفق اسم المفعول مع الفاعل.', ex: ['Elles sont arrivées hier.', 'وصلن أمس.'] },
      { t: 'النفي يحيط بالمساعد', d: 'ne + المساعد + pas + اسم المفعول.', ex: ['Nous n’avons pas compris.', 'لم نفهم.'] },
    ],
    pitfall: 'لا تقل Je suis mangé، فالفعل manger يأخذ avoir: J’ai mangé.',
  },
  'a2-05': {
    can: ['أعبّر عن خططي بالمستقبل القريب.', 'أقارن بـ plus / moins / aussi… que.', 'أستعمل ضمائر المفعول le, la, les, lui, leur.'],
    steps: [
      { t: 'المستقبل القريب', d: 'aller في المضارع + مصدر.', ex: ['Je vais visiter Paris.', 'سأزور باريس.'] },
      { t: 'المقارنة', d: 'plus / moins / aussi + صفة + que. والصفة bon تصبح meilleur.', ex: ['Ce café est meilleur que l’autre.', 'هذه القهوة أفضل من الأخرى.'] },
      { t: 'ضمير المفعول قبل الفعل', d: 'المفعول المباشر: le, la, les. وبعد à (شخص): lui, leur.', ex: ['Je lui téléphone ce soir.', 'سأتصل به (أو بها) هذا المساء.'] },
    ],
    pitfall: 'plus bon خطأ، والصحيح meilleur.',
  },
  'a2-06': {
    can: ['أصف سكني وأبحث عن شقة.', 'أكتب رسالة عملية قصيرة.', 'أتحدث عن عملي وظروفه.'],
    steps: [
      { t: 'وصف السكن', d: 'Il y a + أسماء، و C’est + صفة.', ex: ['Il y a deux chambres et c’est lumineux.', 'فيها غرفتا نوم وهي مضيئة.'] },
      { t: 'بنية الرسالة العملية', d: 'تحية (Bonjour Madame,) ← الغرض (Je vous écris pour…) ← الطلب ← ختام (Cordialement).', ex: ['Je vous écris pour visiter l’appartement.', 'أكتب إليكم لزيارة الشقة.'] },
      { t: 'الحديث عن العمل', d: 'Je travaille comme + مهنة (بلا أداة)، و dans + مكان أو قطاع.', ex: ['Je travaille comme infirmière dans un hôpital.', 'أعمل ممرضة في مستشفى.'] },
    ],
    pitfall: 'بعد comme للمهنة لا نضع أداة: comme ingénieur لا comme un ingénieur.',
  },

  'b1-01': {
    can: ['أروي قصة تميّز بين الخلفية والحدث.', 'أصف مشاعري وتجاربي في الماضي.', 'أستعمل روابط السرد بطلاقة.'],
    steps: [
      { t: 'imparfait للخلفية والوصف والعادة', d: 'جذر nous في المضارع + -ais, -ais, -ait, -ions, -iez, -aient. الاستثناء: être → j’étais.', ex: ['Quand j’étais petit, j’habitais à la campagne.', 'عندما كنت صغيراً، كنت أسكن في الريف.'] },
      { t: 'passé composé للحدث المحدد', d: 'الحدث الذي وقع مرة واحدة أو قطع الخلفية.', ex: ['Je lisais quand le téléphone a sonné.', 'كنت أقرأ عندما رنّ الهاتف.'] },
      { t: 'اختبار سريع', d: 'اسأل نفسك: «ماذا كان يحدث؟» ← imparfait. «ماذا حدث فجأة أو مرة واحدة؟» ← passé composé.', ex: ['Il pleuvait, alors nous sommes restés à la maison.', 'كانت تمطر، لذلك بقينا في البيت.'] },
    ],
    pitfall: 'تعبير «كان + مضارع» في العربية للعادة أو الوصف يقابله imparfait، لا passé composé.',
  },
  'b1-02': {
    can: ['أعبّر عن رأيي وأبرّره.', 'أوافق وأعترض بلباقة.', 'أستعمل subjonctif بعد عبارات الشك والنفي.'],
    steps: [
      { t: 'الرأي المؤكَّد + indicatif', d: 'Je pense que, Je crois que, Je trouve que + فعل عادي.', ex: ['Je pense que ce projet est utile.', 'أظن أن هذا المشروع مفيد.'] },
      { t: 'الشك أو النفي + subjonctif', d: 'Je ne pense pas que, Je doute que, Il est possible que + subjonctif.', ex: ['Je ne pense pas que ce soit possible.', 'لا أظن أن ذلك ممكن.'] },
      { t: 'الاعتراض بلباقة', d: 'Je comprends votre point de vue, mais… / Certes…, cependant…', ex: ['Certes, c’est cher, cependant c’est durable.', 'صحيح أنه غالٍ، لكنه يدوم.'] },
    ],
    pitfall: 'بعد Je ne pense pas que لا نقول c’est بل ce soit.',
  },
  'b1-03': {
    can: ['أفهم الفكرة الرئيسية لخبر صحفي.', 'أميّز الحقيقة من الرأي ومن الكلام المنقول.', 'أنقل كلام الآخرين بالأسلوب غير المباشر.'],
    steps: [
      { t: 'الأسئلة الخمسة', d: 'ابحث في الفقرة الأولى عن: Qui ? Quoi ? Où ? Quand ? Pourquoi ?', ex: ['Selon le ministère, le chômage a baissé en mars.', 'بحسب الوزارة، انخفضت البطالة في مارس.'] },
      { t: 'الحقيقة والرأي والنقل', d: 'الحقيقة: أرقام ووقائع. الرأي: il semble, à mon avis. النقل: selon, d’après.', ex: ['D’après l’article, les loyers vont augmenter.', 'بحسب المقال، ستزيد الإيجارات.'] },
      { t: 'الكلام المنقول', d: 'Il dit que + الجملة مع تغيير الضمائر. وفي الماضي: المضارع ← imparfait، والمستقبل ← conditionnel.', ex: ['Elle a dit qu’elle viendrait demain.', 'قالت إنها ستأتي غداً.'] },
    ],
    pitfall: 'الـ conditionnel في الأخبار (Le ministre démissionnerait) يعني خبراً غير مؤكد، لا شرطاً.',
  },
  'b1-04': {
    can: ['أكتب رسالة رسمية أو طلباً إدارياً.', 'أصف مساري الدراسي والمهني.', 'أجيب عن أسئلة مقابلة عمل بسيطة.'],
    steps: [
      { t: 'بنية الرسالة الرسمية', d: 'Madame, Monsieur, ← Je me permets de vous écrire afin de… ← الطلب ← Je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées.', ex: ['Je me permets de vous écrire afin de demander un rendez-vous.', 'أسمح لنفسي بالكتابة إليكم لطلب موعد.'] },
      { t: 'الطلب المهذّب بالـ conditionnel', d: 'Pourriez-vous… ? Je souhaiterais… Il serait possible de… ?', ex: ['Pourriez-vous m’envoyer le formulaire ?', 'هل يمكنكم إرسال الاستمارة إليّ؟'] },
      { t: 'وصف المسار', d: 'J’ai obtenu un diplôme en…، J’ai travaillé pendant deux ans comme…', ex: ['J’ai obtenu une licence en économie en 2020.', 'حصلت على إجازة في الاقتصاد سنة 2020.'] },
    ],
    pitfall: 'لا تبدأ الرسالة الرسمية بـ Salut، ولا تخلط بين tu و vous فيها.',
  },
  'b1-05': {
    can: ['أناقش قضية بيئية أو اجتماعية.', 'أقترح حلولاً بـ il faudrait و on pourrait.', 'أعبّر عن السبب والنتيجة بدقة.'],
    steps: [
      { t: 'السبب', d: 'parce que, car، و grâce à (لسبب إيجابي)، و à cause de (لسبب سلبي).', ex: ['À cause de la pollution, l’air est irrespirable.', 'بسبب التلوث، صار الهواء خانقاً.'] },
      { t: 'النتيجة', d: 'donc, c’est pourquoi, par conséquent, si bien que.', ex: ['Les prix augmentent, par conséquent les familles consomment moins.', 'الأسعار ترتفع، وبالتالي تستهلك الأسر أقل.'] },
      { t: 'الاقتراح', d: 'Il faudrait + مصدر، و On pourrait + مصدر، و Il serait utile de + مصدر.', ex: ['Il faudrait développer les transports publics.', 'ينبغي تطوير النقل العام.'] },
    ],
    pitfall: 'grâce à للنتيجة الإيجابية فقط، وللسلبية نستعمل à cause de.',
  },

  'b2-01': {
    can: ['أبني مقالاً حجاجياً بمقدمة وأجزاء وخاتمة.', 'أقدّم حجة وحجة مضادة وأرد عليها.', 'أنوّع الروابط المنطقية.'],
    steps: [
      { t: 'المقدمة', d: 'جملة جاذبة (accroche) ← الإشكالية (problématique) ← الخطة.', ex: ['Faut-il interdire la voiture en ville ? Nous verrons d’abord…, puis…', 'هل يجب منع السيارة في المدينة؟ سنرى أولاً…، ثم…'] },
      { t: 'الفقرة', d: 'حجة ← شرح ← مثال ← خلاصة صغيرة.', ex: ['En premier lieu, … En effet, … Par exemple, …', 'أولاً، … ذلك أن…، فمثلاً…'] },
      { t: 'الحجة المضادة', d: 'اعترف بها ثم ردّ عليها: Certes… mais / Il est vrai que… toutefois.', ex: ['Il est vrai que la voiture est pratique ; toutefois, elle pollue.', 'صحيح أن السيارة عملية، لكنها تلوّث.'] },
    ],
    pitfall: 'لا تكتفِ بـ et و mais؛ نوّع: de plus, en outre, néanmoins, en revanche.',
  },
  'b2-02': {
    can: ['أحلّل مقالاً أو تقريراً وأحدد موقف كاتبه.', 'أقيّم موثوقية المصدر.', 'ألخّص بأمانة دون رأيي الشخصي.'],
    steps: [
      { t: 'نوع النص وهدفه', d: 'هل يريد الكاتب أن يُخبر (informer) أم يُقنع (convaincre) أم ينتقد (dénoncer)؟', ex: ['Cet éditorial cherche à convaincre le lecteur.', 'تسعى هذه الافتتاحية إلى إقناع القارئ.'] },
      { t: 'مؤشرات الموقف', d: 'الصفات التقييمية وأدوات التلطيف مثل sans doute و prétendument.', ex: ['Cette réforme prétendument ambitieuse…', 'هذا الإصلاح الذي يُزعم أنه طموح…'] },
      { t: 'التلخيص', d: 'L’auteur soutient que… / Il dénonce… / Il nuance…', ex: ['L’auteur soutient que le télétravail améliore la productivité.', 'يرى الكاتب أن العمل عن بعد يحسّن الإنتاجية.'] },
    ],
    pitfall: 'افصل «بحسب الكاتب» (selon l’auteur) عن رأيك (à mon sens).',
  },
  'b2-03': {
    can: ['أصوغ الفرضيات بأنواعها الثلاثة.', 'أعبّر عن التنازل بـ bien que و même si.', 'أعبّر عن السببية بدقة.'],
    steps: [
      { t: 'فرضية محتملة', d: 'Si + مضارع ← مضارع أو مستقبل.', ex: ['Si tu viens, on ira au cinéma.', 'إذا أتيت، سنذهب إلى السينما.'] },
      { t: 'فرضية غير محققة الآن', d: 'Si + imparfait ← conditionnel présent.', ex: ['Si j’avais le temps, je voyagerais.', 'لو كان عندي وقت لسافرت.'] },
      { t: 'ندم على الماضي', d: 'Si + plus-que-parfait ← conditionnel passé.', ex: ['Si j’avais su, je serais venu.', 'لو كنت أعلم لأتيت.'] },
    ],
    pitfall: 'لا يأتي futur ولا conditionnel بعد si مباشرة: Si j’aurais خطأ.',
  },
  'b2-04': {
    can: ['أكتب تقريراً مهنياً منظماً.', 'أستعمل السجل الرسمي والمبني للمجهول.', 'أقدّم توصيات واضحة وقابلة للتنفيذ.'],
    steps: [
      { t: 'البنية', d: 'الموضوع ← السياق ← الملاحظات ← التحليل ← التوصيات.', ex: ['Objet : bilan du projet de formation', 'الموضوع: حصيلة مشروع التدريب'] },
      { t: 'الصيغ غير الشخصية', d: 'المبني للمجهول و il ressort que و on constate que.', ex: ['Une enquête a été menée auprès de cent salariés.', 'أُجري استطلاع شمل مئة موظف.'] },
      { t: 'التوصيات', d: 'Il est recommandé de… / Nous préconisons de…', ex: ['Nous préconisons de renforcer la formation.', 'نوصي بتعزيز التدريب.'] },
    ],
    pitfall: 'تجنّب je والكلمات العامية في التقرير؛ استعمل nous أو الصيغ غير الشخصية.',
  },
  'b2-05': {
    can: ['أشارك في نقاش وآخذ الكلمة بلباقة.', 'أقدّم عرضاً شفهياً منظماً.', 'أرد على الاعتراضات بهدوء.'],
    steps: [
      { t: 'أخذ الكلمة', d: 'Si je peux me permettre… / J’aimerais ajouter que…', ex: ['J’aimerais ajouter un point important.', 'أود إضافة نقطة مهمة.'] },
      { t: 'الرد على الاعتراض', d: 'Je vois ce que vous voulez dire, néanmoins…', ex: ['Je vois ce que vous voulez dire, néanmoins les chiffres montrent autre chose.', 'أفهم ما تقصده، لكن الأرقام تقول شيئاً آخر.'] },
      { t: 'بنية العرض', d: 'Je vais vous présenter… / Dans un premier temps… / Pour conclure…', ex: ['Dans un premier temps, je présenterai le contexte.', 'في البداية سأعرض السياق.'] },
    ],
    pitfall: 'لا تقاطع بـ Non !، بل قل: Permettez-moi de vous interrompre…',
  },

  'c1-01': {
    can: ['أختار السجل المناسب للمقام.', 'أخفّف الجزم أو أقوّيه بدقة.', 'أميّز الإيحاءات الدلالية للكلمات.'],
    steps: [
      { t: 'السجلات الثلاثة', d: 'عامي (bosser)، عادي (travailler)، رفيع (œuvrer).', ex: ['Il œuvre depuis vingt ans pour l’éducation.', 'يعمل منذ عشرين عاماً من أجل التعليم.'] },
      { t: 'تخفيف الجزم', d: 'semble, tend à, dans une certaine mesure, il n’est pas exclu que (+ subjonctif).', ex: ['Il n’est pas exclu que les résultats évoluent.', 'ليس مستبعداً أن تتغير النتائج.'] },
      { t: 'التوكيد المدروس', d: 'Force est de constater que… / Il convient de souligner que…', ex: ['Force est de constater que la situation s’est dégradée.', 'لا بد من الإقرار بأن الوضع تدهور.'] },
    ],
    pitfall: 'لا تخلط السجلات في نص واحد: Il convient de souligner que c’est super غير متسق.',
  },
  'c1-02': {
    can: ['أفهم محاضرة طويلة وأدوّن ملاحظات منظمة.', 'أتتبع بنية الخطاب ومؤشراته.', 'أعيد صياغة الأفكار الرئيسية.'],
    steps: [
      { t: 'مؤشرات البنية', d: 'Tout d’abord… J’en viens maintenant à… Pour conclure… تخبرك بأن فكرة جديدة تبدأ.', ex: ['J’en viens maintenant à la deuxième question.', 'أنتقل الآن إلى المسألة الثانية.'] },
      { t: 'التدوين بالرموز', d: 'استعمل → (يؤدي إلى) و ≠ (يختلف) و cf. و pb (problème) و gvt (gouvernement).', ex: ['croissance ↑ → emploi ↑', 'النمو يرتفع ← التشغيل يرتفع'] },
      { t: 'إعادة الصياغة', d: 'L’orateur souligne que… / Il distingue… de…', ex: ['L’orateur distingue la croissance du développement.', 'يميّز المحاضر بين النمو والتنمية.'] },
    ],
    pitfall: 'لا تحاول كتابة كل كلمة؛ دوّن الأفكار والعلاقات بينها.',
  },
  'c1-03': {
    can: ['أحلّل حجج نص وأساليبه البلاغية.', 'أكشف المغالطات المنطقية.', 'أبني خطاباً مقنعاً ومتماسكاً.'],
    steps: [
      { t: 'الأطروحة وأنواع الحجج', d: 'حجة سلطة، مثال، تشبيه، أرقام.', ex: ['Selon l’OMS, la sédentarité tue chaque année…', 'بحسب منظمة الصحة العالمية، تقتل قلة الحركة كل عام…'] },
      { t: 'الأساليب البلاغية', d: 'سؤال إنكاري، تكرار (anaphore)، طباق (antithèse)، سخرية.', ex: ['Faut-il vraiment rappeler que la planète est en danger ?', 'هل نحتاج حقاً إلى التذكير بأن الكوكب في خطر؟'] },
      { t: 'المغالطات', d: 'التعميم المفرط، والإحراج الزائف (خياران فقط)، والهجوم الشخصي.', ex: ['Soit vous êtes avec nous, soit contre nous.', 'إما أن تكون معنا أو ضدنا.'] },
    ],
    pitfall: 'التحليل النقدي ليس رأيك في الموضوع، بل تقييم طريقة بناء الحجة.',
  },
  'c1-04': {
    can: ['أكتب synthèse من عدة مصادر.', 'أعيد الصياغة دون تحريف.', 'أؤدي دور الوسيط بين نص ومتلقٍّ.'],
    steps: [
      { t: 'استخراج المحاور', d: 'اقرأ المصادر كلها، واستخرج محورين أو ثلاثة مشتركة قبل أن تكتب.', ex: ['Axe 1 : les causes · Axe 2 : les solutions', 'المحور 1: الأسباب · المحور 2: الحلول'] },
      { t: 'التنظيم حسب المحاور', d: 'Les deux documents convergent sur…, tandis que…', ex: ['Les deux documents convergent sur l’urgence, tandis qu’ils divergent sur les moyens.', 'تتفق الوثيقتان على الاستعجال وتختلفان في الوسائل.'] },
      { t: 'إعادة الصياغة الحقيقية', d: 'غيّر البنية: حوّل الفعل إلى اسم (nominalisation) أو المعلوم إلى مجهول.', ex: ['La hausse des prix inquiète les ménages.', 'ارتفاع الأسعار يقلق الأسر.'] },
    ],
    pitfall: 'لا تضف رأيك الشخصي في synthèse امتحان DALF، فالمطلوب الحياد.',
  },
  'c1-05': {
    can: ['أكتب نصاً أكاديمياً بمعايير التوثيق.', 'أفاوض في سياق مهني.', 'أستعمل صيغ الاقتراح والتنازل والشرط.'],
    steps: [
      { t: 'بنية النص الأكاديمي', d: 'الإشكالية ← حالة المعرفة ← المنهجية ← النتائج ← المراجع.', ex: ['Cette étude vise à montrer que…', 'تهدف هذه الدراسة إلى بيان أن…'] },
      { t: 'التوثيق', d: 'Selon Dupont (2020)… / Comme le souligne… والاقتباس بين علامتي التنصيص الفرنسيتين.', ex: ['Comme le souligne Dupont (2020), « la langue est un territoire ».', 'كما يؤكد دوبون (2020)، «اللغة إقليم».'] },
      { t: 'التفاوض', d: 'اقترح (Nous pourrions envisager…)، وتنازل (Nous sommes prêts à…)، واشترط (à condition que + subjonctif).', ex: ['Nous sommes prêts à baisser le prix, à condition que vous commandiez davantage.', 'نحن مستعدون لخفض السعر بشرط أن تطلبوا كمية أكبر.'] },
    ],
    pitfall: 'à condition que يتبعه subjonctif: à condition que vous acceptiez.',
  },
};
