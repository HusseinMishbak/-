// مهام إنتاج (إعادة صياغة وتلخيص) لدروس B2 وC1.
// لا تُصحَّح آلياً: يكتب المتعلم إجابته ثم يقارنها بالنموذج.
export type ProductionTask = { kind: 'reformulation' | 'résumé'; prompt: string; source: string; model: string };

export const PRODUCTION_TASKS: Record<string, ProductionTask[]> = {
  'b2-01': [
    { kind: 'reformulation', prompt: 'أعد صياغة الجملة مستعملاً bien que.', source: 'La mesure est impopulaire, mais elle est nécessaire.', model: 'Bien que la mesure soit impopulaire, elle est nécessaire.' },
    { kind: 'reformulation', prompt: 'أعد صياغة الجملة مستعملاً malgré.', source: 'Il pleuvait, pourtant le match a eu lieu.', model: 'Malgré la pluie, le match a eu lieu.' },
  ],
  'b2-02': [
    { kind: 'résumé', prompt: 'لخّص الفقرة في جملة واحدة (20 كلمة على الأكثر).', source: 'Selon un rapport récent, la part des jeunes qui lisent la presse papier est passée de 40 % à 15 % en dix ans. Les auteurs expliquent ce recul par l’essor des réseaux sociaux, mais ils soulignent que l’intérêt pour l’information reste fort.', model: 'Les jeunes lisent beaucoup moins la presse papier, surtout à cause des réseaux sociaux, mais restent intéressés par l’information.' },
  ],
  'b2-03': [
    { kind: 'reformulation', prompt: 'أعد صياغة الجملة بالشرط في الماضي (si + plus-que-parfait).', source: 'Je n’ai pas su la date, donc je ne suis pas venu.', model: 'Si j’avais su la date, je serais venu.' },
  ],
  'b2-04': [
    { kind: 'reformulation', prompt: 'أعد صياغة الطلب بأسلوب رسمي مهذب.', source: 'Envoyez-moi le document vite.', model: 'Je vous serais reconnaissant(e) de bien vouloir m’envoyer le document dans les meilleurs délais.' },
  ],
  'b2-05': [
    { kind: 'reformulation', prompt: 'أعد صياغة الجملة لتطلب توضيحاً بأدب.', source: 'Je ne comprends pas ce que vous dites.', model: 'Pourriez-vous préciser ce que vous entendez par là ?' },
  ],
  'c1-01': [
    { kind: 'reformulation', prompt: 'أعد صياغة الجملة في سجلّ رسمي.', source: 'Y a plein de gens qui bossent le dimanche.', model: 'De nombreuses personnes travaillent le dimanche.' },
  ],
  'c1-02': [
    { kind: 'résumé', prompt: 'لخّص المقطع في جملتين على الأكثر.', source: 'Le conférencier rappelle d’abord que le télétravail s’est généralisé depuis 2020. Il en souligne ensuite les avantages : moins de transports et plus d’autonomie. Enfin, il en vient aux limites : isolement, frontière floue entre vie privée et travail.', model: 'Le télétravail s’est généralisé depuis 2020. Il offre autonomie et gain de temps, mais il peut isoler et brouiller la frontière avec la vie privée.' },
  ],
  'c1-03': [
    { kind: 'reformulation', prompt: 'حوّل الجملة إلى صيغة إبراز (C’est… qui / que).', source: 'Le manque de temps me dérange.', model: 'C’est le manque de temps qui me dérange.' },
  ],
  'c1-04': [
    { kind: 'résumé', prompt: 'اكتب جملة تركيب محايدة تجمع الوثيقتين دون رأيك.', source: 'Document 1 : Le vélo en ville réduit la pollution. Document 2 : Le manque de pistes cyclables freine son usage.', model: 'Si le vélo contribue à réduire la pollution urbaine, son développement reste limité par l’insuffisance des pistes cyclables.' },
  ],
  'c1-05': [
    { kind: 'reformulation', prompt: 'خفّف الحكم بأسلوب أكاديمي حذر.', source: 'Cette étude prouve que les écrans nuisent au sommeil.', model: 'Cette étude suggère que les écrans pourraient nuire à la qualité du sommeil.' },
  ],
};
