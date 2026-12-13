import { SEASONAL_VOCABULARY } from './seasonalVocabulary';

export const SEASONAL_SENTENCES = [
  { season: 'spring', fr: 'Au printemps, le papillon vole près des fleurs.', ar: 'في الربيع، تطير الفراشة بالقرب من الأزهار.' },
  { season: 'spring', fr: 'Le poussin sort de son œuf.', ar: 'يخرج الصوص من بيضته.' },
  { season: 'spring', fr: 'La grenouille est près du nid.', ar: 'الضفدع بالقرب من العش.' },
  { season: 'spring', fr: 'La coccinelle se pose sur une tulipe.', ar: 'تحط الدعسوقة على زهرة توليب.' },
  { season: 'spring', fr: 'L’agneau court dans le pré.', ar: 'يركض الحمل الصغير في المرعى.' },
  { season: 'summer', fr: 'En été, le soleil brille.', ar: 'في الصيف، تشرق الشمس.' },
  { season: 'summer', fr: 'Je porte des lunettes de soleil.', ar: 'أرتدي نظارات شمسية.' },
  { season: 'summer', fr: 'Le hamac est sous le palmier.', ar: 'الأرجوحة الشبكية تحت النخلة.' },
  { season: 'summer', fr: 'Nous faisons un pique-nique sur la plage.', ar: 'نقوم بنزهة مع الطعام على الشاطئ.' },
  { season: 'summer', fr: 'Je mange une glace et je joue avec un ballon de plage.', ar: 'آكل المثلجات وألعب بكرة الشاطئ.' },
  { season: 'summer', fr: 'La bouée est dans la mer.', ar: 'عوامة السباحة في البحر.' },
  { season: 'autumn', fr: 'En automne, les feuilles mortes tombent.', ar: 'في الخريف، تتساقط الأوراق.' },
  { season: 'autumn', fr: 'L’écureuil mange une noix.', ar: 'يأكل السنجاب حبة جوز.' },
  { season: 'autumn', fr: 'Je ramasse les feuilles avec un râteau.', ar: 'أجمع الأوراق باستخدام مشط الأوراق.' },
  { season: 'autumn', fr: 'Le cerf-volant vole dans le ciel.', ar: 'تطير الطائرة الورقية في السماء.' },
  { season: 'autumn', fr: 'Je prends mon parapluie quand il pleut.', ar: 'آخذ مظلتي عندما تمطر.' },
  { season: 'autumn', fr: 'Le potiron est orange.', ar: 'اليقطين برتقالي اللون.' },
  { season: 'autumn', fr: 'Nous mangeons du raisin et du maïs.', ar: 'نأكل العنب والذرة.' },
  { season: 'winter', fr: 'En hiver, la neige couvre la montagne.', ar: 'في الشتاء، يغطي الثلج الجبل.' },
  { season: 'winter', fr: 'Les enfants font un bonhomme de neige.', ar: 'يصنع الأطفال رجل الثلج.' },
  { season: 'winter', fr: 'Je lance une boule de neige.', ar: 'أرمي كرة من الثلج.' },
  { season: 'winter', fr: 'Nous descendons la pente en luge.', ar: 'ننزل المنحدر بالزلاجة الثلجية.' },
  { season: 'winter', fr: 'Elle fait du ski avec ses amis.', ar: 'تمارس التزلج مع أصدقائها.' },
  { season: 'winter', fr: 'L’ours blanc vit dans les régions arctiques.', ar: 'يعيش الدب القطبي في المناطق القطبية الشمالية.' },
  { season: 'winter', fr: 'Il met ses patins à glace.', ar: 'يرتدي حذاء التزلج على الجليد.' },
  { season: 'winter', fr: 'Le télésiège monte jusqu’au sommet.', ar: 'يصعد المصعد الهوائي إلى القمة.' },
  { season: 'winter', fr: 'Il fait du snowboard sur la neige.', ar: 'يمارس التزلج بلوح الثلجي على الثلج.' },
  { season: 'winter', fr: 'Une stalactite de glace pend du toit.', ar: 'يتدلى هابط جليدي من السقف.' }
] as const;

const words = SEASONAL_VOCABULARY.flatMap(season => season.words);
const makeOptions = (index: number, field: 'fr' | 'ar') => {
  const correct = words[index][field];
  const distractors = [words[(index + 11) % words.length][field], words[(index + 23) % words.length][field]];
  const options = [correct, ...distractors];
  const shift = index % 3;
  return [...options.slice(shift), ...options.slice(0, shift)];
};
const correctIndex = (index: number) => (3 - (index % 3)) % 3;

export const SEASONAL_EXERCISES = {
  meaning: words.map((word, index) => ({
    prompt: word.fr,
    options: makeOptions(index, 'ar'),
    answerIndex: correctIndex(index),
    explanation: word.fr + ' تعني: ' + word.ar + '.'
  })),
  french: words.map((word, index) => ({
    prompt: word.ar,
    options: makeOptions(index, 'fr'),
    answerIndex: correctIndex(index),
    explanation: word.ar + ' بالفرنسية هي: ' + word.fr + '.'
  })),
  fill: [
    { prompt: 'Au printemps, le ______ vole près des fleurs.', options: ['papillon', 'parapluie', 'ski'], answerIndex: 0, explanation: 'Le papillon تعني الفراشة، وهي تطير قرب الأزهار في الربيع.' },
    { prompt: 'Le poussin sort de son ______.', options: ['hamac', 'œuf', 'nid'], answerIndex: 1, explanation: 'Le poussin sort de son œuf: يخرج الصوص من البيضة.' },
    { prompt: 'En été, le ______ brille.', options: ['soleil', 'hérisson', 'lièvre'], answerIndex: 0, explanation: 'Le soleil تعني الشمس.' },
    { prompt: 'Je porte des ______ de soleil.', options: ['feuilles', 'lunettes', 'bouées'], answerIndex: 1, explanation: 'Les lunettes de soleil تعني النظارات الشمسية.' },
    { prompt: 'Le hamac est sous le ______.', options: ['palmier', 'potiron', 'maïs'], answerIndex: 0, explanation: 'Le palmier تعني النخلة.' },
    { prompt: 'En automne, les feuilles ______ tombent.', options: ['blanches', 'mortes', 'longues'], answerIndex: 1, explanation: 'Les feuilles mortes تعني الأوراق المتساقطة أو الميتة.' },
    { prompt: 'L’______ mange une noix.', options: ['écureuil', 'agneau', 'ours'], answerIndex: 0, explanation: 'L’écureuil تعني السنجاب.' },
    { prompt: 'Je prends mon ______ quand il pleut.', options: ['ski', 'parapluie', 'ballon'], answerIndex: 1, explanation: 'Le parapluie هو المظلة.' },
    { prompt: 'En hiver, la ______ couvre la montagne.', options: ['glace', 'neige', 'glace solaire'], answerIndex: 1, explanation: 'La neige تعني الثلج.' },
    { prompt: 'Les enfants font un bonhomme de ______.', options: ['plage', 'neige', 'soleil'], answerIndex: 1, explanation: 'Le bonhomme de neige هو رجل الثلج.' },
    { prompt: 'Nous descendons la pente en ______.', options: ['luge', 'tulipe', 'hamac'], answerIndex: 0, explanation: 'La luge هي الزلاجة الثلجية.' },
    { prompt: 'Elle fait du ______ sur la neige.', options: ['pique-nique', 'snowboard', 'maïs'], answerIndex: 1, explanation: 'Le snowboard هو لوح التزلج الثلجي.' }
  ],
  write: words.map(word => ({
    prompt: word.ar,
    answerText: word.fr,
    explanation: 'الإجابة: ' + word.fr + ' — ' + word.ar + '.'
  }))
} as const;
