import { Fragment, Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { auth, api } from '@appdeploy/client';
















function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const result = [...items];
  let state = seed >>> 0;
  for (let i = result.length - 1; i > 0; i -= 1) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const j = state % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
const GrammarHub = lazy(() => import('./GrammarHub'));
const FiveDayPlan = lazy(() => import('./FiveDayPlan'));
const PodcastHub = lazy(() => import('./ur/PodcastHub'));
const A12Course = lazy(() => import('./ur/A12Course'));
const A13Course = lazy(() => import('./ur/A13Course'));
const A2Course = lazy(() => import('./ur/A2Course'));
const B1Course = lazy(() => import('./ur/B1Course'));
const DelfOfficial = lazy(() => import('./ur/DelfOfficial'));
import LessonPlus, { findLessonPlus, LessonGoals } from './ur/LessonPlus';

const Placement = lazy(() => import('./ur/Placement'));
const Flashcards = lazy(() => import('./ur/Flashcards'));
const MemoryStudio = lazy(() => import('./ur/MemoryStudio'));
const LifeSimulation = lazy(() => import('./ur/LifeSimulation'));
const PronLab = lazy(() => import('./ur/PronLab'));
const ProgressDashboard = lazy(() => import('./ur/ProgressDashboard'));
import { WeekBars } from './ur/WeekBars';
const TeacherPanel = lazy(() => import('./ur/TeacherPanel'));
const HomeExtras = lazy(() => import('./ur/HomeExtras'));
const Games = lazy(() => import('./ur/Games'));
const MyPath = lazy(() => import('./ur/MyPath'));
const AiTeacher = lazy(() => import('./ur/AiTeacher'));
const ReviewQueue = lazy(() => import('./ur/ReviewQueue'));
import ExamTabs, { EXAM_SECTIONS } from './ur/ExamTabs';
import { arCount, LESSONS, QUESTIONS, AXES } from './ur/arNum';
import { Mixed } from './ur/ui';
// تسجيلات كتاب Entre Nous محمية بحقوق النشر: مخفية في النسخة العامة
const SHOW_TEXTBOOK_AUDIO = false;
// وحدة Entre Nous المقابلة لكل درس A1 (a1-01 … a1-09)؛ لا تسجيلات لبقية المستويات
const enUnit = (id: string) => (/^a1-\d\d$/.test(id) ? Number(id.slice(-2)) : 0);
import MobileTabs from './ur/MobileTabs';
import SubTabs from './ur/SubTabs';
import JourneyMap from './ur/JourneyMap';
import { buildJourney, derivedLevel, setJourney, subOf, subOrder, SUBLEVELS, type JStep } from './ur/journey';
import HomeHeroV2 from './ur/HomeHeroV2';
import { themeIsV2 } from './ur/themeSwitch';
import SubLevelStrip from './ur/SubLevelStrip';
import Landing from './ur/Landing';
import { initCloud, recordLesson, setLevel, syncStatus, useTracker, weekMinutes } from './ur/tracker';
import { normalizeFr } from './ur/speech';
import { getVoicePref, setVoicePref } from './ur/voiceGuard';
import { Target, Layers, Gamepad2, Compass, Bot, Mountain, Brain, MessageCircle } from 'lucide-react';

import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  CircleHelp,
  Clock3,
  GraduationCap,
  Headphones,
  Languages,
  LockKeyhole,
  Menu,
  Mic,
  Play,
  Pause,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  X,
} from 'lucide-react';


type DeferredContent = Record<string, any>;

function sectionContentKeys(section: string, examMode: boolean): string[] {
  const keys: Record<string, string[]> = {
    vocabulary: ['VOCABULARY_LIBRARY'],
    fruits: ['FRUITS'],
    travel: ['TRAVEL_WORDS', 'SHOPPING_WORDS'],
    shopping: ['TRAVEL_WORDS', 'SHOPPING_WORDS'],
    questions: ['QUESTION_CATEGORIES', 'QUESTION_PHRASES', 'QUESTION_QUIZ'],
    pronouns: ['PRONOUN_GROUPS', 'PRONOUN_QUIZ'],
    'cest-il-est': ['CEST_IL_EST_RULES', 'CEST_IL_EST_COMPARISONS', 'CEST_IL_EST_TONIC_PRONOUNS', 'CEST_IL_EST_QUIZ'],
    places: ['PLACE_PREPOSITIONS', 'PLACE_CONTRACTED_ARTICLES', 'PLACE_USAGE_NOTES', 'PLACE_TEXTBOOK_EXERCISE', 'PLACE_QUIZ'],
    partitives: ['PARTITIVE_FORMS', 'PARTITIVE_RULES', 'PARTITIVE_QUIZ'],
    verbs: ['VERB_INTRO', 'VERB_TABLES', 'VERB_RULES', 'VERB_QUIZ'],
    seasonal: ['SEASONAL_QUIZ', 'SEASONAL_VOCABULARY', 'SEASONAL_EXERCISES', 'SEASONAL_SENTENCES'],
    'a11-exams': ['A1_EXAM_MODELS'],
    lesson: [
      'GENDER_NOUNS',
      'GENDER_PROFESSIONS',
      'GENDER_PLURAL_GROUPS',
      'GENDER_ADJECTIVE_EXAMPLES',
      'GENDER_NUMBER_QUIZ',
      'PODCAST',
      ...(examMode ? ['A1_EXAM_MODELS'] : []),
    ],
  };
  return keys[section] || [];
}

async function loadSectionContent(section: string, examMode: boolean): Promise<DeferredContent> {
  switch (section) {
    case 'vocabulary': {
      const module = await import('./vocabularyLibrary');
      return { VOCABULARY_LIBRARY: module.VOCABULARY_LIBRARY };
    }
    case 'fruits': {
      const module = await import('./fruitVocabulary');
      return { FRUITS: module.FRUITS };
    }
    case 'travel':
    case 'shopping': {
      const module = await import('./practicalVocabulary');
      return { TRAVEL_WORDS: module.TRAVEL_WORDS, SHOPPING_WORDS: module.SHOPPING_WORDS };
    }
    case 'questions': {
      const module = await import('./questionPhrases');
      return {
        QUESTION_CATEGORIES: module.QUESTION_CATEGORIES,
        QUESTION_PHRASES: module.QUESTION_PHRASES,
        QUESTION_QUIZ: module.QUESTION_QUIZ,
      };
    }
    case 'pronouns': {
      const module = await import('./pronounLesson');
      return { PRONOUN_GROUPS: module.PRONOUN_GROUPS, PRONOUN_QUIZ: module.PRONOUN_QUIZ };
    }
    case 'cest-il-est': {
      const module = await import('./cestIlEstLesson');
      return {
        CEST_IL_EST_RULES: module.CEST_IL_EST_RULES,
        CEST_IL_EST_COMPARISONS: module.CEST_IL_EST_COMPARISONS,
        CEST_IL_EST_TONIC_PRONOUNS: module.CEST_IL_EST_TONIC_PRONOUNS,
        CEST_IL_EST_QUIZ: module.CEST_IL_EST_QUIZ,
      };
    }
    case 'places': {
      const module = await import('./placePrepositions');
      return {
        PLACE_PREPOSITIONS: module.PLACE_PREPOSITIONS,
        PLACE_CONTRACTED_ARTICLES: module.PLACE_CONTRACTED_ARTICLES,
        PLACE_USAGE_NOTES: module.PLACE_USAGE_NOTES,
        PLACE_TEXTBOOK_EXERCISE: module.PLACE_TEXTBOOK_EXERCISE,
        PLACE_QUIZ: module.PLACE_QUIZ,
      };
    }
    case 'partitives': {
      const module = await import('./partitiveLesson');
      return {
        PARTITIVE_FORMS: module.PARTITIVE_FORMS,
        PARTITIVE_RULES: module.PARTITIVE_RULES,
        PARTITIVE_QUIZ: module.PARTITIVE_QUIZ,
      };
    }
    case 'verbs': {
      const module = await import('./verbLesson');
      return {
        VERB_INTRO: module.VERB_INTRO,
        VERB_TABLES: module.VERB_TABLES,
        VERB_RULES: module.VERB_RULES,
        VERB_QUIZ: module.VERB_QUIZ,
      };
    }
    case 'seasonal': {
      const [vocabulary, practice] = await Promise.all([
        import('./seasonalVocabulary'),
        import('./seasonalPractice'),
      ]);
      return {
        SEASONAL_QUIZ: vocabulary.SEASONAL_QUIZ,
        SEASONAL_VOCABULARY: vocabulary.SEASONAL_VOCABULARY,
        SEASONAL_EXERCISES: practice.SEASONAL_EXERCISES,
        SEASONAL_SENTENCES: practice.SEASONAL_SENTENCES,
      };
    }
    case 'a11-exams': {
      const module = await import('./a11Exams');
      return { A1_EXAM_MODELS: [...module.A11_EXAMS, ...module.A11_EXTRA_EXAMS] };
    }
    case 'lesson': {
      const [gender, podcast] = await Promise.all([
        import('./genderNumberLesson'),
        import('./ur/podcastData'),
      ]);
      const result: DeferredContent = {
        GENDER_NOUNS: gender.GENDER_NOUNS,
        GENDER_PROFESSIONS: gender.GENDER_PROFESSIONS,
        GENDER_PLURAL_GROUPS: gender.GENDER_PLURAL_GROUPS,
        GENDER_ADJECTIVE_EXAMPLES: gender.GENDER_ADJECTIVE_EXAMPLES,
        GENDER_NUMBER_QUIZ: gender.GENDER_NUMBER_QUIZ,
        PODCAST: podcast.PODCAST,
      };
      if (examMode) {
        const exams = await import('./a11Exams');
        result.A1_EXAM_MODELS = [...exams.A11_EXAMS, ...exams.A11_EXTRA_EXAMS];
      }
      return result;
    }
    default:
      return {};
  }
}

type Lang = 'ar' | 'en' | 'fr';
type Question = {
  q: string;
  options: string[];
  answer: number;
  explain: string;
};
const lessons = [
  {
    id: 'pre-a1-01',
    level: 'Pré-A1',
    title: 'كيف أستخدم المنصة وأبدأ الفرنسية؟',
    fr: 'Bienvenue et les consignes de classe',
    time: '15 دقيقة',
    words: [
      { fr: 'Bonjour', ar: 'مرحباً', en: 'Hello' },
      { fr: 'Écoutez', ar: 'استمعوا', en: 'Listen' },
      { fr: 'Répétez', ar: 'كرّروا', en: 'Repeat' },
      { fr: 'Lisez', ar: 'اقرؤوا', en: 'Read' },
      { fr: 'Écrivez', ar: 'اكتبوا', en: 'Write' }
    ],
    grammar: 'هذه الوحدة للتعرّف إلى تعليمات الصف والمنصة. استمع إلى الكلمة، ثم اقرأ معناها وكرّرها بصوت مسموع. لا تحتاج إلى معرفة قواعد مسبقة.',
    questions: [
      { q: 'ما معنى Écoutez؟', options: ['اكتبوا', 'استمعوا', 'إلى اللقاء'], answer: 1, explain: 'Écoutez تعني استمعوا.' },
      { q: 'أي كلمة تعني اقرأوا؟', options: ['Lisez', 'Répétez', 'Bonjour'], answer: 0, explain: 'Lisez هي صيغة الأمر للجمع من lire.' }
    ]
  },
  {
    id: 'pre-a1-02',
    level: 'Pré-A1',
    title: 'التحيات والتوديع',
    fr: 'Saluer et prendre congé',
    time: '20 دقيقة',
    words: [
      { fr: 'Bonjour', ar: 'مرحباً / صباح الخير', en: 'Hello / Good morning' },
      { fr: 'Bonsoir', ar: 'مساء الخير', en: 'Good evening' },
      { fr: 'Salut', ar: 'أهلاً (غير رسمي)', en: 'Hi (informal)' },
      { fr: 'Au revoir', ar: 'إلى اللقاء', en: 'Goodbye' },
      { fr: 'À bientôt', ar: 'أراك قريباً', en: 'See you soon' }
    ],
    grammar: 'Bonjour مناسبة للتحية العامة، وBonsoir للمساء. Salut غير رسمية وتستعمل بين الأصدقاء. Au revoir للتوديع.',
    questions: [
      { q: 'ما التحية المناسبة في المساء؟', options: ['Bonsoir', 'Au revoir', 'Merci'], answer: 0, explain: 'Bonsoir تعني مساء الخير.' },
      { q: 'ما معنى Au revoir؟', options: ['شكراً', 'إلى اللقاء', 'من فضلك'], answer: 1, explain: 'Au revoir تعني إلى اللقاء.' }
    ]
  },
  {
    id: 'pre-a1-03',
    level: 'Pré-A1',
    title: 'أسماء الحروف والأبجدية الفرنسية',
    fr: 'L’alphabet français',
    time: '25 دقيقة',
    words: [
      { fr: 'A, B, C, D, E', ar: 'بداية الأبجدية الفرنسية', en: 'First letters of the French alphabet' },
      { fr: 'F, G, H, I, J', ar: 'الحروف من F إلى J', en: 'Letters F to J' },
      { fr: 'K, L, M, N, O', ar: 'الحروف من K إلى O', en: 'Letters K to O' },
      { fr: 'P, Q, R, S, T', ar: 'الحروف من P إلى T', en: 'Letters P to T' },
      { fr: 'U, V, W, X, Y, Z', ar: 'الحروف من U إلى Z', en: 'Letters U to Z' }
    ],
    grammar: 'تتكون الأبجدية الفرنسية من 26 حرفاً. اسم الحرف يختلف عن صوته داخل الكلمة؛ نتعلم اسم الحرف أولاً ثم ندرس قواعد نطقه في الكلمات.',
    questions: [
      { q: 'كم حرفاً في الأبجدية الفرنسية؟', options: ['24', '26', '28'], answer: 1, explain: 'تتكون الأبجدية الفرنسية من 26 حرفاً.' },
      { q: 'هل اسم الحرف هو دائماً صوته داخل الكلمة؟', options: ['نعم دائماً', 'لا، يختلف حسب الكلمة والسياق', 'لا توجد أسماء للحروف'], answer: 1, explain: 'اسم الحرف وصوته داخل الكلمة ليسا شيئاً واحداً.' }
    ]
  },
  {
    id: 'pre-a1-04',
    level: 'Pré-A1',
    title: 'الحركات والأصوات الأولى',
    fr: 'Les voyelles et les premiers sons',
    time: '25 دقيقة',
    words: [
      { fr: 'A', ar: 'اسم الحرف: آ تقريباً', en: 'Letter name: A' },
      { fr: 'É', ar: 'صوت قريب من إيه مغلقة', en: 'Closed é sound' },
      { fr: 'I', ar: 'صوت إي', en: 'I sound' },
      { fr: 'O', ar: 'صوت أو', en: 'O sound' },
      { fr: 'U', ar: 'صوت فرنسي يحتاج تدوير الشفتين', en: 'French u sound' }
    ],
    grammar: 'تدرّب على سماع الأصوات وتقليدها، ولا تعتمد على الكتابة العربية وحدها لأنها تقريبية. ركّز على الفرق بين U وOU، فهما صوتان مختلفان.',
    questions: [
      { q: 'أي زوج يحتاج إلى تمييز صوتي خاص؟', options: ['U وOU', 'B وD فقط في كل الكلمات', 'لا يوجد اختلاف'], answer: 0, explain: 'U الفرنسي يختلف عن OU، والاستماع والتكرار يساعدان على التمييز.' },
      { q: 'هل الكتابة العربية تمثل النطق الفرنسي بدقة كاملة؟', options: ['نعم', 'لا، هي تقريبية فقط', 'تستبدل التسجيل دائماً'], answer: 1, explain: 'الأفضل الاستماع إلى نموذج فرنسي واضح.' }
    ]
  },
  {
    id: 'pre-a1-05',
    level: 'Pré-A1',
    title: 'الأرقام من صفر إلى عشرين',
    fr: 'Les nombres de zéro à vingt',
    time: '20 دقيقة',
    words: [
      { fr: 'zéro, un, deux, trois, quatre', ar: 'صفر، واحد، اثنان، ثلاثة، أربعة', en: 'zero to four' },
      { fr: 'cinq, six, sept, huit, neuf', ar: 'خمسة، ستة، سبعة، ثمانية، تسعة', en: 'five to nine' },
      { fr: 'dix, onze, douze, treize, quatorze', ar: 'عشرة إلى أربعة عشر', en: 'ten to fourteen' },
      { fr: 'quinze, seize, dix-sept, dix-huit, dix-neuf, vingt', ar: 'خمسة عشر إلى عشرين', en: 'fifteen to twenty' }
    ],
    grammar: 'احفظ الأرقام في مجموعات صغيرة، واستمع إليها بترتيب عشوائي أيضاً. استخدمها في العمر وأرقام الهاتف والأسعار.',
    questions: [
      { q: 'ما معنى douze؟', options: ['10', '12', '20'], answer: 1, explain: 'Douze تعني اثني عشر.' },
      { q: 'ما الرقم الذي يعني vingt؟', options: ['18', '19', '20'], answer: 2, explain: 'Vingt تعني عشرين.' }
    ]
  },
  {
    id: 'pre-a1-06',
    level: 'Pré-A1',
    title: 'الأرقام من 21 إلى 100',
    fr: 'Les nombres jusqu’à cent',
    time: '25 دقيقة',
    words: [
      { fr: 'vingt', ar: 'عشرون', en: 'twenty' },
      { fr: 'trente', ar: 'ثلاثون', en: 'thirty' },
      { fr: 'quarante', ar: 'أربعون', en: 'forty' },
      { fr: 'cinquante', ar: 'خمسون', en: 'fifty' },
      { fr: 'soixante', ar: 'ستون', en: 'sixty' },
      { fr: 'cent', ar: 'مئة', en: 'one hundred' }
    ],
    grammar: 'تدرّب على الأعداد في سياق حقيقي: السعر، العمر، رقم الحافلة، ورقم الهاتف. انتبه إلى صيغ مثل vingt et un وsoixante-dix.',
    questions: [
      { q: 'ما معنى trente؟', options: ['13', '30', '40'], answer: 1, explain: 'Trente تعني ثلاثين.' },
      { q: 'ما معنى cent؟', options: ['100', '60', '10'], answer: 0, explain: 'Cent تعني مئة.' }
    ]
  },
  {
    id: 'pre-a1-07',
    level: 'Pré-A1',
    title: 'التعريف بالاسم: أنا وأنت',
    fr: 'Dire son prénom',
    time: '20 دقيقة',
    words: [
      { fr: 'Je', ar: 'أنا', en: 'I' },
      { fr: 'Tu', ar: 'أنتَ / أنتِ بصورة غير رسمية', en: 'You, informal singular' },
      { fr: 'Je m’appelle…', ar: 'اسمي…', en: 'My name is…' },
      { fr: 'Comment tu t’appelles ?', ar: 'ما اسمك؟ (غير رسمي)', en: 'What is your name? (informal)' },
      { fr: 'Moi, c’est…', ar: 'أنا… / اسمي…', en: 'I am… / My name is…' }
    ],
    grammar: 'للتعريف بالنفس قل Je m’appelle… وللسؤال بطريقة غير رسمية: Comment tu t’appelles ? احفظ العبارة كاملة في البداية.',
    questions: [
      { q: 'كيف تقول «اسمي ليلى»؟', options: ['Je m’appelle Leïla.', 'Tu t’appelles Leïla ?', 'Au revoir Leïla.'], answer: 0, explain: 'Je m’appelle Leïla تعني اسمي ليلى.' },
      { q: 'ما معنى Je؟', options: ['أنت', 'أنا', 'هم'], answer: 1, explain: 'Je تعني أنا.' }
    ]
  },
  {
    id: 'pre-a1-08',
    level: 'Pré-A1',
    title: 'من فضلك وشكراً والاعتذار',
    fr: 'Les mots de politesse',
    time: '15 دقيقة',
    words: [
      { fr: 'Merci', ar: 'شكراً', en: 'Thank you' },
      { fr: 'S’il vous plaît', ar: 'من فضلك (رسمي أو جمع)', en: 'Please (formal/plural)' },
      { fr: 'S’il te plaît', ar: 'من فضلك (غير رسمي)', en: 'Please (informal)' },
      { fr: 'Pardon', ar: 'عذراً', en: 'Sorry / Excuse me' },
      { fr: 'Excusez-moi', ar: 'اعذرني / عفواً', en: 'Excuse me' }
    ],
    grammar: 'استخدم s’il vous plaît في المواقف الرسمية أو مع أكثر من شخص، وs’il te plaît مع شخص تخاطبه بشكل غير رسمي.',
    questions: [
      { q: 'ما العبارة الأنسب لطلب مهذب في مكتب رسمي؟', options: ['S’il vous plaît', 'Salut', 'À demain'], answer: 0, explain: 'S’il vous plaît مناسبة للطلب المهذب الرسمي.' },
      { q: 'ما معنى Merci؟', options: ['شكراً', 'عذراً', 'إلى اللقاء'], answer: 0, explain: 'Merci تعني شكراً.' }
    ]
  },
  {
    id: 'pre-a1-09',
    level: 'Pré-A1',
    title: 'الأشياء في الصف',
    fr: 'Les objets de la classe',
    time: '20 دقيقة',
    words: [
      { fr: 'un livre', ar: 'كتاب', en: 'a book' },
      { fr: 'un stylo', ar: 'قلم', en: 'a pen' },
      { fr: 'un cahier', ar: 'دفتر', en: 'a notebook' },
      { fr: 'une table', ar: 'طاولة', en: 'a table' },
      { fr: 'une chaise', ar: 'كرسي', en: 'a chair' },
      { fr: 'une porte', ar: 'باب', en: 'a door' }
    ],
    grammar: 'تعلّم الاسم مع أداة التنكير un أو une من البداية؛ فهذا يساعدك لاحقاً على تذكر جنس الاسم.',
    questions: [
      { q: 'أي كلمة تعني كتاباً؟', options: ['un livre', 'une porte', 'une chaise'], answer: 0, explain: 'Un livre تعني كتاباً.' },
      { q: 'ما معنى une chaise؟', options: ['كرسي', 'قلم', 'دفتر'], answer: 0, explain: 'Une chaise تعني كرسياً.' }
    ]
  },
  {
    id: 'pre-a1-10',
    level: 'Pré-A1',
    title: 'أيام الأسبوع والشهور',
    fr: 'Les jours et les mois',
    time: '20 دقيقة',
    words: [
      { fr: 'lundi, mardi, mercredi', ar: 'الاثنين، الثلاثاء، الأربعاء', en: 'Monday, Tuesday, Wednesday' },
      { fr: 'jeudi, vendredi', ar: 'الخميس، الجمعة', en: 'Thursday, Friday' },
      { fr: 'samedi, dimanche', ar: 'السبت، الأحد', en: 'Saturday, Sunday' },
      { fr: 'janvier, février, mars', ar: 'يناير، فبراير، مارس', en: 'January, February, March' },
      { fr: 'aujourd’hui / demain', ar: 'اليوم / غداً', en: 'today / tomorrow' }
    ],
    grammar: 'تدرّب على قول اليوم والتاريخ. أسماء أيام الأسبوع والشهور في الفرنسية لا تبدأ بحرف كبير عادةً إلا في بداية الجملة.',
    questions: [
      { q: 'ما معنى demain؟', options: ['أمس', 'غداً', 'اليوم'], answer: 1, explain: 'Demain تعني غداً.' },
      { q: 'أي كلمة تعني الأحد؟', options: ['dimanche', 'vendredi', 'mardi'], answer: 0, explain: 'Dimanche تعني الأحد.' }
    ]
  },
  {
    id: 'pre-a1-11',
    level: 'Pré-A1',
    title: 'الأسرة والأشخاص',
    fr: 'La famille et les personnes',
    time: '20 دقيقة',
    words: [
      { fr: 'la mère', ar: 'الأم', en: 'mother' },
      { fr: 'le père', ar: 'الأب', en: 'father' },
      { fr: 'la sœur', ar: 'الأخت', en: 'sister' },
      { fr: 'le frère', ar: 'الأخ', en: 'brother' },
      { fr: 'un enfant', ar: 'طفل', en: 'a child' },
      { fr: 'un ami / une amie', ar: 'صديق / صديقة', en: 'a friend' }
    ],
    grammar: 'احفظ أفراد الأسرة مع أداة التعريف. لاحظ أن ami للمذكر وamie للمؤنث، ويكون الفرق في الكتابة أوضح من الفرق في النطق.',
    questions: [
      { q: 'ما معنى le père؟', options: ['الأم', 'الأب', 'الأخت'], answer: 1, explain: 'Le père تعني الأب.' },
      { q: 'ما معنى la sœur؟', options: ['الأخت', 'الأخ', 'الطفل'], answer: 0, explain: 'La sœur تعني الأخت.' }
    ]
  },
  {
    id: 'pre-a1-12',
    level: 'Pré-A1',
    title: 'مراجعة وتمهيد للانتقال إلى A1',
    fr: 'Révision et préparation au niveau A1',
    time: '30 دقيقة',
    words: [
      { fr: 'Bonjour, je m’appelle…', ar: 'مرحباً، اسمي…', en: 'Hello, my name is…' },
      { fr: 'J’ai … ans.', ar: 'عمري … سنة.', en: 'I am … years old.' },
      { fr: 'Je parle arabe.', ar: 'أتحدث العربية.', en: 'I speak Arabic.' },
      { fr: 'Merci beaucoup.', ar: 'شكراً جزيلاً.', en: 'Thank you very much.' },
      { fr: 'Au revoir et à bientôt !', ar: 'إلى اللقاء، أراك قريباً!', en: 'Goodbye and see you soon!' }
    ],
    grammar: 'اجمع ما تعلمته: التحية، الاسم، الأرقام، الأسرة، وأدب الحديث. الهدف أن تستطيع تقديم نفسك في 4 إلى 5 جمل بسيطة قبل بدء دروس A1.',
    questions: [
      { q: 'اختر جملة صحيحة للتعريف بالنفس.', options: ['Je m’appelle Samir.', 'Au revoir Samir.', 'Merci Samir ans.'], answer: 0, explain: 'Je m’appelle Samir تعني اسمي سمير.' },
      { q: 'أي جملة تعني «عمري عشرون سنة»؟', options: ['Je suis vingt ans.', 'J’ai vingt ans.', 'Je vingt ans.'], answer: 1, explain: 'في الفرنسية نستخدم avoir للعمر: J’ai vingt ans.' },
      { q: 'ما الذي ينبغي فعله قبل الانتقال إلى A1؟', options: ['مراجعة التحيات والأرقام والتعريف بالنفس', 'تجاهل التدريبات', 'حفظ القواعد المتقدمة فقط'], answer: 0, explain: 'المراجعة تساعد على تثبيت الأساس قبل الانتقال.' }
    ]
  },
  {
    id: 'a1-00',
    level: 'A1',

    title: 'الحروف الفرنسية وطريقة نطقها',
    fr: 'L’alphabet français et la prononciation',
    time: '35 دقيقة',
    words: [
      { fr: 'A', ar: 'آ — ami (صديق)', en: 'ami = friend' },
      { fr: 'B', ar: 'بيه — bébé (طفل)', en: 'bébé = baby' },
      { fr: 'C', ar: 'سيه — café (قهوة)', en: 'café = coffee' },
      { fr: 'D', ar: 'ديه — dimanche (الأحد)', en: 'dimanche = Sunday' },
      { fr: 'E', ar: 'أُه — école (مدرسة)', en: 'école = school' },
      { fr: 'F', ar: 'إف — famille (أسرة)', en: 'famille = family' },
      { fr: 'G', ar: 'جيه — gare (محطة)', en: 'gare = station' },
      { fr: 'H', ar: 'آش — hôtel (فندق)', en: 'hôtel = hotel' },
      { fr: 'I', ar: 'إي — ici (هنا)', en: 'ici = here' },
      { fr: 'J', ar: 'جي — jour (يوم)', en: 'jour = day' },
      { fr: 'K', ar: 'كا — kilo (كيلوغرام)', en: 'kilo = kilo' },
      { fr: 'L', ar: 'إل — livre (كتاب)', en: 'livre = book' },
      { fr: 'M', ar: 'إم — maman (أم)', en: 'maman = mum' },
      { fr: 'N', ar: 'إن — nuit (ليل)', en: 'nuit = night' },
      { fr: 'O', ar: 'أو — orange (برتقال)', en: 'orange = orange' },
      { fr: 'P', ar: 'پيه — papa (أب)', en: 'papa = dad' },
      { fr: 'Q', ar: 'كيو — quatre (أربعة)', en: 'quatre = four' },
      { fr: 'R', ar: 'إغ/ر فرنسية — rue (شارع)', en: 'rue = street' },
      { fr: 'S', ar: 'إس — soleil (شمس)', en: 'soleil = sun' },
      { fr: 'T', ar: 'تيه — table (طاولة)', en: 'table = table' },
      { fr: 'U', ar: 'صوت بين إِي وأُو مع تدوير الشفتين — une (واحدة)', en: 'une = one (feminine)' },
      { fr: 'V', ar: 'ڤيه — ville (مدينة)', en: 'ville = city' },
      { fr: 'W', ar: 'دوبل ڤيه — wagon (عربة)', en: 'wagon = wagon' },
      { fr: 'X', ar: 'إكس — taxi (سيارة أجرة)', en: 'taxi = taxi' },
      { fr: 'Y', ar: 'إي غريك — yaourt (لبن)', en: 'yaourt = yoghurt' },
      { fr: 'Z', ar: 'زيد — zéro (صفر)', en: 'zéro = zero' },
    ],
    grammar: 'تتكون الأبجدية الفرنسية من 26 حرفاً. أسماء الحروف لا تساوي دائماً أصواتها داخل الكلمات. حروف العلة الأساسية هي A, E, I, O, U وY قد يعمل حرف علة. C تُنطق /k/ غالباً قبل a, o, u مثل café، وتُنطق /s/ قبل e, i, y مثل cinéma. G تُنطق مثل g في gare قبل a, o, u، ومثل ژ في girafe قبل e, i, y. H غالباً لا يُنطق، لكن قواعد الربط تختلف بين الكلمات. R صوت حلقي فرنسي؛ لا تقلق إذا كان صعباً في البداية. U الفرنسي ليس «و» العربية: قرّب الشفتين كما لو قلت «و» وحاول نطق «إي». E وEU وON وAN وIN قد تمثل أصواتاً مختلفة؛ سنتعلمها بالتدريج. الحروف المكتوبة في آخر كثير من الكلمات لا تُنطق، مثل s في vous وt في petit، لكن توجد استثناءات. أمثلة: Bonjour (بونجور تقريباً) = مرحباً؛ Merci (ميرسي) = شكراً؛ Je m’appelle Karim (ژُ مابيل كريم تقريباً) = اسمي كريم؛ J’habite à Nancy (ژابيت آ نانسي) = أسكن في نانسي. الكتابة العربية تقريبية فقط؛ استمع إلى زر النطق الفرنسي وكرّر بصوت عالٍ.',
    questions: [
      { q: 'كم عدد حروف الأبجدية الفرنسية؟', options: ['24', '26', '28'], answer: 1, explain: 'الأبجدية الفرنسية تتكون من 26 حرفاً.' },
      { q: 'كيف يُنطق C غالباً في كلمة café؟', options: ['س', 'ك', 'ش'], answer: 1, explain: 'قبل a يُنطق C غالباً /k/: café.' },
      { q: 'أي حرف فرنسي قد يكون صعباً لأنه ليس مثل «و» العربية؟', options: ['U', 'M', 'T'], answer: 0, explain: 'صوت U الفرنسي يحتاج تدوير الشفتين مع محاولة نطق «إي».' },
      { q: 'أي عبارة تعني «شكراً»؟', options: ['Bonjour', 'Merci', 'Bonsoir'], answer: 1, explain: 'Merci تعني شكراً.' }
    ],
  },
  {
    id: 'a1-01',
    level: 'A1',
    title: 'التعارف وتقديم النفس',
    fr: 'Se présenter',
    time: '20 دقيقة',
    words: [
      { fr: 'Bonjour', ar: 'مرحباً', en: 'Hello' },
      { fr: 'Je m’appelle…', ar: 'اسمي…', en: 'My name is…' },
      {
        fr: 'Comment allez-vous ?',
        ar: 'كيف حالك؟ (رسمي)',
        en: 'How are you? (formal)',
      },
      { fr: 'Enchanté(e)', ar: 'تشرفت بلقائك', en: 'Nice to meet you' },
      { fr: 'Merci', ar: 'شكراً', en: 'Thank you' },
    ],
    grammar:
      'الفعل s’appeler في المضارع: Je m’appelle, tu t’appelles, il/elle s’appelle.',
    questions: [
      {
        q: 'ما معنى Bonjour؟',
        options: ['إلى اللقاء', 'مرحباً', 'شكراً'],
        answer: 1,
        explain: 'Bonjour تعني مرحباً أو صباح الخير.',
      },
      {
        q: 'أكمل: Je ___ Karim.',
        options: ['s’appelle', 'm’appelle', 't’appelles'],
        answer: 1,
        explain: 'مع Je نستخدم m’appelle: Je m’appelle Karim.',
      },
      {
        q: 'ما معنى Merci؟',
        options: ['شكراً', 'عفواً', 'من فضلك'],
        answer: 0,
        explain: 'Merci تعني شكراً.',
      },
    ],
  },
  {
    id: 'a1-02',
    level: 'A1',
    title: 'الضمائر وأفعال المجموعة الأولى',
    fr: 'Pronoms et verbes en -er',
    time: '25 دقيقة',
    words: [
      { fr: 'je', ar: 'أنا', en: 'I' },
      { fr: 'tu', ar: 'أنتَ/أنتِ', en: 'you (singular)' },
      { fr: 'parler', ar: 'يتحدث', en: 'to speak' },
      { fr: 'habiter', ar: 'يسكن', en: 'to live' },
      { fr: 'étudier', ar: 'يدرس', en: 'to study' },
    ],
    grammar:
      'أفعال -er: je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent.',
    questions: [
      {
        q: 'اختر التصريف الصحيح: Nous ___ français.',
        options: ['parle', 'parlons', 'parlez'],
        answer: 1,
        explain: 'مع nous تكون النهاية -ons: nous parlons.',
      },
      {
        q: 'ما معنى habiter؟',
        options: ['يسكن', 'يأكل', 'يعمل'],
        answer: 0,
        explain: 'Habiter تعني يسكن أو يعيش في مكان.',
      },
      {
        q: 'أي ضمير يعني «نحن»؟',
        options: ['vous', 'ils', 'nous'],
        answer: 2,
        explain: 'Nous تعني نحن.',
      },
    ],
  },
  {
    id: 'a1-03',
    level: 'A1',
    title: 'أدوات التعريف والجنس والعدد',
    fr: 'Articles, genre et nombre',
    time: '25 دقيقة',
    words: [
      { fr: 'le livre', ar: 'الكتاب', en: 'the book' },
      { fr: 'la maison', ar: 'المنزل', en: 'the house' },
      { fr: 'les étudiants', ar: 'الطلاب', en: 'the students' },
      { fr: 'un ami', ar: 'صديق', en: 'a friend' },
      { fr: 'une amie', ar: 'صديقة', en: 'a female friend' },
    ],
    grammar:
      'أدوات التعريف: le للمذكر المفرد، la للمؤنث المفرد، l’ قبل حرف صوتي، les للجمع.',
    questions: [
      {
        q: 'اختر الأداة الصحيحة: ___ maison',
        options: ['le', 'la', 'les'],
        answer: 1,
        explain: 'Maison مؤنث مفرد، لذلك نقول la maison.',
      },
      {
        q: 'ما أداة الجمع المعرفة؟',
        options: ['les', 'la', 'un'],
        answer: 0,
        explain: 'Les تُستخدم مع الأسماء المعرفة في الجمع.',
      },
      {
        q: 'اختر الصحيح: ___ étudiant',
        options: ['la', 'l’', 'les'],
        answer: 1,
        explain: 'نستخدم l’ قبل الكلمة التي تبدأ بحرف صوتي: l’étudiant.',
      },
    ],
  },
  {
    id: 'a1-04',
    level: 'A1',
    title: 'الأسرة والأرقام والمعلومات الشخصية',
    fr: 'Famille et informations personnelles',
    time: '20 دقيقة',
    words: [
      { fr: 'la famille', ar: 'الأسرة', en: 'family' },
      { fr: 'le père', ar: 'الأب', en: 'father' },
      { fr: 'la mère', ar: 'الأم', en: 'mother' },
      {
        fr: 'J’ai trente ans',
        ar: 'عمري ثلاثون سنة',
        en: 'I am thirty years old',
      },
      { fr: 'l’adresse', ar: 'العنوان', en: 'address' },
    ],
    grammar:
      'للتعبير عن العمر نستخدم avoir: J’ai 30 ans. لا نستخدم être في هذا التعبير.',
    questions: [
      {
        q: 'كيف تقول «عمري عشرون سنة»؟',
        options: ['Je suis vingt ans', 'J’ai vingt ans', 'Je vingt ans'],
        answer: 1,
        explain: 'التعبير عن العمر بالفرنسية يستخدم avoir: J’ai vingt ans.',
      },
      {
        q: 'ما معنى la mère؟',
        options: ['الأخت', 'الأم', 'الابنة'],
        answer: 1,
        explain: 'La mère تعني الأم.',
      },
      {
        q: 'ما معنى l’adresse؟',
        options: ['العنوان', 'العمر', 'الاسم'],
        answer: 0,
        explain: 'L’adresse تعني العنوان.',
      },
    ],
  },
  {
    id: 'a1-05',
    level: 'A1',
    title: 'المدينة والأماكن والاتجاهات',
    fr: 'La ville et les lieux',
    time: '30 دقيقة',
    words: [
      { fr: 'la ville', ar: 'المدينة', en: 'the city' },
      { fr: 'la rue', ar: 'الشارع', en: 'the street' },
      { fr: 'la gare', ar: 'محطة القطار', en: 'the train station' },
      { fr: 'à gauche', ar: 'إلى اليسار', en: 'to the left' },
      { fr: 'à droite', ar: 'إلى اليمين', en: 'to the right' },
      { fr: 'tout droit', ar: 'إلى الأمام مباشرة', en: 'straight ahead' },
    ],
    grammar: 'للسؤال عن مكان نقول Où est… ? (أين…؟). لتحديد الموقع: à gauche (يساراً)، à droite (يميناً)، tout droit (مباشرة). مثال: La gare est à droite. = المحطة على اليمين.',
    questions: [
      { q: 'كيف تسأل «أين المحطة؟»', options: ['Qui est la gare ?', 'Où est la gare ?', 'Quand est la gare ?'], answer: 1, explain: 'Où est la gare ? تعني أين المحطة؟' },
      { q: 'ما معنى à gauche؟', options: ['إلى اليمين', 'إلى اليسار', 'إلى الأمام'], answer: 1, explain: 'À gauche تعني إلى اليسار.' },
      { q: 'أكمل: Continuez ___ droit.', options: ['tout', 'très', 'tous'], answer: 0, explain: 'التعبير الصحيح لإعطاء الاتجاه هو tout droit.' },
    ],
  },
  {
    id: 'a1-06',
    level: 'A1',
    title: 'الطعام والشراب والطلب في المقهى',
    fr: 'Les aliments et au café',
    time: '30 دقيقة',
    words: [
      { fr: 'le pain', ar: 'الخبز', en: 'bread' },
      { fr: 'l’eau', ar: 'الماء', en: 'water' },
      { fr: 'un café', ar: 'قهوة', en: 'a coffee' },
      { fr: 'je voudrais', ar: 'أودّ / أريد بأدب', en: 'I would like' },
      { fr: 'l’addition', ar: 'الفاتورة', en: 'the bill' },
      { fr: 's’il vous plaît', ar: 'من فضلك (رسمي)', en: 'please' },
    ],
    grammar: 'للطلب بأدب نستخدم Je voudrais… (أودّ…). مثال: Je voudrais un café, s’il vous plaît. = أودّ قهوة من فضلك. ويمكن السؤال عن السعر: C’est combien ? = كم السعر؟',
    questions: [
      { q: 'ما العبارة الأكثر تهذيباً لطلب قهوة؟', options: ['Donne café !', 'Je voudrais un café, s’il vous plaît.', 'Je suis café.'], answer: 1, explain: 'Je voudrais… مع s’il vous plaît صيغة مهذبة للطلب.' },
      { q: 'ما معنى l’addition؟', options: ['القائمة', 'الفاتورة', 'المطبخ'], answer: 1, explain: 'L’addition تعني الفاتورة في المطعم أو المقهى.' },
      { q: 'كيف تقول «الماء من فضلك»؟', options: ['De l’eau, s’il vous plaît.', 'Je m’appelle eau.', 'Où eau ?'], answer: 0, explain: 'De l’eau, s’il vous plaît تعني ماءً من فضلك.' },
    ],
  },
  {
    id: 'a1-07',
    level: 'A1',
    title: 'الوقت والأيام والمواعيد',
    fr: 'L’heure, les jours et les rendez-vous',
    time: '30 دقيقة',
    words: [
      { fr: 'aujourd’hui', ar: 'اليوم', en: 'today' },
      { fr: 'demain', ar: 'غداً', en: 'tomorrow' },
      { fr: 'lundi', ar: 'الاثنين', en: 'Monday' },
      { fr: 'à huit heures', ar: 'في الساعة الثامنة', en: 'at eight o’clock' },
      { fr: 'le matin', ar: 'في الصباح', en: 'in the morning' },
      { fr: 'un rendez-vous', ar: 'موعد', en: 'an appointment' },
    ],
    grammar: 'لذكر وقت الحدث نستخدم à مع الساعة: à huit heures (في الثامنة). السؤال عن الوقت: Quelle heure est-il ? والسؤال عن اليوم: Quel jour sommes-nous ?',
    questions: [
      { q: 'ما معنى demain؟', options: ['أمس', 'اليوم', 'غداً'], answer: 2, explain: 'Demain تعني غداً.' },
      { q: 'أكمل: Le rendez-vous est ___ neuf heures.', options: ['à', 'de', 'en'], answer: 0, explain: 'نستخدم à قبل الساعة المحددة: à neuf heures.' },
      { q: 'كيف تسأل «كم الساعة؟»', options: ['Quel âge as-tu ?', 'Quelle heure est-il ?', 'Où habites-tu ?'], answer: 1, explain: 'Quelle heure est-il ? تعني كم الساعة؟' },
    ],
  },
  {
    id: 'a1-08',
    level: 'A1',
    title: 'التسوق والملابس والأسعار',
    fr: 'Les achats, les vêtements et les prix',
    time: '30 دقيقة',
    words: [
      { fr: 'combien', ar: 'كم / بكم', en: 'how much / how many' },
      { fr: 'cher / chère', ar: 'غالٍ / غالية', en: 'expensive' },
      { fr: 'la taille', ar: 'المقاس', en: 'size' },
      { fr: 'un pantalon', ar: 'بنطال', en: 'trousers' },
      { fr: 'une chemise', ar: 'قميص', en: 'a shirt' },
      { fr: 'je prends', ar: 'سآخذ / أختار', en: 'I’ll take' },
    ],
    grammar: 'للسؤال عن السعر: Ça coûte combien ? أو C’est combien ? وللسؤال عن المقاس: Vous avez quelle taille ? مثال: Je prends cette chemise. = سأخذ هذا القميص.',
    questions: [
      { q: 'كيف تسأل عن السعر؟', options: ['Ça coûte combien ?', 'Comment tu t’appelles ?', 'Quel jour ?'], answer: 0, explain: 'Ça coûte combien ? تعني كم ثمنه؟' },
      { q: 'ما معنى la taille في سياق الملابس؟', options: ['اللون', 'المقاس', 'السعر'], answer: 1, explain: 'La taille تعني المقاس.' },
      { q: 'ما معنى cher؟', options: ['رخيص', 'واسع', 'غالٍ'], answer: 2, explain: 'Cher تعني غالٍ، و chère للمؤنث.' },
    ],
  },
  {
    id: 'a2-01',
    level: 'A2',
    title: 'الحياة اليومية والروتين',
    fr: 'La routine quotidienne',
    time: '30 دقيقة',
    words: [
      { fr: 'se réveiller', ar: 'يستيقظ', en: 'to wake up' },
      { fr: 'le matin', ar: 'الصباح', en: 'morning' },
      { fr: 'ensuite', ar: 'بعد ذلك', en: 'then' },
      { fr: 'souvent', ar: 'غالباً', en: 'often' },
      { fr: 'le travail', ar: 'العمل', en: 'work' },
    ],
    grammar: 'تُبنى الجملة اليومية غالباً حول فعل مصرف وظرف أو رابط زمني. مع الفعل الانعكاسي نضع الضمير الانعكاسي قبل الفعل: je me réveille، tu te lèves، il se prépare. ظروف التكرار مثل souvent وparfois وrarement تأتي عادة بعد الفعل المصرف: Je travaille souvent. لترتيب الروتين نستعمل d’abord، ensuite، puis، enfin. للتعبير عن الوقت: à sept heures، le matin، l’après-midi. انتبه إلى اختلاف الفعل الانعكاسي عن الفعل العادي: Je réveille mon fils (أوقظ ابني)، لكن Je me réveille (أستيقظ).',
    objective: 'وصف يومك من الاستيقاظ إلى النوم، وذكر العادات ومواعيد العمل أو الدراسة باستخدام الأفعال الانعكاسية وروابط الترتيب.',
    dialogue: 'Nadia : À quelle heure tu te réveilles ?\\nKarim : Je me réveille à six heures et demie. Ensuite, je prends mon petit-déjeuner.\\nNadia : Tu travailles le matin ?\\nKarim : Oui, je commence à huit heures. Je rentre souvent à dix-huit heures.',
    translation: 'نادية: في أي ساعة تستيقظ؟\\nكريم: أستيقظ في السادسة والنصف. بعد ذلك أتناول فطوري.\\nنادية: هل تعمل في الصباح؟\\nكريم: نعم، أبدأ الساعة الثامنة. أعود غالباً في السادسة مساءً.',
    pronunciation: 'انتبه إلى وصل الضمير بالفعل في je me réveille وtu te lèves. تدرب على نطق heure وdemi(e)، ولا تنطق الحروف النهائية المكتوبة دون سماع نموذج.',
    practice: ['اكتب برنامج يومك من الصباح إلى المساء مستخدماً d’abord وensuite وpuis وenfin.', 'كوّن خمس جمل بأفعال انعكاسية: se lever، se laver، s’habiller، se préparer، se coucher.', 'سجّل وصفاً صوتياً مدته دقيقة عن روتينك، ثم استمع وتحقق من ترتيب الكلمات.'],
    questions: [
      {
        q: 'ما معنى souvent؟',
        options: ['نادراً', 'غالباً', 'أمس'],
        answer: 1,
        explain: 'Souvent تعني غالباً أو كثيراً.',
      },
      {
        q: 'أكمل: Je ___ à sept heures.',
        options: ['me réveille', 'réveilles me', 'réveille me'],
        answer: 0,
        explain: 'الفعل الانعكاسي: je me réveille.',
      },
      {
        q: 'ما معنى ensuite؟',
        options: ['قبل', 'بعد ذلك', 'غداً'],
        answer: 1,
        explain: 'Ensuite تعني بعد ذلك.',
      },
    ],
  },
  {
    id: 'a1-09',
    level: 'A1',
    title: 'الضمائر الشخصية وفعل avoir وصفات الملكية',
    fr: 'Pronoms personnels, verbe avoir et adjectifs possessifs',
    time: '45 دقيقة',
    words: [
      { fr: 'Je / Tu / Il / Elle', ar: 'أنا / أنت / هو / هي', en: 'I / you / he / she' },
      { fr: 'Nous / Vous / Ils / Elles', ar: 'نحن / أنتم أو حضرتك / هم / هنّ', en: 'we / you / they' },
      { fr: 'J’ai un frère.', ar: 'لديّ أخ.', en: 'I have a brother.' },
      { fr: 'Mon père', ar: 'أبي', en: 'my father' },
      { fr: 'Ma mère', ar: 'أمي', en: 'my mother' },
      { fr: 'Mes enfants', ar: 'أطفالي', en: 'my children' },
      { fr: 'Ton frère / Ta sœur / Tes amis', ar: 'أخوك / أختك / أصدقاؤك', en: 'your brother / sister / friends' },
      { fr: 'Notre famille', ar: 'عائلتنا', en: 'our family' },
      { fr: 'Votre adresse', ar: 'عنوانكم / عنوان حضرتك', en: 'your address' },
      { fr: 'Leur maison / Leurs enfants', ar: 'منزلهم / أطفالهم', en: 'their house / children' },
      { fr: 'Je n’ai pas de frère.', ar: 'ليس لديّ أخ.', en: 'I do not have a brother.' },
      { fr: 'Est-ce que tu as une sœur ?', ar: 'هل لديك أخت؟', en: 'Do you have a sister?' },
    ],
    grammar: 'الضمائر الشخصية: Je (أنا)، Tu (أنت بصورة غير رسمية)، Il (هو)، Elle (هي)، Nous (نحن)، Vous (أنتم أو حضرتك باحترام)، Ils (هم لمجموعة ذكور أو مختلطة)، Elles (هنّ لمجموعة إناث). يأتي الضمير عادةً قبل الفعل: Je parle français. فعل avoir في المضارع: J’ai، tu as، il/elle a، nous avons، vous avez، ils/elles ont. نستخدمه للملكية وللعمر: J’ai un livre (لدي كتاب)، J’ai 30 ans (عمري 30 سنة). قبل حرف صوتي تصبح Je اختصاراً J’: J’ai، J’aime، J’habite. النفي: الضمير + ne/n’ + avoir + pas؛ مثال Je n’ai pas de frère. السؤال: Tu as un frère ? أو Est-ce que tu as un frère ? صفات الملكية تعتمد على جنس الاسم المملوك وعدده: Je → mon (مذكر)، ma (مؤنث)، mes (جمع)؛ Tu → ton, ta, tes؛ Il/Elle → son, sa, ses؛ Nous → notre, nos؛ Vous → votre, vos؛ Ils/Elles → leur, leurs. أمثلة: mon livre (كتابي)، ma mère (أمي)، mes parents (والداي)، ton père (أبوك)، ta sœur (أختك)، ses enfants (أطفاله/أطفالها)، notre maison (منزلنا)، votre adresse (عنوانكم)، leurs amis (أصدقاؤهم). Son/Sa/Ses تحدد جنس وعدد الاسم المملوك لا جنس المالك. مع الاسم المؤنث المفرد الذي يبدأ بحرف صوتي أو h صامت نستخدم غالباً mon/ton/son: mon amie، ton école، son histoire. الفرق المهم: Tu as un frère = لديك أخ (فعل)، Ton frère est étudiant = أخوك طالب (صفة ملكية)، Ta sœur est étudiante (اسم مؤنث)، Tes frères sont étudiants (جمع).',
    questions: [
      { q: 'J’ai un frère. C’est ___ frère.', options: ['mon', 'ma', 'mes'], answer: 0, explain: 'Frère اسم مذكر مفرد، لذلك نقول mon frère.' },
      { q: 'Tu as une sœur. C’est ___ sœur.', options: ['ton', 'ta', 'tes'], answer: 1, explain: 'Sœur اسم مؤنث مفرد، لذلك نقول ta sœur.' },
      { q: 'Il aime ___ mère.', options: ['son', 'sa', 'ses'], answer: 1, explain: 'Mère اسم مؤنث مفرد؛ نستخدم sa سواء كان المالك هو أو هي.' },
      { q: 'Nous avons des enfants. Ce sont ___ enfants.', options: ['notre', 'nos', 'notres'], answer: 1, explain: 'Enfants جمع، لذلك نستخدم nos. لا نضيف s إلى notre.' },
      { q: '___ as un livre.', options: ['Tu', 'Ton', 'Ta'], answer: 0, explain: 'Tu ضمير شخصي يأتي قبل الفعل as. أما ton/ta فتأتيان قبل الاسم.' },
      { q: 'Vous avez une maison. C’est ___ maison.', options: ['vos', 'votre', 'votres'], answer: 1, explain: 'Maison مفرد؛ نستخدم votre للمذكر والمؤنث المفرد.' },
      { q: 'Marie a ___ amie.', options: ['sa', 'son', 'ses'], answer: 1, explain: 'Amie مؤنث يبدأ بحرف صوتي؛ نستخدم son amie لتسهيل النطق.' },
      { q: 'Ils ont deux enfants. Ce sont ___ enfants.', options: ['leur', 'leurs', 'leur’s'], answer: 1, explain: 'Enfants جمع، لذلك نكتب leurs enfants.' },
    ],
  }, ];

const EXTENDED_LESSON_DATA = [
  // A2 — gérer les situations courantes avec davantage d'autonomie
  {id:'a2-02',level:'A2',title:'السفر والتنقل وحجز الإقامة',fr:'Voyager, se déplacer et réserver',time:'50 دقيقة',objective:'التخطيط لرحلة، السؤال عن المواعيد والأسعار، شراء تذكرة، وحجز غرفة.',grammar:'للسؤال عن وسيلة النقل: Comment aller à… ? وللاستفسار عن موعد: À quelle heure part le train ? نستخدم depuis للتعبير عن نقطة الانطلاق، jusqu’à للوجهة النهائية، وpendant للمدة. في الفندق: Je voudrais réserver une chambre pour deux nuits. لاحظ الفرق بين aller en train (بالقطار) وaller à pied (مشياً).',words:[['un billet','تذكرة','ticket'],['un aller-retour','ذهاب وإياب','round trip'],['un quai','رصيف المحطة','platform'],['une réservation','حجز','reservation'],['une chambre double','غرفة مزدوجة','double room'],['retardé','متأخر','delayed'],['le départ','المغادرة','departure']],questions:[['Comment demander un billet aller-retour ?',['Je voudrais un aller-retour.','Je suis en retard.','Je ferme la porte.'],0,'aller-retour تعني تذكرة ذهاب وإياب.'],['Le train part à 9 h. Où attend-on ?',['À la pharmacie','Sur le quai','Dans la cuisine'],1,'ننتظر القطار على رصيف المحطة: sur le quai.'],['ما معنى une réservation؟',['فاتورة','حجز','حقيبة'],1,'réservation تعني حجزاً، مثل حجز غرفة.'],['أكمل: Je voudrais réserver ___ chambre.',['un','une','des'],1,'chambre اسم مؤنث مفرد؛ نستخدم une.'],['À quelle heure part le train ? يسأل عن:',['سعر التذكرة','موعد المغادرة','رقم الغرفة'],1,'part من partir أي يغادر؛ السؤال عن وقت المغادرة.']],dialogue:'Voyageur : Bonjour, je voudrais un billet aller-retour pour Lyon.\nAgent : Pour aujourd’hui ?\nVoyageur : Oui, si possible vers dix heures.\nAgent : Le train part à 10 h 12, quai trois.\nVoyageur : Merci. J’ai aussi une réservation à l’hôtel.',translation:'المسافر: مرحباً، أريد تذكرة ذهاب وإياب إلى ليون.\nالموظف: لليوم؟\nالمسافر: نعم، إن أمكن قرابة العاشرة.\nالموظف: القطار يغادر الساعة 10:12 من الرصيف الثالث.\nالمسافر: شكراً. لدي أيضاً حجز في الفندق.',pronunciation:'انتبه إلى نطق billet وvoyageur وaujourd’hui. في الأعداد والوقت اقرأ الساعة كاملة ثم أعدها دون تقطيع.',practice:['ابحث في جدول قطارات افتراضي عن وقت المغادرة والوصول.','مثّل حواراً لشراء تذكرة ذهاب وإياب.','اكتب رسالة قصيرة إلى فندق تطلب فيها غرفة لليلتين وتستفسر عن الإفطار.']},
  {id:'a2-03',level:'A2',title:'الصحة والجسم وحجز موعد طبي',fr:'La santé et prendre rendez-vous',time:'50 دقيقة',objective:'وصف أعراض بسيطة، تحديد موعد طبي، وفهم تعليمات صيدلية أو عيادة.',grammar:'للتعبير عن الألم نقول J’ai mal à la tête / au dos / aux dents. يتغير حرف الجر بحسب أداة الاسم: à + le = au، وà + les = aux. لوصف الحالة: Je suis fatigué(e), j’ai de la fièvre. للسؤال عن المدة: Depuis quand ? وللنصيحة نستعمل il faut + infinitif: Il faut vous reposer. هذه عبارات لغوية تعليمية وليست بديلاً عن استشارة طبية.',words:[['un rendez-vous','موعد','appointment'],['un médecin','طبيب','doctor'],['une ordonnance','وصفة طبية','prescription'],['la fièvre','حمّى','fever'],['la douleur','ألم','pain'],['se reposer','يستريح','to rest'],['la pharmacie','صيدلية','pharmacy']],questions:[['كيف تقول «أشعر بألم في رأسي»؟',['J’ai mal à la tête.','Je vais à la gare.','J’ai faim.'],0,'التركيب هو avoir mal à + جزء الجسم.'],['Il faut vous reposer تعني:',['يجب أن تستريح','يجب أن تسافر','يجب أن تدفع'],0,'il faut + مصدر للتعبير عن ضرورة أو نصيحة.'],['ما معنى ordonnance؟',['موعد','وصفة طبية','تذكرة'],1,'ordonnance هي الوصفة الطبية.'],['à + le تصبح:',['àla','au','aux'],1,'في الفرنسية يحدث اندماج à + le = au.'],['Depuis quand avez-vous mal ? يسأل عن:',['مكان الألم','وقت بداية الألم','اسم الطبيب'],1,'Depuis quand تعني منذ متى.']],dialogue:'Patient : Bonjour, je voudrais prendre un rendez-vous.\nSecrétaire : Quel est le problème ?\nPatient : J’ai mal à la gorge depuis hier et j’ai un peu de fièvre.\nSecrétaire : Le médecin peut vous recevoir à quinze heures.\nPatient : Très bien, merci.',translation:'المريض: مرحباً، أود حجز موعد.\nالسكرتيرة: ما المشكلة؟\nالمريض: أعاني من ألم في الحلق منذ أمس ولدي حمّى خفيفة.\nالسكرتيرة: يستطيع الطبيب استقبالك الساعة الثالثة.\nالمريض: جيد جداً، شكراً.',pronunciation:'تدرّب على الفرق بين gorge وfièvre وmédecin. لا تنطق الحروف النهائية في rendez-vous نطقاً منفصلاً.',practice:['اكتب خمس جمل تصف أعراضاً افتراضية باستخدام J’ai mal…','مثّل مكالمة لحجز موعد طبي.','حوّل نص الحوار إلى رسالة قصيرة تطلب فيها موعداً.']},
  {id:'a2-04',level:'A2',title:'التحدث عن الماضي والتجارب',fr:'Raconter au passé composé',time:'55 دقيقة',objective:'رواية حدث انتهى، الحديث عن عطلة أو تجربة، وترتيب الأحداث زمنياً.',grammar:'يتكوّن passé composé غالباً من avoir أو être في المضارع + participe passé. أمثلة: J’ai visité Paris. Nous avons mangé au restaurant. مع مجموعة من أفعال الحركة وبعض الأفعال الانعكاسية نستخدم être: Elle est arrivée. عند استعمال être يتفق اسم المفعول غالباً مع الفاعل: Elles sont parties. كلمات الترتيب: d’abord، ensuite، puis، enfin. لا تخلط بين الحاضر والماضي عند سرد الأحداث.',words:[['hier','أمس','yesterday'],['la semaine dernière','الأسبوع الماضي','last week'],['j’ai visité','زرتُ','I visited'],['nous sommes allés','ذهبنا','we went'],['ensuite','بعد ذلك','then'],['une expérience','تجربة','experience'],['inoubliable','لا يُنسى','unforgettable']],questions:[['اختر الماضي الصحيح: Hier, je ___ un musée.',['visite','ai visité','vais visiter'],1,'حدث انتهى أمس؛ نستخدم passé composé: j’ai visité.'],['Elle ___ arrivée à huit heures.',['est','a','va'],0,'arriver من أفعال الحركة التي تستعمل être في passé composé.'],['ما معنى la semaine dernière؟',['الأسبوع القادم','الأسبوع الماضي','كل أسبوع'],1,'dernière تعني الماضي/الأخير بحسب السياق.'],['أي رابط يعني «أخيراً»؟',['d’abord','enfin','pendant'],1,'enfin تُستخدم لعرض الخطوة الأخيرة.'],['مع être، اسم المفعول مع Elles يكون غالباً:',['مؤنث جمع','مذكر مفرد دائماً','بلا اتفاق'],0,'Elles sont parties: نضيف -es للمؤنث الجمع.']],dialogue:'Nadia : Qu’est-ce que tu as fait le week-end dernier ?\nKarim : Samedi, j’ai visité un musée. Ensuite, nous avons déjeuné en ville.\nNadia : Et dimanche ?\nKarim : Nous sommes allés au parc avec des amis. C’était très agréable.',translation:'نادية: ماذا فعلت في عطلة نهاية الأسبوع الماضية؟\nكريم: يوم السبت زرت متحفاً. بعد ذلك تناولنا الغداء في المدينة.\nنادية: وماذا عن الأحد؟\nكريم: ذهبنا إلى الحديقة مع أصدقاء. كان ذلك ممتعاً جداً.',pronunciation:'في passé composé اربط الفعل المساعد باسم المفعول بسلاسة: j’ai visité، nous sommes allés. انتبه إلى أن بعض النهايات مكتوبة ولا تُسمع.',practice:['اكتب فقرة من 6 جمل عن عطلة سابقة مستخدماً passé composé.','ضع الأحداث في ترتيب: d’abord, ensuite, puis, enfin.','سجّل دقيقة واحدة تتحدث فيها عن تجربة حقيقية أو افتراضية.']},
  {id:'a2-05',level:'A2',title:'الخطط المستقبلية والمقارنة والضمائر',fr:'Projets, comparaisons et pronoms',time:'55 دقيقة',objective:'شرح خطط قريبة، المقارنة بين الأشياء، وتجنب تكرار الأسماء باستخدام الضمائر.',grammar:'المستقبل القريب يتكون من aller بالمضارع + infinitif: Je vais voyager. للمقارنة: plus… que (أكثر من)، moins… que (أقل من)، aussi… que (بقدر). أمثلة: Le train est plus rapide que le bus. ضمائر المفعول المباشر me, te, le, la, nous, vous, les تأتي قبل الفعل: Je le connais. لا تخلط بينها وبين ضمائر الفاعل.',words:[['bientôt','قريباً','soon'],['prévoir','يخطط / يتوقع','to plan'],['un projet','مشروع / خطة','project'],['plus rapide que','أسرع من','faster than'],['moins cher que','أرخص من','cheaper than'],['le choisir','يختاره','to choose it'],['la semaine prochaine','الأسبوع المقبل','next week']],questions:[['اختر المستقبل القريب: Demain, nous ___ partir.',['allons','avons','sommes'],0,'aller في المضارع + المصدر: nous allons partir.'],['Le train est ___ rapide que le bus.',['plus','très de','beaucoup que'],0,'للمقارنة الإيجابية نستعمل plus… que.'],['Je connais ce livre. Je ___ connais.',['la','le','les'],1,'livre مذكر مفرد؛ ضمير المفعول المباشر هو le.'],['ما معنى la semaine prochaine؟',['الأسبوع الماضي','الأسبوع المقبل','الأسبوع الحالي'],1,'prochaine تعني القادم/المقبل.'],['أي جملة تعني «سأزور عائلتي»؟',['Je vais rendre visite à ma famille.','J’ai rendu visite hier.','Je visite souvent.'],0,'vais + infinitif يعبّر عن المستقبل القريب.']],dialogue:'A : Quels sont tes projets pour les vacances ?\nB : Je vais visiter ma famille la semaine prochaine.\nA : Tu prends le train ?\nB : Oui, il est plus rapide que le bus et moins cher que l’avion.',translation:'أ: ما خططك للعطلة؟\nب: سأزور أسرتي الأسبوع المقبل.\nأ: هل ستأخذ القطار؟\nب: نعم، فهو أسرع من الحافلة وأرخص من الطائرة.',pronunciation:'اربط vais بالمصدر بعده دون توقف: je vais visiter. في المقارنة حافظ على سماع que حتى إن نُطقت بخفة.',practice:['اكتب ثلاث خطط للأسبوع القادم باستعمال aller + infinitif.','قارن بين القطار والحافلة والطائرة بثلاث جمل.','استبدل الاسم بضمير مفعول في خمس جمل.']},
  {id:'a2-06',level:'A2',title:'السكن والعمل والمراسلات اليومية',fr:'Logement, travail et messages pratiques',time:'55 دقيقة',objective:'وصف المسكن والعمل، فهم إعلان بسيط، وكتابة رسالة قصيرة لطلب معلومات أو الإبلاغ عن مشكلة.',grammar:'لوصف المكان نستخدم il y a (يوجد)، c’est (إنه/هذا)، se trouver (يقع). حروف المكان: au-dessus de، en dessous de، près de، loin de، entre. في الرسالة المهذبة: Je vous écris au sujet de… / Pourriez-vous m’indiquer…? وللسبب: parce que. فرّق بين parce que (لأن) وpour (من أجل).',words:[['un appartement','شقة','apartment'],['un loyer','إيجار','rent'],['une annonce','إعلان','advertisement'],['un propriétaire','مالك العقار','landlord'],['un emploi','وظيفة','job'],['un entretien','مقابلة','interview'],['une panne','عطل','breakdown']],questions:[['ما معنى le loyer؟',['الإيجار','الراتب','المقابلة'],0,'loyer هو المبلغ المدفوع لاستئجار مسكن.'],['Il y a une pharmacie près de chez moi تعني:',['توجد صيدلية قرب منزلي','أعمل في صيدلية','الصيدلية بعيدة'],0,'il y a تعني يوجد، près de تعني بالقرب من.'],['كيف تبدأ رسالة مهذبة لطلب معلومات؟',['Pourriez-vous m’indiquer… ?','Donne-moi ça !','Salut, dépêche-toi !'],0,'Pourriez-vous صيغة مهذبة لطلب المعلومة.'],['ما معنى un entretien d’embauche؟',['مقابلة عمل','إعلان سكن','عقد إيجار'],0,'entretien d’embauche تعني مقابلة توظيف.'],['parce que تعني:',['رغم أن','لأن','قبل أن'],1,'parce que تقدم سبباً.']],dialogue:'Locataire : Bonjour, je vous écris au sujet du chauffage. Il ne fonctionne plus depuis hier.\nPropriétaire : Merci de m’avoir prévenu. Je vais contacter un technicien.\nLocataire : Pourriez-vous me dire quand il viendra ?\nPropriétaire : Demain matin, si possible.',translation:'المستأجر: مرحباً، أكتب إليكم بخصوص التدفئة. إنها لا تعمل منذ أمس.\nالمالك: شكراً لإبلاغي. سأتصل بفني.\nالمستأجر: هل يمكنكم إخباري متى سيأتي؟\nالمالك: صباح الغد إن أمكن.',pronunciation:'تدرّب على نطق pourriez-vous وchauffage وfonctionne. في الرسائل اقرأ الجملة كاملة بنبرة مهذبة.',practice:['اكتب وصفاً لشقتك في 5 جمل.','اكتب رسالة إلى مالك المنزل عن عطل يحتاج إلى إصلاح.','حضّر إجابات قصيرة عن عملك أو دراستك ومواعيدك.']},

  // B1 — raconter, expliquer et défendre une opinion
  {id:'b1-01',level:'B1',title:'السرد والتجارب: الماضي المركب والناقص',fr:'Récits et expériences : passé composé et imparfait',time:'60 دقيقة',objective:'رواية تجربة متكاملة والتمييز بين الحدث المحدد والخلفية أو العادة الماضية.',grammar:'يُستخدم passé composé لحدث محدد ومكتمل: Hier, j’ai rencontré Paul. ويُستخدم imparfait لوصف الخلفية أو العادة أو حالة مستمرة: Il faisait froid et je marchais. قد يجتمعان: Je marchais quand le téléphone a sonné. كلمات مساعدة: pendant que، soudain، autrefois، chaque été. لا تعتمد على كلمة زمن واحدة؛ انظر إلى وظيفة الفعل في القصة.',words:[['autrefois','في الماضي / سابقاً','formerly'],['pendant que','بينما','while'],['soudain','فجأة','suddenly'],['un souvenir','ذكرى','memory'],['se produire','يحدث','to happen'],['à cette époque','في تلك الفترة','at that time'],['finalement','في النهاية','eventually']],questions:[['Il ___ quand le téléphone a sonné.',['dormait','a dormi','dormira'],0,'النوم كان خلفية مستمرة؛ imparfait: dormait.'],['Soudain, la porte ___.',['s’ouvrait toujours','s’est ouverte','s’ouvrira'],1,'حدث مفاجئ ومحدد؛ passé composé.'],['ما وظيفة imparfait غالباً في السرد؟',['وصف الخلفية والعادات','التعبير عن أمر مستقبلي فقط','تسمية الأشياء'],0,'imparfait يصف الحالة أو العادة في الماضي.'],['Pendant que تعني:',['بعد أن','بينما','رغم ذلك'],1,'pendant que تربط حدثين متزامنين.'],['اختر الجملة الصحيحة:',['Quand j’étais petit, je jouais souvent ici.','Quand j’ai petit, je joue ici.','Quand petit, je jouer ici.'],0,'العادة المتكررة في الماضي تستعمل imparfait.']],dialogue:'Mina : Tu te souviens de ton premier jour en France ?\nOmar : Oui ! Il pleuvait et je ne connaissais personne. Je cherchais l’adresse de mon logement quand une dame m’a aidé.\nMina : Quelle belle rencontre !\nOmar : Oui, je m’en souviens encore.',translation:'مينا: هل تتذكر يومك الأول في فرنسا؟\nعمر: نعم! كان المطر يهطل ولم أكن أعرف أحداً. كنت أبحث عن عنوان سكني عندما ساعدتني سيدة.\nمينا: يا لها من مقابلة جميلة!\nعمر: نعم، ما زلت أتذكرها.',pronunciation:'في السرد اقرأ imparfait بإيقاع مستمر، ثم أبرز الحدث المفاجئ في passé composé بنبرة أوضح.',practice:['اكتب قصة من 100 كلمة عن موقف غير متوقع.','ضع خطاً تحت أوصاف الخلفية ودائرة حول الأحداث المكتملة.','احكِ القصة شفهياً لمدة دقيقة ونصف.']},
  {id:'b1-02',level:'B1',title:'إبداء الرأي والحجة والاعتراض',fr:'Exprimer et défendre son opinion',time:'60 دقيقة',objective:'عرض موقف واضح، تقديم أسباب وأمثلة، الاعتراف برأي مخالف والرد عليه بأدب.',grammar:'لبناء حجة: À mon avis، je pense que، il me semble que. لتقديم سبب: parce que، puisque، en effet. لإضافة فكرة: de plus، par ailleurs. للمقابلة: cependant، pourtant، en revanche. للاعتراض المهذب: Je comprends votre point de vue, toutefois… رتّب الفقرة: موقف، سبب، مثال، خلاصة. بعد je pense que نستخدم غالباً indicatif، أما تعبيرات الشك أو الإرادة فقد تستدعي subjonctif في مستويات أعلى.',words:[['à mon avis','في رأيي','in my opinion'],['un argument','حجة','argument'],['cependant','ومع ذلك','however'],['en revanche','في المقابل','on the other hand'],['un avantage','ميزة','advantage'],['un inconvénient','عيب','disadvantage'],['convaincre','يقنع','to convince']],questions:[['أي رابط يقدم تعارضاً؟',['de plus','cependant','par exemple'],1,'cependant يقدم فكرة مخالفة أو تحفظاً.'],['ما الترتيب الأنسب لفقرة حجاجية؟',['رأي ثم سبب ثم مثال','أمثلة بلا فكرة','خاتمة ثم عنوان فقط'],0,'الفقرة الواضحة تبدأ بموقف وتدعمه بسبب ومثال.'],['en revanche تعني:',['بالإضافة إلى','في المقابل','لذلك'],1,'en revanche تستخدم للمقارنة أو المقابلة.'],['أي صيغة اعتراض مهذبة؟',['Vous avez tort !','Je comprends votre point de vue, toutefois…','Tais-toi !'],1,'العبارة تعترف برأي الآخر ثم تقدم تحفظاً.'],['un inconvénient هو:',['ميزة','عيب','اقتراح'],1,'inconvénient تعني جانباً سلبياً أو عيباً.']],dialogue:'A : À mon avis, les transports publics devraient être moins chers.\nB : Je comprends votre point de vue. Cependant, il faut aussi financer leur entretien.\nA : C’est vrai. En revanche, des tarifs réduits pourraient encourager davantage de personnes à les utiliser.\nB : Je suis d’accord sur ce point.',translation:'أ: في رأيي ينبغي أن تكون وسائل النقل العام أقل كلفة.\nب: أفهم وجهة نظرك. ومع ذلك، يجب أيضاً تمويل صيانتها.\nأ: هذا صحيح. في المقابل، قد تشجع التعرفة المخفضة مزيداً من الناس على استخدامها.\nب: أتفق معك في هذه النقطة.',pronunciation:'استخدم نبرة هادئة عند تقديم الرأي المخالف، واربط أدوات الخطاب بما يليها دون توقف طويل.',practice:['اكتب فقرة من 120 كلمة حول العمل عن بُعد مع ميزتين وعيب.','سجّل رأيك في موضوع اجتماعي مع سببين ومثال.','أعد صياغة اعتراض مباشر ليصبح مهذباً.']},
  {id:'b1-03',level:'B1',title:'الأخبار والإعلام والتحقق من المعلومات',fr:'Actualité, médias et vérification',time:'60 دقيقة',objective:'فهم الخبر، التمييز بين الواقعة والرأي، وتلخيص مضمون تقرير قصير.',grammar:'في تلخيص الخبر استخدم: selon le journaliste، d’après le reportage، l’article affirme que. للتعبير عن الاحتمال: il semble que، probablement، peut-être. للتمييز بين الخبر والرأي انتبه إلى الأفعال التقييمية مثل considérer، estimer، dénoncer. في نقل الكلام: Il explique que… وقد يتغير زمن الفعل بحسب سياق النقل. لا تكرر النص؛ أعد صياغة الفكرة بكلماتك.',words:[['un reportage','تقرير صحفي','report'],['une source','مصدر','source'],['une enquête','تحقيق','investigation'],['fiable','موثوق','reliable'],['une rumeur','إشاعة','rumour'],['témoigner','يدلي بشهادة','to testify'],['vérifier','يتحقق','to verify']],questions:[['ما معنى une source fiable؟',['مصدر موثوق','إشاعة مجهولة','عنوان صحفي'],0,'fiable تعني موثوقاً.'],['أي عبارة تقدم مصدر المعلومة؟',['Selon le journaliste…','Je voudrais…','À demain…'],0,'Selon le journaliste تعني وفقاً للصحفي.'],['ما معنى une rumeur؟',['تحقيق','إشاعة','مقابلة'],1,'rumeur تعني إشاعة أو خبراً غير مؤكد.'],['ما أفضل خطوة قبل مشاركة خبر؟',['مشاركته فوراً','التحقق من المصدر والتاريخ','تغيير العنوان'],1,'التحقق من المصدر والسياق والتاريخ يقلل نشر معلومات مضللة.'],['للتلخيص الجيد ينبغي:',['نسخ كل الجمل','إعادة صياغة الفكرة الأساسية','إضافة رأي غير موجود'],1,'التلخيص ينقل الفكرة الأساسية بكلمات موجزة.']],dialogue:'Journaliste : Une nouvelle enquête montre que les habitants utilisent davantage le vélo.\nTémoin : Je le constate aussi dans mon quartier.\nJournaliste : Les chercheurs précisent toutefois que les chiffres varient selon les villes.\nTémoin : Il faut donc vérifier les données avant de tirer une conclusion.',translation:'الصحفي: يُظهر تحقيق جديد أن السكان يستخدمون الدراجة أكثر.\nالشاهد: ألاحظ ذلك أيضاً في حيي.\nالصحفي: يوضح الباحثون مع ذلك أن الأرقام تختلف بحسب المدن.\nالشاهد: لذلك ينبغي التحقق من البيانات قبل استخلاص نتيجة.',pronunciation:'عند قراءة خبر، اجعل النبرة محايدة. ميّز بين عبارات نقل المصدر ورأي المتحدث.',practice:['اقرأ خبراً قصيراً وحدد المصدر والتاريخ والواقعة والرأي.','اكتب ملخصاً من 80 كلمة دون نسخ الجمل الأصلية.','اشرح شفهياً كيف تتحقق من خبر قبل مشاركته.']},
  {id:'b1-04',level:'B1',title:'العمل والدراسة والإجراءات الإدارية',fr:'Travail, études et démarches administratives',time:'60 دقيقة',objective:'التواصل في بيئة العمل أو الجامعة، فهم تعليمات إدارية، وكتابة طلب رسمي واضح.',grammar:'تستخدم صيغة الشرط المهذب conditionnel présent في الطلب: Je souhaiterais obtenir…، Pourriez-vous m’envoyer…? الرسالة الرسمية تتضمن objet، formule d’appel، سبب المراسلة، الطلب، formule de politesse. للتعبير عن الالتزام: devoir، être tenu de. لشرح الغرض: afin de + infinitif. حافظ على أسلوب مهذب ومباشر، وتجنب الاختصارات العامية.',words:[['une candidature','طلب ترشح','application'],['un CV','سيرة ذاتية','CV'],['un justificatif','وثيقة إثبات','proof document'],['un dossier','ملف','file'],['un délai','مهلة','deadline'],['un entretien','مقابلة','interview'],['veuillez trouver','يرجى الاطلاع على','please find attached']],questions:[['أي صيغة أكثر تهذيباً في البريد الرسمي؟',['Envoie-moi ça.','Pourriez-vous m’indiquer le délai ?','File-moi le document.'],1,'Pourriez-vous صيغة شرطية مهذبة.'],['ما معنى un justificatif؟',['وثيقة إثبات','موعد قطار','إعلان'],0,'justificatif وثيقة تدعم أو تثبت معلومة.'],['ما وظيفة objet في الرسالة؟',['عنوان الموضوع','التوقيع فقط','التحية'],0,'objet يوضح موضوع الرسالة.'],['afin de + infinitif تعني غالباً:',['من أجل أن','رغم أن','بعد أن'],0,'afin de يعبّر عن الغاية.'],['un délai هو:',['مهلة زمنية','سيرة ذاتية','راتب'],0,'délai تعني مدة أو مهلة محددة.']],dialogue:'Étudiante : Bonjour Madame, je souhaiterais connaître le délai de traitement de mon dossier.\nEmployée : Votre demande est complète. Vous recevrez une réponse sous deux semaines.\nÉtudiante : Pourriez-vous me confirmer cela par courriel ?\nEmployée : Bien sûr, veuillez vérifier votre boîte de réception.',translation:'الطالبة: مرحباً سيدتي، أود معرفة مدة معالجة ملفي.\nالموظفة: طلبك مكتمل. ستتلقين رداً خلال أسبوعين.\nالطالبة: هل يمكنكم تأكيد ذلك عبر البريد الإلكتروني؟\nالموظفة: بالتأكيد، يرجى تفقد صندوق الوارد.',pronunciation:'في البريد الرسمي اقرأ بوضوح وبسرعة معتدلة، وأبرز الصيغ المهذبة مثل souhaiterais وpourriez-vous.',practice:['اكتب رسالة رسمية من 120 كلمة تطلب فيها معلومات عن ملف إداري.','حضّر تعريفاً مهنياً بنفسك لمدة دقيقة.','استخرج من إعلان وظيفة الشروط والمهلة والوثائق المطلوبة.']},
  {id:'b1-05',level:'B1',title:'البيئة والمجتمع والمشاركة المدنية',fr:'Environnement, société et citoyenneté',time:'60 دقيقة',objective:'مناقشة قضية بيئية أو اجتماعية، شرح الأسباب والنتائج، واقتراح حلول قابلة للتطبيق.',grammar:'للسبب: à cause de (غالباً سبب سلبي)، grâce à (سبب إيجابي)، en raison de. للنتيجة: donc، par conséquent، c’est pourquoi. للاقتراح: il faudrait + infinitif، on pourrait + infinitif. للشرط الواقعي: si + présent، futur: Si nous réduisons les déchets, nous protégerons les ressources. ميّز بين الاقتراح والالتزام: il faudrait أقل إلزاماً من il faut.',words:[['les déchets','النفايات','waste'],['le gaspillage','الهدر','wastefulness'],['une ressource','مورد','resource'],['réduire','يقلل','to reduce'],['sensibiliser','يوعي','to raise awareness'],['un citoyen','مواطن','citizen'],['par conséquent','وبناءً على ذلك','therefore']],questions:[['grâce à تقدم عادةً:',['سبباً إيجابياً','سبباً سلبياً حصراً','سؤالاً'],0,'grâce à تقدم سبباً ذا أثر إيجابي.'],['ما معنى le gaspillage؟',['إعادة التدوير','الهدر','التوعية'],1,'gaspillage هو تبذير الموارد أو الطعام.'],['أي صيغة تقدم اقتراحاً؟',['Il faudrait créer une piste cyclable.','Il a créé hier.','Il crée toujours.'],0,'il faudrait + مصدر صيغة اقتراح مهذب.'],['Si nous réduisons les déchets, nous ___ les ressources.',['protégerons','avons protégé','protégeons hier'],0,'si + présent يتبعه futur في النتيجة المحتملة.'],['par conséquent تعني:',['مع ذلك','وبالتالي','على الرغم من'],1,'par conséquent أداة نتيجة.']],dialogue:'A : Notre quartier produit beaucoup de déchets.\nB : On pourrait installer davantage de points de tri.\nA : Oui, et il faudrait sensibiliser les habitants.\nB : Par conséquent, la mairie et les associations devraient travailler ensemble.',translation:'أ: ينتج حيّنا الكثير من النفايات.\nب: يمكننا تركيب مزيد من نقاط الفرز.\nأ: نعم، وينبغي توعية السكان.\nب: وبناءً على ذلك، ينبغي أن تعمل البلدية والجمعيات معاً.',pronunciation:'أبرز أدوات السبب والنتيجة في حديثك كي يفهم المستمع تسلسل الحجة.',practice:['اكتب اقتراحين لتقليل النفايات في الحي.','قدّم عرضاً شفهياً مدته دقيقتان عن مشكلة بيئية.','استخدم سبباً ونتيجة وشرطاً في فقرة واحدة.']},
  {id:'b1-06',level:'B1',title:'صيغة الاحتمال والرغبة (subjonctif)',fr:'Souhaits, nécessité et émotions : le subjonctif présent',time:'60 دقيقة',objective:'التعبير عن الضرورة والرغبة والمشاعر تجاه أفعال الآخرين باستخدام subjonctif présent في المواقف اليومية.',grammar:'يُبنى subjonctif présent غالباً من جذر ils في présent مع النهايات ‑e، ‑es، ‑e، ‑ions، ‑iez، ‑ent: ils parlent → que je parle، ils finissent → que je finisse. يأتي بعد que في تعبيرات الضرورة: il faut que، il est important que؛ والرغبة: je veux que، je souhaite que؛ والمشاعر: je suis content que، j’ai peur que. أفعال شاذة مهمة: être → que je sois، avoir → que j’aie، aller → que j’aille، faire → que je fasse، pouvoir → que je puisse، savoir → que je sache. إذا كان الفاعل نفسه في الجملتين نستخدم المصدر: Je veux partir (وليس Je veux que je parte).',words:[['il faut que','يجب أن','it is necessary that'],['souhaiter','يتمنى','to wish'],['avoir peur que','يخشى أن','to be afraid that'],['être ravi que','يسعده أن','to be delighted that'],['il est essentiel que','من الضروري أن','it is essential that'],['exiger','يشترط / يطالب','to demand'],['regretter','يأسف','to regret']],questions:[['Il faut que tu ___ ce formulaire avant vendredi.',['remplis','remplisses','rempliras'],1,'بعد il faut que نستخدم subjonctif: que tu remplisses.'],['Je suis content que vous ___ là.',['êtes','serez','soyez'],2,'التعبير عن شعور + que يستدعي subjonctif؛ être → que vous soyez.'],['Je veux ___ en France l’année prochaine.',['que j’étudie','étudier','que j’étudierai'],1,'الفاعل واحد في الجملتين، لذا نستخدم المصدر: Je veux étudier.'],['صيغة subjonctif للفعل faire مع je هي:',['que je fais','que je ferai','que je fasse'],2,'faire شاذ في subjonctif: que je fasse.'],['أي جملة صحيحة؟',['J’ai peur qu’il pleuve demain.','J’ai peur qu’il pleut demain.','J’ai peur qu’il pleuvra demain.'],0,'avoir peur que يتبعه subjonctif: qu’il pleuve.']],dialogue:'Léa : Il faut que nous finissions le projet avant lundi.\nKarim : Oui, mais je voudrais que chacun sache exactement ce qu’il doit faire.\nLéa : D’accord. Je suis ravie que tu prennes l’organisation en main.\nKarim : Alors il est important que tout le monde soit présent demain matin.',translation:'ليا: يجب أن ننهي المشروع قبل الإثنين.\nكريم: نعم، لكنني أريد أن يعرف كل واحد بالضبط ما عليه فعله.\nليا: حسناً. يسعدني أن تتولى التنظيم بنفسك.\nكريم: إذن من المهم أن يحضر الجميع صباح الغد.',pronunciation:'ميّز سماعياً بين que tu finis وque tu finisses: صوت ‑ss‑ يكشف subjonctif. وكذلك بين il sait وqu’il sache.',practice:['اكتب خمس نصائح لصديق يبدأ الدراسة في فرنسا تبدأ بـ Il faut que أو Il est important que.','عبّر عن ثلاثة مشاعر تجاه أخبار حديثة: Je suis content que… / Je regrette que…','حوّل جملاً بفاعلين مختلفين إلى جمل بفاعل واحد باستخدام المصدر.']},
  {id:'b1-07',level:'B1',title:'ربط الجمل بدقة: qui، que، où، dont والضميران y وen',fr:'Relier ses idées : pronoms relatifs et pronoms y / en',time:'60 دقيقة',objective:'بناء جمل مركبة واضحة بالضمائر الموصولة، وتجنّب التكرار باستخدام الضميرين y وen.',grammar:'qui يحل محل الفاعل: le livre qui est sur la table. que يحل محل المفعول المباشر: le livre que je lis. où للمكان أو الزمان: la ville où j’habite، le jour où je suis arrivé. dont يحل محل اسم مسبوق بـ de: le film dont je parle (parler de)، l’ami dont le frère est médecin. الضمير y يحل محل مكان أو شيء مسبوق بـ à: Je vais à Lyon → J’y vais؛ Je pense à mon examen → J’y pense. الضمير en يحل محل اسم مسبوق بـ de أو كمية: Je viens de Paris → J’en viens؛ J’ai trois livres → J’en ai trois. مع الأشخاص بعد penser à نقول Je pense à lui / à elle وليس y.',words:[['dont','الذي … منه / عنه','whose / of which'],['avoir besoin de','يحتاج إلى','to need'],['se souvenir de','يتذكر','to remember'],['tenir à','يتمسك بـ / يحرص على','to care about'],['un lieu','مكان','place'],['quant à','أما بالنسبة لـ','as for'],['s’occuper de','يهتم بـ / يتولى','to take care of']],questions:[['C’est le quartier ___ j’ai grandi.',['que','où','dont'],1,'où للمكان: le quartier où j’ai grandi.'],['Voici le document ___ tu as besoin.',['que','qui','dont'],2,'avoir besoin de → dont.'],['La femme ___ parle avec le directeur est ma collègue.',['qui','que','où'],0,'qui يحل محل الفاعل: هي التي تتكلم.'],['Tu vas à la bibliothèque ? — Oui, j’___ vais cet après-midi.',['en','y','le'],1,'à + مكان → y.'],['Tu as des frères ? — Oui, j’___ ai deux.',['y','les','en'],2,'مع الكمية نستخدم en: J’en ai deux.']],dialogue:'Sara : Tu connais le café dont Paul nous a parlé ?\nNabil : Oui, c’est celui qui se trouve près de la gare. J’y vais souvent.\nSara : Ils ont encore ces gâteaux que tout le monde adore ?\nNabil : Oui, et j’en achète toujours deux : un pour moi, un pour ma sœur !',translation:'سارة: هل تعرف المقهى الذي حدّثنا عنه بول؟\nنبيل: نعم، إنه الذي يقع قرب المحطة. أذهب إليه كثيراً.\nسارة: هل ما زالت لديهم تلك الحلويات التي يحبها الجميع؟\nنبيل: نعم، وأشتري منها دائماً اثنتين: واحدة لي وواحدة لأختي!',pronunciation:'انتبه للربط الصوتي: j’en ai تُنطق [ʒɑ̃.ne]، وon y va تُنطق [ɔ̃.ni.va].',practice:['صِف مدينتك في خمس جمل تستخدم فيها qui وque وoù وdont.','أجب عن عشرة أسئلة قصيرة باستخدام y أو en بدل تكرار الاسم.','اكتب فقرة عن شخص مهم في حياتك مستخدماً dont مرتين على الأقل.']},
  {id:'b1-08',level:'B1',title:'الشكوى وحل المشكلات: plus-que-parfait',fr:'Réclamer et résoudre un problème : le plus-que-parfait',time:'60 دقيقة',objective:'شرح مشكلة حدثت وترتيب الوقائع زمنياً، ثم تقديم شكوى مهذبة وطلب حل أو تعويض.',grammar:'يعبّر plus-que-parfait عن حدث وقع قبل حدث آخر في الماضي. يتكوّن من avoir أو être في imparfait + participe passé: J’avais commandé un téléphone, mais j’ai reçu un autre modèle. Quand je suis arrivé, le train était déjà parti. تنطبق قواعد اختيار être والتطابق كما في passé composé. في رسالة الشكوى: اذكر الوقائع بالترتيب، ثم المشكلة، ثم الطلب: Je vous serais reconnaissant(e) de bien vouloir me rembourser. عبارات مفيدة: malgré mes appels، à ce jour، je reste dans l’attente de votre réponse.',words:[['une réclamation','شكوى / مطالبة','complaint'],['un remboursement','استرداد المبلغ','refund'],['défectueux','معيب','faulty'],['une commande','طلبية','order'],['le service client','خدمة العملاء','customer service'],['un dédommagement','تعويض','compensation'],['à ce jour','حتى اليوم','to date']],questions:[['Quand je suis arrivé à la gare, le train ___ déjà ___.',['est / parti','était / parti','avait / parti'],1,'partir يأخذ être، والمغادرة سبقت وصولي: était parti.'],['J’___ un colis le 3 mai, mais je ne l’ai jamais reçu.',['avais commandé','commanderai','commande'],0,'الطلب سبق عدم الاستلام: plus-que-parfait.'],['ما معنى un remboursement؟',['تعويض معنوي','استرداد المبلغ','فاتورة جديدة'],1,'remboursement هو إرجاع المال المدفوع.'],['أي عبارة مناسبة لختام رسالة شكوى؟',['Je reste dans l’attente de votre réponse.','Salut, à plus !','C’est nul !'],0,'عبارة رسمية مهذبة تطلب الرد.'],['يتكوّن plus-que-parfait من:',['être/avoir في présent + participe passé','être/avoir في imparfait + participe passé','aller + infinitif'],1,'الفعل المساعد في imparfait ثم participe passé.']],dialogue:'Client : Bonjour, j’avais commandé un ordinateur il y a trois semaines, mais l’écran est arrivé cassé.\nConseillère : Je suis désolée. Aviez-vous signalé le problème au livreur ?\nClient : Non, je n’avais pas encore ouvert le carton quand il est reparti.\nConseillère : Je comprends. Nous allons vous envoyer un nouvel appareil ou vous rembourser, comme vous préférez.',translation:'العميل: مرحباً، كنت قد طلبت حاسوباً منذ ثلاثة أسابيع، لكن الشاشة وصلت مكسورة.\nالموظفة: آسفة. هل كنت قد أبلغت عامل التوصيل بالمشكلة؟\nالعميل: لا، لم أكن قد فتحت الصندوق بعد عندما غادر.\nالموظفة: أفهم. سنرسل لك جهازاً جديداً أو نعيد لك المبلغ، كما تفضّل.',pronunciation:'في الشكوى الشفهية حافظ على نبرة هادئة وحازمة. لاحظ الربط في il était [i.le.tɛ] وnous avions [nu.za.vjɔ̃].',practice:['اكتب رسالة شكوى من 130 كلمة عن طلبية وصلت متأخرة أو معيبة.','رتّب خمسة أحداث ماضية ثم اربطها بجمل تستخدم plus-que-parfait.','مثّل مكالمة مع خدمة العملاء لمدة دقيقتين.']},
  {id:'b1-09',level:'B1',title:'نقل الكلام: الخطاب غير المباشر وتوافق الأزمنة',fr:'Rapporter des paroles : le discours indirect',time:'60 دقيقة',objective:'نقل ما قاله شخص آخر أو سأله بدقة، في الحاضر وفي الماضي، مع تغيير الضمائر والأزمنة والظروف.',grammar:'في الخطاب غير المباشر نستخدم فعلاً مقدِّماً: dire que، expliquer que، demander si، vouloir savoir ce que. السؤال بنعم/لا يصبح si: «Tu viens ?» → Il demande si je viens. Qu’est-ce que يصبح ce que، وQu’est-ce qui يصبح ce qui. الأمر يصبح de + infinitif: «Attendez !» → Il nous dit d’attendre. إذا كان الفعل المقدِّم في الماضي تتغير الأزمنة: présent → imparfait، passé composé → plus-que-parfait، futur → conditionnel: «Je viendrai» → Il a dit qu’il viendrait. وتتغير الظروف: demain → le lendemain، hier → la veille، ici → là.',words:[['affirmer','يؤكد','to state'],['demander si','يسأل إن كان','to ask whether'],['répondre que','يجيب بأن','to answer that'],['le lendemain','في اليوم التالي','the next day'],['la veille','في اليوم السابق','the day before'],['préciser','يوضّح','to specify'],['ajouter','يضيف','to add']],questions:[['«Tu es libre ce soir ?» → Elle m’a demandé ___ libre ce soir-là.',['que j’étais','si j’étais','si je suis'],1,'سؤال نعم/لا يصبح si، والفعل المقدِّم ماضٍ: présent → imparfait.'],['«Je partirai demain.» → Il a dit qu’il ___ le lendemain.',['partira','partirait','part'],1,'futur يصبح conditionnel présent بعد فعل مقدِّم في الماضي.'],['«Fermez la porte !» → Le professeur nous demande ___ la porte.',['de fermer','que fermons','si fermer'],0,'الأمر يصبح de + infinitif.'],['«Qu’est-ce que tu fais ?» → Il veut savoir ___ je fais.',['qu’est-ce que','ce que','que'],1,'qu’est-ce que تصبح ce que في الخطاب غير المباشر.'],['كلمة hier في كلام منقول بفعل ماضٍ تصبح غالباً:',['le lendemain','la veille','aujourd’hui'],1,'hier → la veille.']],dialogue:'Inès : Qu’est-ce que le directeur t’a dit ce matin ?\nYanis : Il m’a dit que la réunion était reportée et qu’elle aurait lieu le lendemain.\nInès : Il a précisé l’heure ?\nYanis : Oui, il a ajouté qu’il fallait arriver à neuf heures et il m’a demandé si je pouvais préparer la présentation.',translation:'إيناس: ماذا قال لك المدير هذا الصباح؟\nيانيس: قال لي إن الاجتماع تأجّل وإنه سيُعقد في اليوم التالي.\nإيناس: هل حدّد الساعة؟\nيانيس: نعم، أضاف أنه يجب الحضور في التاسعة، وسألني إن كنت أستطيع تحضير العرض.',pronunciation:'في الخطاب غير المباشر تختفي نبرة السؤال الصاعدة: Il demande si je viens تُقرأ بنبرة خبرية هابطة.',practice:['انقل حواراً قصيراً من خمسة أسطر إلى خطاب غير مباشر في الماضي.','اكتب رسالة لصديق تنقل فيها تعليمات أستاذك أو مديرك.','استمع إلى خبر قصير ثم أعد روايته شفهياً بعبارات il a annoncé que… / il a précisé que…']},
  {id:'b1-10',level:'B1',title:'المشاريع والطموحات: المستقبل البسيط والـ gérondif',fr:'Projets et ambitions : futur simple et gérondif',time:'60 دقيقة',objective:'الحديث عن خطط مستقبلية وأهداف شخصية أو مهنية، وشرح الوسيلة أو التزامن باستخدام gérondif.',grammar:'futur proche (aller + infinitif) لخطة قريبة أو مؤكدة: Je vais m’inscrire demain. futur simple لمستقبل أبعد أو وعد أو توقع: Dans cinq ans, je travaillerai à l’étranger. يتكوّن futur simple من المصدر + ‑ai، ‑as، ‑a، ‑ons، ‑ez، ‑ont، مع جذور شاذة: être → ser‑، avoir → aur‑، aller → ir‑، faire → fer‑، pouvoir → pourr‑، venir → viendr‑. بعد quand وdès que للمستقبل نستخدم futur: Quand j’aurai mon diplôme, je chercherai un emploi. gérondif = en + جذر nous + ‑ant، ويعبّر عن الوسيلة أو التزامن: On apprend en pratiquant. Il écoute la radio en conduisant. شواذ: en étant، en ayant، en sachant.',words:[['un objectif','هدف','goal'],['une ambition','طموح','ambition'],['s’inscrire','يسجّل','to enrol'],['une formation','تدريب / دورة تكوينية','training'],['dès que','حالما','as soon as'],['réaliser un rêve','يحقق حلماً','to fulfil a dream'],['à long terme','على المدى البعيد','in the long term']],questions:[['Quand j’___ mon diplôme, je chercherai un emploi.',['ai','aurai','aurais'],1,'بعد quand للمستقبل نستخدم futur: quand j’aurai.'],['صيغة futur simple للفعل venir مع nous:',['nous venirons','nous viendrons','nous viendrions'],1,'جذر venir الشاذ: viendr‑ → nous viendrons.'],['On progresse ___ régulièrement.',['en pratiquant','en pratiquer','pratiquant en'],0,'gérondif = en + participe présent: en pratiquant.'],['أي جملة تعبّر عن خطة قريبة جداً؟',['Je vais appeler l’école ce soir.','J’appellerais l’école.','J’avais appelé l’école.'],0,'aller + infinitif لخطة قريبة.'],['صيغة gérondif للفعل savoir:',['en savant','en sachant','en savoir'],1,'savoir شاذ: en sachant.']],dialogue:'Conseillère : Quels sont vos objectifs pour les prochaines années ?\nAmira : D’abord, je vais suivre une formation en gestion. Ensuite, je travaillerai quelques années dans une entreprise.\nConseillère : Et à long terme ?\nAmira : Dès que j’aurai assez d’expérience, je créerai ma propre entreprise. J’apprends déjà beaucoup en faisant un stage.',translation:'المستشارة: ما أهدافك للسنوات القادمة؟\nأميرة: أولاً، سأتابع تدريباً في الإدارة. بعد ذلك، سأعمل بضع سنوات في شركة.\nالمستشارة: وعلى المدى البعيد؟\nأميرة: حالما تصبح لدي خبرة كافية، سأؤسس شركتي الخاصة. أنا أتعلم كثيراً من الآن من خلال تدريب عملي.',pronunciation:'ميّز بين je travaillerai بصوت [e] (futur) وje travaillerais بصوت [ɛ] (conditionnel). ولاحظ الصوت الأنفي في nous serons وils seront.',practice:['اكتب خطتك للسنوات الخمس القادمة في 120 كلمة مستخدماً futur simple وquand/dès que.','صف ثلاث طرق تتعلم بها الفرنسية باستخدام gérondif.','قدّم مشروعك المهني شفهياً كما في مقابلة توجيه لمدة دقيقتين.']},

  // B2 — argumentation, synthesis and exam-oriented communication
  {id:'b2-01',level:'B2',title:'بناء المقال الحجاجي والحجة المضادة',fr:'Construire un texte argumentatif',time:'70 دقيقة',objective:'كتابة مقال منظم يتضمن إشكالية وأطروحة وحججاً وأمثلة وحجة مضادة وخاتمة.',grammar:'ابدأ بمقدمة تقدم الموضوع والإشكالية، ثم أعلن موقفك. نظّم الفقرات بروابط دقيقة: tout d’abord، en outre، certes، néanmoins، dès lors، en définitive. اعرض الرأي المقابل بإنصاف: certains soutiennent que… ثم ناقشه: toutefois، cet argument doit être nuancé. تجنب تكرار parce que وmais. اربط كل حجة بمثال واقعي أو افتراضي واضح.',words:[['une problématique','إشكالية','problem statement'],['une thèse','أطروحة / موقف','thesis'],['un contre-argument','حجة مضادة','counterargument'],['nuancer','يدقّق / يخفف حدّة','to qualify'],['néanmoins','ومع ذلك','nevertheless'],['dès lors','من ثمّ','therefore'],['une mesure','إجراء','measure']],questions:[['ما وظيفة الإشكالية في المقدمة؟',['تحديد السؤال المركزي','تكرار الخاتمة','عرض قائمة مفردات'],0,'الإشكالية تصوغ القضية التي سيعالجها المقال.'],['certes… néanmoins يقدمان:',['تنازلاً ثم تحفظاً','سبباً ثم مثالاً فقط','ترتيباً زمنياً'],0,'certes يعترف بجانب، néanmoins يقدم التحفظ أو المقابل.'],['ما معنى nuancer une affirmation؟',['جعلها أكثر دقة وتوازناً','حذف كل الأدلة','تحويلها إلى سؤال'],0,'nuancer يعني تقييد العبارة وإظهار جوانبها وحدودها.'],['أي ترتيب أقوى للحجة؟',['رأي + سبب + دليل/مثال','خاتمة بلا موضوع','ثلاثة آراء متناقضة'],0,'الحجة المقنعة تحتاج سبباً مدعوماً بدليل أو مثال.'],['dès lors تعني:',['منذ الطفولة فقط','من ثمّ / بناءً على ذلك','على الرغم من'],1,'dès lors تربط الاستنتاج بما سبق.']],dialogue:'A : Certes, le télétravail offre une grande souplesse.\nB : Néanmoins, il peut affaiblir les échanges informels au sein des équipes.\nA : Cet inconvénient doit être nuancé : des réunions régulières peuvent maintenir le lien.\nB : Dès lors, un modèle hybride semble parfois préférable.',translation:'أ: صحيح أن العمل عن بُعد يوفر مرونة كبيرة.\nب: ومع ذلك، قد يضعف التبادل غير الرسمي داخل الفرق.\nأ: ينبغي وضع هذا العيب في سياقه؛ فالاجتماعات المنتظمة قد تحافظ على التواصل.\nب: ومن ثمّ، يبدو النموذج الهجين أفضل أحياناً.',pronunciation:'في النقاش الحجاجي استخدم وقفات قصيرة بين الحجة والمثال، وشدّد على أدوات التنازل والاستنتاج.',practice:['اكتب مقدمة وإشكالية لموضوع: هل ينبغي جعل النقل العام مجانياً؟','اكتب حجتين وحجة مضادة مع الرد عليها.','أنجز مقالاً من 250 كلمة وراجع الروابط المنطقية.']},
  {id:'b2-02',level:'B2',title:'تحليل المقالات والتقارير والمصادر',fr:'Analyser articles, rapports et sources',time:'70 دقيقة',objective:'استخراج أطروحة الكاتب ونبرة النص والأدلة، ومقارنة مصدرين دون الخلط بين الوقائع والتفسيرات.',grammar:'لإسناد الرأي: l’auteur avance que، le rapport souligne que، selon les données. لعرض التحفظ: il convient toutefois de rappeler que. للتمييز بين الادعاء والدليل: cette affirmation s’appuie sur… / ne suffit pas à démontrer… عند التلخيص حافظ على المعنى ولا تضف حكماً شخصياً. استخدم discours indirect: le rapport indique que les résultats ont augmenté.',words:[['une étude','دراسة','study'],['un rapport','تقرير','report'],['un indicateur','مؤشر','indicator'],['une donnée','بيان / معطى','data point'],['souligner','يشدد على','to highlight'],['remettre en question','يشكك في','to question'],['une tendance','اتجاه','trend']],questions:[['l’auteur souligne que تعني:',['الكاتب يشدد على أن','الكاتب يعتذر عن','الكاتب يرفض القراءة'],0,'souligner que تعني إبراز أو التشديد على فكرة.'],['ما الذي يجعل الدليل أقوى؟',['مصدر واضح ومنهج وبيانات قابلة للفحص','عنوان مثير فقط','عدد علامات التعجب'],0,'موثوقية الدليل ترتبط بالمصدر والمنهج وإمكانية التحقق.'],['ما معنى remettre en question؟',['يؤكد دون نقاش','يشكك في / يعيد النظر في','يترجم حرفياً'],1,'remettre en question تعني مساءلة فكرة أو افتراض.'],['عند التلخيص يجب:',['إضافة رأي الكاتب إلى النص','الحفاظ على الفكرة دون تحريف','نسخ كل التفاصيل'],1,'التلخيص يعيد بناء الأفكار الأساسية بأمانة.'],['une tendance هي:',['اتجاه أو نمط عام','وثيقة هوية','مقابلة شخصية'],0,'tendance تشير إلى مسار أو نمط ظاهر في البيانات.']],dialogue:'Analyste : Le rapport souligne une hausse de la consommation énergétique.\nJournaliste : Cette tendance concerne-t-elle toutes les régions ?\nAnalyste : Non. Les données montrent des écarts importants. Il convient donc de remettre en question toute conclusion générale.',translation:'المحلل: يشدد التقرير على ارتفاع استهلاك الطاقة.\nالصحفي: هل يشمل هذا الاتجاه جميع المناطق؟\nالمحلل: لا. تظهر البيانات فروقاً مهمة. لذلك ينبغي التشكيك في أي استنتاج عام.',pronunciation:'اقرأ الجمل الطويلة على وحدات معنى، وأبرز الكلمات التي تنسب المعلومة إلى مصدرها مثل selon وd’après.',practice:['حلل مقالاً: الأطروحة، الأدلة، النبرة، وحدود الاستنتاج.','قارن بين مصدرين حول الموضوع نفسه في 150 كلمة.','اكتب ملخصاً محايداً من 100 كلمة.']},
  {id:'b2-03',level:'B2',title:'التعبير عن الاحتمال والفرضية والسببية',fr:'Hypothèses, concession et causalité',time:'65 دقيقة',objective:'صياغة فرضيات، مناقشة نتائج محتملة، والتعبير بدقة عن الشك والسبب والنتيجة.',grammar:'الفرضية الواقعية: si + présent، futur. الفرضية غير الواقعية في الحاضر: si + imparfait، conditionnel présent: Si nous avions plus de temps, nous développerions le projet. لا نضع conditionnel مباشرة بعد si في هذا البناء. للتنازل: bien que + subjonctif، même si + indicatif. للسببية: faute de، en raison de، étant donné que. استخدم الصيغة التي تعكس درجة اليقين بدقة.',words:[['une hypothèse','فرضية','hypothesis'],['à condition que','بشرط أن','provided that'],['bien que','على الرغم من أن','although'],['faute de','بسبب عدم توفر','for lack of'],['éventuellement','ربما / عند الاقتضاء','possibly'],['une conséquence','نتيجة','consequence'],['supposer','يفترض','to suppose']],questions:[['Si nous avions le budget, nous ___ le projet.',['financerons','financerions','avons financé'],1,'si + imparfait يقابله conditionnel présent.'],['bien que يتبعه في الاستعمال المعياري:',['subjonctif','futur simple دائماً','infinitif دائماً'],0,'bien que يطلب subjonctif غالباً.'],['ما معنى faute de temps؟',['بسبب ضيق الوقت / لعدم توفر الوقت','بعد مرور الوقت','في الوقت نفسه'],0,'faute de تعني بسبب غياب أو نقص شيء.'],['أي جملة تعبّر عن شرط؟',['À condition que vous acceptiez…','Hier, il est parti.','Il fait beau.'],0,'à condition que تقدم شرطاً.'],['une conséquence تعني:',['سبب','نتيجة','افتراض'],1,'conséquence هي ما ينتج عن فعل أو سبب.']],dialogue:'A : Si la ville investissait davantage, elle pourrait améliorer le réseau.\nB : C’est possible, bien que les ressources soient limitées.\nA : À condition que les priorités soient clairement définies, l’investissement serait utile.\nB : Il faudrait également mesurer les conséquences.',translation:'أ: لو استثمرت المدينة أكثر، لاستطاعت تحسين الشبكة.\nب: هذا ممكن، رغم أن الموارد محدودة.\nأ: بشرط أن تُحدد الأولويات بوضوح، سيكون الاستثمار مفيداً.\nب: ينبغي أيضاً قياس النتائج.',pronunciation:'ميّز في النطق بين si وs’y، وحافظ على وضوح الروابط التي تحدد الشرط والتنازل.',practice:['اكتب ثلاث فرضيات واقعية وثلاثاً غير واقعية.','أكمل خمس جمل تبدأ بـ bien que وà condition que.','ناقش قراراً عاماً مع ذكر شرطين ونتيجتين محتملتين.']},
  {id:'b2-04',level:'B2',title:'الكتابة الرسمية والتقارير المهنية',fr:'Écriture formelle et rapports professionnels',time:'70 دقيقة',objective:'إعداد رسالة رسمية أو تقرير موجز بأسلوب مهني، وعرض المشكلة والوقائع والتوصيات.',grammar:'التقرير المنظم يتضمن contexte، constat، analyse، recommandations. استخدم عناوين فرعية وروابط دقيقة. في الرسائل: Je me permets de vous contacter afin de…، Je vous saurais gré de…، Je vous prie de bien vouloir… تجنب العامية والمبالغة. في التوصيات استخدم il conviendrait de، il serait souhaitable de، afin de. راجع الاتفاقات وعلامات الترقيم قبل الإرسال.',words:[['un constat','ملاحظة / استنتاج واقعي','finding'],['une recommandation','توصية','recommendation'],['une échéance','موعد نهائي','deadline'],['un compte rendu','محضر / تقرير موجز','minutes/report'],['ci-joint','مرفق طيه','attached'],['mettre en œuvre','ينفذ','to implement'],['une démarche','إجراء / مسعى','procedure']],questions:[['ما معنى mettre en œuvre une mesure؟',['تنفيذ إجراء','تأجيل موعد','كتابة عنوان'],0,'mettre en œuvre تعني وضع الإجراء موضع التنفيذ.'],['أي عبارة مناسبة لرسالة رسمية؟',['Je vous saurais gré de…','Passe-moi ça.','Coucou !'],0,'Je vous saurais gré صيغة مهذبة ورسمية.'],['ما وظيفة recommandations في التقرير؟',['اقتراح إجراءات','عرض أسماء فقط','نسخ المقدمة'],0,'التوصيات تحدد ما ينبغي فعله استناداً إلى التحليل.'],['ci-joint تعني:',['مرفق طيه','في الأسبوع الماضي','على الفور'],0,'ci-joint تشير إلى مستند مرفق.'],['une échéance هي:',['موعد نهائي','مقدمة','نتيجة بحث'],0,'échéance تعني الأجل أو الموعد النهائي.']],dialogue:'Responsable : Avez-vous terminé le compte rendu ?\nChargée de projet : Oui. J’ai présenté le constat, puis trois recommandations.\nResponsable : Très bien. Pourriez-vous mettre en évidence les échéances ?\nChargée de projet : Bien sûr, le calendrier est joint au document.',translation:'المسؤول: هل أنهيت محضر الاجتماع؟\nمنسقة المشروع: نعم. عرضت الملاحظات ثم ثلاث توصيات.\nالمسؤول: جيد جداً. هل يمكنك إبراز المواعيد النهائية؟\nمنسقة المشروع: بالتأكيد، الجدول الزمني مرفق بالوثيقة.',pronunciation:'في العرض المهني استخدم نبرة ثابتة، وافصل بين عناوين التقرير ونقاطه الأساسية.',practice:['اكتب رسالة رسمية تطلب فيها توضيحاً بشأن إجراء إداري.','أعد تقريراً من 180 كلمة: سياق، ملاحظتان، ثلاث توصيات.','راجع النص بحثاً عن التكرار والعبارات العامية.']},
  {id:'b2-05',level:'B2',title:'النقاش والمناظرة والعرض الشفهي',fr:'Débat, interaction et exposé oral',time:'70 دقيقة',objective:'تقديم عرض مترابط، إدارة الأسئلة، الرد على اعتراضات، وإعادة صياغة موقفك دون فقدان الدقة.',grammar:'لبداية العرض: la question que je voudrais aborder…، dans un premier temps. للانتقال: venons-en maintenant à…، cela m’amène à. لطلب التوضيح: Si je vous comprends bien…، pourriez-vous préciser…? لكسب الوقت: C’est une question pertinente. Je distinguerais deux aspects. اختم بتلخيص الموقف وفتح المجال للأسئلة. لا تقاطع؛ أعد صياغة سؤال المتحدث قبل الإجابة عند الحاجة.',words:[['prendre la parole','يتحدث / يأخذ الكلمة','to take the floor'],['un enjeu','رهان / قضية أساسية','key issue'],['rebondir','يتفاعل مع فكرة','to build on'],['préciser','يوضح','to clarify'],['une objection','اعتراض','objection'],['un point de vue','وجهة نظر','point of view'],['en conclusion','في الختام','in conclusion']],questions:[['Si je vous comprends bien… تستخدم من أجل:',['التأكد من فهم كلام الآخر','إنهاء الاجتماع فوراً','تغيير الموضوع دون رابط'],0,'تعيد صياغة الفكرة للتحقق من الفهم.'],['ما معنى prendre la parole؟',['أخذ الكلمة والتحدث','كتابة تقرير','حجز موعد'],0,'prendre la parole تعني بدء الكلام أو أخذ الدور.'],['أي رد مناسب على سؤال معقد؟',['C’est une question pertinente.','Je ne vous écoute pas.','N’importe quoi !'],0,'العبارة تمنحك وقتاً وتظهر احترام السؤال.'],['une objection تعني:',['اعتراض','مقدمة','خلاصة'],0,'objection هي اعتراض على فكرة أو حجة.'],['في خاتمة العرض ينبغي:',['تلخيص الرسالة الأساسية','إضافة موضوع جديد تماماً','قراءة المقدمة ثانية فقط'],0,'الخاتمة تجمع النقاط الأساسية وتغلق العرض.']],dialogue:'Intervenante : La question que je voudrais aborder concerne l’accès à la formation.\nParticipant : Si je vous comprends bien, vous proposez un accompagnement individualisé ?\nIntervenante : Exactement. Cela permettrait de répondre aux besoins de chaque participant.\nParticipant : C’est pertinent. Pourriez-vous préciser le calendrier ?',translation:'المتحدثة: القضية التي أود تناولها تتعلق بإمكانية الوصول إلى التدريب.\nالمشارك: إذا فهمتك جيداً، تقترحين مرافقة فردية؟\nالمتحدثة: بالضبط. سيسمح ذلك بالاستجابة لاحتياجات كل مشارك.\nالمشارك: هذا وجيه. هل يمكنك توضيح الجدول الزمني؟',pronunciation:'في العرض الشفهي اجعل النبرة تصاعدية عند السؤال وهادئة عند الخلاصة، وتجنب السرعة الزائدة.',practice:['حضّر عرضاً من 3 دقائق مع مقدمة وثلاث نقاط وخاتمة.','اطلب توضيحاً وأعد صياغة اعتراض في حوار تمثيلي.','سجّل العرض وأعد الاستماع مع ملاحظة السرعة والروابط.']},
  {id:'b2-06',level:'B2',title:'الدقة في الصيغة: subjonctif أم indicatif؟',fr:'Subjonctif ou indicatif : nuances et conjonctions',time:'65 دقيقة',objective:'اختيار الصيغة المناسبة بعد أفعال الرأي والشك وأدوات الربط، والتعبير عن درجات اليقين بدقة.',grammar:'أفعال الرأي بصيغة الإثبات يتبعها indicatif: Je pense qu’il a raison. أما في النفي أو الاستفهام بالقلب فيغلب subjonctif: Je ne pense pas qu’il ait raison. Pensez-vous qu’il ait raison ? الشك والاحتمال: il est possible que، il se peut que، je doute que + subjonctif؛ أما il est probable que فيتبعه indicatif. أدوات تستدعي subjonctif: pour que، afin que، avant que، sans que، à moins que، bien que، quoique، à condition que، jusqu’à ce que. أدوات تستدعي indicatif: parce que، pendant que، alors que، même si، وكذلك après que في الاستعمال المعياري. مع avant que وà moins que قد يُضاف ne explétif في الأسلوب الرسمي: avant qu’il ne soit trop tard. subjonctif passé للحدث المنتهي: Je suis heureux que vous ayez réussi.',words:[['douter','يشكّ','to doubt'],['il se peut que','من الممكن أن','it may be that'],['à moins que','ما لم','unless'],['jusqu’à ce que','إلى أن','until'],['quoique','وإن كان / رغم أن','although'],['vraisemblable','مرجّح / معقول','likely'],['certes','صحيح أنّ','admittedly']],questions:[['Je ne crois pas que ce projet ___ réaliste.',['est','soit','sera'],1,'فعل رأي منفي → subjonctif: soit.'],['Il est probable que la réunion ___ annulée.',['soit','sera','soit été'],1,'il est probable que يتبعه indicatif عادةً: sera.'],['Nous partirons tôt, ___ il ne pleuve.',['à moins qu’','parce qu’','après qu’'],0,'à moins que + subjonctif، وne هنا ne explétif لا يعني النفي.'],['Après qu’il ___, nous avons commencé la réunion.',['soit arrivé','est arrivé','arrive'],1,'في الاستعمال المعياري après que يتبعه indicatif: est arrivé.'],['Je suis ravi que vous ___ le concours la semaine dernière.',['réussissiez','ayez réussi','avez réussi'],1,'شعور + حدث منتهٍ → subjonctif passé: ayez réussi.']],dialogue:'Directrice : Je ne suis pas sûre que le calendrier soit tenable.\nIngénieur : Il est vrai que nous avons pris du retard, mais je pense que nous pouvons le rattraper.\nDirectrice : À condition que l’équipe reçoive les ressources nécessaires, je suppose.\nIngénieur : Exactement. Il faudrait les obtenir avant que la phase de test ne commence.',translation:'المديرة: لست متأكدة من أن الجدول الزمني قابل للالتزام به.\nالمهندس: صحيح أننا تأخرنا، لكنني أعتقد أننا نستطيع تعويض التأخير.\nالمديرة: بشرط أن يحصل الفريق على الموارد اللازمة، كما أفترض.\nالمهندس: بالضبط. ينبغي الحصول عليها قبل أن تبدأ مرحلة الاختبار.',pronunciation:'ne explétif في avant que… ne لا يعني النفي ويُنطق خفيفاً. ميّز سماعياً بين qu’il ait [ki.lɛ] وqu’il a [ki.la].',practice:['اكتب عشر جمل تبدأ بـ je pense que / je ne pense pas que وقارن الصيغتين.','أكمل فقرة حجاجية مستخدماً pour que وbien que وà moins que.','حلّل ثلاث جمل من مقال صحفي وحدّد سبب استعمال subjonctif أو indicatif.']},
  {id:'b2-07',level:'B2',title:'الأسلوب الكتابي: المبني للمجهول والتسمية (nominalisation)',fr:'Style écrit : voix passive et nominalisation',time:'65 دقيقة',objective:'كتابة جمل موضوعية وموجزة في التقارير والملخصات بتحويل الأفعال إلى أسماء واستخدام المبني للمجهول عند الحاجة.',grammar:'المبني للمجهول = être في زمن الفعل الأصلي + participe passé متطابق مع الفاعل: Le maire a inauguré la bibliothèque → La bibliothèque a été inaugurée par le maire. يُستخدم لإبراز النتيجة أو حين يكون الفاعل مجهولاً أو غير مهم. بدائل: on + فعل (On a fermé la route)، أو فعل ضميري بمعنى المجهول (Ce livre se vend bien). أما nominalisation فتحوّل الفعل أو الصفة إلى اسم لتكثيف الأسلوب: augmenter → l’augmentation، réduire → la réduction، décider → la décision، fermer → la fermeture، lent → la lenteur. مثال: Les prix ont fortement augmenté → Forte augmentation des prix. يكثر في العناوين والملخصات والتقارير؛ لا تفرط فيه كي لا يصبح النص ثقيلاً.',words:[['la mise en place','إرساء / تطبيق','implementation'],['l’adoption','اعتماد / إقرار','adoption'],['la baisse','الانخفاض','decrease'],['la hausse','الارتفاع','rise'],['le renforcement','التعزيز','strengthening'],['la suppression','الإلغاء','removal'],['être soumis à','يخضع لـ','to be subject to']],questions:[['Le projet ___ par le conseil municipal hier.',['a été approuvé','a approuvé','est approuvant'],0,'مبني للمجهول في passé composé: a été + participe passé.'],['الاسم المشتق من الفعل fermer:',['le fermage','la fermeture','le fermement'],1,'fermer → la fermeture.'],['أي عنوان صحفي يستخدم nominalisation؟',['Les loyers baissent à Paris.','Baisse des loyers à Paris','On baisse les loyers.'],1,'تحوّل الفعل baisser إلى الاسم la baisse.'],['Ces lois ___ par le Parlement l’année prochaine.',['seront votées','vont voter','seront voté'],0,'مجهول في futur: seront + participe متطابق (votées مؤنث جمع).'],['في جملة Ce produit se vend bien، الفعل:',['ضميري بمعنى المجهول','أمر','شرطي'],0,'se vendre هنا تعني يُباع.']],dialogue:'Rédactrice : Le titre est trop long : « Le gouvernement a décidé de réduire les impôts des familles ».\nJournaliste : On pourrait écrire : « Réduction des impôts pour les familles ».\nRédactrice : C’est mieux. Et dans le texte, précisez que la mesure a été adoptée hier soir.\nJournaliste : D’accord, et que sa mise en place est prévue pour janvier.',translation:'المحررة: العنوان طويل جداً: «قررت الحكومة تخفيض ضرائب العائلات».\nالصحفي: يمكن أن نكتب: «تخفيض الضرائب للعائلات».\nالمحررة: هذا أفضل. وفي النص، وضّح أن الإجراء أُقرّ مساء أمس.\nالصحفي: حسناً، وأن تطبيقه مقرر في يناير.',pronunciation:'عند قراءة العناوين الاسمية توقف قليلاً بين وحدات المعنى: «Réduction | des impôts | pour les familles».',practice:['حوّل عشرة عناوين فعلية إلى عناوين اسمية.','أعد كتابة فقرة من تقرير بالمبني للمجهول حين يكون الفاعل غير مهم.','لخّص خبراً من 200 كلمة في 60 كلمة بأسلوب اسمي موجز.']},
  {id:'b2-08',level:'B2',title:'الندم واللوم والفرضيات الماضية: conditionnel passé',fr:'Regrets, reproches et hypothèses passées',time:'65 دقيقة',objective:'التعبير عن الندم والعتاب، وتخيّل نتائج مختلفة لماضٍ لم يحدث، ونقل معلومة غير مؤكدة بأسلوب صحفي.',grammar:'conditionnel passé = avoir أو être في conditionnel présent + participe passé: j’aurais aimé، elle serait venue. الفرضية غير الواقعية في الماضي: si + plus-que-parfait، ثم conditionnel passé: Si j’avais su, je serais venu plus tôt. الندم: J’aurais dû réviser davantage. اللوم: Tu aurais pu me prévenir ! المعلومة غير المؤكدة في الإعلام: L’incendie aurait fait trois blessés (حسب المعلومات المتوفرة). إذا كانت النتيجة في الحاضر نستخدم conditionnel présent: Si j’avais pris ce train, je serais à Paris maintenant.',words:[['regretter','يندم','to regret'],['un reproche','عتاب / لوم','reproach'],['prévenir','يُعلم مسبقاً / يحذّر','to warn'],['à ta place','لو كنت مكانك','if I were you'],['éviter','يتجنب','to avoid'],['un malentendu','سوء تفاهم','misunderstanding'],['selon nos informations','حسب معلوماتنا','according to our information']],questions:[['Si j’avais su, je ___ plus tôt.',['serais venu','viendrais','étais venu'],0,'si + plus-que-parfait → conditionnel passé: serais venu.'],['أي جملة تعبّر عن ندم؟',['J’aurais dû accepter cette offre.','J’accepterai cette offre.','J’accepte cette offre.'],0,'aurais dû + infinitif = كان ينبغي عليّ.'],['Tu ___ me prévenir que tu étais malade !',['aurais pu','pourras','pouvais avoir'],0,'aurais pu تعبّر عن اللوم: كان بإمكانك.'],['ما معنى «Le suspect aurait quitté le pays.»؟',['غادر البلد بالتأكيد','يُرجَّح أنه غادر البلد (معلومة غير مؤكدة)','سيغادر البلد'],1,'conditionnel في الإعلام يقدّم معلومة غير مؤكدة.'],['Si nous ___ ce train, nous serions déjà à Lyon.',['prenions','avions pris','aurions pris'],1,'شرط في الماضي ونتيجة في الحاضر: si + plus-que-parfait.']],dialogue:'Hugo : Tu aurais pu me dire que la réunion était annulée !\nCamille : Je suis désolée, j’aurais dû t’envoyer un message. Je pensais que Marc t’avait prévenu.\nHugo : Si j’avais su, je serais resté chez moi.\nCamille : Tu as raison. La prochaine fois, je préviendrai tout le monde moi-même pour éviter ce genre de malentendu.',translation:'هوغو: كان بإمكانك أن تخبريني بأن الاجتماع أُلغي!\nكامي: أنا آسفة، كان عليّ أن أرسل لك رسالة. ظننت أن مارك أبلغك.\nهوغو: لو كنت أعلم لبقيت في البيت.\nكامي: معك حق. في المرة القادمة سأبلغ الجميع بنفسي لتجنب هذا النوع من سوء التفاهم.',pronunciation:'ميّز بين j’aurai [ʒɔ.ʁe] (futur) وj’aurais [ʒɔ.ʁɛ] (conditionnel). في اللوم ترتفع النبرة على aurais pu.',practice:['اكتب خمسة أشياء كنت ستفعلها بشكل مختلف: J’aurais dû… / Si j’avais…','حوّل ثلاثة أخبار مؤكدة إلى أخبار غير مؤكدة باستخدام conditionnel الصحفي.','مثّل حواراً فيه عتاب واعتذار مع اقتراح حل.']},
  {id:'b2-09',level:'B2',title:'مستويات اللغة والتعابير الاصطلاحية',fr:'Registres de langue et expressions idiomatiques',time:'60 دقيقة',objective:'التمييز بين اللغة العامية والمتداولة والراقية، واختيار المستوى المناسب للموقف، وفهم تعابير اصطلاحية شائعة.',grammar:'للفرنسية ثلاثة مستويات رئيسية. familier بين الأصدقاء: T’as vu ça ? J’ai pas le temps. un mec، une bagnole، bosser. courant في الحياة اليومية والعمل: Tu as vu ? Je n’ai pas le temps. un homme، une voiture، travailler. soutenu في الكتابة الرسمية والأدب: Avez-vous remarqué ? Je ne dispose pas du temps nécessaire. un individu، un véhicule، œuvrer. في المستوى العامي يُحذف ne من النفي وتُختصر tu إلى t’ ويُستعمل on بدل nous. في الكتابة الرسمية وفي امتحان DELF B2 التزم بالمستوى المتداول أو الراقي. التعابير الاصطلاحية لا تُترجم حرفياً: avoir le cafard = يشعر بالكآبة، poser un lapin = يُخلف موعداً، coûter les yeux de la tête = باهظ جداً، tomber dans les pommes = يُغمى عليه.',words:[['bosser (fam.)','يشتغل (عامي)','to work'],['un boulot (fam.)','شغل / وظيفة (عامي)','job'],['avoir le cafard','يشعر بالكآبة','to feel down'],['poser un lapin','يُخلف موعداً','to stand someone up'],['coûter les yeux de la tête','يكلّف ثروة','to cost an arm and a leg'],['avoir du pain sur la planche','لديه عمل كثير','to have a lot on one’s plate'],['ça vaut le coup','يستحق العناء','it’s worth it']],questions:[['أي جملة من المستوى الراقي (soutenu)؟',['J’ai pas compris.','Je n’ai pas compris.','Je n’ai point saisi votre propos.'],2,'Je n’ai point saisi votre propos أسلوب أدبي راقٍ.'],['Il m’a posé un lapin. تعني:',['أهداني أرنباً','أخلف موعده معي','طرح عليّ سؤالاً'],1,'poser un lapin = عدم الحضور إلى موعد متفق عليه.'],['المقابل المتداول لكلمة une bagnole:',['une voiture','un vélo','un camion'],0,'bagnole كلمة عامية تعني سيارة.'],['في رسالة رسمية لامتحان DELF B2 تكتب:',['Salut, je vous écris pour…','Madame, Monsieur, je me permets de vous écrire afin de…','Coucou, ça roule ?'],1,'الرسالة الرسمية تتطلب مستوى متداولاً أو راقياً.'],['J’ai du pain sur la planche. تعني:',['لدي عمل كثير','أنا جائع','اشتريت خبزاً'],0,'avoir du pain sur la planche = أمامي عمل كثير.']],dialogue:'Théo : Salut ! T’as l’air crevée, qu’est-ce qui se passe ?\nLina : J’ai trop de boulot cette semaine, j’ai vraiment du pain sur la planche.\nThéo : Et ton entretien d’hier ?\nLina : Là, j’ai dit : « Madame, je vous remercie de m’accorder cet entretien. » J’ai changé de registre en deux secondes !',translation:'تيو: مرحباً! تبدين منهكة، ماذا هناك؟\nلينا: عندي شغل كثير هذا الأسبوع، أمامي فعلاً عمل كثير.\nتيو: وماذا عن مقابلتك أمس؟\nلينا: هناك قلت: «سيدتي، أشكرك على منحي هذه المقابلة.» غيّرت مستوى اللغة في ثانيتين!',pronunciation:'في الكلام العامي تسقط أصوات كثيرة: je ne sais pas تُسمع [ʃɛ.pa]، وil y a تُسمع [ja]. افهمها عند الاستماع، لكن لا تستخدمها في الامتحان الشفهي الرسمي.',practice:['أعد كتابة رسالة نصية عامية بأسلوب متداول ثم بأسلوب رسمي.','اكتب قصة قصيرة تستخدم فيها ثلاثة تعابير اصطلاحية.','شاهد مقطعاً من مسلسل فرنسي واستخرج خمس عبارات عامية مع مقابلها المتداول.']},
  {id:'b2-10',level:'B2',title:'العلوم والتقنية والأخلاقيات: الضمائر الموصولة المركّبة',fr:'Sciences, technologies et éthique : pronoms relatifs composés',time:'70 دقيقة',objective:'مناقشة قضية علمية أو تقنية وآثارها الأخلاقية، وبناء جمل مركبة دقيقة باستخدام lequel وauquel وduquel.',grammar:'بعد حرف جر نستخدم lequel / laquelle / lesquels / lesquelles للأشياء: l’outil avec lequel je travaille، la raison pour laquelle il a démissionné. مع à تندمج: auquel، à laquelle، auxquels، auxquelles: le projet auquel je participe. ومع de في عبارة حرف جر مركبة: duquel، de laquelle، desquels، desquelles: le bâtiment près duquel j’habite. للأشخاص بعد حرف الجر نستخدم qui عادةً: la collègue avec qui je travaille. ملاحظة: بعد de البسيطة نستخدم dont لا duquel: le livre dont je parle. عبارات مفيدة للنقاش العلمي: soulever une question éthique، les enjeux، le principe de précaution، les dérives possibles.',words:[['un enjeu éthique','قضية أخلاقية','ethical issue'],['l’intelligence artificielle','الذكاء الاصطناعي','artificial intelligence'],['les données personnelles','البيانات الشخصية','personal data'],['une dérive','انحراف / تجاوز','abuse / drift'],['le principe de précaution','مبدأ الحيطة','precautionary principle'],['encadrer','يُنظّم / يؤطّر','to regulate'],['une avancée','تقدّم','breakthrough']],questions:[['C’est la raison pour ___ j’ai changé d’avis.',['laquelle','lequel','quoi'],0,'raison مؤنث → pour laquelle.'],['Le projet ___ je participe est financé par l’Union européenne.',['dont','auquel','lequel'],1,'participer à + projet (مذكر) → auquel.'],['La collègue avec ___ je travaille est chercheuse.',['qui','que','dont'],0,'للأشخاص بعد حرف الجر نستخدم qui عادةً.'],['Le parc au milieu ___ se trouve le laboratoire est très grand.',['duquel','dont','auquel'],0,'au milieu de + parc (مذكر) → duquel.'],['ما معنى encadrer l’intelligence artificielle؟',['تنظيمها بقواعد واضحة','إيقافها تماماً','وضع إطار حول شاشة'],0,'encadrer هنا تعني وضع إطار تنظيمي وقواعد.']],dialogue:'Chercheuse : Les avancées en intelligence artificielle sont impressionnantes, mais elles soulèvent des questions auxquelles nous devons répondre.\nÉtudiant : Vous pensez aux données personnelles ?\nChercheuse : Oui, c’est un enjeu pour lequel il faut un cadre clair. Les outils avec lesquels nous travaillons doivent respecter la vie privée.\nÉtudiant : C’est la raison pour laquelle l’Europe a voulu encadrer ces technologies.',translation:'الباحثة: التقدم في الذكاء الاصطناعي مبهر، لكنه يطرح أسئلة يجب أن نجيب عنها.\nالطالب: هل تقصدين البيانات الشخصية؟\nالباحثة: نعم، إنها قضية تحتاج إلى إطار واضح. الأدوات التي نعمل بها يجب أن تحترم الحياة الخاصة.\nالطالب: لهذا السبب أرادت أوروبا تنظيم هذه التقنيات.',pronunciation:'auquel وauxquels يُنطقان بالطريقة نفسها [o.kɛl]؛ ميّز بينهما بالكتابة والسياق. في الجمل الطويلة توقّف قليلاً قبل الضمير الموصول.',practice:['اكتب ثماني جمل عن أدوات تقنية تستخدمها مستعملاً lequel وauquel وduquel.','اكتب فقرة من 180 كلمة عن مزايا الذكاء الاصطناعي ومخاطره.','ناقش شفهياً لمدة ثلاث دقائق: هل ينبغي تنظيم استعمال الذكاء الاصطناعي في المدارس؟']},

  // C1 — précision, synthèse, nuance et communication avancée
  {id:'c1-01',level:'C1',title:'الدقة اللغوية والسجل والأسلوب',fr:'Précision, registre et nuances',time:'75 دقيقة',objective:'اختيار السجل المناسب للمقام، وتعديل درجة الرسمية واليقين والتقييم بدقة.',grammar:'السجل الرسمي يتجنب التعبيرات الشفوية المختصرة ويستخدم تراكيب مثل il convient de، il apparaît que، au regard de. للتخفيف من القطع: tend à، semble indiquer، dans une certaine mesure. للتوكيد المدروس: force est de constater que. انتبه إلى الفروق بين familier، courant، soutenu، وإلى أن كلمة واحدة قد تحمل إيحاءً تقييمياً. راجع المتلازمات اللفظية collocations لا المفردات المنفردة فقط.',words:[['un registre soutenu','سجل لغوي رفيع / رسمي','formal register'],['une nuance','دقة / فارق دلالي','nuance'],['une formulation','صياغة','wording'],['atténuer','يخفف','to mitigate'],['péremptoire','جازم بصورة قاطعة','dogmatic'],['une connotation','إيحاء دلالي','connotation'],['à juste titre','عن حق / في محله','rightly']],questions:[['أي عبارة أكثر تحوطاً علمياً؟',['Cela prouve absolument que…','Les résultats semblent indiquer que…','Tout le monde sait que…'],1,'semble indiquer يخفف درجة الجزم ويعكس حدود الدليل.'],['ما معنى un registre soutenu؟',['سجل رسمي رفيع','لغة عامية','خطأ إملائي'],0,'registre soutenu هو مستوى لغوي رسمي أو رفيع.'],['atténuer une affirmation تعني:',['تخفيف حدتها','تكرارها','ترجمتها حرفياً'],0,'atténuer يعني جعل العبارة أقل حدة أو قطعية.'],['péremptoire تصف كلاماً:',['جازماً بصورة قاطعة','متردداً دائماً','شعرياً فقط'],0,'péremptoire تعني حاسماً أو قطعياً وقد تحمل نقداً.'],['ما المقصود بـ connotation؟',['الإيحاء الذي تحمله الكلمة','تصريف الفعل','زمن الجملة'],0,'connotation هي الدلالة الإيحائية أو الارتباط الثقافي للكلمة.']],dialogue:'A : Peut-on affirmer que cette réforme a échoué ?\nB : Une telle formulation me paraît péremptoire. Les premiers résultats semblent plutôt indiquer des effets contrastés.\nA : Vous proposez donc d’atténuer le jugement ?\nB : Oui, afin de tenir compte des nuances et du contexte.',translation:'أ: هل يمكن الجزم بأن هذا الإصلاح قد فشل؟\nب: تبدو لي هذه الصياغة قطعية أكثر من اللازم. فالنتائج الأولية تشير بالأحرى إلى آثار متباينة.\nأ: تقترح إذن تخفيف الحكم؟\nب: نعم، من أجل مراعاة الفروق الدقيقة والسياق.',pronunciation:'في المستوى المتقدم لا يكفي النطق الصحيح؛ اضبط التنغيم الذي يوضح التحفظ أو التأكيد، ولا تبتلع نهايات الكلمات.',practice:['أعد كتابة فقرة عامية بسجل رسمي.','استبدل ثلاثة أحكام قطعية بصياغات دقيقة متحفظة.','قارن الإيحاء بين كلمتين متقاربتين في المعنى.']},
  {id:'c1-02',level:'C1',title:'فهم المحاضرات والخطاب الطويل',fr:'Comprendre conférences et discours longs',time:'75 دقيقة',objective:'متابعة عرض طويل، التقاط البنية والحجج الفرعية، وتدوين ملاحظات فعالة.',grammar:'أثناء الاستماع حدّد annonce du plan، transitions، exemples، reformulations، conclusion. انتبه إلى أدوات إعادة الصياغة: autrement dit، en d’autres termes، plus précisément. قد يضع المتحدث قيداً أو استثناءً بعد تعميم: cela étant، sous réserve de، à ceci près que. دوّن الكلمات المفتاحية والعلاقات لا كل كلمة. بعد الاستماع أعد بناء الخريطة الحجاجية من الذاكرة.',words:[['une conférence','محاضرة / مؤتمر','lecture/conference'],['un fil conducteur','خيط ناظم','guiding thread'],['une transition','انتقال','transition'],['reformuler','يعيد الصياغة','to rephrase'],['une réserve','تحفظ','reservation'],['un présupposé','افتراض مسبق','presupposition'],['en d’autres termes','بعبارة أخرى','in other words']],questions:[['autrement dit تستخدم من أجل:',['إعادة الصياغة','تقديم تاريخ','إنهاء الحوار'],0,'autrement dit تعني بعبارة أخرى.'],['ما المقصود بـ fil conducteur؟',['الفكرة أو الخيط الناظم','عنوان فرعي فقط','قائمة أسماء'],0,'fil conducteur هو الرابط الذي ينظم العرض.'],['sous réserve de تعني:',['مع مراعاة / بشرط','بالتأكيد دون شرط','قبل ذلك'],0,'تقدم تحفظاً أو شرطاً يقيّد العبارة.'],['أثناء محاضرة طويلة، الأفضل تدوين:',['كل كلمة حرفياً','الأفكار والعلاقات والأمثلة المحورية','الكلمات الأخيرة فقط'],1,'الملاحظات الفعالة تحفظ البنية والعلاقات لا التفريغ الحرفي.'],['un présupposé هو:',['افتراض مسبق','نتيجة نهائية','توصية تنفيذية'],0,'présupposé فكرة مفترضة قبل بناء الحجة.']],dialogue:'Conférencier : Je présenterai d’abord le contexte, puis les limites de notre méthode.\nAuditrice : En d’autres termes, les résultats doivent être interprétés avec prudence ?\nConférencier : Exactement. Cela étant, ils ouvrent plusieurs pistes de recherche.',translation:'المحاضر: سأعرض أولاً السياق، ثم حدود منهجنا.\nالمستمعة: بعبارة أخرى، ينبغي تفسير النتائج بحذر؟\nالمحاضر: بالضبط. ومع ذلك، فإنها تفتح عدة مسارات للبحث.',pronunciation:'استمع إلى العرض على دفعات، ثم أعد تشغيله مع التركيز على الانتقالات اللفظية وتغير نبرة المتحدث.',practice:['استمع إلى محاضرة من 5–8 دقائق واكتب مخططها.','لخّصها شفهياً في دقيقتين دون الرجوع إلى النص.','حدد ثلاثة تحفظات أو استثناءات أشار إليها المتحدث.']},
  {id:'c1-03',level:'C1',title:'التحليل النقدي والبلاغة وبناء الخطاب',fr:'Analyse critique, rhétorique et discours',time:'75 دقيقة',objective:'تحليل الاستراتيجيات البلاغية، الافتراضات، اختيار المفردات، وكيفية توجيه الخطاب للجمهور.',grammar:'حلل ethos (مصداقية المتحدث)، logos (الحجة المنطقية)، pathos (الاستمالة الوجدانية). انتبه إلى الاستعارة والتكرار والتوازي والمقابلة والسؤال البلاغي. ميّز بين fait، interprétation، jugement de valeur. لا تكتفِ بتحديد الأداة؛ اشرح أثرها على الجمهور وحدودها. استخدم صيغاً تحليلية: l’orateur cherche à، ce procédé vise à، cette opposition met en relief.',words:[['un procédé rhétorique','أسلوب بلاغي','rhetorical device'],['une métaphore','استعارة','metaphor'],['une opposition','مقابلة / تضاد','contrast'],['un auditoire','جمهور مستمع','audience'],['une prémisse','مقدمة منطقية','premise'],['un jugement de valeur','حكم قيمي','value judgement'],['mettre en relief','يبرز','to highlight']],questions:[['ethos يشير إلى:',['مصداقية المتحدث','العاطفة فقط','ترتيب الزمن'],0,'ethos هو بناء صورة المصداقية والثقة.'],['ما وظيفة السؤال البلاغي غالباً؟',['توجيه التفكير دون طلب جواب مباشر','طلب معلومة عملية دائماً','إنهاء النص'],0,'السؤال البلاغي يثير التفكير أو يؤكد فكرة.'],['un jugement de valeur هو:',['حكم قيمي','بيان إحصائي','وصف مكاني'],0,'الحكم القيمي يتضمن تقييماً وليس واقعة محايدة فقط.'],['mettre en relief تعني:',['إبراز','إخفاء','إلغاء'],0,'التعبير يعني جعل فكرة بارزة.'],['التحليل النقدي الجيد يشرح:',['اسم الأسلوب فقط','الأسلوب وأثره وحدوده','رأي المحلل دون دليل'],1,'ينبغي ربط التقنية بأثرها في السياق والجمهور.']],dialogue:'Analyste : L’orateur répète le même slogan à la fin de chaque partie.\nCollègue : Ce procédé crée un effet de cohésion et renforce le message.\nAnalyste : Certes, mais il simplifie aussi une question complexe.\nCollègue : Il faut donc examiner à la fois son efficacité et ses limites.',translation:'المحلل: يكرر المتحدث الشعار نفسه في نهاية كل جزء.\nالزميل: يخلق هذا الأسلوب أثراً من التماسك ويعزز الرسالة.\nالمحلل: صحيح، لكنه يبسط أيضاً قضية معقدة.\nالزميل: لذلك يجب فحص فعاليته وحدوده معاً.',pronunciation:'في تحليل الخطاب اقرأ الاقتباس بنبرة المتحدث ثم عد إلى نبرة تحليلية محايدة عند شرح أثره.',practice:['حلل خطاباً قصيراً وحدد وسيلتين بلاغيتين وأثرهما.','اكتب فقرة تفرق بين الواقعة والحكم القيمي.','قدّم نقداً متوازناً لحجة مع بيان افتراضاتها.']},
  {id:'c1-04',level:'C1',title:'التلخيص والتركيب وإعادة الصياغة',fr:'Synthèse, reformulation et médiation',time:'80 دقيقة',objective:'دمج معلومات من مصدرين أو أكثر، وإنتاج نص مستقل يوضح نقاط الاتفاق والاختلاف دون تحريف.',grammar:'في synthèse لا تلخص كل وثيقة منفصلة فحسب؛ نظّم الأفكار بحسب محاور مشتركة. استخدم les deux textes convergent sur…، tandis que، contrairement à، tous deux mettent en évidence. انسب الأفكار إلى مصادرها، وافصل صوت الكاتب عن صوت المصدر. أعد الصياغة بتغيير البنية والمنظور لا باستبدال كلمات سطحياً. اختم باستنتاج مركب لا يضيف معلومة غير موجودة.',words:[['une synthèse','تركيب / خلاصة مركبة','synthesis'],['converger','يتقارب','to converge'],['diverger','يختلف / يتباعد','to diverge'],['recouper','يتقاطع / يؤكد من مصدر آخر','to corroborate'],['une source primaire','مصدر أولي','primary source'],['restituer','ينقل بأمانة','to render'],['une contradiction','تناقض','contradiction']],questions:[['ما الفرق بين résumé وsynthèse؟',['synthèse تدمج محاور من مصادر متعددة','لا فرق مطلقاً','résumé يتطلب رأياً شخصياً'],0,'التركيب يدمج مصادر متعددة وفق محاور مشتركة.'],['les deux textes convergent تعني:',['النصان يتفقان أو يتقاربان','النصان متناقضان تماماً','النصان مجهولان'],0,'converger تعني التقارب في اتجاه أو فكرة.'],['إعادة الصياغة السليمة تتطلب:',['تغيير كلمات قليلة فقط','إعادة بناء الفكرة مع حفظ معناها ونسبتها','حذف المصدر'],1,'يجب إعادة بناء الجملة دون تحريف أو إخفاء المصدر.'],['une contradiction تعني:',['تناقض','تأييد','تلخيص'],0,'contradiction تعارض بين قولين أو نتيجتين.'],['عند دمج مصدرين يجب:',['تمييز ما يتفقان ويختلفان فيه','دمجهما وكأنهما مصدر واحد','إضافة وقائع غير موجودة'],0,'التركيب يعرض نقاط التقاطع والاختلاف بأمانة.']],dialogue:'Chercheuse : Les deux rapports convergent sur la nécessité d’améliorer l’accès aux services.\nCollègue : Toutefois, ils divergent quant aux moyens à privilégier.\nChercheuse : Il faut donc recouper leurs données et distinguer les constats des recommandations.\nCollègue : Cette synthèse permettra une conclusion plus nuancée.',translation:'الباحثة: يتقارب التقريران بشأن ضرورة تحسين الوصول إلى الخدمات.\nالزميل: لكنهما يختلفان حول الوسائل التي ينبغي إعطاؤها الأولوية.\nالباحثة: لذلك يجب مقارنة بياناتهما والتمييز بين الملاحظات والتوصيات.\nالزميل: سيسمح هذا التركيب بخلاصة أكثر دقة وتوازناً.',pronunciation:'عند عرض مصدرين، اجعل الانتقال بينهما مسموعاً عبر tandis que وtoutefois وen revanche.',practice:['اقرأ نصين قصيرين عن قضية واحدة واستخرج ثلاثة محاور مشتركة.','اكتب synthèse من 250–300 كلمة مع نسب الأفكار إلى مصادرها.','راجع النص للتأكد من عدم نسخ العبارات حرفياً أو تحريف موقف أي مصدر.']},
  {id:'c1-05',level:'C1',title:'الكتابة الأكاديمية والتفاوض المهني',fr:'Écriture académique et négociation professionnelle',time:'80 دقيقة',objective:'صياغة تقرير أو مقترح بحثي متماسك، وإدارة تفاوض مهني يوازن بين المصالح والقيود.',grammar:'في الكتابة الأكاديمية عرّف المصطلحات، وضح المنهج والحدود، وافصل النتائج عن التفسير. استخدم il ressort de، les résultats suggèrent، cette étude se propose de. في التفاوض: dans la mesure où، sous réserve de، nous serions disposés à، trouver un terrain d’entente. عبّر عن التحفظ دون إغلاق الحوار، وحدد ما هو قابل للتفاوض وما يمثل شرطاً أساسياً.',words:[['un cadre méthodologique','إطار منهجي','methodological framework'],['une limite','حد / قيد','limitation'],['une hypothèse de recherche','فرضية بحث','research hypothesis'],['un terrain d’entente','نقطة اتفاق','common ground'],['une contre-proposition','مقترح مضاد','counterproposal'],['sous réserve de','مع مراعاة / بشرط','subject to'],['une retombée','أثر / انعكاس','impact / outcome']],questions:[['il ressort de l’analyse que تعني:',['يستنتج من التحليل أن','يُحذف من التحليل','يبدأ التحليل غداً'],0,'il ressort de تعبير استنتاجي رسمي.'],['un terrain d’entente هو:',['نقطة اتفاق مشتركة','مكان اجتماع فقط','خلاف نهائي'],0,'التعبير يعني أساساً أو نقطة يمكن للطرفين الاتفاق عليها.'],['ما الذي يجب توضيحه في المنهج الأكاديمي؟',['الإجراءات والحدود ومصادر البيانات','النتيجة فقط','عنوان البحث فقط'],0,'المنهج يشرح كيف جُمعت البيانات وحُللت وما حدوده.'],['sous réserve de تعني:',['بشرط / مع مراعاة','بلا أي قيد','بعد انتهاء كل شيء'],0,'تستخدم لتحديد شرط أو تحفظ.'],['أي عبارة تفاوضية بناءة؟',['Nous pourrions envisager une solution intermédiaire.','C’est impossible, fin de discussion.','Vous devez accepter.'],0,'العبارة تقترح حلاً وسطاً وتبقي باب التفاوض مفتوحاً.']],dialogue:'Négociatrice : Nous serions disposés à prolonger le calendrier, sous réserve d’un accord sur les étapes intermédiaires.\nPartenaire : Nous pouvons envisager cette option.\nNégociatrice : Il nous faudrait toutefois un mécanisme de suivi commun.\nPartenaire : Dans ce cas, nous avons un terrain d’entente.',translation:'المفاوضة: نحن مستعدون لتمديد الجدول الزمني، بشرط الاتفاق على المراحل الوسيطة.\nالشريك: يمكننا النظر في هذا الخيار.\nالمفاوضة: لكننا سنحتاج إلى آلية متابعة مشتركة.\nالشريك: في هذه الحالة، لدينا نقطة اتفاق.',pronunciation:'استخدم نبرة متزنة في التفاوض، ولا تجعل الجمل الشرطية تبدو كأوامر. قسّم الجملة الطويلة إلى وحدات معنى.',practice:['اكتب ملخصاً تنفيذياً لمقترح بحثي يتضمن الهدف والمنهج والحدود.','مثّل تفاوضاً حول موعد أو ميزانية مع تقديم مقترح مضاد.','اكتب خاتمة أكاديمية تفرق بين النتائج والتوصيات.']},
  {id:'c1-06',level:'C1',title:'قراءة النصوص المعقدة وتقييم المصادر',fr:'Lecture critique et évaluation des sources',time:'80 دقيقة',objective:'تحليل النصوص الطويلة، وفصل الوقائع عن التأويل، وتقييم قوة الأدلة وحدود الاستنتاج.',grammar:'ميّز بين أطروحة الكاتب والحجج والأمثلة والافتراضات الضمنية. لا تساوِ بين الارتباط والسببية، ولا بين رأي الخبير والدليل التجريبي. استخدم: l’auteur postule que، cette donnée tend à confirmer، la portée de cette conclusion demeure limitée.',words:[['une source fiable','مصدر موثوق','reliable source'],['un biais','تحيز','bias'],['un présupposé','افتراض مسبق','assumption'],['un contre-exemple','مثال مضاد','counterexample'],['la portée d’une étude','نطاق الدراسة','scope of a study'],['étayer une thèse','يدعم أطروحة','support a thesis']],questions:[['La corrélation ne suffit pas à établir…',['une causalité','une citation'],0,'الارتباط وحده لا يثبت علاقة سببية.'],['un biais méthodologique هو:',['تحيز في المنهج','خلاصة نهائية'],0,'biais méthodologique يعني انحيازاً في طريقة البحث.'],['ما الذي يضعف استنتاجاً عاماً؟',['مثال مضاد موثوق','تكرار الرأي'],0,'المثال المضاد يختبر صلاحية التعميم.'],['la portée d’une étude تعني:',['نطاق الدراسة وحدودها','عنوان الدراسة'],0,'portée تشير إلى مدى ما يمكن أن تثبته الدراسة.']],dialogue:'Lectrice : L’article affirme que le télétravail augmente nécessairement la productivité.\nAnalyste : Le terme « nécessairement » me semble excessif. L’étude citée établit une corrélation, pas forcément une causalité.\nLectrice : Il faudrait donc examiner la méthode et les limites de l’échantillon.\nAnalyste : Exactement, avant de généraliser les résultats.',translation:'القارئة: يزعم المقال أن العمل عن بعد يزيد الإنتاجية بالضرورة.\nالمحلل: تبدو كلمة «بالضرورة» مبالغاً فيها. الدراسة المذكورة تثبت ارتباطاً، وليس بالضرورة علاقة سببية.\nالقارئة: إذن ينبغي فحص المنهج وحدود العينة.\nالمحلل: بالضبط، قبل تعميم النتائج.',pronunciation:'اقرأ النص الطويل في وحدات معنى، وميّز التنغيم الذي يدل على التحفظ أو الاعتراض.',practice:['حلل مقالاً وحدد الأطروحة وثلاث حجج وافتراضين ضمنيين.','اكتب تقييماً من 180 كلمة لموثوقية مصدرين.','استخرج مثالاً على الخلط بين الارتباط والسببية وصححه.']},
  {id:'c1-07',level:'C1',title:'العرض الشفهي والمناظرة المتقدمة',fr:'Exposé structuré et débat approfondi',time:'85 دقيقة',objective:'تقديم عرض تحليلي منظم وإدارة الأسئلة والاعتراضات بمرونة.',grammar:'ابدأ بإشكالية محددة وخطة معلنة، ثم طوّر كل محور بحجة ومثال وتحفظ. في المناظرة استخدم: je souscris à cette analyse، je nuancerais néanmoins، votre objection soulève un point essentiel. أعد صياغة سؤال الممتحن عند الحاجة وأجب عن الاعتراض مباشرة.',words:[['une problématique','إشكالية','research question'],['un axe de réflexion','محور تفكير','line of reasoning'],['une objection','اعتراض','objection'],['concéder','يقرّ / يتنازل','to concede'],['réfuter','يدحض','to refute'],['rebondir sur','يبني على نقطة','to build on']],questions:[['je nuancerais votre propos تعني:',['سأخفف إطلاق كلامك وأدققه','أرفض الاستماع إليك'],0,'nuancer يعني إدخال دقة أو تحفظ.'],['concéder un point يعني:',['الإقرار بنقطة للطرف الآخر','تغيير الموضوع'],0,'concéder تعني الإقرار بجزء من حجة الخصم.'],['réfuter une thèse تعني:',['دحض أطروحة','تلخيصها'],0,'réfuter تعني تقديم حجج تنقض الأطروحة.']],dialogue:'Examinateur : Votre proposition risque-t-elle de creuser les inégalités ?\nCandidat : Votre objection soulève un point essentiel. Je reconnais que le risque existe.\nExaminateur : Comment y remédier ?\nCandidat : Il conviendrait d’accompagner la mesure d’un dispositif de formation et d’évaluation indépendant.',translation:'الممتحن: ألا يمكن أن يؤدي اقتراحك إلى تعميق التفاوتات؟\nالمترشح: يثير اعتراضكم نقطة أساسية. أقر بأن الخطر قائم.\nالممتحن: كيف يمكن معالجة ذلك؟\nالمترشح: ينبغي أن يصاحب الإجراء برنامج تدريب وتقييم مستقل.',pronunciation:'تدرّب على عرض من 8 إلى 10 دقائق، ثم أجب عن أسئلة مفاجئة دون قراءة نص مكتوب.',practice:['حضّر عرضاً من 8 دقائق مع إشكالية ومحورين وخاتمة.','سجّل إجاباتك عن خمسة اعتراضات محتملة.','قيّم الترابط والدقة والمرونة والنطق.']},
  {id:'c1-08',level:'C1',title:'الترابط الأسلوبي والتراكيب المتقدمة',fr:'Cohésion, syntaxe complexe et précision stylistique',time:'75 دقيقة',objective:'إنتاج نصوص متماسكة ذات تراكيب متنوعة وتحسين الإحالة والربط دون التضحية بالوضوح.',grammar:'نوّع الروابط بحسب العلاقة المنطقية: certes… mais، non seulement… mais encore، faute de، quitte à، quand bien même. استخدم الإحالة والتسمية لتجنب التكرار، والجمل التابعة لتحديد السبب والشرط والتنازل. التعقيد في C1 يعني دقة العلاقة لا غموض العبارة.',words:[['la cohésion textuelle','تماسك النص','textual cohesion'],['une concession','تنازل / استدراك','concession'],['une subordonnée','جملة تابعة','subordinate clause'],['la nominalisation','تحويل إلى اسم','nominalisation'],['une articulation logique','ترابط منطقي','logical connection']],questions:[['quand bien même تعبر عن:',['تنازل افتراضي','سبب مباشر'],0,'تقدم تنازلاً افتراضياً.'],['faute de moyens تعني:',['بسبب غياب الموارد','بفضل الموارد'],0,'faute de تعني بسبب عدم توفر شيء.'],['وظيفة الإحالة الضميرية هي:',['ربط النص وتجنب التكرار','إلغاء المعنى'],0,'الإحالة تربط الجمل بما سبق ذكره.'],['non seulement… mais encore تعني:',['ليس فقط… بل أيضاً','إما… أو'],0,'تضيف حجة ثانية وتعزز الأولى.']],dialogue:'Rédacteur : Faute de financement pérenne, sa généralisation paraît compromise.\nÉditrice : Certes, mais il serait prématuré de l’abandonner.\nRédacteur : Quand bien même les résultats seraient prometteurs, il faudrait évaluer ses effets à long terme.',translation:'المحرر: في غياب تمويل مستدام يبدو تعميمه مهدداً.\nالمحررة: صحيح، لكن من السابق لأوانه التخلي عنه.\nالمحرر: حتى لو كانت النتائج واعدة، ينبغي تقييم آثاره على المدى الطويل.',pronunciation:'اقرأ الجمل المركبة مع إبراز الروابط المنطقية، واجعل الوقفات عند حدود المعنى.',practice:['أعد كتابة فقرة متكررة مستخدماً الإحالة والتسمية.','اكتب 200 كلمة تتضمن تنازلاً وسبباً وشرطاً واستنتاجاً.','احذف الروابط المكررة والجمل الغامضة.']}
];
const extendedLessons = EXTENDED_LESSON_DATA.map(item => ({
  ...item,
  words: item.words.map(([fr, ar, en]) => ({fr, ar, en})),
  questions: item.questions.map(([q, options, answer, explain]) => ({q, options, answer, explain}))
}));
lessons.push(...extendedLessons);
// ترتيب الدروس حسب المستوى مع الحفاظ على ترتيبها داخل كل مستوى
{
  const LV_ORDER = ['Pré-A1', 'A1', 'A2', 'B1', 'B2', 'C1'];
  const rankOf = (x: unknown) => { const k = LV_ORDER.indexOf(String((x as { level?: string }).level || '')); return k < 0 ? 99 : k; };
  const pos = new Map<unknown, number>(lessons.map((l, i) => [l, i] as [unknown, number]));
  lessons.sort((a, b) => (rankOf(a) - rankOf(b)) || ((pos.get(a) || 0) - (pos.get(b) || 0)));
}

const podcasts = [
  { id: 1, title: 'Bonjour et présentation', fr: 'Bonjour ! Je m’appelle Nadia. Je suis étudiante et j’habite à Nancy. Enchantée de faire votre connaissance. Et vous, comment vous appelez-vous ?', ar: 'مرحباً! اسمي نادية. أنا طالبة وأسكن في نانسي. سعيدة بالتعرّف إليك. وأنت، ما اسمك؟' },
  { id: 2, title: 'Ma journée et mes études', fr: 'Je parle français tous les jours. J’étudie le matin et je travaille l’après-midi. Nous parlons lentement en classe et nous répétons les nouveaux mots.', ar: 'أتحدث الفرنسية كل يوم. أدرس في الصباح وأعمل بعد الظهر. نتحدث ببطء في الصف ونكرر الكلمات الجديدة.' },
  { id: 3, title: 'Dans la salle de classe', fr: 'Voici un livre et une feuille. Le professeur ouvre la porte. Les étudiants écoutent, lisent et écrivent. Vous pouvez répéter, s’il vous plaît ?', ar: 'هذا كتاب وورقة. يفتح الأستاذ الباب. يستمع الطلاب ويقرؤون ويكتبون. هل يمكنك أن تعيد من فضلك؟' },
  { id: 4, title: 'Ma famille', fr: 'Dans ma famille, nous sommes quatre personnes. Mon père s’appelle Karim et ma mère s’appelle Salima. J’ai une sœur. Nous habitons dans un appartement.', ar: 'في أسرتي أربعة أشخاص. اسم أبي كريم واسم أمي سليمة. لدي أخت. نسكن في شقة.' },
  { id: 5, title: 'Trouver son chemin', fr: 'Excusez-moi, où est la gare ? Allez tout droit, puis tournez à gauche. La gare est en face de la pharmacie, près de la place.', ar: 'عذراً، أين محطة القطار؟ اذهب مباشرة ثم انعطف يساراً. المحطة مقابل الصيدلية وبالقرب من الساحة.' },
  { id: 6, title: 'Au café et au restaurant', fr: 'Bonjour, je voudrais un café et un croissant, s’il vous plaît. Vous désirez autre chose ? Non, merci. Ça fait quatre euros. Voilà, merci beaucoup.', ar: 'مرحباً، أريد قهوة وكرواسون من فضلك. هل ترغب في شيء آخر؟ لا، شكراً. المجموع أربعة يورو. تفضل، شكراً جزيلاً.' },
  { id: 7, title: 'Les jours et les horaires', fr: 'Aujourd’hui, nous sommes lundi. J’ai un rendez-vous à neuf heures. Le cours commence à dix heures et finit à midi. Demain, je vais à la bibliothèque.', ar: 'اليوم يوم الاثنين. لدي موعد في الساعة التاسعة. يبدأ الدرس الساعة العاشرة وينتهي عند الظهر. غداً سأذهب إلى المكتبة.' },
  { id: 8, title: 'Faire des achats', fr: 'Bonjour, je cherche une chemise bleue. Vous avez quelle taille ? Je fais du medium. Combien coûte cette chemise ? Elle coûte vingt euros. Je la prends, merci.', ar: 'مرحباً، أبحث عن قميص أزرق. ما المقاس الذي لديكم؟ مقاسي متوسط. كم سعر هذا القميص؟ سعره عشرون يورو. سأشتريه، شكراً.' }
];
// حلقة واحدة مرتبطة بموضوع الدرس: نبحث بالكلمات المفتاحية في عنوان الدرس
const PODCAST_TOPICS: [number, RegExp][] = [
  [6, /café|restaurant|repas|aliment|partitif|manger|boire|commander/i],
  [8, /achat|magasin|vêtement|prix|démonstratif|courses|acheter/i],
  [4, /famille|possessi|décrire une personne/i],
  [5, /ville|chemin|lieu|direction|prépositions|transport|voyag|déplacer/i],
  [3, /classe|objet|article|genre|alphabet|consignes/i],
  [7, /\bjours?\b|heure|date|calendrier|horaire|nombre|chiffre|compter/i],
  [2, /journée|quotidien|étud|verbe|routine|habitude/i],
  [1, /salu|présent|appel|bonjour|identité|politesse/i],
];
function podcastForLesson(title: string, index: number) {
  const hit = PODCAST_TOPICS.find(([, re]) => re.test(title));
  return hit ? hit[0] : (index % podcasts.length) + 1;
}
const copy = {
  ar: {
    brand: 'منصة أور لتعلم الفرنسية',
    subtitle: 'رحلتك إلى الفرنسية بثقة',
    home: 'الرئيسية',
    course: 'المنهج',
    practice: 'الاختبارات',
    progress: 'تقدمي',
    teacher: 'للمدرّسين',
    welcome: 'Bonjour! أهلاً بك في رحلتك الفرنسية',
    intro: 'من الأساسيات حتى المستوى C1، مع الاستعداد لامتحانات DELF، خطوة بخطوة.',
    start: 'ابدأ التعلّم',
    resume: 'تابع التعلّم',
    path: 'مسار التعلّم',
    units: 'وحدات تعليمية',
    completed: 'دروس مكتملة',
    minutes: 'دقيقة هذا الأسبوع',
    level: 'مستواك الحالي',
    beginner: 'مبتدئ A1',
    weekly: 'خطة أسبوعية مقترحة',
    weeklyText: 'دروس قصيرة • مراجعة متباعدة • تقدّمك محفوظ في حسابك',
    all: 'كل الدروس',
    vocab: 'المفردات',
    grammar: 'القواعد',
    quiz: 'اختبر فهمك',
    checkOne: 'صحّح هذا السؤال',
    checkAll: 'صحّح الاختبار كاملاً',
    next: 'السؤال التالي',
    finish: 'إنهاء الاختبار',
    retry: 'أعد المحاولة',
    correct: 'إجابة صحيحة',
    wrong: 'ليست الإجابة الصحيحة',
    explain: 'التوضيح',
    save: 'حفظ التقدم',
    saved: 'تم حفظ التقدم في حسابك',
    teacherTitle: 'مساحة المدرّس',
    teacherText:
      'يمكن للمدرّس استخدام مساحة مجانية ومشاركة رمز الإحالة مع طلابه.',
    code: 'رمز الإحالة التجريبي',
    copy: 'نسخ الرمز',
    locked: 'جميع الدروس والتدريبات وأدوات الاستماع متاحة مجاناً في هذه النسخة.',
    premium: 'المحتوى التعليمي المجاني',
    billing: 'الدفع الحقيقي متوقف. لن يتم تحصيل أي مبلغ.',
    demo: 'منصة مجانية',
    demoText:
      'حسابك يحفظ تقدّمك ويزامنه بين أجهزتك. جميع الدروس والأدوات مجانية.',
    menu: 'القائمة',
    search: 'ابحث عن درس أو كلمة',
    allDone: 'أحسنت! أتممت هذا الاختبار.',
    question: 'سؤال',
    of: 'من',
    choose: 'اختر إجابة للمتابعة.',
    lang: 'اللغة',
    reset: 'إعادة ضبط تقدم التجربة',
    resetConfirm: 'هل تريد مسح تقدم التجربة المحفوظ على هذا الجهاز؟',
  },
  en: {
    brand: 'Orr French Learning Platform',
    subtitle: 'Your French journey, with confidence',
    home: 'Home',
    course: 'Curriculum',
    practice: 'Practice',
    progress: 'My progress',
    teacher: 'For teachers',
    welcome: 'Bonjour! Welcome to your French journey',
    intro:
      'From the basics to level C1 and DELF exam preparation, one step at a time.',
    start: 'Start learning',
    resume: 'Continue learning',
    path: 'Learning path',
    units: 'Learning units',
    completed: 'Lessons completed',
    minutes: 'Minutes this week',
    level: 'Your current level',
    beginner: 'Beginner A1',
    weekly: 'Suggested weekly plan',
    weeklyText: 'Short lessons • Spaced revision • Progress saved to your account',
    all: 'All lessons',
    vocab: 'Vocabulary',
    grammar: 'Grammar',
    quiz: 'Check your understanding',
    checkOne: 'Check this answer',
    checkAll: 'Check all answers',
    next: 'Next question',
    finish: 'Finish quiz',
    retry: 'Try again',
    correct: 'Correct answer',
    wrong: 'Not quite',
    explain: 'Explanation',
    save: 'Save progress',
    saved: 'Progress saved to your account',
    teacherTitle: 'Teacher space',
    teacherText:
      'Teachers can use a free account and share a referral code with students.',
    code: 'Demo referral code',
    copy: 'Copy code',
    locked: 'All lessons, exercises and listening tools are free in this version.',
    premium: 'Free learning content',
    billing: 'Live payments are disabled. No charge will be made.',
    demo: 'Free platform',
    demoText:
      'Your account saves and syncs your progress across devices. All lessons and tools are free.',
    menu: 'Menu',
    search: 'Search lessons or words',
    allDone: 'Great work! You completed this quiz.',
    question: 'Question',
    of: 'of',
    choose: 'Choose an answer to continue.',
    lang: 'Language',
    reset: 'Reset demo progress',
    resetConfirm: 'Clear saved demo progress on this device?',
  },
  fr: {
    brand: 'Plateforme Orr pour apprendre le français',
    subtitle: 'Votre parcours en français',
    home: 'Accueil',
    course: 'Programme',
    practice: 'Exercices',
    progress: 'Ma progression',
    teacher: 'Enseignants',
    welcome: 'Bonjour ! Bienvenue dans votre parcours',
    intro:
      'Des bases au niveau C1 et à la préparation au DELF, pas à pas.',
    start: 'Commencer',
    resume: 'Continuer',
    path: 'Parcours',
    units: 'Unités',
    completed: 'Leçons terminées',
    minutes: 'Minutes cette semaine',
    level: 'Votre niveau',
    beginner: 'Débutant A1',
    weekly: 'Plan hebdomadaire conseillé',
    weeklyText: 'Leçons courtes • Révision espacée • Progrès sauvegardés',
    all: 'Toutes les leçons',
    vocab: 'Vocabulaire',
    grammar: 'Grammaire',
    quiz: 'Vérifier vos acquis',
    checkOne: 'Corriger cette réponse',
    checkAll: 'Corriger tout le test',
    next: 'Question suivante',
    finish: 'Terminer le test',
    retry: 'Réessayer',
    correct: 'Bonne réponse',
    wrong: 'Pas tout à fait',
    explain: 'Explication',
    save: 'Enregistrer',
    saved: 'Progression enregistrée dans votre compte',
    teacherTitle: 'Espace enseignant',
    teacherText:
      'Les enseignants peuvent utiliser un compte gratuit et partager un code de parrainage.',
    code: 'Code de démonstration',
    copy: 'Copier le code',
    locked: 'Toutes les leçons, activités et outils audio sont gratuits dans cette version.',
    premium: 'Contenu pédagogique gratuit',
    billing: 'Les paiements réels sont désactivés. Aucun prélèvement.',
    demo: 'Plateforme gratuite',
    demoText:
      'Votre compte enregistre et synchronise votre progression. Toutes les leçons sont gratuites.',
    menu: 'Menu',
    search: 'Rechercher une leçon ou un mot',
    allDone: 'Bravo ! Test terminé.',
    question: 'Question',
    of: 'sur',
    choose: 'Choisissez une réponse pour continuer.',
    lang: 'Langue',
    reset: 'Réinitialiser la progression',
    resetConfirm: 'Effacer la progression enregistrée sur cet appareil ?',
  },
};
type OriginalTrack = { name: string; url: string; unit: number; };
const originalAudioManifest: OriginalTrack[] = [
  { name: '01 · Section 1B', url: './resources/audio/01.mp3', unit: 1 },
  { name: '02 · Section 3A', url: './resources/audio/02.mp3', unit: 1 },
  { name: '03 · Section 3B', url: './resources/audio/03.mp3', unit: 1 },
  { name: '04 · Section 4B', url: './resources/audio/04.mp3', unit: 1 },
  { name: '05 · Section 4C', url: './resources/audio/05.mp3', unit: 1 },
  { name: '06 · Section 5A', url: './resources/audio/06.mp3', unit: 1 },
  { name: '07 · Section 5B', url: './resources/audio/07.mp3', unit: 1 },
  { name: '08 · Section 8C', url: './resources/audio/08.mp3', unit: 1 },
  { name: '09 · Section 10A', url: './resources/audio/09.mp3', unit: 1 },
  { name: '10 · Ex. 5', url: './resources/audio/10.mp3', unit: 1 },
  { name: '11 · Lexique 4', url: './resources/audio/11.mp3', unit: 1 },
  { name: '12 · Prosodie 1', url: './resources/audio/12.mp3', unit: 1 },
  { name: '13 · Prosodie 2', url: './resources/audio/13.mp3', unit: 1 },
  { name: '14 · Prosodie 3', url: './resources/audio/14.mp3', unit: 1 },
  { name: '15 · Prosodie 4', url: './resources/audio/15.mp3', unit: 1 },
  { name: '16 · Prosodie 5', url: './resources/audio/16.mp3', unit: 1 },
  { name: '17 · Phonétique 6', url: './resources/audio/17.mp3', unit: 1 },
  { name: '18 · Phonétique 7', url: './resources/audio/18.mp3', unit: 1 },
  { name: '19 · Phonie-Graphie 9', url: './resources/audio/19.mp3', unit: 1 },
  { name: '20 · Section 1C', url: './resources/audio/20.mp3', unit: 2 },
  { name: '21 · Section 5A', url: './resources/audio/21.mp3', unit: 2 },
  { name: '22 · Ex. 1', url: './resources/audio/22.mp3', unit: 2 },
  { name: '23 · Lexique 4', url: './resources/audio/23.mp3', unit: 2 },
  { name: '24 · Phonétique 1', url: './resources/audio/24.mp3', unit: 2 },
  { name: '25 · Phonétique 2', url: './resources/audio/25.mp3', unit: 2 },
  { name: '26 · Phonétique 3', url: './resources/audio/26.mp3', unit: 2 },
  { name: '27 · Phonie-Graphie 1', url: './resources/audio/27.mp3', unit: 2 },
  { name: '28 · Phonie-Graphie 2', url: './resources/audio/28.mp3', unit: 2 },
  { name: '29 · Prosodie 3', url: './resources/audio/29.mp3', unit: 2 },
  { name: '30 · Prosodie 3', url: './resources/audio/30.mp3', unit: 2 },
  { name: '31 · Section 3B', url: './resources/audio/31.mp3', unit: 3 },
  { name: '32 · Section 4D', url: './resources/audio/32.mp3', unit: 3 },
  { name: '33 · Ex. 1', url: './resources/audio/33.mp3', unit: 3 },
  { name: '34 · Phonétique A1', url: './resources/audio/34.mp3', unit: 3 },
  { name: '35 · Phonétique A2', url: './resources/audio/35.mp3', unit: 3 },
  { name: '36 · Phonétique A3', url: './resources/audio/36.mp3', unit: 3 },
  { name: '37 · Phonie-Graphie B4', url: './resources/audio/37.mp3', unit: 3 },
  { name: '38 · Prosodie C5', url: './resources/audio/38.mp3', unit: 3 },
  { name: '39 · Prosodie C6', url: './resources/audio/39.mp3', unit: 3 },
  { name: '40 · Section 4C', url: './resources/audio/40.mp3', unit: 4 },
  { name: '41 · Section 6B', url: './resources/audio/41.mp3', unit: 4 },
  { name: '42 · Lexique 5', url: './resources/audio/42.mp3', unit: 4 },
  { name: '43 · Phonétique 1', url: './resources/audio/43.mp3', unit: 4 },
  { name: '44 · Phonétique 2', url: './resources/audio/44.mp3', unit: 4 },
  { name: '45 · Phonétique 4', url: './resources/audio/45.mp3', unit: 4 },
  { name: '46 · Phonétique 5', url: './resources/audio/46.mp3', unit: 4 },
  { name: '47 · Prosodie 6', url: './resources/audio/47.mp3', unit: 4 },
  { name: '48 · Prosodie 7', url: './resources/audio/48.mp3', unit: 4 },
  { name: '49 · Prosodie 8', url: './resources/audio/49.mp3', unit: 4 },
  { name: '50 · Phonie-Graphie 9', url: './resources/audio/50.mp3', unit: 4 },
  { name: '51 · Section 1C', url: './resources/audio/51.mp3', unit: 5 },
  { name: '52 · Section 2C', url: './resources/audio/52.mp3', unit: 5 },
  { name: '53 · Section 3B', url: './resources/audio/53.mp3', unit: 5 },
  { name: '54 · Section 4B', url: './resources/audio/54.mp3', unit: 5 },
  { name: '55 · EX. 2', url: './resources/audio/55.mp3', unit: 5 },
  { name: '56 · EX. 2', url: './resources/audio/56.mp3', unit: 5 },
  { name: '57 · Lexique Exercice 6', url: './resources/audio/57.mp3', unit: 5 },
  { name: '58 · Lexique Exercice 8', url: './resources/audio/58.mp3', unit: 5 },
  { name: '59 · Prosodie 1A', url: './resources/audio/59.mp3', unit: 5 },
  { name: '60 · Prosodie 1B', url: './resources/audio/60.mp3', unit: 5 },
  { name: '61 · Prosodie 2A', url: './resources/audio/61.mp3', unit: 5 },
  { name: '62 · Prosodie 2B', url: './resources/audio/62.mp3', unit: 5 },
  { name: '63 · Prosodie 3', url: './resources/audio/63.mp3', unit: 5 },
  { name: '64 · Phonétique 4', url: './resources/audio/64.mp3', unit: 5 },
  { name: '65 · Phonétique 5A', url: './resources/audio/65.mp3', unit: 5 },
  { name: '66 · Phonétique 6', url: './resources/audio/66.mp3', unit: 5 },
  { name: '67 · Phonie-Graphie 7', url: './resources/audio/67.mp3', unit: 5 },
  { name: '68 · Section 1C', url: './resources/audio/68.mp3', unit: 6 },
  { name: '69 · Section 2C', url: './resources/audio/69.mp3', unit: 6 },
  { name: '70 · Section 3B', url: './resources/audio/70.mp3', unit: 6 },
  { name: '71 · Section 8B', url: './resources/audio/71.mp3', unit: 6 },
  { name: '72 · Phonétique 1', url: './resources/audio/72.mp3', unit: 6 },
  { name: '73 · Phonétique 2A', url: './resources/audio/73.mp3', unit: 6 },
  { name: '74 · Phonétique 3', url: './resources/audio/74.mp3', unit: 6 },
  { name: '75 · Phonétique 4', url: './resources/audio/75.mp3', unit: 6 },
  { name: '76 · Prosodie 5', url: './resources/audio/76.mp3', unit: 6 },
  { name: '77 · Prosodie 6', url: './resources/audio/77.mp3', unit: 6 },
  { name: '78 · Phonie-Graphie 7', url: './resources/audio/78.mp3', unit: 6 },
  { name: '79 · Section 1C', url: './resources/audio/79.mp3', unit: 7 },
  { name: '80 · Section 2C', url: './resources/audio/80.mp3', unit: 7 },
  { name: '81 · Section 5A', url: './resources/audio/81.mp3', unit: 7 },
  { name: '82 · Section 6A', url: './resources/audio/82.mp3', unit: 7 },
  { name: '83 · Phonétique 1', url: './resources/audio/83.mp3', unit: 7 },
  { name: '84 · Phonétique 2', url: './resources/audio/84.mp3', unit: 7 },
  { name: '85 · Phonétique 3', url: './resources/audio/85.mp3', unit: 7 },
  { name: '86 · Prosodie 4', url: './resources/audio/86.mp3', unit: 7 },
  { name: '87 · Prosodie 5', url: './resources/audio/87.mp3', unit: 7 },
  { name: '88 · Phono-Graphie 6', url: './resources/audio/88.mp3', unit: 7 },
  { name: '89 · Section 1C', url: './resources/audio/89.mp3', unit: 8 },
  { name: '90 · Section 2C', url: './resources/audio/90.mp3', unit: 8 },
  { name: '91 · Section 3B', url: './resources/audio/91.mp3', unit: 8 },
  { name: '92 · Section 3C', url: './resources/audio/92.mp3', unit: 8 },
  { name: '93 · Section 5B', url: './resources/audio/93.mp3', unit: 8 },
  { name: '94 · EX. 1', url: './resources/audio/94.mp3', unit: 8 },
  { name: '95 · Lexique 6', url: './resources/audio/95.mp3', unit: 8 },
  { name: '96 · Phonétique 1', url: './resources/audio/96.mp3', unit: 8 },
  { name: '97 · Phonétique 2', url: './resources/audio/97.mp3', unit: 8 },
  { name: '98 · Phonétique 3', url: './resources/audio/98.mp3', unit: 8 },
  { name: '99 · Phonétique 4', url: './resources/audio/99.mp3', unit: 8 },
  { name: '100 · Phonétique 5', url: './resources/audio/100.mp3', unit: 8 },
  { name: '101 · Phonie-Graphie 6', url: './resources/audio/101.mp3', unit: 8 },
  { name: '102 · Prosodie 7', url: './resources/audio/102.mp3', unit: 8 },
  { name: '103 · Prosodie 8', url: './resources/audio/103.mp3', unit: 8 },
  { name: '104 · DELF A1 · Exercice 1', url: './resources/audio/104.mp3', unit: 9 },
  { name: '105 · DELF A1 · Exercice 2', url: './resources/audio/105.mp3', unit: 9 },
  { name: '106 · DELF A1 · Exercice 3', url: './resources/audio/106.mp3', unit: 9 },
  { name: '107 · DELF A1 · Exercice 4', url: './resources/audio/107.mp3', unit: 9 }
];
const initialProgress = () => {
  try {
    return JSON.parse(localStorage.getItem('urfre-test-progress') || '{}');
  } catch {
    return {};
  }
};

const CEFR_TRACKS = [
 {id:'Pré-A1',title:'التمهيدي',fr:'Premiers pas',band:'قبل A1',tone:'foundation',summary:'الحروف والأصوات والتحيات والأرقام والتعريف بالنفس.',modules:['الأبجدية والأصوات الفرنسية','التحيات والتعارف','الأرقام والوقت','الأسرة والأشياء اليومية','مراجعة وتمهيد إلى A1'],outcome:'فهم التعليمات والعبارات القصيرة وتقديم النفس بجمل بسيطة.'},
 {id:'A1',title:'المبتدئ',fr:'Utilisateur élémentaire',band:'A1',tone:'beginner',summary:'التواصل في المواقف اليومية الأساسية وبناء الجمل الأولى.',modules:['التعارف والمعلومات الشخصية','الأسرة والسكن والمدينة','الوقت والمواعيد والحياة اليومية','الطعام والتسوق والخدمات','القواعد الأساسية والأفعال والضمائر','الاستماع والقراءة والكتابة والمحادثة','مراجعة شاملة ومحاكاة مواقف الحياة'],outcome:'التعامل مع عبارات مألوفة ومواقف بسيطة وتقديم معلومات شخصية.'},
 {id:'A2',title:'ما قبل المتوسط',fr:'Utilisateur élémentaire',band:'A2',tone:'elementary',summary:'توسيع التواصل إلى السفر والعمل والخدمات ووصف التجارب.',modules:['السفر والتنقل والإقامة','الصحة والمواعيد والخدمات العامة','العمل والدراسة والروتين','الماضي القريب والماضي المركب والمستقبل القريب','المقارنة والكمية والضمائر','رسائل قصيرة ووصف تجربة','فهم إعلانات ومحادثات يومية'],outcome:'التواصل في المهام الروتينية ووصف الخلفية والاحتياجات المباشرة.'},
 {id:'B1',title:'المتوسط',fr:'Utilisateur indépendant',band:'B1',tone:'intermediate',summary:'الاستقلال اللغوي وفهم النصوص والمواقف المعتادة وإبداء الرأي.',modules:['السرد في الماضي والحاضر والمستقبل','إبداء الرأي وتبرير الموقف','الأخبار والإعلام والمجتمع','الدراسة والعمل والإجراءات الإدارية','الروابط المنطقية والجمل المركبة','كتابة رسالة رسمية ومقال قصير','مناقشة موضوعات مألوفة وعرض تجربة'],outcome:'التعامل مع معظم المواقف أثناء السفر والدراسة والحياة اليومية.'},
 {id:'B2',title:'فوق المتوسط',fr:'Utilisateur indépendant avancé',band:'B2 · DELF',tone:'advanced',summary:'حجاج متماسك وفهم نصوص معقدة والاستعداد المكثف لـ DELF B2.',modules:['بناء الحجة والرأي المضاد','فهم المقالات والتقارير والمقابلات','الروابط المتقدمة والأسلوب الرسمي','كتابة مقال حجاجي ورسالة رسمية','العروض الشفوية والنقاش والمناظرة','تحليل وثائق صوتية ومرئية','محاكاة مهام DELF B2 الأربع'],outcome:'التفاعل بطلاقة نسبية والدفاع عن الرأي وكتابة نص واضح ومفصل.'},
 {id:'C1',title:'المتقدم',fr:'Utilisateur expérimenté',band:'C1',tone:'expert',summary:'الطلاقة والدقة والمرونة الأكاديمية والمهنية.',modules:['الفروق الدقيقة والسجل اللغوي','الاستماع إلى محاضرات ونقاشات طويلة','تحليل الخطاب والبلاغة والأسلوب','كتابة تقارير وأبحاث ومقالات متقدمة','التلخيص وإعادة الصياغة والتركيب','التقديم الأكاديمي والتفاوض','مشروعات لغوية وتقييم نهائي متقدم'],outcome:'استخدام اللغة بمرونة وفاعلية في السياقات الأكاديمية والمهنية والاجتماعية.'}
];
const PRE_A1_DETAILS: Record<string, { objective: string; explanation: string; phrases: { fr: string; ar: string; note: string }[]; dialogue: string; translation: string; practice: string[]; pronunciation: string }> = {
  'pre-a1-01': { objective:'فهم تعليمات الدرس والتمييز بين الاستماع والتكرار والقراءة والكتابة وطلب المساعدة.', explanation:'في الصف ستسمع أفعالاً بصيغة الأمر. Écoutez تعني استمعوا، Répétez تعني كرّروا، Regardez تعني انظروا، Lisez تعني اقرأوا، Écrivez تعني اكتبوا. تعلّم العبارة كما تسمعها. Je ne comprends pas تعني «لا أفهم»، وPouvez-vous répéter ? تعني هل يمكنكم التكرار؟', phrases:[{fr:'Écoutez, s’il vous plaît.',ar:'استمعوا من فضلكم.',note:'تعليمات للاستماع.'},{fr:'Répétez après moi.',ar:'كرّروا بعدي.',note:'après moi = بعدي.'},{fr:'Ouvrez le livre à la page deux.',ar:'افتحوا الكتاب على الصفحة الثانية.',note:'à la page = في الصفحة.'},{fr:'Je ne comprends pas.',ar:'أنا لا أفهم.',note:'اطلب التوضيح.'},{fr:'Pouvez-vous répéter ?',ar:'هل يمكنكم التكرار؟',note:'سؤال مهذب.'}], dialogue:'Professeur : Bonjour ! Ouvrez votre livre, s’il vous plaît.\nÉtudiant : Pardon, je ne comprends pas.\nProfesseur : Regardez la page deux.\nÉtudiant : Pouvez-vous répéter ?\nProfesseur : Oui. Écoutez et répétez.', translation:'المعلم: مرحباً! افتحوا كتابكم من فضلكم.\nالطالب: عذراً، أنا لا أفهم.\nالمعلم: انظروا إلى الصفحة الثانية.\nالطالب: هل يمكنكم التكرار؟\nالمعلم: نعم. استمعوا وكرّروا.', practice:['استمع إلى خمس تعليمات وحاول تنفيذها دون ترجمة.','قل بصوتك: Je ne comprends pas, pouvez-vous répéter ?','اكتب ثلاث تعليمات تستعملها في الصف.'], pronunciation:'في Écoutez قد يحدث وصل صوتي مع الكلمة التالية إذا بدأت بحرف صوتي. لا تنطق الحروف النهائية آلياً.' },
  'pre-a1-02': { objective:'اختيار التحية والتوديع بحسب الوقت والعلاقة والسياق.', explanation:'Bonjour تحية نهارية عامة وتستعمل عند دخول متجر أو مكتب. Bonsoir للمساء. Salut غير رسمية بين الأصدقاء وقد تعني أهلاً أو وداعاً. Au revoir للتوديع، وÀ bientôt تعني أراك قريباً. بدء الحديث بـ Bonjour في الأماكن العامة بفرنسا عادة اجتماعية مهمة.', phrases:[{fr:'Bonjour, Madame.',ar:'مرحباً سيدتي.',note:'مهذبة ورسمية.'},{fr:'Bonsoir, Monsieur.',ar:'مساء الخير سيدي.',note:'للمساء.'},{fr:'Salut ! Ça va ?',ar:'أهلاً! كيف الحال؟',note:'ودية.'},{fr:'Au revoir et bonne journée !',ar:'إلى اللقاء ويوماً سعيداً!',note:'توديع نهاري.'},{fr:'À demain !',ar:'أراك غداً!',note:'عند توقع اللقاء غداً.'}], dialogue:'A : Bonjour, Madame !\nB : Bonjour ! Comment allez-vous ?\nA : Très bien, merci. Et vous ?\nB : Très bien. Bonne journée !\nA : Merci, au revoir !', translation:'أ: مرحباً سيدتي!\nب: مرحباً! كيف حالك؟\nأ: بخير جداً، شكراً. وأنت؟\nب: بخير جداً. يوماً سعيداً!\nأ: شكراً، إلى اللقاء!', practice:['اختر تحية مناسبة عند دخول مخبز صباحاً.','مثّل حواراً مع صديق مستخدماً Salut وÀ bientôt.','سجّل تحية صباحية ومسائية وتوديعاً.'], pronunciation:'في Bonjour يوجد صوت أنفي في bon؛ لا تنطق n نوناً كاملة.' },
  'pre-a1-03': { objective:'التعرّف إلى أسماء الحروف الـ26 وتهجئة الاسم والبريد الإلكتروني.', explanation:'الأبجدية الفرنسية تتكون من 26 حرفاً. اسم الحرف هو ما تقوله عند التهجئة، أما صوته داخل الكلمة فقد يتغير بحسب الحروف المجاورة. تعلّم الأبجدية في مجموعات. للسؤال عن التهجئة قل Comment ça s’écrit ? وللطلب قل Épelez, s’il vous plaît.', phrases:[{fr:'Comment vous appelez-vous ?',ar:'ما اسمك؟ بصيغة رسمية.',note:'للتعارف.'},{fr:'Comment ça s’écrit ?',ar:'كيف تُكتب؟',note:'سؤال عن التهجئة.'},{fr:'Ça s’écrit K-A-R-I-M.',ar:'تُكتب: K-A-R-I-M.',note:'تهجئة حرفاً حرفاً.'},{fr:'Mon prénom est…',ar:'اسمي الأول هو…',note:'prénom = الاسم الأول.'},{fr:'Mon nom de famille est…',ar:'اسم عائلتي هو…',note:'nom de famille = اللقب.'}], dialogue:'A : Quel est votre prénom ?\nB : Karim.\nA : Comment ça s’écrit ?\nB : K – A – R – I – M.\nA : Merci. Et votre nom ?', translation:'أ: ما اسمك الأول؟\nب: كريم.\nأ: كيف يُكتب؟\nب: K – A – R – I – M.\nأ: شكراً. وما اسم عائلتك؟', practice:['هجّ اسمك الأول واسم العائلة بالفرنسية.','اكتب الأبجدية من A إلى Z ثم اقرأها.','تدرّب على السؤال Comment ça s’écrit ?'], pronunciation:'انتبه خصوصاً إلى E وG وJ وU وR. استمع إلى ناطق فرنسي وكرّر أسماء الحروف.' },
  'pre-a1-04': { objective:'تمييز حروف العلة والتدرّب على U وOU وÉ وÈ.', explanation:'حروف العلة الأساسية a, e, i, o, u، ويعمل y حرف علة في كلمات كثيرة. é غالباً صوت مغلق، وè وê أكثر انفتاحاً. الفرق بين U وOU مهم: في U قرّب الشفتين كما في «و» وحاول إبقاء اللسان في وضع «إي»، أما OU فهو صوت «و» واضح. لا تعتمد على النقل العربي وحده.', phrases:[{fr:'tu / tout',ar:'أنت / كلّ أو تماماً',note:'U يختلف عن OU.'},{fr:'rue / roue',ar:'شارع / عجلة',note:'فرق صوتي يغيّر المعنى.'},{fr:'été',ar:'الصيف.',note:'حرف é مرتان.'},{fr:'père',ar:'أب.',note:'è أكثر انفتاحاً.'},{fr:'merci',ar:'شكراً.',note:'استمع إلى i في النهاية.'}], dialogue:'A : Tu habites dans cette rue ?\nB : Oui, j’habite rue Victor-Hugo.\nA : Tout près de la gare ?\nB : Oui, tout près.', translation:'أ: هل تسكن في هذا الشارع؟\nب: نعم، أسكن في شارع فيكتور هوغو.\nأ: قريب جداً من المحطة؟\nب: نعم، قريب جداً.', practice:['كرّر tu/tout وrue/roue خمس مرات.','استمع إلى été وpère وmerci وسجّل صوتك.','حدّد العلامة الصوتية في école وmère وhôtel.'], pronunciation:'التدريب السمعي أهم من الكتابة العربية. قارن وضع الشفتين وطول الصوت، ولا تضف حركة عربية بعد كل حرف ساكن.' },
  'pre-a1-05': { objective:'فهم الأرقام 0–20 واستعمالها في العمر والعدّ.', explanation:'احفظ الأرقام في مجموعات: 0–5، 6–10، 11–16، 17–20. الأرقام 17–19 تُبنى بتركيب dix مع الرقم: dix-sept, dix-huit, dix-neuf. عند ذكر العمر نستعمل avoir: J’ai vingt ans وليس Je suis vingt ans.', phrases:[{fr:'zéro, un, deux, trois, quatre, cinq',ar:'صفر إلى خمسة.',note:'ابدأ ببطء.'},{fr:'six, sept, huit, neuf, dix',ar:'ستة إلى عشرة.',note:'تدرّب على النطق.'},{fr:'onze, douze, treize, quatorze, quinze',ar:'أحد عشر إلى خمسة عشر.',note:'أشكال خاصة.'},{fr:'seize, dix-sept, dix-huit, dix-neuf, vingt',ar:'ستة عشر إلى عشرين.',note:'تركيب dix-sept إلى dix-neuf.'},{fr:'J’ai dix-huit ans.',ar:'عمري ثماني عشرة سنة.',note:'avoir للعمر.'}], dialogue:'A : Quel âge as-tu ?\nB : J’ai dix-huit ans. Et toi ?\nA : J’ai vingt ans.\nB : Très bien !', translation:'أ: كم عمرك؟\nب: عمري ثماني عشرة سنة. وأنت؟\nأ: عمري عشرون سنة.\nب: جيد جداً!', practice:['اكتب الأرقام من zéro إلى vingt دون النظر.','قل عمرك مستخدماً J’ai … ans.','استمع إلى أرقام عشوائية واكتبها.'], pronunciation:'نطق x في six وdix يتغير بحسب موقعها. تعلّم الرقم داخل عبارة قصيرة.' },
  'pre-a1-06': { objective:'قراءة الأعداد حتى 100 وتكوين العشرات.', explanation:'العشرات: vingt 20، trente 30، quarante 40، cinquante 50، soixante 60. في فرنسا: soixante-dix = 70، quatre-vingts = 80، quatre-vingt-dix = 90. نكتب vingt et un للواحد والعشرين. quatre-vingts تأخذ s في 80 المستقلة، وتفقدها إذا تبعها رقم: quatre-vingt-deux.', phrases:[{fr:'vingt et un',ar:'واحد وعشرون.',note:'et بين العشرين والواحد.'},{fr:'trente-cinq',ar:'خمسة وثلاثون.',note:'العشرات ثم الآحاد.'},{fr:'soixante-dix',ar:'سبعون.',note:'60 + 10.'},{fr:'quatre-vingts',ar:'ثمانون.',note:'أربعة في عشرين.'},{fr:'quatre-vingt-dix',ar:'تسعون.',note:'ثمانون + عشرة.'}], dialogue:'A : Combien coûte ce livre ?\nB : Il coûte vingt-huit euros.\nA : Et ce dictionnaire ?\nB : Quarante euros.', translation:'أ: كم سعر هذا الكتاب؟\nب: سعره ثمانية وعشرون يورو.\nأ: وهذا القاموس؟\nب: أربعون يورو.', practice:['اكتب 21 و34 و57 و70 و80 و95 بالكلمات.','اقرأ 28 € و43 € و79 € بصوت مرتفع.','استمع إلى رقم هاتف وقسّمه إلى مجموعات.'], pronunciation:'حافظ على إيقاع واضح في الأعداد المركبة، ولا تتوقف بين كل مقطع.' },
  'pre-a1-07': { objective:'السؤال عن الاسم والتعريف بالنفس بجمل قصيرة.', explanation:'Je تعني أنا، وTu تعني أنت بصورة غير رسمية. Je m’appelle… تعني اسمي… وComment tu t’appelles ? تعني ما اسمك؟ في الموقف الرسمي نقول Comment vous appelez-vous ? احفظ التركيب m’appelle كاملاً؛ الفعل s’appeler انعكاسي.', phrases:[{fr:'Je m’appelle Karim.',ar:'اسمي كريم.',note:'التعريف الأساسي.'},{fr:'Et vous ?',ar:'وأنت؟ بصيغة رسمية.',note:'إعادة السؤال بأدب.'},{fr:'Moi, c’est Nadia.',ar:'أنا ناديا.',note:'صيغة محادثة.'},{fr:'Enchanté / Enchantée.',ar:'تشرفت بمعرفتك.',note:'تتغير الكتابة بحسب المتحدث.'},{fr:'Quel est votre prénom ?',ar:'ما اسمك الأول؟',note:'سؤال رسمي.'}], dialogue:'A : Bonjour ! Je m’appelle Nadia. Et toi ?\nB : Moi, c’est Karim.\nA : Enchantée !\nB : Enchanté. Tu habites ici ?', translation:'أ: مرحباً! اسمي ناديا. وأنت؟\nب: أنا كريم.\nأ: تشرفت بمعرفتك!\nب: وأنا أيضاً. هل تسكن هنا؟', practice:['قدّم نفسك في أربع جمل.','اكتب سؤال الاسم بصيغتي tu وvous.','سجّل حوار تعارف مدته 20 ثانية.'], pronunciation:'في Je m’appelle لا تفصل m’ عن appelle. انتبه إلى صوت é في Enchanté.' },
  'pre-a1-08': { objective:'استعمال عبارات الأدب والاعتذار وطلب المساعدة.', explanation:'Merci تعني شكراً، وMerci beaucoup شكراً جزيلاً. S’il vous plaît للموقف الرسمي أو الجمع، وS’il te plaît لصديق. Pardon للاعتذار أو طلب المرور، وExcusez-moi لجذب الانتباه بأدب. يمكن الرد على Merci بـ De rien أو Je vous en prie.', phrases:[{fr:'Merci beaucoup.',ar:'شكراً جزيلاً.',note:'امتنان.'},{fr:'S’il vous plaît.',ar:'من فضلكم / من فضلك.',note:'رسمي أو جمع.'},{fr:'S’il te plaît.',ar:'من فضلك.',note:'غير رسمي.'},{fr:'Excusez-moi, où est la gare ?',ar:'عذراً، أين محطة القطار؟',note:'طلب مساعدة.'},{fr:'Je vous en prie.',ar:'على الرحب والسعة.',note:'رد مهذب.'}], dialogue:'A : Excusez-moi, vous avez l’heure ?\nB : Oui, il est dix heures.\nA : Merci beaucoup !\nB : Je vous en prie.\nA : Bonne journée !', translation:'أ: عذراً، هل تعرف الوقت؟\nب: نعم، الساعة العاشرة.\nأ: شكراً جزيلاً!\nب: على الرحب والسعة.\nأ: يوماً سعيداً!', practice:['اكتب طلبين: لصديق ولموظف رسمي.','أكمل حواراً باستخدام Merci وDe rien.','مثّل موقف طلب المساعدة في محطة القطار.'], pronunciation:'S’il vous plaît تُقال بإيقاع متصل. انطق vous بوضوح ولا تضف صوتاً بعد t في plaît.' },
  'pre-a1-09': { objective:'تسمية أدوات الصف واستعمال un وune.', explanation:'الأسماء الفرنسية لها جنس نحوي: مذكر أو مؤنث. نستعمل un مع المذكر مثل un livre، وune مع المؤنث مثل une table. احفظ الاسم مع أداته. للسؤال Qu’est-ce que c’est ? أي ما هذا؟ والإجابة C’est un livre أو C’est une chaise.', phrases:[{fr:'un livre / un stylo',ar:'كتاب / قلم.',note:'مذكر: un.'},{fr:'un cahier',ar:'دفتر.',note:'مذكر.'},{fr:'une table / une chaise',ar:'طاولة / كرسي.',note:'مؤنث: une.'},{fr:'une porte',ar:'باب.',note:'مؤنث.'},{fr:'Qu’est-ce que c’est ?',ar:'ما هذا؟',note:'سؤال عن شيء.'}], dialogue:'A : Qu’est-ce que c’est ?\nB : C’est un livre.\nA : Et ça ?\nB : C’est une chaise.\nA : Merci !', translation:'أ: ما هذا؟\nب: هذا كتاب.\nأ: وهذا؟\nب: هذا كرسي.\nأ: شكراً!', practice:['صنّف عشرة أشياء حولك إلى un أو une.','اكتب خمس جمل تبدأ بـ C’est un… أو C’est une…','اسأل عن ثلاثة أشياء باستخدام Qu’est-ce que c’est ?'], pronunciation:'في une école قد يحدث وصل صوتي بين une وécole. استمع إلى العبارة كاملة.' },
  'pre-a1-10': { objective:'ذكر أيام الأسبوع والشهور والتعبير عن اليوم والتاريخ.', explanation:'أيام الأسبوع: lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche. الشهور من janvier إلى décembre. أسماء الأيام والشهور لا تبدأ بحرف كبير عادة. للسؤال قل Quel jour sommes-nous ? وللتاريخ Quelle est la date aujourd’hui ? نستعمل le قبل التاريخ: Nous sommes le 2 mai.', phrases:[{fr:'Aujourd’hui, nous sommes lundi.',ar:'اليوم الاثنين.',note:'aujourd’hui = اليوم.'},{fr:'Demain, c’est mardi.',ar:'غداً الثلاثاء.',note:'demain = غداً.'},{fr:'Hier, c’était dimanche.',ar:'أمس كان الأحد.',note:'hier = أمس.'},{fr:'Nous sommes le 5 juin.',ar:'نحن في الخامس من يونيو.',note:'صيغة التاريخ.'},{fr:'Mon anniversaire est en avril.',ar:'عيد ميلادي في أبريل.',note:'en مع الشهر.'}], dialogue:'A : Quel jour sommes-nous ?\nB : Nous sommes jeudi.\nA : Et demain ?\nB : Demain, c’est vendredi.\nA : Merci, à demain !', translation:'أ: أي يوم نحن؟\nب: اليوم الخميس.\nأ: وماذا عن الغد؟\nب: غداً الجمعة.\nأ: شكراً، أراك غداً!', practice:['قل أيام الأسبوع بالترتيب ثم بالعكس.','اكتب تاريخ اليوم بالفرنسية.','اكتب شهر ميلادك: Mon anniversaire est en…'], pronunciation:'في mercredi انطق المقاطع بانتظام ولا تحذف المقطع الأوسط.' },
  'pre-a1-11': { objective:'التحدث عن الأسرة واستعمال mon وma وmes.', explanation:'le père الأب، la mère الأم، le frère الأخ، la sœur الأخت، les parents الوالدان. صفات الملكية تتفق مع الشيء المملوك: mon père مذكر، ma mère مؤنث، mes parents جمع. قبل اسم مؤنث يبدأ بحرف صوتي نستعمل mon لتسهيل النطق: mon amie.', phrases:[{fr:'Voici ma famille.',ar:'هذه أسرتي.',note:'voici = هذه.'},{fr:'Mon père s’appelle Ali.',ar:'اسم أبي علي.',note:'mon مع père.'},{fr:'Ma mère est gentille.',ar:'أمي لطيفة.',note:'ma مع mère.'},{fr:'J’ai un frère et une sœur.',ar:'لدي أخ وأخت.',note:'avoir للملكية.'},{fr:'Mes parents habitent en Irak.',ar:'والداي يسكنان في العراق.',note:'mes للجمع.'}], dialogue:'A : Tu as des frères et sœurs ?\nB : Oui, j’ai un frère et deux sœurs.\nA : Comment s’appelle ta sœur ?\nB : Elle s’appelle Lina.', translation:'أ: هل لديك إخوة وأخوات؟\nب: نعم، لدي أخ وأختان.\nأ: ما اسم أختك؟\nب: اسمها لينا.', practice:['ارسم شجرة عائلة واكتب أسماء أفرادها بالفرنسية.','اكتب أربع جمل مستخدماً mon وma وmes.','قدّم أسرتك شفهياً في 30 ثانية.'], pronunciation:'sœur تحتوي على صوت œ الذي لا يطابق صوتاً عربياً تماماً؛ استمع إلى النطق الأصلي.' },
  'pre-a1-12': { objective:'دمج التحية والاسم والعمر واللغة والمدينة في تقديم ذاتي.', explanation:'قدّم نفسك بجمل قصيرة مستقلة: Bonjour ! Je m’appelle… J’ai … ans. J’habite à… Je parle… ويمكن إضافة Je suis irakien / irakienne. العمر مع avoir: J’ai … ans، والسكن مع habiter: J’habite à… لا يلزم أن تكون الجمل طويلة؛ الأهم أن تكون صحيحة ومفهومة.', phrases:[{fr:'Bonjour, je m’appelle…',ar:'مرحباً، اسمي…',note:'التحية والاسم.'},{fr:'J’ai … ans.',ar:'عمري … سنة.',note:'الفعل avoir.'},{fr:'J’habite à Nancy.',ar:'أسكن في نانسي.',note:'à قبل المدينة.'},{fr:'Je parle arabe et un peu français.',ar:'أتحدث العربية وقليلاً من الفرنسية.',note:'un peu = قليلاً.'},{fr:'Enchanté de faire votre connaissance.',ar:'سعيد بالتعرّف إليك.',note:'صيغة موسعة.'}], dialogue:'A : Bonjour ! Vous pouvez vous présenter ?\nB : Bonjour. Je m’appelle Karim. J’ai trente ans.\nA : Où habitez-vous ?\nB : J’habite à Nancy. Je parle arabe et un peu français.\nA : Très bien. Enchantée !', translation:'أ: مرحباً! هل يمكنك تقديم نفسك؟\nب: مرحباً. اسمي كريم. عمري ثلاثون سنة.\nأ: أين تسكن؟\nب: أسكن في نانسي. أتحدث العربية وقليلاً من الفرنسية.\nأ: جيد جداً. تشرفت بمعرفتك!', practice:['اكتب نصاً من خمس جمل للتعريف بنفسك.','سجّل تقديمك الذاتي وحدد كلمتين تريد تحسين نطقهما.','أجب دون قراءة: Comment vous appelez-vous ? Quel âge avez-vous ? Où habitez-vous ? Quelles langues parlez-vous ?'], pronunciation:'اربط الكلمات في جمل طبيعية وحافظ على إيقاع هادئ. قسّم النص إلى مجموعات معنى قصيرة.' }
};

const OPEN_RESOURCES = [
 {name:'TV5MONDE – Apprendre le français',level:'A1–B2',type:'فيديو وتمارين تفاعلية',description:'تمارين مجانية مبنية على فيديوهات حقيقية للفهم السمعي والمفردات والقواعد.',url:'https://apprendre.tv5monde.com/ar?lang=fr'},
 {name:'Le français facile avec RFI',level:'A1–C2',type:'بودكاست وأخبار ونصوص',description:'مقاطع إذاعية أصلية وJournal en français facile ونصوص مرافقة وتمارين تصحيح ذاتي.',url:'https://francaisfacile.rfi.fr/fr/'},
 {name:'TV5MONDE – Enseigner',level:'A1.1–C2',type:'موارد وأوراق تعليمية',description:'مكتبة موارد مصنفة حسب المستوى والموضوع، مفيدة للمدرسين والمتعلمين.',url:'https://enseigner.tv5monde.com/fiches-pedagogiques-fle'},
 {name:'France Éducation international',level:'DELF A1–B2 / DALF C1–C2',type:'مرجع الامتحانات الرسمي',description:'مواصفات الامتحانات ومعلومات ونماذج منشورة للتحضير وفق الإطار الرسمي.',url:'https://www.france-education-international.fr/diplome/delf-tout-public'},
 {name:'Le Point du FLE',level:'A1–C1',type:'فهرس تمارين وقواعد',description:'روابط منتقاة لتدريبات القواعد والمفردات والاستماع والنطق والقراءة.',url:'https://www.lepointdufle.net/'},
 {name:'Bonjour de France',level:'A1–C1',type:'دروس وتمارين',description:'أنشطة إضافية للقواعد والمفردات والفهم مصنفة حسب المستوى.',url:'https://www.bonjourdefrance.com/'}
];
export default function App() {
  const [authUser, setAuthUser] = useState<any>(null);
  const [accountProfile, setAccountProfile] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState('');
  const [authName, setAuthName] = useState('');
  const [teacherRequest, setTeacherRequest] = useState(false);
  const [lang] = useState<Lang>('ar');
  const [section, setSection] = useState('home');

  const [deferredContent, setDeferredContent] = useState<DeferredContent>({});
  const {
    SEASONAL_QUIZ = [],
    SEASONAL_VOCABULARY = [],
    SEASONAL_EXERCISES = [],
    SEASONAL_SENTENCES = [],
    FRUITS = [],
    TRAVEL_WORDS = [],
    SHOPPING_WORDS = [],
    QUESTION_CATEGORIES = [],
    QUESTION_PHRASES = [],
    QUESTION_QUIZ = [],
    PRONOUN_GROUPS = [],
    PRONOUN_QUIZ = [],
    PARTITIVE_FORMS = [],
    PARTITIVE_RULES = [],
    PARTITIVE_QUIZ = [],
    VERB_INTRO = [],
    VERB_TABLES = [],
    VERB_RULES = [],
    VERB_QUIZ = [],
    PLACE_PREPOSITIONS = [],
    PLACE_CONTRACTED_ARTICLES = [],
    PLACE_USAGE_NOTES = [],
    PLACE_TEXTBOOK_EXERCISE = [],
    PLACE_QUIZ = [],
    CEST_IL_EST_RULES = [],
    CEST_IL_EST_COMPARISONS = [],
    CEST_IL_EST_TONIC_PRONOUNS = [],
    CEST_IL_EST_QUIZ = [],
    VOCABULARY_LIBRARY = [],
    GENDER_NOUNS = [],
    GENDER_PROFESSIONS = [],
    GENDER_PLURAL_GROUPS = [],
    GENDER_ADJECTIVE_EXAMPLES = [],
    GENDER_NUMBER_QUIZ = [],
    PODCAST = [],
  } = deferredContent;
  const A1_EXAM_MODELS = deferredContent.A1_EXAM_MODELS ?? [];

  const [vocabularyLevel, setVocabularyLevel] = useState('all');
  const [vocabularyCategory, setVocabularyCategory] = useState('all');
  const [vocabularySearch, setVocabularySearch] = useState('');
  const [lessonId, setLessonId] = useState('a1-01');
  const [selectedTrack, setSelectedTrack] = useState('A1');
  const [examSub, setExamSub] = useState<string | null>(null);
  const [examMode, setExamMode] = useState(false);

  const requiredContentKeys = sectionContentKeys(section, examMode);
  const contentMissing = requiredContentKeys.length > 0 && !requiredContentKeys.every(key => deferredContent[key] !== undefined);
  const [contentLoadError, setContentLoadError] = useState(false);
  const contentReady = !contentMissing;
  const contentLoading = contentMissing && !contentLoadError;
  const contentFailed = contentMissing && contentLoadError;

  const [tab, setTab] = useState<'vocab' | 'grammar' | 'quiz'>('vocab');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [progress, setProgress] =
    useState<Record<string, number>>(initialProgress);
  const [query, setQuery] = useState('');
  const [fruitQuery, setFruitQuery] = useState('');
  const [fruitMode, setFruitMode] = useState<'arfr' | 'frar' | 'write'>('arfr');
  const [fruitIndex, setFruitIndex] = useState(0);
  const [fruitChoice, setFruitChoice] = useState<number | null>(null);
  const [fruitText, setFruitText] = useState('');
  const [fruitChecked, setFruitChecked] = useState(false);
  const [fruitScore, setFruitScore] = useState(0);
  const [fruitDone, setFruitDone] = useState(false);
  const [practicalQuery, setPracticalQuery] = useState('');
  const [practicalMode, setPracticalMode] = useState<'arfr' | 'frar' | 'write'>('arfr');
  const [practicalIndex, setPracticalIndex] = useState(0);
  const [practicalChoice, setPracticalChoice] = useState<number | null>(null);
  const [practicalText, setPracticalText] = useState('');
  const [practicalChecked, setPracticalChecked] = useState(false);
  const [practicalScore, setPracticalScore] = useState(0);
  const [practicalDone, setPracticalDone] = useState(false);
  const [questionCategory, setQuestionCategory] = useState('كل العبارات');
  const [questionSearch, setQuestionSearch] = useState('');
  const [questionQuizIndex, setQuestionQuizIndex] = useState(0);
  const [questionQuizChoice, setQuestionQuizChoice] = useState<number | null>(null);
  const [questionQuizChecked, setQuestionQuizChecked] = useState(false);
  const [questionQuizScore, setQuestionQuizScore] = useState(0);
  const [questionQuizDone, setQuestionQuizDone] = useState(false);
  const [pronounQuizIndex,setPronounQuizIndex]=useState(0);
  const [pronounChoice,setPronounChoice]=useState<number|null>(null);
  const [pronounChecked,setPronounChecked]=useState(false);
  const [pronounScore,setPronounScore]=useState(0);
  const [pronounDone,setPronounDone]=useState(false);
  const [pronounSearch,setPronounSearch]=useState('');
  const [a11ModelIndex, setA11ModelIndex] = useState(0);
  const [a11Started, setA11Started] = useState(false);
  const [a11Answers, setA11Answers] = useState<Record<number, number>>({});
  const [a11Submitted, setA11Submitted] = useState(false);
  const [a11Scores, setA11Scores] = useState<Record<number, number>>({});
  const [a11QuestionSet, setA11QuestionSet] = useState<any[]>([]);
  const [a11Production, setA11Production] = useState({ writing: '', speaking: '' });
  const [a11TimeLeft, setA11TimeLeft] = useState(60 * 60);
  useEffect(() => {
    if (!a11Started || a11Submitted || a11TimeLeft <= 0) return;
    const timer = window.setInterval(() => setA11TimeLeft(value => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [a11Started, a11Submitted, a11TimeLeft]);
  useEffect(() => {
    if (!a11Started || a11Submitted || a11TimeLeft !== 0) return;
    const questions = a11QuestionSet.length ? a11QuestionSet : A1_EXAM_MODELS[a11ModelIndex].questions;
    const finalScore = questions.reduce((sum, question, index) => sum + (a11Answers[index] === question.answer ? 1 : 0), 0);
    setA11Scores(previous => ({ ...previous, [a11ModelIndex]: finalScore }));
    setA11Submitted(true);
    setNotice('انتهى وقت المحاكاة؛ تم تصحيح الإجابات التي أدخلتها حتى لحظة انتهاء الوقت.');
  }, [a11Started, a11Submitted, a11TimeLeft, a11QuestionSet, a11Answers, a11ModelIndex]);
  const [verbQuizIndex, setVerbQuizIndex] = useState(0);
  const [verbQuizChoice, setVerbQuizChoice] = useState<number | null>(null);
  const [verbQuizChecked, setVerbQuizChecked] = useState(false);
  const [verbQuizScore, setVerbQuizScore] = useState(0);
  const [verbQuizDone, setVerbQuizDone] = useState(false);
  const [partitiveIndex, setPartitiveIndex] = useState(0);
  const [partitiveChoice, setPartitiveChoice] = useState<number | null>(null);
  const [partitiveChecked, setPartitiveChecked] = useState(false);
  const [partitiveScore, setPartitiveScore] = useState(0);
  const [partitiveDone, setPartitiveDone] = useState(false);
  const [placeQuizIndex, setPlaceQuizIndex] = useState(0);
  const [placeChoice, setPlaceChoice] = useState<number | null>(null);
  const [placeChecked, setPlaceChecked] = useState(false);
  const [placeScore, setPlaceScore] = useState(0);
  const [placeDone, setPlaceDone] = useState(false);
  const [cestQuizIndex, setCestQuizIndex] = useState(0);
  const [cestChoice, setCestChoice] = useState<number | null>(null);
  const [cestChecked, setCestChecked] = useState(false);
  const [cestScore, setCestScore] = useState(0);
  const [cestDone, setCestDone] = useState(false);
  const [seasonFilter, setSeasonFilter] = useState('all');
  const [seasonQuery, setSeasonQuery] = useState('');
  const [seasonQuizIndex, setSeasonQuizIndex] = useState(0);
  const [seasonQuizAnswer, setSeasonQuizAnswer] = useState<number | null>(null);
  const [seasonQuizChecked, setSeasonQuizChecked] = useState(false);
  const [seasonQuizScore, setSeasonQuizScore] = useState(0);
  const [seasonQuizFinished, setSeasonQuizFinished] = useState(false);
  const [seasonPracticeMode, setSeasonPracticeMode] = useState<'meaning' | 'french' | 'fill' | 'write'>('meaning');
  const [seasonPracticeIndex, setSeasonPracticeIndex] = useState(0);
  const [seasonPracticeChoice, setSeasonPracticeChoice] = useState<number | null>(null);
  const [seasonPracticeText, setSeasonPracticeText] = useState('');
  const [seasonPracticeChecked, setSeasonPracticeChecked] = useState(false);
  const [seasonPracticeScore, setSeasonPracticeScore] = useState(0);
  const [seasonPracticeFinished, setSeasonPracticeFinished] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!contentMissing || contentLoadError) return;
    let active = true;
    loadSectionContent(section, examMode)
      .then(loaded => {
        if (active) setDeferredContent(current => ({ ...current, ...loaded }));
      })
      .catch(() => {
        if (active) {
          setContentLoadError(true);
          setNotice('تعذر تحميل محتوى هذا القسم. تحقق من الاتصال ثم أعد المحاولة.');
        }
      });
    return () => { active = false; };
  }, [section, examMode, contentMissing, contentLoadError]);
  useEffect(() => { setContentLoadError(false); }, [section, examMode]);

  const [learningStateReady, setLearningStateReady] = useState(false);
  const [learningSyncStatus, setLearningSyncStatus] = useState<'idle' | 'loading' | 'saving' | 'synced' | 'local'>('idle');
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const user = await auth.getUser();
        if (!active) return;
        setAuthUser(user);
        if (user) {
          const response = await api.get('/api/profile');
          if (!active) return;
          setAccountProfile(response.data.profile);
          setAuthName(response.data.profile?.displayName || user.name || '');
          try { localStorage.removeItem('ur-guest'); } catch { /* ignore */ }
        } else {
          try {
            if (localStorage.getItem('ur-guest') === '1') {
              setAuthUser({ guest: true, email: '' });
              setAccountProfile({ displayName: 'ضيف', role: 'student', guest: true });
            }
          } catch { /* ignore */ }
        }
      } catch { if (active) setAuthError('تعذر تحميل الحساب. حدّث الصفحة أو أعد تسجيل الدخول.'); }
      finally { if (active) setAuthLoading(false); }
    })();
    return () => { active = false; };
  }, []);
  useEffect(() => {
    let active = true;
    if (!authUser || !accountProfile || accountProfile.guest) {
      setLearningStateReady(false);
      setLearningSyncStatus('idle');
      return;
    }
    setLearningStateReady(false);
    setLearningSyncStatus('loading');
    api.get('/api/learning-state').then(response => {
      if (!active) return;
      const saved = response.data.state;
      if (saved) {
        if (saved.progress && typeof saved.progress === 'object') {
          setProgress(current => ({ ...current, ...saved.progress }));
        }
        if (saved.writing && typeof saved.writing === 'object') {
          setWriting(current => ({ ...current, ...saved.writing }));
        }
      }
      setLearningStateReady(true);
      setLearningSyncStatus('synced');
    }).catch(() => {
      if (!active) return;
      setLearningSyncStatus('local');
    });
    return () => { active = false; };
  }, [authUser, accountProfile]);
  const trk = useTracker();
  // توحيد التقدّم: الدروس المنجزة في المنهج تُسجّل في المتتبّع (مساري، المدرّس، المدرّس الذكي) والعكس
  const trkKey = Object.entries(trk.lessons).map(([k, v]) => k + ':' + v.score).join('|');
  useEffect(() => {
    const add: Record<string, number> = {};
    lessons.forEach(l => {
      const lp = findLessonPlus(String((l as { fr?: string }).fr || ''));
      if (!lp) return;
      const rec = trk.lessons[lp.id];
      if (progress[l.id] === 1 && !rec) recordLesson(lp.id, 70);
      else if (rec && rec.score >= 70 && progress[l.id] !== 1) add[l.id] = 1;
    });
    if (Object.keys(add).length) setProgress(p => ({ ...p, ...add }));
  }, [progress, trkKey]);
  useEffect(() => { if (authUser && accountProfile && !accountProfile.guest) void initCloud(); }, [authUser, accountProfile]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [section, lessonId]);
  const completeProfile = async () => {
    try {
      setAuthError('');
      const response = await api.post('/api/profile', { displayName: authName.trim(), requestedRole: teacherRequest ? 'teacher' : 'student' });
      setAccountProfile(response.data.profile);
    } catch { setAuthError('لم نتمكن من حفظ الملف الشخصي. حاول مرة أخرى.'); }
  };
  const [originalTracks, setOriginalTracks] = useState<OriginalTrack[]>([]);
  const [audioLoadState, setAudioLoadState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [playingPodcast, setPlayingPodcast] = useState('');
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedFrenchVoice, setSelectedFrenchVoice] = useState(() => getVoicePref().fr || '');
  const [selectedArabicVoice] = useState('');
  const [alphabetFilter, setAlphabetFilter] = useState<'all' | 'vowels' | 'other'>('all');
  const [expandedLetter, setExpandedLetter] = useState('');
  const [writing, setWriting] = useState<Record<string, string>>(() => { try { return JSON.parse(localStorage.getItem('urfre-a1-writing') || '{}'); } catch { return {}; } });
  const [recording, setRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState('');
  const [recordingMessage, setRecordingMessage] = useState('');
  const [sentenceParts, setSentenceParts] = useState<string[]>([]);
  const [sentenceFeedback, setSentenceFeedback] = useState('');
  const t = copy[lang];
  const lesson = lessons.find(x => x.id === lessonId) || lessons[0];
  const quizQuestions = useMemo(() => {
    if (!examMode && lesson.id === 'a1-03') {
      return GENDER_NUMBER_QUIZ.map((q, index) => {
        if (index < 24) return q;
        const entries = seededShuffle(
          q.options.map((option, optionIndex) => ({ option, optionIndex })),
          index + 17
        );
        return {
          ...q,
          options: entries.map(entry => entry.option),
          answer: entries.findIndex(entry => entry.optionIndex === q.answer),
        };
      });
    }
    if (examMode) {
      const trackLessons = examSub ? lessons.filter(item => subOf(item.id)?.id === examSub) : lessons.filter(item => item.level === selectedTrack);
      const allWords = trackLessons.flatMap(item => item.words || []);
      const vocabBank = trackLessons.flatMap(item => item.words || []).map((word, index) => {
        const pool = [...new Set(allWords.map(candidate => candidate.ar).filter(value => value !== word.ar))];
        const alternatives = [...new Set([0, 1, 2].map(k => pool[(index * 7 + k * 5 + 1) % Math.max(1, pool.length)]).filter(Boolean))];
        const options = [word.ar, ...alternatives];
        const answer = options.length ? (index * 3 + 1) % options.length : 0;
        const correct = options.shift();
        options.splice(answer, 0, correct);
        return { q: `اختر المعنى الأدق للمفردة: ${word.fr}`, options, answer, explain: `المعنى الصحيح لـ ${word.fr} هو «${word.ar}». اربط المفردة بسياقها، ثم أعد استخدامها في جملة من إنشائك.` };
      });
      const coreQuestions = trackLessons.flatMap(item => item.questions).slice(0, examSub ? 15 : 25);
      const vocabularySelection = vocabBank.slice(0, (examSub ? 20 : 50) - coreQuestions.length);
      return [...coreQuestions, ...vocabularySelection];
    }
    const vocabularyQuestions = (lesson.words || []).slice(0, 5).map((word, index, words) => {
      const distractors = words.filter((_, itemIndex) => itemIndex !== index).map(item => item.ar).filter(value => value !== word.ar);
      const options = [word.ar, ...distractors].slice(0, 3);
      const answer = options.indexOf(word.ar);
      return { q: `ما معنى ${word.fr}؟`, options, answer, explain: `المعنى الصحيح هو «${word.ar}». اربط المفردة الفرنسية بمعناها العربي، ثم استخدمها في جملة قصيرة.` };
    });
    return [...lesson.questions, ...vocabularyQuestions];
  }, [lesson, examMode, selectedTrack, examSub, GENDER_NUMBER_QUIZ]);
  const isAr = lang === 'ar';
  const direction = isAr ? 'rtl' : 'ltr';
  const doneCount = lessons.filter(item => progress[item.id] === 1).length;
  // المسار الموحّد: Pré-A1 ← A1.1 ← A1.2 ← A1.3 ← A2 ← B1 ← B2 ← C1
  const journey = buildJourney(lv => { const ls = lessons.filter(l => l.level === lv); return [ls.filter(l => progress[l.id]).length, ls.length]; }, trk.lessons, id => !!progress[id]);
  setJourney(journey);
  const curStep = journey.find(s => s.done < s.total) || null;
  const autoLevel = derivedLevel(journey);
  const syncNow = syncStatus();
  useEffect(() => {
    // مستوى تلقائي من الإنجاز ما لم يحدّده المتعلم بنفسه (اختبار تحديد المستوى أو اختيار يدوي)، بعد تحميل بيانات الحساب
    if (!accountProfile || (!accountProfile.guest && syncNow !== 'on')) return;
    // يرفع المستوى فقط إن كان أدنى مما أنجزه المتعلم فعلاً؛ لا يُنزله أبداً (اختيار مستوى أعلى يدوياً أو بالاختبار يبقى كما هو)
    const order = ['Pré-A1', 'A1', 'A2', 'B1', 'B2', 'C1'];
    const cur = trk.level ? order.indexOf(trk.level) : -1;
    if (cur < order.indexOf(autoLevel)) setLevel(autoLevel);
  }, [autoLevel, trk.level, syncNow, accountProfile]);
  // (المستوى المستنتج من المسار يُعرض في الشارة وجلسة اليوم و«أين أنا؟» من المصدر نفسه: trk.level)
  useEffect(() => {
    if (section !== 'course') return;
    try { const tr = sessionStorage.getItem('ur-open-track'); if (tr) { sessionStorage.removeItem('ur-open-track'); setSelectedTrack(tr); } } catch { /* ignore */ }
  }, [section]);
  const openStep = (s: JStep) => {
    // محطة فرعية فيها وحدات منهج غير متقنة (A2.x): افتح المنهج على أول وحدة منها
    if (s.nextUnit && s.unitKey) {
      try { localStorage.setItem('ur-' + s.unitKey + '-unit', s.nextUnit); } catch { /* ignore */ }
      setSection(s.sec);
      return;
    }
    if (s.kind === 'track') {
      setSelectedTrack(s.cefr);
      const next = s.nextLesson || (s.id.includes('.') ? undefined : lessons.find(l => l.level === s.cefr && !progress[l.id])?.id);
      if (next) { openLesson(next); return; }
    }
    setSection(s.sec);
  };
  // اختبار قصير في نهاية كل مستوى فرعي (20 سؤالاً من دروسه ومفرداته)
  const startSubExam = (subId: string) => {
    const sub = SUBLEVELS.find(s => s.id === subId);
    const first = sub ? lessons.find(l => sub.lessons.includes(l.id)) : undefined;
    if (!sub || !first) return;
    setSelectedTrack(sub.cefr);
    setExamSub(subId);
    setLessonId(first.id);
    setExamMode(true);
    setAnswers({});
    setChecked({});
    setTab('quiz');
    setSection('lesson');
    window.scrollTo(0, 0);
  };
  const passedTracks = CEFR_TRACKS.filter(track => progress['exam-' + track.id] === 1);
  const attainedLevel = passedTracks.length ? passedTracks[passedTracks.length - 1].id : 'Pré-A1';
  const filtered = useMemo(
    () =>
      lessons.filter(l =>
        (
          l.title +
          ' ' +
          l.fr +
          ' ' +
          (l.words || []).map(w => w.fr + ' ' + w.ar).join(' ')
        )
          .toLowerCase()
          .includes(query.toLowerCase())
      ),
    [query]
  );
  useEffect(() => {
    localStorage.setItem('urfre-test-progress', JSON.stringify(progress));
  }, [progress]);
  useEffect(() => { localStorage.setItem('urfre-a1-writing', JSON.stringify(writing)); }, [writing]);
  useEffect(() => {
    if (!authUser || !accountProfile || !learningStateReady) return;
    let active = true;
    const timer = window.setTimeout(() => {
      setLearningSyncStatus('saving');
      api.post('/api/learning-state', { progress, writing }).then(() => {
        if (active) setLearningSyncStatus('synced');
      }).catch(() => {
        if (active) setLearningSyncStatus('local');
      });
    }, 700);
    return () => { active = false; window.clearTimeout(timer); };
  }, [authUser, accountProfile, learningStateReady, progress, writing]);
  useEffect(() => { return () => { if (recordedAudio) URL.revokeObjectURL(recordedAudio); }; }, [recordedAudio]);
  const writingPrompts: Record<string, { prompt: string; hint: string; model: string; parts: string[]; answer: string[] }> = {
    'a1-01': { prompt: 'اكتب 3 جمل للتعريف بنفسك.', hint: 'الاسم، البلد، مكان السكن', model: 'Je m’appelle Karim. Je suis irakien. J’habite à Nancy.', parts: ['Je m’appelle', 'Karim.', 'J’habite', 'à Nancy.'], answer: ['Je m’appelle', 'Karim.', 'J’habite', 'à Nancy.'] },
    'a1-02': { prompt: 'كوّن جملة عن اللغة التي تتحدثها.', hint: 'Je parle… / J’étudie…', model: 'Je parle arabe et j’étudie le français.', parts: ['Je parle', 'arabe', 'et j’étudie', 'le français.'], answer: ['Je parle', 'arabe', 'et j’étudie', 'le français.'] },
    'a1-03': { prompt: 'اكتب جملتين مع أدوات le / la / les.', hint: 'Le livre est… La maison est…', model: 'Le livre est intéressant. La maison est grande.', parts: ['Le livre', 'est intéressant.', 'La maison', 'est grande.'], answer: ['Le livre', 'est intéressant.', 'La maison', 'est grande.'] },
    'a1-04': { prompt: 'قدّم أسرتك بثلاث جمل قصيرة.', hint: 'Dans ma famille… Mon père… J’ai…', model: 'Dans ma famille, nous sommes quatre. Mon père s’appelle Ali. J’ai une sœur.', parts: ['Dans ma famille,', 'nous sommes quatre.', 'Mon père', 's’appelle Ali.'], answer: ['Dans ma famille,', 'nous sommes quatre.', 'Mon père', 's’appelle Ali.'] },
    'a1-05': { prompt: 'اشرح كيف تصل إلى محطة القطار.', hint: 'Allez tout droit. Tournez à gauche.', model: 'Allez tout droit et tournez à gauche. La gare est à droite.', parts: ['Allez tout droit', 'et tournez', 'à gauche.', 'La gare est', 'à droite.'], answer: ['Allez tout droit', 'et tournez', 'à gauche.', 'La gare est', 'à droite.'] },
    'a1-06': { prompt: 'اكتب طلباً مهذباً في مقهى.', hint: 'Je voudrais… s’il vous plaît.', model: 'Bonjour, je voudrais un café, s’il vous plaît. Merci.', parts: ['Bonjour,', 'je voudrais', 'un café,', 's’il vous plaît.'], answer: ['Bonjour,', 'je voudrais', 'un café,', 's’il vous plaît.'] },
    'a1-07': { prompt: 'اكتب عن يومك وموعدك.', hint: 'Aujourd’hui… à neuf heures…', model: 'Aujourd’hui, nous sommes lundi. J’ai un rendez-vous à neuf heures.', parts: ['Aujourd’hui,', 'nous sommes lundi.', 'J’ai un rendez-vous', 'à neuf heures.'], answer: ['Aujourd’hui,', 'nous sommes lundi.', 'J’ai un rendez-vous', 'à neuf heures.'] },
    'a1-08': { prompt: 'اكتب حواراً قصيراً عن شراء قميص.', hint: 'Je cherche… Combien coûte… Je le prends.', model: 'Je cherche une chemise bleue. Combien coûte-t-elle ? Je la prends.', parts: ['Je cherche', 'une chemise bleue.', 'Combien coûte-t-elle ?', 'Je la prends.'], answer: ['Je cherche', 'une chemise bleue.', 'Combien coûte-t-elle ?', 'Je la prends.'] },
    'a1-09': { prompt: 'اكتب أربع جمل قصيرة باستخدام الضمائر الشخصية وفعل avoir وصفات الملكية.', hint: 'J’ai… / Tu as… / Mon… / Ma… / Mes…', model: 'J’ai un livre. Tu as une sœur. Mon frère est étudiant. Mes amis parlent français.', parts: ['J’ai', 'un livre.', 'Tu as', 'une sœur.', 'Mon frère', 'est étudiant.', 'Mes amis', 'parlent français.'], answer: ['J’ai', 'un livre.', 'Tu as', 'une sœur.', 'Mon frère', 'est étudiant.', 'Mes amis', 'parlent français.'] }
  };
  // للدروس التي لا تمرين كتابة خاصاً بها: جملة من حوار الدرس نفسه بدل جملة التعارف العامة
  const autoTask = (() => {
    const d = String((lesson as { dialogue?: string }).dialogue || '');
    const line = d.split('\n').map(x => x.replace(/^[^:]{1,25}:\s*/, '').trim()).find(x => { const n = x.split(' ').length; return n >= 5 && n <= 14; }) || '';
    if (!line) return null;
    const w = line.split(' ');
    const n = Math.min(4, Math.max(3, Math.ceil(w.length / 3)));
    const size = Math.ceil(w.length / n);
    const parts = Array.from({ length: n }, (_, i) => w.slice(i * size, (i + 1) * size).join(' ')).filter(Boolean);
    return { prompt: 'رتّب أجزاء جملة من حوار هذا الدرس.', hint: String((lesson as { fr?: string }).fr || ''), model: line, parts, answer: parts };
  })();
  const writingTask = writingPrompts[lesson.id] || autoTask || writingPrompts['a1-01'];
  const startRecording = async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia || !('MediaRecorder' in window)) { setRecordingMessage('التسجيل غير مدعوم في هذا المتصفح. استخدم Chrome أو Safari محدّثاً.'); return; }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
      recorder.onstop = () => { const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' }); const url = URL.createObjectURL(blob); setRecordedAudio(old => { if (old) URL.revokeObjectURL(old); return url; }); stream.getTracks().forEach(track => track.stop()); setRecordingMessage('تم إنشاء التسجيل في هذه الجلسة. استمع إليه أدناه؛ لا يُرفع إلى خادم أو يُشارك تلقائياً.'); };
      recorder.start();
      setRecording(true); setRecordingMessage('يجري التسجيل… تحدّث بالفرنسية، ثم اضغط إيقاف التسجيل.');
      (window as Window & { __a1Recorder?: MediaRecorder }).__a1Recorder = recorder;
    } catch { setRecordingMessage('لم يُمنح إذن الميكروفون. اسمح باستخدام الميكروفون من إعدادات المتصفح ثم حاول مجدداً.'); }
  };
  const stopRecording = () => { const recorder = (window as Window & { __a1Recorder?: MediaRecorder }).__a1Recorder; if (recorder && recorder.state !== 'inactive') recorder.stop(); setRecording(false); };
  const checkSentence = () => { const ok = sentenceParts.join(' ') === writingTask.answer.join(' '); setSentenceFeedback(ok ? 'ممتاز! رتّبت الكلمات لتكوين الجملة النموذجية.' : 'راجع ترتيب الكلمات ثم حاول مرة أخرى. قارن إجابتك بالنموذج بعد المحاولة.'); };
  useEffect(() => {
    // نعرض فقط التسجيلات المرفوعة فعلاً إلى موارد المنصة
    void Promise.all(originalAudioManifest.map(t => fetch(t.url, { method: 'HEAD' }).then(r => r.ok && !(r.headers.get('content-type') || '').includes('text/html')).catch(() => false))).then(ok => {
      setOriginalTracks(originalAudioManifest.filter((_t, i) => ok[i]));
      setAudioLoadState('ready');
    });
    if (!('speechSynthesis' in window)) return;
    const engine = window.speechSynthesis;
    const loadVoices = () => setAvailableVoices(engine.getVoices());
    loadVoices();
    engine.addEventListener('voiceschanged', loadVoices);
    return () => engine.removeEventListener('voiceschanged', loadVoices);
  }, []);
  const nav = [
    { group: 'ابدأ', id: 'home', label: t.home, icon: BookOpen },
    { group: 'ابدأ', id: 'my-path', label: 'مساري وتقدّمي', icon: Compass },
    { group: 'ابدأ', id: 'progress', label: t.progress, icon: Trophy, hidden: true },
    { group: 'ابدأ', id: 'ai-teacher', label: 'المدرّس الذكي', icon: Bot },
    { group: 'المناهج', id: 'course', label: 'الدروس حسب المستوى', icon: GraduationCap },
    { group: 'المناهج', id: 'a12-course', label: 'A1.2 · الحياة اليومية', icon: BookOpen },
    { group: 'المناهج', id: 'a13-course', label: 'A1.3 · نحو DELF A1', icon: GraduationCap },
    { group: 'المناهج', id: 'a2-course', label: 'A2 · نحو DELF A2', icon: Mountain },
    { group: 'المناهج', id: 'b1-course', label: 'B1 · نحو DELF B1', icon: Mountain },
    { group: 'تدرّب', id: 'review', label: 'المراجعة الذكية', icon: RotateCcw },
    { group: 'تدرّب', id: 'vocabulary', label: 'المفردات', icon: Languages },
    { group: 'تدرّب', id: 'memory', label: 'مختبر الذاكرة', icon: Brain },
    { group: 'تدرّب', id: 'life-simulation', label: 'محاكاة الحياة', icon: MessageCircle },
    { group: 'تدرّب', id: 'flashcards', label: 'بطاقات المفردات', icon: Layers, hidden: true },
    { group: 'تدرّب', id: 'grammar', label: 'القواعد', icon: BookOpen },
    { group: 'تدرّب', id: 'pron-lab', label: 'النطق', icon: Mic },
    { group: 'تدرّب', id: 'podcast100', label: 'البودكاست', icon: Headphones },
    { group: 'تدرّب', id: 'games', label: 'الألعاب', icon: Gamepad2 },
    { group: 'تدرّب', id: 'practice', label: t.practice, icon: CircleHelp, hidden: true },
    { group: 'اختبر نفسك', id: 'placement', label: 'تحديد المستوى', icon: Target },
    { group: 'اختبر نفسك', id: 'delf-official', label: 'امتحانات DELF', icon: GraduationCap },
    { group: 'اختبر نفسك', id: 'a11-exams', label: 'نماذج A1.1', icon: GraduationCap, hidden: true },
    { group: 'اختبر نفسك', id: 'five-day-plan', label: 'خطة الامتحان · 5 أيام', icon: Clock3, hidden: true },
    { group: 'أخرى', id: 'teacher', label: t.teacher, icon: Users, hidden: true },
    { group: 'أخرى', id: 'resources', label: 'مصادر مجانية', icon: Languages, hidden: true },
  ];
  const openLesson = (id: string) => {
    setExamMode(false);
    setExamSub(null);
    setLessonId(id);
    setTab('vocab');
    setAnswers({});
    setChecked({});
    setSection('lesson');
    setMobileMenu(false);
  };
  const selectAnswer = (i: number, v: number) =>
    setAnswers(p => ({ ...p, [i]: v }));
  const checkOne = (i: number) => setChecked(p => ({ ...p, [i]: true }));
  const checkAll = () =>
    setChecked(Object.fromEntries(quizQuestions.map((_, i) => [i, true])));
  const correctCount = quizQuestions.filter(
    (q, i) => answers[i] === q.answer
  ).length;
  const markDone = () => {
    if (examMode) {
      if (correctCount >= Math.ceil(quizQuestions.length * 0.7)) setProgress(p => ({ ...p, ['exam-' + (examSub || selectedTrack)]: 1 }));
      setNotice(correctCount >= Math.ceil(quizQuestions.length * 0.7) ? 'اجتزت الاختبار الختامي بنجاح.' : 'لم تصل بعد إلى درجة الاجتياز. راجع الأخطاء ثم أعد الاختبار.');
      setExamMode(false);
      setSection(examSub ? 'course' : 'progress');
      setExamSub(null);
      return;
    }
    setProgress(p => ({ ...p, [lesson.id]: 1 }));
    setNotice(t.saved);
    setSection('lesson');
    setTab('quiz');
    checkAll();
  };
  const reset = () => {
    if (window.confirm(t.resetConfirm)) {
      setProgress({});
      setAnswers({});
      setChecked({});
      setNotice('');
    }
  };
  if (authLoading) return <div className="auth-screen" dir="rtl"><div className="auth-card"><div className="auth-mark">أور</div><h1>منصة أور الفرنسية</h1><p>جارٍ التحقق من جلسة الدخول الآمنة…</p></div></div>;
  if (!authUser) return <Landing error={authError} onLogin={async () => { try { setAuthError(''); await auth.signInWithRedirect({ scope: 'openid email profile offline_access' }); } catch { setAuthError('تعذر فتح تسجيل الدخول. تحقق من إعدادات المتصفح ثم أعد المحاولة.'); } }} onGuest={() => { try { localStorage.setItem('ur-guest', '1'); } catch { /* ignore */ } setAuthUser({ guest: true, email: '' }); setAccountProfile({ displayName: 'ضيف', role: 'student', guest: true }); }} />;
  if (!accountProfile) return <div className="auth-screen" dir="rtl"><div className="auth-card"><div className="auth-mark">أور</div><h1>إكمال الملف الشخصي</h1><p>تم التحقق من البريد: <strong>{authUser.email}</strong></p><label>الاسم الكامل</label><input className="auth-input" value={authName} onChange={e => setAuthName(e.target.value)} placeholder="اكتب اسمك"/><label className="auth-check"><input type="checkbox" checked={teacherRequest} onChange={e => setTeacherRequest(e.target.checked)}/> أعمل مدرّساً وأرغب بطلب حساب مدرّس مجاني</label><p className="auth-hint">تبدأ الحسابات الجديدة كحساب طالب. طلب المدرّس يخضع لموافقة الإدارة، ولا يمكن للمستخدم منح نفسه صلاحيات مدرّس أو مدير.</p>{authError && <p className="auth-error">{authError}</p>}<button className="button button-primary auth-submit" disabled={!authName.trim()} onClick={completeProfile}>حفظ ومتابعة</button></div></div>;
  return (
    <div className="app-shell" dir={direction}>
      <MobileTabs section={section} onGo={s => { setSection(s); setMobileMenu(false); window.scrollTo(0, 0); }} />
      <aside className={'sidebar ' + (mobileMenu ? 'sidebar-open' : '')}>
        <div className="brand">
          <div className="brand-mark">أ</div>
          <div>
            <strong>{t.brand}</strong>
            <small>{t.subtitle}</small>
          </div>
          <button
            className="icon-button close-menu"
            onClick={() => setMobileMenu(false)}
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>
        <nav>
          {nav.filter(n => !n.hidden).map((n, ni, vis) => (
            <Fragment key={n.id}>
            {(ni === 0 || vis[ni - 1].group !== n.group) && <div className="nav-group-label">{n.group}</div>}
            <button
              className={'nav-item ' + (section === n.id || (n.id === 'delf-official' && EXAM_SECTIONS.includes(section) && section !== 'placement') || (n.id === 'my-path' && section === 'progress') || (n.id === 'vocabulary' && section === 'flashcards') ? 'active' : '')}
              onClick={() => {
                setSection(n.id);
                setMobileMenu(false);
              }}
            >
              <n.icon size={19} />
              <span>{n.label}</span>
              {n.id === 'progress' && (
                <span className="nav-count" title="دروس المنهج المكتملة">{doneCount}</span>
              )}
            </button>
            </Fragment>
          ))}
        </nav>
        <div className="sidebar-spacer" />
        <div className="sidebar-links">
          <button className={section === 'teacher' ? 'active' : ''} onClick={() => { setSection('teacher'); setMobileMenu(false); }}>
            <Users size={15} /> للمدرّسين
          </button>
          <button className={section === 'resources' ? 'active' : ''} onClick={() => { setSection('resources'); setMobileMenu(false); }}>
            <Languages size={15} /> مصادر مجانية
          </button>
          <button onClick={() => { window.dispatchEvent(new Event('ur-open-voice-picker')); setMobileMenu(false); }}>
            <Headphones size={15} /> إعدادات الصوت
          </button>
        </div>
        <div className="sidebar-foot">
          <ShieldCheck size={16} />
          <span>{t.demo}</span>
        </div>
      </aside>
      {mobileMenu && (
        <button
          className="scrim"
          onClick={() => setMobileMenu(false)}
          aria-label="Close navigation"
        />
      )}
      <main className="main">

        {contentLoading && <div className="ur2-loading" role="status" aria-live="polite">جارٍ تحميل المحتوى التعليمي...</div>}
        {contentFailed && <div className="ur2-loading" role="alert">تعذر تحميل بيانات هذا القسم. <button className="button button-outline button-small" onClick={() => setContentLoadError(false)}>إعادة المحاولة</button></div>}

        <header className="topbar">
          <div className="topbar-start">
            <button
              className="icon-button menu-button"
              onClick={() => setMobileMenu(true)}
              aria-label="Open menu"
            >
              <Menu />
            </button>
            <span className="crumb">{t.brand}</span>
            <span className="crumb-sep">/</span>
            <span className="crumb current">
              {nav.find(n => n.id === section)?.label || lesson.title}
            </span>
          </div>
          <div className="top-actions">
            <div className="account-ribbon">
              <span>{accountProfile.displayName || authUser.email} · {accountProfile.role === 'admin' ? 'مدير النظام' : accountProfile.role === 'teacher' ? 'مدرّس' : 'طالب'}</span>
              <button
                type="button"
                onClick={async () => {
                  if (accountProfile.guest) {
                    try {
                      await auth.signInWithRedirect({ scope: 'openid email profile offline_access' });
                    } catch {
                      /* ignore */
                    }
                    return;
                  }
                  await auth.signOut();
                  setAuthUser(null);
                  setAccountProfile(null);
                }}
              >
                {accountProfile.guest ? 'الدخول / إنشاء حساب' : 'تسجيل الخروج'}
              </button>
            </div>
            <div className="avatar" aria-hidden="true">{String(accountProfile.displayName || authUser.email || 'U').trim().charAt(0).toUpperCase()}</div>
          </div>
        </header>
        <div className="demo-banner">
          <span className="demo-pill">
            <span className="pulse-dot" />
            {t.demo}
          </span>
          <span>{t.demoText}</span>
        </div>
        {notice && (
          <div className="notice">
            <CheckCircle2 size={17} />
            {notice}
            <button onClick={() => setNotice('')} aria-label="Dismiss">
              <X size={15} />
            </button>
          </div>
        )}
        {EXAM_SECTIONS.includes(section) && <ExamTabs section={section} onGo={setSection} />}
        {section === 'my-path' && <JourneyMap steps={journey} onOpen={openStep} />}
        {(section === 'my-path' || section === 'progress') && <SubTabs items={[['my-path', '🧭 مساري: خطواتي التالية'], ['progress', '🏆 تقدّمي: نتائجي وإحصاءاتي']]} section={section} onGo={setSection} />}
        {(section === 'vocabulary' || section === 'flashcards') && <SubTabs items={[['vocabulary', '🖼️ المفردات بالصور'], ['flashcards', '🃏 بطاقات المراجعة المتباعدة']]} section={section} onGo={setSection} />}
        {section === 'home' && (
          <div className="page">
            {themeIsV2() ? (
              <HomeHeroV2
                journey={journey}
                current={curStep}
                name={accountProfile.guest ? '' : String(accountProfile.displayName || '')}
                onContinue={() => (curStep ? openStep(curStep) : openLesson(lessons[0].id))}
                onOpen={openStep}
                onGo={setSection}
              />
            ) : (<>
            <section className="hero">
              <div className="hero-copy">
                <div className="eyebrow">
                  <Sparkles size={15} />
                  {'مستواك: ' + (trk.level || 'Pré-A1')}
                </div>
                <h1>{t.welcome}</h1>
                <p>{t.intro}</p>
                <div className="hero-actions">
                  <button
                    className="button button-primary"
                    onClick={() => (curStep ? openStep(curStep) : openLesson(lessons[0].id))}
                  >
                    {doneCount ? t.resume : t.start}
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    className="button button-ghost"
                    onClick={() => setSection('course')}
                  >
                    {t.path}
                  </button>
                </div>
                <div className="hero-note">
                  <ShieldCheck size={15} />
                  {t.weeklyText}
                </div>
              </div>
              <div className="hero-art">
                <div className="art-circle circle-one" />
                <div className="art-circle circle-two" />
                <div className="book-illustration">
                  <BookOpen size={65} strokeWidth={1.2} />
                  <bdi lang="fr" dir="ltr">Bonjour</bdi>
                  <small><bdi lang="fr" dir="ltr">Ça va ?</bdi></small>
                </div>
                <div className="floating-tag tag-top">
                  <span className="flag-dot" /> Pré-A1 → C1
                </div>
                <div className="floating-tag tag-bottom">
                  <Headphones size={17} /> <bdi lang="fr" dir="ltr">Écouter · Parler</bdi>
                </div>
              </div>
            </section>
            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon purple">
                  <BookOpen size={19} />
                </div>
                <div>
                  <span>محطات المسار</span>
                  <strong>{journey.length}</strong>
                  <small> Pré-A1 → C1 · محطتك الآن: {curStep ? (curStep.id === 'A1' ? 'A1.1' : curStep.id) : '✓'}</small>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon green">
                  <CheckCircle2 size={19} />
                </div>
                <div>
                  <span>إنجاز المسار (دروس ووحدات)</span>
                  <strong>
                    {journey.reduce((a, s) => a + s.done, 0)}
                    <small> / {journey.reduce((a, s) => a + s.total, 0)}</small>
                  </strong>
                  <div className="mini-progress">
                    <i
                      style={{
                        width: (journey.reduce((a, s) => a + s.done, 0) / Math.max(1, journey.reduce((a, s) => a + s.total, 0))) * 100 + '%',
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon orange">
                  <Clock3 size={19} />
                </div>
                <div>
                  <span>{t.minutes}</span>
                  <strong>{weekMinutes()}</strong>
                  <small>دقائق دراسة فعلية خلال 7 أيام</small>
                </div>
              </div>
            </section>
            </>)}
            <section className="content-grid">
              <div className="panel lesson-panel">
                <div className="section-heading">
                  <div>
                    <span className="section-kicker">{t.path}</span>
                    <h2>{lessons.some(l => !progress[l.id]) ? 'الدروس التالية حسب المستوى' : 'أكملت كل الدروس 🎉'}</h2>
                  </div>
                  <button
                    className="text-button"
                    onClick={() => setSection('course')}
                  >
                    {t.all} <ChevronLeft size={15} />
                  </button>
                </div>
                <div className="lesson-list">
                  {(lessons.some(l => !progress[l.id]) ? lessons.filter(l => !progress[l.id]) : lessons).slice(0, 4).map(l => (
                    <button
                      className="lesson-row"
                      key={l.id}
                      onClick={() => openLesson(l.id)}
                    >
                      <div
                        className={
                          'lesson-number ' + (progress[l.id] ? 'done' : '')
                        }
                      >
                        {progress[l.id] ? (
                          <CheckCircle2 size={19} />
                        ) : (
                          String(lessons.indexOf(l) + 1).padStart(2, '0')
                        )}
                      </div>
                      <div className="lesson-info">
                        <strong>{l.title}</strong>
                        <span lang="fr">{l.fr}</span>
                      </div>
                      <div className="lesson-meta">
                        <span className="level-chip">{l.level}</span>
                        <span>
                          <Clock3 size={13} />
                          {l.time}
                        </span>
                      </div>
                      <ChevronLeft className="row-arrow" size={17} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="right-stack">
                <div className="panel weekly-panel">
                  <div className="section-heading">
                    <div>
                      <span className="section-kicker">{t.weekly}</span>
                      <h2>{weekMinutes()} / 240 د</h2>
                    </div>
                    <div className="stat-icon blue">
                      <Clock3 size={18} />
                    </div>
                  </div>
                  <div className="ur2"><WeekBars /></div>
                  <p className="muted small">{t.weeklyText}</p>
                </div>
                <div className="premium-card">
                  <div className="premium-lock">
                    <Headphones size={21} />
                  </div>
                  <div>
                    <strong>{t.premium}</strong>
                    <p>{t.locked}</p>
                    <small>استمع إلى المفردات مجاناً عبر زر الصوت داخل كل درس.</small>
                  </div>
                </div>
              </div>
            </section>
            <Suspense fallback={null}><HomeExtras onGo={setSection} onLesson={fr => { const target = lessons.find(x => normalizeFr(String((x as { fr?: string }).fr || '')) === normalizeFr(fr)); if (target) { openLesson(target.id); setTab('grammar'); } else setSection('course'); }} /></Suspense>
          </div>
        )}
        {section === 'course' && (
          <div className="page track-page">
            <div className="page-title">
              <div>
                <span className="section-kicker">{t.path}</span>
                <h1>{t.course}</h1>
                <p>اختر مساراً مستقلاً، وابدأ من الأسهل إلى الأصعب. لكل مستوى أهداف ووحدات وتقييم ختامي خاص به.</p>
              </div>
              <div className="searchbox">
                <BookOpen size={17} />
                <input
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder={t.search}
                />
              </div>
            </div>
            <section className="track-grid" aria-label="مسارات اللغة الفرنسية">
              {CEFR_TRACKS.map(track => {
                const trackLessons = lessons.filter(item => item.level === track.id);
                const questionCount = trackLessons.reduce((sum, item) => sum + item.questions.length + item.words.length, 0);
                const completed = trackLessons.filter(item => progress[item.id]).length;
                return <article className={'track-card track-' + track.tone + (selectedTrack === track.id ? ' selected-track' : '')} key={track.id}>
                  <div className="track-card-top"><span className="track-band">{track.band}</span><span className="track-status">{trackLessons.length && completed === trackLessons.length ? '✓ مكتمل' : trackLessons.length ? 'متاح الآن' : 'قريباً'}</span></div>
                  <h2>{track.title}</h2><p className="track-fr" lang="fr">{track.fr}</p><p>{track.summary}</p>
                  <div className="track-metrics"><span>{arCount(track.modules.length, AXES)}</span><span>{arCount(trackLessons.length, LESSONS)}</span><span>{completed}/{trackLessons.length} مكتمل</span></div>
                  <div className="track-progress"><i style={{width: (trackLessons.length ? completed / trackLessons.length * 100 : 0) + '%'}} /></div>
                  <button className="button button-outline track-select" onClick={() => { setSelectedTrack(track.id); setExamMode(false); }}>{selectedTrack === track.id ? 'المسار المحدد' : 'عرض المسار'}</button>
                  <button className="track-exam-link" disabled={questionCount < 50} onClick={() => { const first = trackLessons[0]; if (!first) return; setSelectedTrack(track.id); setExamSub(null); setLessonId(first.id); setExamMode(true); setAnswers({}); setChecked({}); setTab('quiz'); setSection('lesson'); }}>{questionCount >= 50 ? 'ابدأ الاختبار الختامي · 50 سؤالاً' : 'الاختبار يفتح بعد اكتمال محتوى المستوى'}</button>
                </article>;
              })}
            </section>
            <div className="track-outline panel"><div className="section-heading"><div><span className="section-kicker">PARCOURS {selectedTrack}</span><h2>خطة المسار: {CEFR_TRACKS.find(track => track.id === selectedTrack)?.title}</h2><p>{CEFR_TRACKS.find(track => track.id === selectedTrack)?.outcome}</p></div><span className="level-chip">{selectedTrack}</span></div><div className="module-list">{(CEFR_TRACKS.find(track => track.id === selectedTrack)?.modules || []).map((module, index) => <div className="module-row" key={module}><span className="module-index">{String(index + 1).padStart(2, '0')}</span><div><strong>{module}</strong><small>{selectedTrack === 'A1' || selectedTrack === 'Pré-A1' ? 'محور من المسار التمهيدي؛ راجع الدروس المنشورة أدناه' : 'محور مخطط له — يجري إعداد الدروس والتمارين الأصلية'}</small></div></div>)}</div></div>
            {['A2', 'B1', 'B2'].includes(selectedTrack) && <SubLevelStrip cefr={selectedTrack} steps={journey} onOpen={openStep} onExam={startSubExam} passed={id => progress['exam-' + id] === 1} />}
            <div className="section-heading track-lessons-heading"><div><span className="section-kicker">LEÇONS</span><h2>دروس {selectedTrack}</h2></div><span className="level-chip">{lessons.filter(item => item.level === selectedTrack).length} درس</span></div>
            <div className="course-grid">
              {filtered.filter(l => l.level === selectedTrack).sort((a, b) => subOrder(a.id) - subOrder(b.id)).map((l, i) => (
                <button
                  className="course-card"
                  key={l.id}
                  onClick={() => openLesson(l.id)}
                >
                  <div className="course-card-top">
                    <span className="level-chip" lang="fr">{subOf(l.id)?.id || l.level}</span>
                    <span
                      className={
                        'course-complete ' + (progress[l.id] ? 'is-done' : '')
                      }
                    >
                      {progress[l.id] ? (
                        <CheckCircle2 size={17} />
                      ) : (
                        <Play size={15} />
                      )}
                    </span>
                  </div>
                  <div className="course-emoji">
                    {['👋', '🗣️', '📚', '👨‍👩‍👧', '☀️'][lessons.indexOf(l)]}
                  </div>
                  <h3>{l.title}</h3>
                  <p>{l.fr}</p>
                  <div className="course-card-foot">
                    <span>
                      <Clock3 size={14} />
                      {l.time}
                    </span>
                    <span>
                      {l.questions.length} {t.question}
                    </span>
                  </div>
                  <div className="card-progress">
                    <i style={{ width: progress[l.id] ? '100%' : '0%' }} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
        {section === 'vocabulary' && contentReady && (() => {
          const levels = ['all','Pré-A1','A1','A2','B1','B2','C1'];
          const levelLabels:Record<string,string>={all:'كل المستويات','Pré-A1':'تمهيدي','A1':'A1','A2':'A2','B1':'B1','B2':'B2','C1':'C1'};
          const categories=VOCABULARY_LIBRARY.filter(category=>(vocabularyLevel==='all'||category.level===vocabularyLevel)&&(vocabularyCategory==='all'||category.id===vocabularyCategory));
          const searched=categories.map(category=>({...category,words:category.words.filter(word=>(word.fr+' '+word.ar+' '+word.example+' '+word.meaning).toLowerCase().includes(vocabularySearch.trim().toLowerCase()))})).filter(category=>category.words.length);
          const speak=(text:string)=>{if(!('speechSynthesis'in window)){setNotice('النطق الصوتي غير مدعوم في هذا المتصفح.');return;}const engine=window.speechSynthesis;engine.cancel();const utterance=new SpeechSynthesisUtterance(text);utterance.lang='fr-FR';utterance.rate=0.76;const voice=availableVoices.find(item=>(item.voiceURI||item.name)===selectedFrenchVoice)||availableVoices.find(item=>/^fr([_-]|$)/i.test(item.lang));if(voice)utterance.voice=voice;engine.speak(utterance);};
          const total=VOCABULARY_LIBRARY.filter(category=>vocabularyLevel==='all'||category.level===vocabularyLevel).reduce((sum,category)=>sum+category.words.length,0);
          return <div className="page vocabulary-page" dir="rtl">
            <div className="page-title"><div><span className="section-kicker">VOCABULAIRE ILLUSTRÉ · PRÉ-A1 → C1</span><h1>المفردات بالصور</h1><p>مكتبة واحدة مرتبة حسب مستويات الإطار الأوروبي، من كلمات الحياة اليومية إلى مفردات الدراسة والعمل والبحث والمجتمع. تعلّم الكلمة داخل جملة قابلة للاستخدام.</p></div><span className="level-chip">{total} مفردة</span></div>
            <div className="vocabulary-levels">{levels.map(level=><button key={level} className={vocabularyLevel===level?'active':''} onClick={()=>{setVocabularyLevel(level);setVocabularyCategory('all');}}>{levelLabels[level]}</button>)}</div>
            <div className="searchbox vocabulary-search"><Languages size={17}/><input value={vocabularySearch} onChange={event=>setVocabularySearch(event.target.value)} placeholder="ابحث بالفرنسية أو العربية أو داخل المثال…" aria-label="البحث في جميع المفردات"/></div>
            <div className="vocabulary-category-strip"><button className={vocabularyCategory==='all'?'active':''} onClick={()=>setVocabularyCategory('all')}>كل الموضوعات</button>{VOCABULARY_LIBRARY.filter(category=>vocabularyLevel==='all'||category.level===vocabularyLevel).map(category=><button key={category.id} className={vocabularyCategory===category.id?'active':''} onClick={()=>setVocabularyCategory(category.id)}>{category.emoji} {category.title}</button>)}</div>
            <div className="vocabulary-summary"><strong>{searched.reduce((sum,category)=>sum+category.words.length,0)} كلمة ظاهرة</strong><span>{searched.length} موضوعاً · {vocabularyLevel==='all'?'كل المستويات':levelLabels[vocabularyLevel]}</span></div>
            {searched.length===0?<div className="panel" style={{padding:22}}>لم نعثر على مفردات مطابقة. جرّب كلمة أخرى أو اختر كل الموضوعات.</div>:searched.map(category=><section className="panel vocabulary-topic" key={category.id}>
              <div className="section-heading"><div><span className="section-kicker">{category.emoji} {category.level}</span><h2>{category.title}</h2><p lang="fr" dir="ltr" className="muted small">{category.french}</p><p className="muted small">{category.purpose}</p></div><span className="level-chip">{category.words.length} مفردات</span></div>
              <div className="vocabulary-word-grid">{category.words.map((word,index)=><article className="vocabulary-word-card" key={word.fr}>
                <div className="vocabulary-word-top"><span>{word.emoji}</span><small>{String(index+1).padStart(2,'0')}</small><button aria-label={'استمع إلى '+word.fr} title="استمع إلى النطق الفرنسي" onClick={()=>speak(word.fr)}>🔊</button></div>
                <strong lang="fr" dir="ltr">{word.fr}</strong><span className="vocabulary-arabic">{word.ar}</span>
                <div className="vocabulary-example"><p lang="fr" dir="ltr">{word.example}</p><span>{word.meaning}</span><button onClick={()=>speak(word.example)}>استمع إلى الجملة</button></div>
              </article>)}</div>
            </section>)}
          </div>;
        })()}
        <Suspense fallback={<div className="ur2-loading">جارٍ التحميل…</div>}>
        {section === 'grammar' && <GrammarHub onOpenSection={setSection} onOpenLesson={openLesson} />}
        {section === 'podcast100' && <PodcastHub />}
        {section === 'a12-course' && <A12Course />}
        {section === 'a13-course' && <A13Course onGo={setSection} />}
        {section === 'a2-course' && <A2Course onGo={setSection} />}
        {section === 'b1-course' && <B1Course onGo={setSection} />}
        {section === 'review' && <ReviewQueue onGo={setSection} />}
        {section === 'delf-official' && <DelfOfficial />}
        {section === 'placement' && <Placement onStart={pl => { const target = lessons.find(x => normalizeFr(String((x as { fr?: string }).fr || '')) === normalizeFr(pl.fr)); if (target) { openLesson(target.id); setTab('grammar'); } else setSection('course'); }} />}
        {section === 'flashcards' && <Flashcards />}
        {section === 'memory' && <MemoryStudio />}
        {section === 'life-simulation' && <LifeSimulation />}
        {section === 'pron-lab' && <PronLab />}
        {section === 'games' && <Games />}
        {section === 'my-path' && <MyPath onGo={setSection} onLesson={fr => { const target = lessons.find(x => normalizeFr(String((x as { fr?: string }).fr || '')) === normalizeFr(fr)); if (target) { openLesson(target.id); setTab('grammar'); } else setSection('course'); }} />}
        {section === 'ai-teacher' && <AiTeacher signedIn={!accountProfile.guest} />}
        {section === 'five-day-plan' && <FiveDayPlan onStartMock={() => { setSection('a11-exams'); setA11Started(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }} onOpenGrammar={() => setSection('grammar')} onOpenVocabulary={() => setSection('vocabulary')} />}
        </Suspense>
        {section === 'resources' && (
          <div className="page resources-page">
            <div className="page-title"><div><span className="section-kicker">BIBLIOTHÈQUE OUVERTE</span><h1>مصادر وموارد إضافية</h1><p>مجموعة منتقاة من الموارد المجانية للتعلم الذاتي. نفتح المصدر الأصلي بدلاً من نسخ مواده المحمية داخل المنصة.</p></div></div>
            <div className="resource-note"><strong>كيف تستخدم هذه المكتبة؟</strong><span>اختر مستواك أولاً، ثم استخدم المورد الخارجي للتدريب الإضافي. سجّل المفردات الجديدة في دفتر أور، وارجع إلى دروس المستوى والاختبار الداخلي لقياس التقدم.</span></div>
            <div className="resource-grid">{OPEN_RESOURCES.map(resource => <article className="resource-card" key={resource.name}><div className="resource-card-top"><span>{resource.level}</span><span className="resource-type">{resource.type}</span></div><h2>{resource.name}</h2><p>{resource.description}</p><a href={resource.url} target="_blank" rel="noreferrer">فتح المصدر الأصلي <ChevronLeft size={15}/></a></article>)}</div>
            <p className="resource-legal">المصادر خارجية ومجانية وفق شروط كل جهة. إتاحتها مجاناً لا تعني السماح بنسخ الفيديو أو الصوت أو إعادة نشره داخل أور؛ لذلك نربط بالمصدر الأصلي ونحترم حقوق النشر وشروط الاستخدام.</p>
          </div>
        )}
        {section === 'fruits' && contentReady && (
          <div className="page seasonal-page">
            <div className="page-title">
              <div>
                <span className="section-kicker">LES FRUITS · VOCABULAIRE A1</span>
                <h1>الفواكه بالفرنسية</h1>
                <p>40 اسماً من الفواكه الشائعة، مع صورة تفاعلية ومعنى عربي ونطق تقريبي. انقر على صورة الفاكهة لسماع اسمها بالفرنسية ببطء.</p>
              </div>
              <span className="level-chip">40 فاكهة</span>
            </div>
            <div className="searchbox" style={{ maxWidth: 520, marginBottom: 18 }}>
              <Languages size={17} />
              <input value={fruitQuery} onChange={event => setFruitQuery(event.target.value)} placeholder="ابحث عن فاكهة بالفرنسية أو العربية…" aria-label="البحث عن الفواكه" />
            </div>
            <section className="panel vocab-panel" style={{ padding: 20 }}>
              <div className="section-heading">
                <div><span className="section-kicker">CARTES ILLUSTRÉES · AUDIO LENT</span><h2>بطاقات الفواكه التفاعلية</h2><p className="muted small">انقر على الصورة لسماع الاسم الفرنسي بسرعة بطيئة (0.58).</p></div>
                <span className="level-chip">{FRUITS.filter(f => (f.fr + ' ' + f.ar + ' ' + f.pronunciation).toLowerCase().includes(fruitQuery.trim().toLowerCase())).length} / 40</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 175px), 1fr))', gap: 12 }}>
                {FRUITS.filter(f => (f.fr + ' ' + f.ar + ' ' + f.pronunciation).toLowerCase().includes(fruitQuery.trim().toLowerCase())).map((fruit, index) => (
                  <article className="question-card" key={fruit.fr} style={{ padding: 13, display: 'grid', gap: 7, justifyItems: 'center', textAlign: 'center' }}>
                    <button type="button" onClick={() => {
                      if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) { setNotice('النطق الصوتي غير مدعوم في هذا المتصفح.'); return; }
                      const engine = window.speechSynthesis; engine.cancel();
                      const utterance = new SpeechSynthesisUtterance(fruit.fr); utterance.lang = 'fr-FR'; utterance.rate = 0.58; utterance.pitch = 1;
                      const voice = availableVoices.find(item => (item.voiceURI || item.name) === selectedFrenchVoice) || availableVoices.find(item => /^fr([_-]|$)/i.test(item.lang) && /premium|enhanced|natural|amelie|audrey/i.test(item.name)) || availableVoices.find(item => /^fr([_-]|$)/i.test(item.lang));
                      if (voice) utterance.voice = voice;
                      utterance.onerror = () => setNotice('تعذر تشغيل النطق. تحقق من إعدادات الصوت في الجهاز.');
                      engine.resume(); engine.speak(utterance);
                    }} aria-label={'انقر لسماع ' + fruit.fr} title={'استمع إلى ' + fruit.fr} style={{ width: '100%', minHeight: 112, borderRadius: 15, border: '1px solid var(--border, #e5e7eb)', background: 'linear-gradient(145deg, #f0f7ff, #fff7e8)', cursor: 'pointer', display: 'grid', placeItems: 'center', position: 'relative' }}>
                      <span aria-hidden="true" style={{ fontSize: 58 }}>{fruit.emoji}</span><span style={{ position: 'absolute', bottom: 7, right: 9, fontSize: 13 }}>🔊</span>
                    </button>
                    <strong lang="fr" dir="ltr" style={{ fontSize: 16 }}>{fruit.fr}</strong>
                    <span className="word-ar">{fruit.ar}</span>
                    <small className="muted">النطق: {fruit.pronunciation}</small>
                  </article>
                ))}
              </div>
              {FRUITS.every(f => !(f.fr + ' ' + f.ar + ' ' + f.pronunciation).toLowerCase().includes(fruitQuery.trim().toLowerCase())) && <div className="panel" style={{padding:16}}>لا توجد نتائج. جرّب كلمة أخرى.</div>}
            </section>
            <section className="panel" style={{ padding: 20, marginTop: 22 }}>
              <div className="section-heading"><div><span className="section-kicker">ENTRAÎNEMENT · A1</span><h2>اختبر حفظ أسماء الفواكه</h2><p className="muted small">ثلاثة تمارين مستقلة للتعرّف والتذكر والكتابة.</p></div></div>
              <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:16}}>
                {([['arfr','١. عربي ← فرنسي'],['frar','٢. فرنسي ← عربي'],['write','٣. اكتب الاسم الفرنسي']] as const).map(([mode,label])=><button key={mode} className={fruitMode===mode?'button button-primary':'sound-button'} onClick={()=>{setFruitMode(mode);setFruitIndex(0);setFruitChoice(null);setFruitText('');setFruitChecked(false);setFruitScore(0);setFruitDone(false);}}>{label}</button>)}
              </div>
              {fruitDone ? <div className="feedback feedback-detail"><strong>نتيجتك: {fruitScore} / 10</strong><p>{fruitScore>=8?'ممتاز! حفظك لأسماء الفواكه جيد جداً.':'راجع البطاقات الصوتية ثم أعد التمرين لتحسين نتيجتك.'}</p><button className="button button-primary" onClick={()=>{setFruitIndex(0);setFruitChoice(null);setFruitText('');setFruitChecked(false);setFruitScore(0);setFruitDone(false);}}>إعادة الاختبار</button></div> : (() => {
                const question=Array.from({length:10},(_,i)=>FRUITS[(fruitIndex*3+i*7)%FRUITS.length])[0];                const distractors=[FRUITS[(FRUITS.indexOf(question)+9)%40],FRUITS[(FRUITS.indexOf(question)+17)%40]];
                const options=[question,...distractors].sort((a,b)=>((FRUITS.indexOf(a)+fruitIndex)%3)-((FRUITS.indexOf(b)+fruitIndex)%3));
                const answerIndex=options.findIndex(x=>x.fr===question.fr);
                const correct=fruitMode==='write' ? fruitText.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/[’']/g,"'")===question.fr.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/[’']/g,"'") : fruitChoice===answerIndex;
                return <div className="question-card" style={{padding:18}}>
                  <span className="section-kicker">السؤال {fruitIndex+1} / 10</span>
                  <h3 dir={fruitMode==='frar'?'ltr':'rtl'} lang={fruitMode==='frar'?'fr':'ar'} style={{fontSize:22,margin:'12px 0 18px'}}>{fruitMode==='arfr'||fruitMode==='write'?question.ar:question.fr}</h3>
                  {fruitMode==='write'?<input value={fruitText} onChange={e=>setFruitText(e.target.value)} disabled={fruitChecked} placeholder="Écrivez le nom en français…" dir="ltr" style={{padding:12,width:'100%',maxWidth:420,borderRadius:10,border:'1px solid var(--border,#ddd)'}}/>:
                  <div style={{display:'grid',gap:8}}>{options.map(option=><button key={option.fr} className={'answer-option'+(fruitChoice===options.indexOf(option)?' chosen':'')} disabled={fruitChecked} onClick={()=>setFruitChoice(options.indexOf(option))} style={{padding:12,textAlign:fruitMode==='arfr'?'right':'left',direction:fruitMode==='arfr'?'rtl':'ltr'}}>{fruitMode==='arfr'?option.ar:option.fr}</button>)}</div>}
                  {fruitChecked&&<div className="feedback feedback-detail" style={{marginTop:14}}><strong>{correct?'إجابة صحيحة ✓':'الإجابة الصحيحة: '+(fruitMode==='frar'?question.ar:question.fr)}</strong><p>{question.fr} = {question.ar} · النطق: {question.pronunciation}</p></div>}
                  <div style={{marginTop:16}}>{!fruitChecked?<button className="button button-primary" disabled={fruitMode==='write'?!fruitText.trim():fruitChoice===null} onClick={()=>{setFruitChecked(true);if(correct)setFruitScore(s=>s+1);}}>تصحيح الإجابة</button>:<button className="button button-primary" onClick={()=>{if(fruitIndex===9)setFruitDone(true);else{setFruitIndex(i=>i+1);setFruitChoice(null);setFruitText('');setFruitChecked(false);}}}>{fruitIndex===9?'عرض النتيجة':'السؤال التالي'}</button>}</div>
                </div>;
              })()}
            </section>
          </div>
        )}
        {section === 'pronouns' && contentReady && (() => {
          const quiz=PRONOUN_QUIZ[pronounQuizIndex];
          const speakPronoun=(phrase:string)=>{if(!('speechSynthesis' in window)){setNotice('النطق الصوتي غير مدعوم في هذا المتصفح.');return;}const engine=window.speechSynthesis;engine.cancel();const u=new SpeechSynthesisUtterance(phrase);u.lang='fr-FR';u.rate=0.58;const v=availableVoices.find(x=>(x.voiceURI||x.name)===selectedFrenchVoice)||availableVoices.find(x=>/^fr([_-]|$)/i.test(x.lang));if(v)u.voice=v;engine.resume();engine.speak(u);};
          const restart=()=>{setPronounQuizIndex(0);setPronounChoice(null);setPronounChecked(false);setPronounScore(0);setPronounDone(false);};
          const groups=PRONOUN_GROUPS.map(g=>({...g,rows:g.rows.filter(row=>row.join(' ').toLowerCase().includes(pronounSearch.toLowerCase()))})).filter(g=>!pronounSearch||g.rows.length);
          return <div className="page seasonal-page">
            <div className="page-title"><div><span className="section-kicker">LES PRONOMS ET LES ADJECTIFS DÉMONSTRATIFS · A1–B2</span><h1>الضمائر الفرنسية وصفات الإشارة</h1><p>شرح موسّع لأنواع الضمائر وصفات الإشارة، مع أمثلة مترجمة وقواعد المقارنة ونطق فرنسي بطيء.</p></div><span className="level-chip">درس تفاعلي</span></div>
            <section className="panel" style={{padding:18,marginBottom:16}}><h2>ما الضمير؟ ولماذا نستخدمه؟</h2><p>الضمير كلمة تحل محل الاسم أو تشير إليه حتى لا نكرر الاسم. مثال: Marie connaît Paul. Marie parle à Paul. ثم: Elle le connaît. Elle lui parle.</p><div className="feedback feedback-detail"><strong>الفكرة الأساسية</strong><p>ضمير الفاعل يقوم بالفعل، وضمير المفعول يتلقى الفعل، وضمير الملكية يدل على صاحب الشيء، والضمير الموصول يربط جملتين.</p></div></section>
            <section className="panel" style={{padding:18,marginBottom:16}}><h2>الضمائر وصفات الإشارة في اللغة الفرنسية</h2><p>يتضمن هذا المرجع {PRONOUN_GROUPS.length} مجموعات، مع أمثلة إضافية لكل نوع وقسم خاص بصفات الإشارة.</p><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,190px),1fr))',gap:9}}>{PRONOUN_GROUPS.map(g=><div className="question-card" style={{padding:12}} key={g.title}><strong>{g.title}</strong><p className="muted small">{g.intro}</p><span className="level-chip">{g.rows.length} أمثلة</span></div>)}</div></section>
            <section className="panel" style={{padding:18,marginBottom:16}}><h2>الشرح والأمثلة مع النطق</h2><p>انقر على المثال الفرنسي لسماع نطقه ببطء.</p><div className="searchbox" style={{maxWidth:480,margin:'12px 0'}}><Languages size={17}/><input value={pronounSearch} onChange={e=>setPronounSearch(e.target.value)} placeholder="ابحث عن ضمير أو نوع أو مثال…"/></div>
            {groups.map(g=><div key={g.title} className="question-card" style={{padding:14,marginBottom:12}}><h3>{g.title}</h3><p>{g.intro}</p><div style={{overflowX:'auto'}}><table className="vocab-table"><thead><tr><th>الضمير / الصيغة</th><th>المعنى والاستعمال</th><th>مثال (اضغط للاستماع)</th><th>الترجمة</th></tr></thead><tbody>{g.rows.map((row,i)=><tr key={i}><td dir="ltr"><strong>{row[0]}</strong></td><td>{row[1]}</td><td><button className="sound-button" dir="ltr" onClick={()=>speakPronoun(row[2])}>{row[2]} 🔊</button></td><td>{row[3]}</td></tr>)}</tbody></table></div></div>)}
            </section>
            <section className="panel" style={{padding:18,marginBottom:16}}><h2>قواعد مهمة ومقارنات</h2>
              <div className="question-card" style={{padding:14,marginBottom:10}}><h3>1. مكان ضمائر المفعول</h3><p>في الأزمنة البسيطة تأتي غالباً قبل الفعل: Je le vois. وفي النفي: Je ne le vois pas. ومع المصدر: Je veux le voir.</p><p dir="ltr">Je ne peux pas lui parler.</p><p>لا أستطيع التحدث إليه.</p></div>
              <div className="question-card" style={{padding:14,marginBottom:10}}><h3>2. ترتيب ضميرين معاً</h3><p dir="ltr">Je le lui donne.</p><p>أعطيه إياه: le للمفعول المباشر وlui لغير المباشر.</p><p dir="ltr">Je lui en parle.</p><p>أتحدث إليه عن ذلك.</p></div>
              <div className="question-card" style={{padding:14,marginBottom:10}}><h3>3. الفرق بين COD وCOI</h3><p>Je regarde Paul → Je le regarde. المفعول مباشر. أما Je téléphone à Paul → Je lui téléphone، لأن الفعل يتطلب à.</p></div>
              <div className="question-card" style={{padding:14}}><h3>4. صفة الملكية وضمير الملكية</h3><p dir="ltr">Mon livre est ici. / Le mien est ici.</p><p>الأولى صفة ملكية تسبق الاسم، والثانية ضمير ملكية يحل محل الاسم.</p></div>
              <div className="question-card" style={{padding:14,marginTop:10}}><h3>5. ملاحظة حول y وen</h3><p>y يحل غالباً محل à + مكان أو شيء، وen يحل محل de + شيء أو كمية. مثال: J’y vais (أذهب إلى هناك)، J’en veux (أريد بعضاً منه).</p></div><div className="question-card" style={{padding:14,marginTop:10}}><h3>6. الفرق بين صفة الإشارة وضمير الإشارة</h3><p dir="ltr">Ce livre est intéressant. / Celui-ci est intéressant.</p><p>في الجملة الأولى ce صفة إشارة لأنها تسبق الاسم livre. في الثانية celui-ci ضمير إشارة لأنه حلّ محل الاسم، فلا نكرر كلمة livre.</p><p dir="ltr">Cette voiture est rapide. / Celle de Sara est rapide.</p><p>هذه السيارة سريعة. / سيارة سارة سريعة. تذكّر الصيغ: ce (مذكر)، cet (مذكر قبل صوت متحرك أو h صامت)، cette (مؤنث)، ces (جمع).</p></div>
            </section>
            <section className="panel" style={{padding:18}}><h2>اختبار شامل للضمائر وصفات الإشارة</h2><p className="muted small">18 سؤالاً متدرجاً مع تصحيح فوري وشرح سبب الإجابة.</p>
              {pronounDone?<div className="feedback feedback-detail"><h3>النتيجة: {pronounScore} / {PRONOUN_QUIZ.length}</h3><p>{pronounScore>=Math.ceil(PRONOUN_QUIZ.length*0.8)?'ممتاز! لديك فهم قوي للضمائر وصفات الإشارة.':'راجع الأمثلة التي أخطأت فيها ثم أعد الاختبار. احرص على تحقيق 80% على الأقل.'}</p><button className="button button-primary" onClick={restart}>إعادة الاختبار</button></div>:<div className="question-card" style={{padding:16}}><span className="section-kicker">السؤال {pronounQuizIndex+1} من {PRONOUN_QUIZ.length}</span><h3>{quiz.q}</h3><div style={{display:'grid',gap:8}}>{quiz.o.map((o,i)=><button key={o} disabled={pronounChecked} className={'answer-option'+(pronounChoice===i?' chosen':'')} onClick={()=>setPronounChoice(i)} style={{padding:12,textAlign:'left',direction:'ltr'}}>{o}</button>)}</div>{pronounChecked&&<div className="feedback feedback-detail" style={{marginTop:12}}><strong>{pronounChoice===quiz.a?'إجابة صحيحة ✓':'الإجابة الصحيحة: '+quiz.o[quiz.a]}</strong><p>{quiz.e}</p></div>}<div style={{marginTop:14}}>{!pronounChecked?<button className="button button-primary" disabled={pronounChoice===null} onClick={()=>{setPronounChecked(true);if(pronounChoice===quiz.a)setPronounScore(s=>s+1);}}>تصحيح الإجابة</button>:<button className="button button-primary" onClick={()=>{if(pronounQuizIndex===PRONOUN_QUIZ.length-1)setPronounDone(true);else{setPronounQuizIndex(i=>i+1);setPronounChoice(null);setPronounChecked(false);}}}>{pronounQuizIndex===PRONOUN_QUIZ.length-1?'عرض النتيجة':'السؤال التالي'}</button>}</div></div>}
            </section>
          </div>;
        })()}
        {section === 'cest-il-est' && contentReady && (() => {
          const question = CEST_IL_EST_QUIZ[cestQuizIndex];
          const speakCest = (phrase: string) => {
            if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
              setNotice('النطق الصوتي غير مدعوم في هذا المتصفح. جرّب Chrome أو Safari محدّثاً.');
              return;
            }
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(phrase);
            utterance.lang = 'fr-FR';
            utterance.rate = 0.62;
            const voice = availableVoices.find(item => (item.voiceURI || item.name) === selectedFrenchVoice)
              || availableVoices.find(item => /^fr([_-]|$)/i.test(item.lang));
            if (voice) utterance.voice = voice;
            window.speechSynthesis.speak(utterance);
          };
          const restartCest = () => {
            setCestQuizIndex(0);
            setCestChoice(null);
            setCestChecked(false);
            setCestScore(0);
            setCestDone(false);
          };
          return <div className="page seasonal-page">
            <div className="page-title">
              <div>
                <span className="section-kicker">C’EST OU IL / ELLE EST ? · A1</span>
                <h1>الفرق بين C’est و Il est / Elle est</h1>
                <p>درس مبسّط لتعرف متى تقدّم شخصاً أو شيئاً، ومتى تصفه بصفة أو تذكر مهنته، مع أمثلة عربية ونطق بطيء وتمرين شامل.</p>
              </div>
              <span className="level-chip">قواعد A1</span>
            </div>

            <section className="panel" style={{padding:18,marginBottom:16}}>
              <h2>الفكرة الأساسية في دقيقة واحدة</h2>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,260px),1fr))',gap:12}}>
                <article className="question-card" style={{padding:16}}>
                  <span className="section-kicker">C’EST</span>
                  <h3>للتعريف والتقديم</h3>
                  <p>نستخدمها عندما نجيب عن: من هذا؟ ما هذا؟ أو عندما نقدّم شخصاً أو شيئاً.</p>
                  <button className="sound-button" dir="ltr" onClick={()=>speakCest('C’est Julie.')}>C’est Julie. 🔊</button>
                  <p>هذه جولي.</p>
                  <button className="sound-button" dir="ltr" onClick={()=>speakCest('C’est une ville agréable.')}>C’est une ville agréable. 🔊</button>
                  <p>إنها مدينة لطيفة.</p>
                </article>
                <article className="question-card" style={{padding:16}}>
                  <span className="section-kicker">IL EST / ELLE EST</span>
                  <h3>للوصف وذكر المهنة</h3>
                  <p>نستخدمها عندما نصف شخصاً أو شيئاً معروفاً، أو نذكر المهنة مباشرة من دون un أو une.</p>
                  <button className="sound-button" dir="ltr" onClick={()=>speakCest('Elle est sympathique.')}>Elle est sympathique. 🔊</button>
                  <p>هي لطيفة.</p>
                  <button className="sound-button" dir="ltr" onClick={()=>speakCest('Il est professeur.')}>Il est professeur. 🔊</button>
                  <p>هو أستاذ.</p>
                </article>
              </div>
              <div className="feedback feedback-detail" style={{marginTop:12}}>
                <strong>احفظ هذه القاعدة السريعة</strong>
                <p>اسم أو أداة + اسم أو ضمير منفصل؟ غالباً <b>C’est</b>.</p>
                <p>صفة أو مهنة بعد ضمير il/elle؟ غالباً <b>Il est / Elle est</b>.</p>
              </div>
            </section>

            {CEST_IL_EST_RULES.map(group=><section className="panel" key={group.id} style={{padding:18,marginBottom:16}}>
              <h2>{group.title}</h2>
              <p>{group.summary}</p>
              {group.patterns.map((item,index)=><article className="question-card" key={index} style={{padding:14,marginTop:10}}>
                <h3>{item.pattern}</h3>
                <button className="sound-button" dir="ltr" onClick={()=>speakCest(item.example)}>{item.example} 🔊</button>
                <p>{item.translation}</p>
                {item.note && <p className="muted small">{item.note}</p>}
              </article>)}
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,240px),1fr))',gap:8,marginTop:10}}>
                {group.examples.map((example,index)=><div className="feedback feedback-detail" key={index}>
                  <button className="sound-button" dir="ltr" onClick={()=>speakCest(example[0])}>{example[0]} 🔊</button>
                  <p>{example[1]}</p>
                </div>)}
              </div>
            </section>)}

            <section className="panel" style={{padding:18,marginBottom:16}}>
              <h2>ضمائر التوكيد بعد C’est</h2>
              <p>بعد C’est نستخدم الضمير المنفصل، وليس ضمير الفاعل المعتاد.</p>
              <div style={{overflowX:'auto'}}>
                <table className="vocab-table">
                  <thead><tr><th>الضمير</th><th>المعنى</th><th>مثال</th></tr></thead>
                  <tbody>{CEST_IL_EST_TONIC_PRONOUNS.map((row,index)=><tr key={index}>
                    <td dir="ltr">{row[0]}</td><td>{row[1]}</td>
                    <td dir="ltr"><button className="sound-button" onClick={()=>speakCest(row[2])}>{row[2]} 🔊</button></td>
                  </tr>)}</tbody>
                </table>
              </div>
            </section>

            <section className="panel" style={{padding:18,marginBottom:16}}>
              <h2>قارن بين الجملتين</h2>
              {CEST_IL_EST_COMPARISONS.map((item,index)=><article className="question-card" key={index} style={{padding:14,marginTop:10}}>
                <h3>{item.title}</h3>
                <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,230px),1fr))',gap:8}}>
                  <div className="feedback feedback-detail">
                    <strong>التعريف</strong>
                    <button className="sound-button" dir="ltr" onClick={()=>speakCest(item.identification[0])}>{item.identification[0]} 🔊</button>
                    <p>{item.identification[1]}</p>
                  </div>
                  <div className="feedback feedback-detail">
                    <strong>الوصف</strong>
                    <button className="sound-button" dir="ltr" onClick={()=>speakCest(item.description[0])}>{item.description[0]} 🔊</button>
                    <p>{item.description[1]}</p>
                  </div>
                </div>
                <p className="muted small">{item.explanation}</p>
              </article>)}
            </section>

            <section className="panel" style={{padding:18,marginBottom:16}}>
              <h2>أسئلة تساعدك على الاختيار</h2>
              <div className="question-card" style={{padding:14}}>
                <p><b>Qui est-ce ?</b> — من هذا؟</p>
                <p dir="ltr">C’est Nadia. — هذه ناديا.</p>
                <p><b>Qu’est-ce que c’est ?</b> — ما هذا؟</p>
                <p dir="ltr">C’est un stylo. — هذا قلم.</p>
                <p><b>Il est comment ? / Elle est comment ?</b> — كيف هو؟ / كيف هي؟</p>
                <p dir="ltr">Elle est gentille. — هي لطيفة.</p>
                <p><b>Quelle est sa profession ?</b> — ما مهنته؟</p>
                <p dir="ltr">Il est médecin. — هو طبيب.</p>
              </div>
            </section>

            <section className="panel" style={{padding:18}}>
              <h2>اختبار تطبيقي · 18 سؤالاً</h2>
              <p className="muted small">اختر الإجابة، ثم اضغط «تصحيح الإجابة» لتظهر الإجابة الصحيحة وسببها. النطق الفرنسي بطيء لتسهيل المتابعة.</p>
              {cestDone
                ? <div className="feedback feedback-detail">
                    <h3>نتيجتك: {cestScore} / {CEST_IL_EST_QUIZ.length}</h3>
                    <p>{cestScore >= Math.ceil(CEST_IL_EST_QUIZ.length * 0.8) ? 'ممتاز! أصبحت تميز بين التعريف والوصف.' : 'راجع الفرق بين C’est و Il/Elle est، ثم أعد الاختبار حتى تتقن القاعدة.'}</p>
                    <button className="button button-primary" onClick={restartCest}>إعادة الاختبار</button>
                  </div>
                : <div className="question-card" style={{padding:16}}>
                    <span className="section-kicker">السؤال {cestQuizIndex+1} من {CEST_IL_EST_QUIZ.length}</span>
                    <h3>{question.q}</h3>
                    <div style={{display:'grid',gap:8}}>
                      {question.o.map((option,index)=><button key={index} disabled={cestChecked} className={'answer-option'+(cestChoice===index?' chosen':'')} onClick={()=>setCestChoice(index)} style={{padding:12,textAlign:'left',direction:'ltr'}}>{option}</button>)}
                    </div>
                    {cestChecked && <div className="feedback feedback-detail" style={{marginTop:12}}>
                      <strong>{cestChoice===question.a?'إجابة صحيحة ✓':'الإجابة الصحيحة: '+question.o[question.a]}</strong>
                      <p>{question.e}</p>
                    </div>}
                    <div style={{marginTop:14}}>
                      {!cestChecked
                        ? <button className="button button-primary" disabled={cestChoice===null} onClick={()=>{setCestChecked(true);if(cestChoice===question.a)setCestScore(score=>score+1);}}>تصحيح الإجابة</button>
                        : <button className="button button-primary" onClick={()=>{if(cestQuizIndex===CEST_IL_EST_QUIZ.length-1)setCestDone(true);else{setCestQuizIndex(index=>index+1);setCestChoice(null);setCestChecked(false);}}}>{cestQuizIndex===CEST_IL_EST_QUIZ.length-1?'عرض النتيجة':'السؤال التالي'}</button>}
                    </div>
                  </div>}
            </section>
          </div>;
        })()}
        {section === 'places' && contentReady && (() => {
          const question = PLACE_QUIZ[placeQuizIndex];
          const speakPlace = (phrase: string) => {
            if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
              setNotice('النطق الصوتي غير مدعوم في هذا المتصفح. جرّب Chrome أو Safari محدّثاً.');
              return;
            }
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(phrase);
            utterance.lang = 'fr-FR';
            utterance.rate = 0.62;
            const voice = availableVoices.find(item => (item.voiceURI || item.name) === selectedFrenchVoice)
              || availableVoices.find(item => /^fr([_-]|$)/i.test(item.lang));
            if (voice) utterance.voice = voice;
            window.speechSynthesis.speak(utterance);
          };
          const restartPlace = () => {
            setPlaceQuizIndex(0);
            setPlaceChoice(null);
            setPlaceChecked(false);
            setPlaceScore(0);
            setPlaceDone(false);
          };
          return <div className="page seasonal-page">
            <div className="page-title">
              <div>
                <span className="section-kicker">LES PRÉPOSITIONS DE LIEU · A1</span>
                <h1>حروف الجر المكانية وأدوات التعريف المركّبة</h1>
                <p>تعلم وصف مكان الأشخاص والأشياء، والسؤال عن المواقع، واستعمال au وaux وà la وà l’، مع أمثلة مترجمة ونطق واختبار تفاعلي.</p>
              </div>
              <span className="level-chip">درس قواعد A1</span>
            </div>

            <section className="panel" style={{padding:18,marginBottom:16}}>
              <h2>أولاً: السؤال عن المكان</h2>
              <p>نستعمل <strong dir="ltr">Où ?</strong> بمعنى «أين؟» للسؤال عن موقع شخص أو شيء. ويمكن أن نستخدم <strong dir="ltr">être</strong> أو <strong dir="ltr">se trouver</strong> في الإجابة.</p>
              <div className="feedback feedback-detail">
                <button className="sound-button" dir="ltr" onClick={()=>speakPlace('Où se trouve le personnage ?')}>Où se trouve le personnage ? 🔊</button>
                <p>أين توجد الشخصية؟</p>
                <button className="sound-button" dir="ltr" onClick={()=>speakPlace('Il est dans le carton.')}>Il est dans le carton. 🔊</button>
                <p>إنه داخل الصندوق.</p>
              </div>
              <p className="muted small">النمط الأساسي: الشخص أو الشيء + être + حرف الجر + المكان.</p>
            </section>

            <section className="panel" style={{padding:18,marginBottom:16}}>
              <h2>ثانياً: أهم حروف الجر المكانية</h2>
              <p>استمع إلى كل تعبير، اقرأ المثال، ثم حاول تكوين جملة عن الأشياء الموجودة حولك.</p>              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,270px),1fr))',gap:10}}>
                {PLACE_PREPOSITIONS.map(item=><article className="question-card" key={item.word} style={{padding:14}}>
                  <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}}>
                    <h3 dir="ltr" style={{margin:0}}>{item.word}</h3>
                    <button className="sound-button" onClick={()=>speakPlace(item.word)} aria-label={'استمع إلى '+item.word}>🔊</button>
                  </div>
                  <strong>{item.meaning}</strong>
                  <p className="muted small">{item.rule}</p>
                  {item.examples.map((example,index)=><div key={index} style={{borderTop:'1px solid var(--border,#e5e7eb)',paddingTop:8,marginTop:8}}>
                    <button className="sound-button" dir="ltr" onClick={()=>speakPlace(example.fr)}>{example.fr} 🔊</button>
                    <p>{example.ar}</p>
                  </div>)}
                </article>)}
              </div>
            </section>

            <section className="panel" style={{padding:18,marginBottom:16}}>
              <h2>ثالثاً: أدوات التعريف المركّبة · Les articles contractés</h2>
              {PLACE_CONTRACTED_ARTICLES.map(group=><article className="question-card" key={group.title} style={{padding:14,marginTop:12}}>
                <h3>{group.title}</h3>
                <p>{group.explanation}</p>
                <div style={{overflowX:'auto'}}>
                  <table className="vocab-table">
                    <thead><tr><th>التركيب</th><th>الصيغة الناتجة</th><th>المثال الفرنسي</th><th>المعنى</th></tr></thead>
                    <tbody>{group.rows.map((row,index)=><tr key={index}>
                      <td dir="ltr">{row[0]}</td><td dir="ltr"><strong>{row[1]}</strong></td>
                      <td dir="ltr"><button className="sound-button" onClick={()=>speakPlace(row[2])}>{row[2]} 🔊</button></td><td>{row[3]}</td>
                    </tr>)}</tbody>
                  </table>
                </div>
              </article>)}
              <div className="feedback feedback-detail" style={{marginTop:12}}>
                <strong>تذكّر الفرق بين القاعدتين</strong>
                <p dir="ltr">Je mange du pain. = آكل بعض الخبز. (أداة تجزئة)</p>
                <p dir="ltr">Le livre du professeur. = كتاب الأستاذ. (de + le)</p>
                <p>شكل du متشابه، لكن وظيفته تتحدد من معنى الجملة.</p>
              </div>
            </section>

            <section className="panel" style={{padding:18,marginBottom:16}}>
              <h2>رابعاً: استعمال à مع المدن والدول</h2>
              {PLACE_USAGE_NOTES.map(note=><article className="question-card" key={note.title} style={{padding:14,marginTop:10}}>
                <h3>{note.title}</h3><p>{note.explanation}</p>
                {note.examples.map((example,index)=><div key={index} style={{marginTop:8}}>
                  <button className="sound-button" dir="ltr" onClick={()=>speakPlace(example[0])}>{example[0]} 🔊</button><p>{example[1]}</p>
                </div>)}
              </article>)}
            </section>

            <section className="panel" style={{padding:18,marginBottom:16}}>
              <h2>خامساً: حل تمرين الكتاب</h2>
              <p className="muted small">أكمل الفراغ أولاً، ثم افتح الحل لتعرف القاعدة.</p>
              {PLACE_TEXTBOOK_EXERCISE.map((item,index)=><details key={index} className="question-card" style={{padding:14,marginTop:10}}>
                <summary><strong>تمرين {index+1}</strong> <span dir="ltr">{item.prompt}</span></summary>
                <div className="feedback feedback-detail" style={{marginTop:10}}>
                  <strong>الإجابة: {item.answer}</strong><p>{item.explanation}</p>
                </div>
              </details>)}
            </section>

            <section className="panel" style={{padding:18}}>
              <h2>سادساً: اختبار تفاعلي شامل</h2>
              <p className="muted small">{PLACE_QUIZ.length} سؤالاً عن حروف المكان والأدوات المركّبة وأسماء المدن والدول. اختر إجابتك ثم صحّحها لتظهر لك الإجابة والسبب.</p>
              {placeDone
                ? <div className="feedback feedback-detail">
                    <h3>نتيجتك: {placeScore} / {PLACE_QUIZ.length}</h3>
                    <p>{placeScore >= Math.ceil(PLACE_QUIZ.length * 0.8) ? 'ممتاز! أتقنت معظم قواعد الدرس.' : 'راجع الأمثلة والجدول، وخصوصاً الفرق بين au وaux وà la وà l’، ثم أعد الاختبار.'}</p>
                    <button className="button button-primary" onClick={restartPlace}>إعادة الاختبار</button>
                  </div>
                : <div className="question-card" style={{padding:16}}>
                    <span className="section-kicker">السؤال {placeQuizIndex+1} من {PLACE_QUIZ.length}</span>
                    <h3>{question.q}</h3>
                    <div style={{display:'grid',gap:8}}>
                      {question.o.map((option,index)=><button key={index} disabled={placeChecked} className={'answer-option'+(placeChoice===index?' chosen':'')} onClick={()=>setPlaceChoice(index)} style={{padding:12,textAlign:'right'}}>{option}</button>)}
                    </div>
                    {placeChecked && <div className="feedback feedback-detail" style={{marginTop:12}}>
                      <strong>{placeChoice===question.a?'إجابة صحيحة ✓':'الإجابة الصحيحة: '+question.o[question.a]}</strong>
                      <p>{question.e}</p>
                    </div>}
                    <div style={{marginTop:14}}>
                      {!placeChecked
                        ? <button className="button button-primary" disabled={placeChoice===null} onClick={()=>{setPlaceChecked(true);if(placeChoice===question.a)setPlaceScore(score=>score+1);}}>تصحيح الإجابة</button>
                        : <button className="button button-primary" onClick={()=>{if(placeQuizIndex===PLACE_QUIZ.length-1)setPlaceDone(true);else{setPlaceQuizIndex(index=>index+1);setPlaceChoice(null);setPlaceChecked(false);}}}>{placeQuizIndex===PLACE_QUIZ.length-1?'عرض النتيجة':'السؤال التالي'}</button>}
                    </div>
                  </div>}
            </section>
          </div>;
        })()}
        {section === 'partitives' && contentReady && (() => {
          const question = PARTITIVE_QUIZ[partitiveIndex];
          const speakPartitive = (phrase: string) => {
            if (!('speechSynthesis' in window)) { setNotice('النطق الصوتي غير مدعوم في هذا المتصفح.'); return; }
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(phrase); utterance.lang = 'fr-FR'; utterance.rate = 0.62;
            const voice = availableVoices.find(item => (item.voiceURI || item.name) === selectedFrenchVoice) || availableVoices.find(item => /^fr([_-]|$)/i.test(item.lang));
            if (voice) utterance.voice = voice;
            window.speechSynthesis.speak(utterance);
          };
          const restart = () => { setPartitiveIndex(0); setPartitiveChoice(null); setPartitiveChecked(false); setPartitiveScore(0); setPartitiveDone(false); };
          return <div className="page seasonal-page">
            <div className="page-title"><div><span className="section-kicker">LES ARTICLES PARTITIFS · A1</span><h1>أدوات التجزئة في اللغة الفرنسية</h1><p>شرح عربي مفصل لاستعمال du وde la وde l’ وdes، مع النفي والكمية والتفضيل، وأمثلة يومية وتمرين تفاعلي.</p></div><span className="level-chip">درس قواعد A1</span></div>
            <section className="panel" style={{padding:18,marginBottom:16}}><h2>ما أدوات التجزئة؟</h2><p>نستعمل أداة التجزئة عندما نتحدث عن كمية غير محددة من طعام أو شراب أو مادة. في العربية قد نقول «بعض» أو لا نترجم الأداة حرفياً.</p><div className="feedback feedback-detail"><strong>مثال أساسي</strong><p dir="ltr">Je mange du pain. = آكل بعض الخبز.</p><p>لا نتحدث عن رغيف محدد أو عدد محدد؛ بل عن كمية من الخبز.</p></div></section>
            <section className="panel" style={{padding:18,marginBottom:16}}><h2>الصيغ الأربع الأساسية</h2>{PARTITIVE_FORMS.map(form=><article className="question-card" key={form.form} style={{padding:14,marginTop:12}}><h3 dir="ltr">{form.form}</h3><p>{form.meaning}</p><p>{form.rule}</p><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,220px),1fr))',gap:8}}>{form.examples.map((example,index)=><div className="feedback feedback-detail" key={index}><button className="sound-button" dir="ltr" onClick={()=>speakPartitive(example[0])}>{example[0]} 🔊</button><p>{example[1]}</p></div>)}</div></article>)}</section>
            <section className="panel" style={{padding:18,marginBottom:16}}><h2>قواعد الاستعمال والحالات الخاصة</h2>{PARTITIVE_RULES.map(rule=><article className="question-card" key={rule.title} style={{padding:14,marginTop:10}}><h3>{rule.title}</h3><p>{rule.rule}</p>{rule.examples.map((example,index)=><div key={index} style={{marginTop:7}}><button className="sound-button" dir="ltr" onClick={()=>speakPartitive(example[0])}>{example[0]} 🔊</button><p>{example[1]}</p></div>)}</article>)}</section>
            <section className="panel" style={{padding:18,marginBottom:16}}><h2>جدول سريع للمراجعة</h2><div style={{overflowX:'auto'}}><table className="vocab-table"><thead><tr><th>الصيغة</th><th>متى نستخدمها؟</th><th>المثال</th></tr></thead><tbody><tr><td dir="ltr">du</td><td>مذكر مفرد</td><td dir="ltr">du pain</td></tr><tr><td dir="ltr">de la</td><td>مؤنث مفرد</td><td dir="ltr">de la soupe</td></tr><tr><td dir="ltr">de l’</td><td>قبل صوت متحرك أو h صامت</td><td dir="ltr">de l’eau</td></tr><tr><td dir="ltr">des</td><td>جمع</td><td dir="ltr">des pommes</td></tr><tr><td dir="ltr">de / d’</td><td>في النفي وبعد تعبير كمية</td><td dir="ltr">pas de lait / beaucoup d’eau</td></tr></tbody></table></div></section>
            <section className="panel" style={{padding:18}}><h2>اختبار أدوات التجزئة</h2><p className="muted small">20 سؤالاً مع التصحيح الفوري وشرح سبب الإجابة.</p>{partitiveDone?<div className="feedback feedback-detail"><h3>نتيجتك: {partitiveScore} / {PARTITIVE_QUIZ.length}</h3><p>{partitiveScore>=16?'أحسنت! فهمت القواعد الأساسية لأدوات التجزئة.':'راجع جدول du / de la / de l’ / des وقواعد النفي والكمية ثم أعد الاختبار.'}</p><button className="button button-primary" onClick={restart}>إعادة الاختبار</button></div>:<div className="question-card" style={{padding:16}}><span className="section-kicker">السؤال {partitiveIndex+1} من {PARTITIVE_QUIZ.length}</span><h3>{question.q}</h3><div style={{display:'grid',gap:8}}>{question.o.map((option,index)=><button key={index} disabled={partitiveChecked} className={'answer-option'+(partitiveChoice===index?' chosen':'')} onClick={()=>setPartitiveChoice(index)} style={{padding:12,textAlign:'right'}}>{option}</button>)}</div>{partitiveChecked&&<div className="feedback feedback-detail" style={{marginTop:12}}><strong>{partitiveChoice===question.a?'إجابة صحيحة ✓':'الإجابة الصحيحة: '+question.o[question.a]}</strong><p>{question.e}</p></div>}<div style={{marginTop:14}}>{!partitiveChecked?<button className="button button-primary" disabled={partitiveChoice===null} onClick={()=>{setPartitiveChecked(true);if(partitiveChoice===question.a)setPartitiveScore(s=>s+1);}}>تصحيح الإجابة</button>:<button className="button button-primary" onClick={()=>{if(partitiveIndex===PARTITIVE_QUIZ.length-1)setPartitiveDone(true);else{setPartitiveIndex(i=>i+1);setPartitiveChoice(null);setPartitiveChecked(false);}}}>{partitiveIndex===PARTITIVE_QUIZ.length-1?'عرض النتيجة':'السؤال التالي'}</button>}</div></div>}</section>
          </div>;
        })()}
        {section === 'verbs' && contentReady && (() => {
          const question = VERB_QUIZ[verbQuizIndex];
          const speakVerb = (phrase: string) => {
            if (!('speechSynthesis' in window)) { setNotice('النطق الصوتي غير مدعوم في هذا المتصفح.'); return; }
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(phrase); utterance.lang = 'fr-FR'; utterance.rate = 0.62;
            const voice = availableVoices.find(item => (item.voiceURI || item.name) === selectedFrenchVoice) || availableVoices.find(item => /^fr([_-]|$)/i.test(item.lang));
            if (voice) utterance.voice = voice;
            window.speechSynthesis.speak(utterance);
          };
          const restartVerb = () => { setVerbQuizIndex(0); setVerbQuizChoice(null); setVerbQuizChecked(false); setVerbQuizScore(0); setVerbQuizDone(false); };
          return <div className="page seasonal-page">
            <div className="page-title"><div><span className="section-kicker">LES VERBES · A1.1–A2</span><h1>تصريف الأفعال الفرنسية بالتفصيل</h1><p>شرح المصدر ومجموعات الأفعال والنهايات والأفعال غير المنتظمة، مع جداول وأمثلة مترجمة ونطق واختبار.</p></div><span className="level-chip">مرجع قواعد</span></div>
            <section className="panel" style={{padding:18,marginBottom:16}}><h2>ما معنى التصريف؟</h2>{VERB_INTRO.map(item=><article className="question-card" key={item.title} style={{padding:14,marginTop:10}}><h3>{item.title}</h3><p>{item.explanation}</p><strong dir="ltr">{item.example}</strong></article>)}</section>
            <section className="panel" style={{padding:18,marginBottom:16}}><h2>تصريف الأفعال في المضارع · Présent</h2>{VERB_TABLES.map(table=><article className="question-card" key={table.id} style={{padding:14,marginTop:12}}><h3>{table.title}</h3><p>{table.rule}</p><div style={{overflowX:'auto'}}><table className="vocab-table"><thead><tr><th>الفاعل</th><th>التصريف</th><th>المعنى</th></tr></thead><tbody>{table.rows.map((row,index)=><tr key={index}><td dir="ltr">{row[0]}</td><td dir="ltr"><button className="sound-button" onClick={()=>speakVerb(row[0]+' '+row[1])}>{row[1]} 🔊</button></td><td>{row[2]}</td></tr>)}</tbody></table></div><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,230px),1fr))',gap:8,marginTop:10}}>{table.examples.map((example,index)=><div className="feedback feedback-detail" key={index}><button className="sound-button" dir="ltr" onClick={()=>speakVerb(example[0])}>{example[0]} 🔊</button><p>{example[1]}</p></div>)}</div></article>)}</section>
            <section className="panel" style={{padding:18,marginBottom:16}}><h2>قواعد إضافية</h2>{VERB_RULES.map(rule=><article className="question-card" key={rule.title} style={{padding:14,marginTop:10}}><h3>{rule.title}</h3><p>{rule.explanation}</p>{rule.examples.map((example,index)=><div key={index} style={{marginTop:7}}><button className="sound-button" dir="ltr" onClick={()=>speakVerb(example[0])}>{example[0]} 🔊</button><p>{example[1]}</p></div>)}</article>)}</section>
            <section className="panel" style={{padding:18}}><h2>اختبار تصريف الأفعال</h2><p className="muted small">20 سؤالاً مع تصحيح فوري.</p>{verbQuizDone?<div className="feedback feedback-detail"><h3>نتيجتك: {verbQuizScore} / {VERB_QUIZ.length}</h3><button className="button button-primary" onClick={restartVerb}>إعادة الاختبار</button></div>:<div className="question-card" style={{padding:16}}><span className="section-kicker">السؤال {verbQuizIndex+1} من {VERB_QUIZ.length}</span><h3>{question.q}</h3><div style={{display:'grid',gap:8}}>{question.o.map((option,index)=><button key={index} disabled={verbQuizChecked} className={'answer-option'+(verbQuizChoice===index?' chosen':'')} onClick={()=>setVerbQuizChoice(index)}>{option}</button>)}</div>{verbQuizChecked&&<div className="feedback feedback-detail"><strong>{verbQuizChoice===question.a?'إجابة صحيحة ✓':'الإجابة الصحيحة: '+question.o[question.a]}</strong><p>{question.e}</p></div>}{!verbQuizChecked?<button className="button button-primary" disabled={verbQuizChoice===null} onClick={()=>{setVerbQuizChecked(true);if(verbQuizChoice===question.a)setVerbQuizScore(n=>n+1);}}>تصحيح الإجابة</button>:<button className="button button-primary" onClick={()=>{if(verbQuizIndex===VERB_QUIZ.length-1)setVerbQuizDone(true);else{setVerbQuizIndex(n=>n+1);setVerbQuizChoice(null);setVerbQuizChecked(false);}}}>{verbQuizIndex===VERB_QUIZ.length-1?'عرض النتيجة':'السؤال التالي'}</button>}</div>}</section>
          </div>;
        })()}
        {section === 'a11-exams' && contentReady && (() => {
          const exam = { ...A1_EXAM_MODELS[a11ModelIndex], questions: a11QuestionSet.length ? a11QuestionSet : A1_EXAM_MODELS[a11ModelIndex].questions };
          const answeredCount = Object.keys(a11Answers).length;
          const score = exam.questions.filter((question, index) => a11Answers[index] === question.answer).length;
          const percentage = Math.round((score / exam.questions.length) * 100);
          const speakA11 = (phrase: string) => {
            if (!('speechSynthesis' in window)) {
              setNotice('النطق الصوتي غير مدعوم في هذا المتصفح.');
              return;
            }
            const engine = window.speechSynthesis;
            engine.cancel();
            const utterance = new SpeechSynthesisUtterance(phrase);
            utterance.lang = 'fr-FR';
            utterance.rate = 0.72;
            const voice = availableVoices.find(item => (item.voiceURI || item.name) === selectedFrenchVoice)
              || availableVoices.find(item => /^fr([_-]|$)/i.test(item.lang));
            if (voice) utterance.voice = voice;
            engine.resume();
            engine.speak(utterance);
          };
          const startModel = (index: number) => {
            setA11ModelIndex(index);
            const pool = A1_EXAM_MODELS.flatMap(item => item.questions).filter((question, index, all) => all.findIndex(item => item.q === question.q) === index);
            for (let i = pool.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [pool[i], pool[j]] = [pool[j], pool[i]];
            }
            setA11QuestionSet(pool.slice(0, 50));
            setA11Started(true);
            setA11Answers({});
            setA11Submitted(false);
            setA11TimeLeft(60 * 60);
            setA11Production({ writing: '', speaking: '' });
          };
          const domains = Array.from(new Set(exam.questions.map(question => question.domain)));
          return <div className="page seasonal-page">
            <div className="page-title">
              <div>
                <span className="section-kicker">RÉVISION ET EXAMENS · A1.1</span>
                <h1>حزمة اختبارات ومراجعة المستوى A1.1</h1>
                <p>عشرة نماذج تدريبية مستقلة، 50 سؤالاً في كل محاولة، استماع وفهم قرائي، مع مهام الكتابة والتحدث والتصحيح التفسيري.</p>
              </div>
              <span className="level-chip">10 نماذج · 50 سؤالاً لكل محاولة</span>
            </div>
            <section className="panel" style={{ padding: 18, marginBottom: 16 }}>
              <h2>خطة المراجعة الذكية · 7 أيام</h2>
              <p className="muted small">خصص 60–90 دقيقة يومياً. علّم كل يوم بعد إنجاز مهامه؛ يحفظ النظام إنجازك ضمن تقدم حسابك ويحدّث نسبة الخطة تلقائياً.</p>
              <div className="track-progress" style={{margin:'12px 0 8px'}}><i style={{width:(Array.from({length:7},(_,i)=>progress['a1-review-day-'+(i+1)]===1).filter(Boolean).length/7*100)+'%'}} /></div>
              <p className="small muted">إنجاز الخطة: {Array.from({length:7},(_,i)=>progress['a1-review-day-'+(i+1)]===1).filter(Boolean).length} من 7 أيام</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))', gap: 10 }}>
                {[
                  ['اليوم 1 · التعارف والأساسيات', 'التحيات، الأبجدية والأصوات، الاسم والعمر والجنسية والبلد واللغات. تدرب على تقديم نفسك في 6 جمل.'],
                  ['اليوم 2 · الأسماء والأدوات', 'المذكر والمؤنث، المفرد والجمع، le/la/l’/les وun/une/des، وأدوات التجزئة du/de la/de l’/des.'],
                  ['اليوم 3 · الضمائر والصفات', 'ضمائر الفاعل والضمائر المنفصلة، صفات الملكية والإشارة، توافق الصفة مع الاسم.'],
                  ['اليوم 4 · الأفعال والنفي', 'être وavoir وaller وfaire وaimer وأفعال -ER والأفعال الانعكاسية وon، مع ne…pas.'],
                  ['اليوم 5 · الأسئلة والمكان', 'Où وQuel/Quelle، Il y a، حروف الجر، à + le = au، de + le = du، ووصف الطريق.'],
                  ['اليوم 6 · الحياة اليومية', 'الأرقام والوقت والتاريخ والأيام والشهور والفصول والألوان والأسرة والطعام والفاكهة والتسوق والنقل.'],
                  ['اليوم 7 · محاكاة الامتحان', 'استماع وفهم نصوص قصيرة، قراءة إعلان أو رسالة، كتابة بريد قصير، تقديم شفهي، ثم حل نموذج كامل.']
                ].map((day, index) => (
                  <article className="question-card" key={day[0]} style={{ padding: 13, margin: 0 }}>
                    <strong>{day[0]}</strong>
                    <p className="muted small" style={{ lineHeight: 1.8 }}>{day[1]}</p>
                    <label style={{display:'flex',alignItems:'center',gap:8,fontWeight:700,cursor:'pointer'}}><input type="checkbox" checked={progress['a1-review-day-'+(index+1)]===1} onChange={event=>setProgress(previous=>({...previous,['a1-review-day-'+(index+1)]:event.target.checked?1:0}))}/> {progress['a1-review-day-'+(index+1)]===1?'تم إنجاز هذا اليوم':'علّم اليوم كمكتمل'}</label>
                  </article>
                ))}
              </div>
            </section>
            <section className="panel" style={{ padding: 18, marginBottom: 16 }}>
              <h2>مراجعة مركزة قبل الامتحان</h2>
              <p className="muted small">افتح كل محور وراجع القاعدة مع الأمثلة. انطق الجمل الفرنسية بصوت مرتفع، ثم حاول تكوين جملة جديدة من عندك.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,250px),1fr))', gap: 10 }}>
                {[
                  ['1. التعارف والبيانات الشخصية', 'Je m’appelle… · J’ai … ans · Je suis irakien/irakienne · J’habite à… · Je parle arabe et un peu français.', 'تذكّر: العمر مع avoir، والجنسية مع être.'],
                  ['2. أدوات التعريف والتنكير والتجزئة', 'le livre / la maison / l’école / les amis · un stylo / une table / des livres · du pain / de la soupe / de l’eau.', 'بعد النفي غالباً: Je ne bois pas de café.'],
                  ['3. المذكر والمؤنث والجمع', 'un étudiant → une étudiante · un ami → des amis · petit → petite · petits / petites.', 'انتبه إلى توافق الاسم والصفة في الجنس والعدد.'],
                  ['4. الضمائر والملكية والإشارة', 'je, tu, il, elle, nous, vous, ils, elles · mon/ma/mes · ce/cet/cette/ces · moi/toi/lui.', 'نستخدم cet قبل الاسم المذكر الذي يبدأ بصوت متحرك: cet étudiant.'],
                  ['5. الأفعال الأساسية في الحاضر', 'être: je suis · avoir: j’ai · aller: je vais · faire: je fais · aimer: j’aime · parler: je parle.', 'أفعال -ER: e, es, e, ons, ez, ent.'],
                  ['6. السؤال والنفي والمكان', 'Où habites-tu ? · Quel âge as-tu ? · Il y a une gare. · Il n’y a pas de banque. · à côté de / devant / derrière.', 'مع المدن غالباً à: à Nancy؛ ومع الدول تختلف en/au/aux.'],
                  ['7. التواصل اليومي والمواقف الفرنسية', 'Je voudrais… · Combien ça coûte ? · À quelle heure ? · Où est la gare ? · Tournez à droite. · Merci beaucoup.', 'استخدم s’il vous plaît وExcusez-moi في المواقف الرسمية.']
                ].map((topic) => (
                  <details className="question-card" key={topic[0]} style={{ padding: 13, margin: 0 }}>
                    <summary style={{ cursor: 'pointer' }}><strong>{topic[0]}</strong></summary>
                    <p dir="ltr" style={{ lineHeight: 1.9, marginTop: 12 }}>{topic[1]}</p>
                    <p className="muted small">{topic[2]}</p>
                  </details>
                ))}
              </div>
            </section>
            <section className="panel" style={{ padding: 18, marginBottom: 16 }}>
              <h2>كيف تستعد لأجزاء امتحان A1؟</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,210px),1fr))', gap: 10 }}>
                {[
                  ['Compréhension orale · الاستماع', 'استمع إلى إعلان أو حوار قصير. التقط الاسم والوقت والمكان والسعر والكلمات المتكررة. استمع مرتين إن أمكن.'],
                  ['Compréhension écrite · القراءة', 'اقرأ الرسائل والإعلانات والجداول. ابحث عن من؟ أين؟ متى؟ كم؟ وما المطلوب؟ لا تترجم كل كلمة.'],
                  ['Production écrite · الكتابة', 'تدرّب على ملء استمارة وكتابة رسالة قصيرة: تحية، سبب الرسالة، معلومات بسيطة، خاتمة.'],
                  ['Production orale · التحدث', 'قدّم نفسك، أجب عن أسئلة بسيطة، ثم اطلب شيئاً أو اسأل عن مكان/سعر في موقف يومي.']
                ].map((skill) => <article className="feedback feedback-detail" key={skill[0]}><strong>{skill[0]}</strong><p className="small">{skill[1]}</p></article>)}
              </div>
              <p className="muted small" style={{ marginBottom: 0 }}>هذه إرشادات تدريبية عامة لمهارات A1؛ تفاصيل الامتحان وتوزيع الوقت قد تختلف حسب الجهة المنظمة والنسخة المعتمدة.</p>
            </section>
            <section className="panel" style={{ padding: 18, marginBottom: 16 }}>
              <h2>محاكاة شاملة على نمط DELF A1</h2>
              <p className="muted small">كل محاولة جديدة تسحب 50 سؤالاً مختلفاً عشوائياً من بنك الأسئلة المتاح (بعد إزالة الأسئلة المتطابقة)، وتعيد ترتيبها. الأسئلة تدريبية أصلية بمستوى A1 وليست أسئلة رسمية منشورة.</p>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,210px),1fr))',gap:10}}>
                {[
                  ['Compréhension de l’oral','20 دقيقة تدريبية','إعلانات قصيرة، مواعيد، أسعار، أماكن، معلومات شخصية وحوارات يومية. استمع إلى كل مقطع مرتين إن أمكن.'],
                  ['Compréhension des écrits','30 دقيقة تدريبية','رسائل قصيرة، إعلانات، جداول ومعلومات عملية. ابحث عن الاسم والمكان والوقت والسعر والسبب.'],
                  ['Production écrite','30 دقيقة تدريبية','ملء بيانات شخصية وكتابة رسالة قصيرة أو دعوة أو رد بسيط. راعِ التحية والسبب والمعلومات والخاتمة.'],
                  ['Production orale','5–7 دقائق + تحضير','تقديم النفس، أسئلة وأجوبة قصيرة، ثم حوار تفاعلي لطلب شيء أو السؤال عن مكان أو سعر.']
                ].map(skill=><article className="question-card" key={skill[0]} style={{padding:13,margin:0}}><strong dir="ltr">{skill[0]}</strong><p className="section-kicker" style={{margin:'6px 0'}}>{skill[1]}</p><p className="muted small" style={{lineHeight:1.8}}>{skill[2]}</p></article>)}
              </div>
              <p className="muted small" style={{marginTop:12}}>الأزمنة أعلاه إرشادية لمحاكاة التدريب؛ قد تختلف تفاصيل الجلسة وتوزيع الوقت حسب مركز الامتحان والنسخة المعتمدة.</p>
            </section>
            <section className="panel" style={{ padding: 18, marginBottom: 16 }}>
              <h2>بطاقة إجابات نموذجية · Karim Haddad</h2>
              <p className="muted small">تدرّب على هذه الإجابات بصوتك. استخدمها عندما يطرح الممتحن أسئلة مشابهة، وعدّل أي معلومة إذا تغيّرت.</p>
              <article className="question-card" style={{padding:15}}>
                <span className="section-kicker">PRÉSENTATION PERSONNELLE · نموذج جاهز</span>
                <p dir="ltr" lang="fr" style={{textAlign:'left',lineHeight:2,fontSize:16}}>Bonjour ! Je m’appelle Karim Haddad. Je suis irakien et je viens d’Irak. J’habite à Lyon, en France. Je parle arabe et anglais, et j’apprends le français. Je suis comptable dans une entreprise. J’aime apprendre les langues et découvrir de nouvelles cultures. Enchanté !</p>
                <button className="sound-button" onClick={()=>speakA11('Bonjour ! Je m’appelle Karim Haddad. Je suis irakien et je viens d’Irak. J’habite à Lyon, en France. Je parle arabe et anglais, et j’apprends le français. Je suis comptable dans une entreprise. J’aime apprendre les langues et découvrir de nouvelles cultures. Enchanté !')}><Headphones size={16}/> استمع إلى تقديمك بالفرنسية</button>
              </article>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,260px),1fr))',gap:9}}>
                {[
                  ['Comment vous appelez-vous ?','Je m’appelle Karim Haddad.','ما اسمك؟'],
                  ['Quelle est votre nationalité ?','Je suis irakien.','ما جنسيتك؟'],
                  ['Vous venez d’où ?','Je viens d’Irak.','من أين أتيت؟'],
                  ['Où habitez-vous ?','J’habite à Lyon, en France.','أين تسكن؟'],
                  ['Quelles langues parlez-vous ?','Je parle arabe et anglais, et un peu français.','ما اللغات التي تتحدثها؟'],
                  ['Quelle est votre profession ?','Je suis comptable.','ما مهنتك؟'],
                  ['Qu’est-ce que vous aimez ?','J’aime apprendre le français et découvrir les cultures.','ماذا تحب؟'],
                  ['Pourquoi apprenez-vous le français ?','J’apprends le français pour communiquer et découvrir la culture française.','لماذا تتعلم الفرنسية؟'],
                  ['Quel est votre domaine d’études ?','Mon domaine est la comptabilité.','ما مجال دراستك؟'],
                  ['Vous êtes marié ?','Oui, je suis marié.','هل أنت متزوج؟']
                ].map(item=><article className="feedback feedback-detail" key={item[0]}><strong dir="ltr" style={{display:'block',textAlign:'left'}}>{item[0]}</strong><p dir="ltr" style={{textAlign:'left',margin:'7px 0'}}>{item[1]}</p><span className="muted small">{item[2]}</span><button className="sound-button" style={{marginTop:7}} onClick={()=>speakA11(item[1])}><Headphones size={14}/> استمع</button></article>)}
              </div>
              <article className="question-card" style={{padding:14}}>
                <strong>مهمة كتابية جاهزة · رسالة قصيرة</strong>
                <p className="muted small">اكتب إلى صديق جديد للتعريف بنفسك ودعوته إلى لقاء بسيط.</p>
                <p dir="ltr" style={{textAlign:'left',lineHeight:1.9}}>Bonjour Marc,<br/>Je m’appelle Karim et je suis irakien. J’habite à Lyon. Je parle arabe et anglais et j’apprends le français. J’aime le café et les promenades. Est-ce que tu veux prendre un café samedi ?<br/>À bientôt !<br/>Karim</p>
                <button className="sound-button" onClick={()=>speakA11('Bonjour Marc. Je m’appelle Karim et je suis irakien. J’habite à Lyon. Je parle arabe et anglais et j’apprends le français. J’aime le café et les promenades. Est-ce que tu veux prendre un café samedi ? À bientôt ! Karim.')}><Headphones size={16}/> استمع إلى الرسالة</button>
              </article>
              <p className="muted small">ملاحظة: لم أضع عمرك أو عنوانك التفصيلي أو بيانات عائلتك في الإجابات حتى لا نفترض معلومات غير مؤكدة. احفظ العمر ورقم الهاتف والعنوان الفعلي لديك وأجب عنها كما هي.</p>
            </section>
            <section className="panel" style={{ padding: 18, marginBottom: 16 }}>
              <h2>اختر نموذج المراجعة</h2>
              <p className="muted small">تضم الحزمة 10 نماذج تدريبية. كل محاولة تعرض 50 سؤالاً موضوعياً مختاراً عشوائياً دون تكرار داخل المحاولة، إضافة إلى مهمتين للإنتاج الكتابي والشفهي.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))', gap: 10 }}>
                {A1_EXAM_MODELS.map((item, index) => (
                  <button key={item.id} className={'question-card' + (a11Started && a11ModelIndex === index ? ' chosen' : '')} onClick={() => startModel(index)} style={{ padding: 14, textAlign: 'right', border: a11Started && a11ModelIndex === index ? '2px solid var(--primary)' : undefined, cursor: 'pointer' }}>
                    <strong>{item.title}</strong>
                    <p className="muted small" style={{ margin: '8px 0' }}>{item.focus}</p>
                    <span className="level-chip">{item.questions.length} سؤال · {item.duration}</span>
                    {a11Scores[index] !== undefined && <p className="small" style={{ marginTop: 8 }}>آخر نتيجة: {a11Scores[index]} / {item.questions.length}</p>}
                  </button>
                ))}
              </div>
            </section>
            {!a11Started ? (
              <section className="panel" style={{ padding: 18 }}>
                <h2>طريقة الاستخدام</h2>
                <div className="feedback feedback-detail">
                  <p>ابدأ بالنموذج الأول، ثم انتقل تدريجياً حتى النموذج العاشر. حاول حل الأسئلة دون فتح الدروس. بعد تسليم الإجابات ستظهر نتيجتك، والإجابات الصحيحة، وشرح كل سؤال.</p>
                  <p>أسئلة الاستماع تستخدم صوتاً فرنسياً مولداً من المتصفح؛ جودة الصوت تعتمد على الأصوات الفرنسية المتاحة في جهازك.</p>
                  <p>لا تُحتسب مهمتا الكتابة والتحدث ضمن الدرجة الآلية؛ استخدم قائمة المراجعة والإجابة النموذجية لتقييم أدائك.</p>
                </div>
                <button className="button button-primary" onClick={() => startModel(0)}>ابدأ النموذج الأول</button>
              </section>
            ) : (
              <>
                <section className="panel" style={{ padding: 18, marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                    <div>
                      <span className="section-kicker">MODÈLE {a11ModelIndex + 1} · A1.1</span>
                      <h2>{exam.title}</h2>
                      <p className="muted small">{exam.focus}</p>
                    </div>
                    <span className="level-chip">{exam.duration} · {exam.questions.length} سؤالاً</span>
                  </div>
                  <div className={'a11-timer ' + (a11TimeLeft <= 300 ? 'urgent' : '')}><Clock3 size={16}/><span>{String(Math.floor(a11TimeLeft / 60)).padStart(2, '0')}:{String(a11TimeLeft % 60).padStart(2, '0')}</span><small>الوقت المتبقي · 60 دقيقة</small></div>
                  <p>{exam.instructions}</p>
                  <div className="track-progress" style={{ margin: '14px 0 8px' }}><i style={{ width: (answeredCount / exam.questions.length * 100) + '%' }} /></div>
                  <div className="small muted">تمت الإجابة عن {answeredCount} من {exam.questions.length} سؤالاً</div>
                </section>
                <section className="panel" style={{ padding: 18, marginBottom: 16 }}>
                  <h2>القسم الأول · الأسئلة الموضوعية</h2>
                  <p className="muted small">اختر إجابة واحدة لكل سؤال. تظهر الإجابات والتفسيرات بعد تسليم النموذج.</p>
                  <div style={{ display: 'grid', gap: 12 }}>
                    {exam.questions.map((question, index) => (
                      <article className="question-card" key={index} style={{ padding: 14 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                          <span className="level-chip">{question.domain}</span>
                          <span className="small muted">السؤال {index + 1} / {exam.questions.length}</span>
                        </div>
                        {question.passage && <div className="feedback feedback-detail" style={{ marginTop: 10 }}><strong>النص القرائي</strong><p dir="ltr" lang="fr" style={{ textAlign: 'left', lineHeight: 1.8 }}>{question.passage}</p></div>}
                        <h3 style={{ margin: '12px 0' }}>{question.q}</h3>
                        {question.audio && <button className="sound-button" onClick={() => speakA11(question.audio!)} style={{ marginBottom: 10 }}> <Headphones size={16} /> استمع إلى الجملة الفرنسية</button>}
                        <div style={{ display: 'grid', gap: 8 }}>
                          {question.options.map((option, optionIndex) => (
                            <button key={optionIndex} disabled={a11Submitted} className={'answer-option' + (a11Answers[index] === optionIndex ? ' chosen' : '')} onClick={() => setA11Answers(previous => ({ ...previous, [index]: optionIndex }))} style={{ padding: 12, textAlign: 'right', direction: 'rtl' }}>
                              <span className="muted small" style={{ marginLeft: 8 }}>{['أ', 'ب', 'ج'][optionIndex]}.</span>{option}
                            </button>
                          ))}
                        </div>
                        {a11Submitted && (
                          <div className="feedback feedback-detail" style={{ marginTop: 12 }}>
                            <strong>{a11Answers[index] === question.answer ? 'إجابة صحيحة ✓' : 'الإجابة الصحيحة: ' + question.options[question.answer]}</strong>
                            <p>{question.explain}</p>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
                <section className="panel" style={{ padding: 18, marginBottom: 16 }}>
                  <h2>القسم الثاني · الإنتاج الكتابي والشفهي</h2>
                  <div className="question-card" style={{ padding: 14, marginBottom: 12 }}>
                    <h3>{exam.writing.title}</h3>
                    <p>{exam.writing.prompt}</p>
                    <textarea rows={5} value={a11Production.writing} disabled={a11Submitted} onChange={event => setA11Production(previous => ({ ...previous, writing: event.target.value }))} placeholder="Écrivez votre réponse en français…" style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid var(--border)', direction: 'ltr', textAlign: 'left', font: 'inherit' }} />
                    {a11Submitted && <div className="feedback feedback-detail" style={{ marginTop: 10 }}><strong>إجابة نموذجية للمقارنة</strong><p dir="ltr" style={{ textAlign: 'left' }}>{exam.writing.example}</p><strong>قائمة المراجعة</strong>{exam.writing.checklist.map(item => <p key={item}>□ {item}</p>)}</div>}
                  </div>
                  <div className="question-card" style={{ padding: 14 }}>
                    <h3>{exam.speaking.title}</h3>
                    <p>{exam.speaking.prompt}</p>
                    <textarea rows={4} value={a11Production.speaking} disabled={a11Submitted} onChange={event => setA11Production(previous => ({ ...previous, speaking: event.target.value }))} placeholder="Notez quelques mots-clés ou votre réponse en français…" style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid var(--border)', direction: 'ltr', textAlign: 'left', font: 'inherit' }} />
                    <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:8}}><button className="sound-button" onClick={() => speakA11(exam.speaking.example)}><Headphones size={16} /> استمع إلى الإجابة النموذجية</button><button className="sound-button" onClick={recording?stopRecording:startRecording}><Mic size={16}/> {recording?'إيقاف التسجيل':'سجّل إجابتك الشفهية'}</button></div>
                    {recordingMessage && <p className="muted small" role="status">{recordingMessage}</p>}
                    {recordedAudio && <div style={{marginTop:10}}><audio controls src={recordedAudio} style={{width:'100%',maxWidth:420}}/><p className="muted small">تسجيل محلي لهذه الجلسة فقط؛ لا يُرفع تلقائياً إلى الخادم.</p></div>}
                    {a11Submitted && <div className="feedback feedback-detail" style={{ marginTop: 10 }}><strong>إجابة نموذجية للنطق والتدرب</strong><p dir="ltr" style={{ textAlign: 'left' }}>{exam.speaking.example}</p><strong>قائمة المراجعة</strong>{exam.speaking.checklist.map(item => <p key={item}>□ {item}</p>)}</div>}
                  </div>
                </section>
                {!a11Submitted ? (
                  <section className="panel" style={{ padding: 18 }}>
                    <div className="feedback feedback-detail"><strong>قبل تسليم النموذج</strong><p>أجبت عن {answeredCount} من {exam.questions.length} سؤالاً. أكمل الأسئلة الموضوعية، ثم اضغط تسليم لإظهار التصحيح والنتيجة والإجابات النموذجية.</p></div>
                    <button className="button button-primary" onClick={() => { setA11Scores(previous => ({ ...previous, [a11ModelIndex]: score })); setA11Submitted(true); }} style={{ marginTop: 12 }}>{answeredCount === exam.questions.length ? 'تسليم المحاكاة وتصحيح الإجابات' : 'تسليم الآن وتصحيح ما أجبت عنه'}</button>
                    <p className="muted small">يمكنك التسليم قبل انتهاء الوقت. الأسئلة غير المجابة تُحسب غير صحيحة، ولا يمكن تعديل الإجابات بعد التسليم.</p>
                  </section>
                ) : (
                  <section className="panel" style={{ padding: 18 }}>
                    <div className="feedback feedback-detail">
                      <span className="section-kicker">RÉSULTAT · A1.1</span>
                      <h2>نتيجة {exam.title}</h2>
                      <p style={{ fontSize: 22, fontWeight: 700 }}>{score} / {exam.questions.length} · {percentage}%</p>
                      <p>{percentage >= 70 ? 'ممتاز، وصلت إلى درجة النجاح المقترحة. راجع التفسيرات لتثبيت المعلومات.' : 'تحتاج إلى مراجعة بعض الموضوعات. اقرأ الشرح أسفل الأسئلة الخاطئة ثم أعد النموذج.'}</p>
                      <p>عدد الإجابات الصحيحة: {score} · عدد الأخطاء: {exam.questions.length - score}</p>
                      <div className="a11-skill-tip"><strong>تفسير النتيجة وخطوتك التالية</strong><p>{percentage >= 80 ? 'أداء تدريبي قوي. راجع الأخطاء القليلة، ثم تدرّب على الإنتاج الشفهي والكتابي.' : percentage >= 70 ? 'بلغت عتبة التدريب المقترحة، لكنها ليست ضماناً للنجاح. ركّز على المجالات الأضعف.' : percentage >= 50 ? 'لديك أساس يمكن البناء عليه. راجع أضعف مجالين ثم أعد المحاكاة.' : 'ابدأ بالأساسيات: أدوات الأسماء، الأفعال الشائعة، الأسئلة، الأرقام والمفردات اليومية.'}</p></div>
                      <div className="a11-result-advice">{domains.map(domain => { const items = exam.questions.filter(question => question.domain === domain); const correct = items.filter(question => { const index = exam.questions.indexOf(question); return a11Answers[index] === question.answer; }).length; const ratio = items.length ? correct / items.length : 0; return <article key={domain}><strong>{domain} · {correct}/{items.length}</strong><p>{ratio < 0.5 ? 'أولوية المراجعة: افتح الدرس المرتبط بهذا المجال، واكتب القاعدة أو المفردات التي أخطأت فيها ثم حل خمسة أسئلة مشابهة.' : ratio < 0.75 ? 'راجع الأخطاء فقط ثم أعد تدريباً قصيراً على هذا المجال.' : 'هذا المجال جيد حالياً؛ اكتفِ بمراجعة سريعة وامنح وقتك للمجالات الأضعف.'}</p></article>; })}</div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,150px),1fr))', gap: 8, marginTop: 14 }}>
                      {domains.map(domain => {
                        const items = exam.questions.filter(question => question.domain === domain);
                        const correct = items.filter(question => {
                          const index = exam.questions.indexOf(question);
                          return a11Answers[index] === question.answer;
                        }).length;
                        return <div className="question-card" key={domain} style={{ padding: 10 }}><strong>{domain}</strong><p>{correct} / {items.length}</p></div>;
                      })}
                    </div>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
                      <button className="button button-primary" onClick={() => startModel(a11ModelIndex)}>إعادة النموذج</button>
                      {a11ModelIndex < A1_EXAM_MODELS.length - 1 && <button className="button button-outline" onClick={() => startModel(a11ModelIndex + 1)}>الانتقال إلى النموذج التالي</button>}
                      <button className="button button-outline" onClick={() => setA11Started(false)}>العودة إلى قائمة النماذج</button>
                    </div>
                  </section>
                )}
              </>
            )}
          </div>;
        })()}
        {section === 'questions' && contentReady && (() => {
          const filtered = QUESTION_PHRASES.filter(p => (questionCategory === 'كل العبارات' || p.category === questionCategory) && (p.fr+' '+p.ar+' '+p.pronunciation+' '+p.note).toLowerCase().includes(questionSearch.trim().toLowerCase()));
          const current = QUESTION_QUIZ[questionQuizIndex];
          const correct = questionQuizChoice === current.answer;
          const speakQuestion = (phrase: string) => {
            if (!('speechSynthesis' in window)) { setNotice('النطق الصوتي غير مدعوم في هذا المتصفح.'); return; }
            const engine = window.speechSynthesis; engine.cancel();
            const utterance = new SpeechSynthesisUtterance(phrase); utterance.lang = 'fr-FR'; utterance.rate = 0.58; utterance.pitch = 1;
            const voice = availableVoices.find(item => (item.voiceURI || item.name) === selectedFrenchVoice) || availableVoices.find(item => /^fr([_-]|$)/i.test(item.lang) && /premium|enhanced|natural|amelie|audrey/i.test(item.name)) || availableVoices.find(item => /^fr([_-]|$)/i.test(item.lang));
            if (voice) utterance.voice = voice;
            engine.resume(); engine.speak(utterance);
          };
          const resetQuestionQuiz = () => { setQuestionQuizIndex(0); setQuestionQuizChoice(null); setQuestionQuizChecked(false); setQuestionQuizScore(0); setQuestionQuizDone(false); };
          return <div className="page seasonal-page">
            <div className="page-title"><div><span className="section-kicker">POSER DES QUESTIONS · A1-A2</span><h1>كيفية السؤال باللغة الفرنسية</h1><p>درس مفصل لتكوين السؤال من الصفر: كيف تسأل عن شخص أو مكان أو وقت أو سعر؟ وكيف تتحدث بأدب في المطار والمتجر والشارع؟</p></div><span className="level-chip">درس تفاعلي</span></div>
            <section className="panel" style={{padding:20,marginBottom:18}}>
              <span className="section-kicker">1 · LES TROIS FORMES</span><h2>ثلاث طرق لتكوين السؤال</h2>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,230px),1fr))',gap:12,marginTop:14}}>
                <article className="question-card" style={{padding:15}}><h3>أ. نبرة الصوت (Intonation)</h3><p>نستخدم الجملة العادية ونرفع نبرة الصوت في النهاية. سهلة وشائعة في المحادثة اليومية.</p><strong dir="ltr">Vous parlez français ?</strong><p>هل تتحدث الفرنسية؟</p><small className="muted">النطق: ڤو پارلي فرانسي؟</small><button className="sound-button" onClick={()=>speakQuestion('Vous parlez français ?')}>🔊 استمع ببطء</button></article>
                <article className="question-card" style={{padding:15}}><h3>ب. Est-ce que</h3><p>نضع <strong>Est-ce que</strong> قبل الجملة. طريقة واضحة ومناسبة جداً للمبتدئ.</p><strong dir="ltr">Est-ce que vous parlez français ?</strong><p>هل تتحدث الفرنسية؟</p><small className="muted">النطق: إس كُ ڤو پارلي فرانسي؟</small><button className="sound-button" onClick={()=>speakQuestion('Est-ce que vous parlez français ?')}>🔊 استمع ببطء</button></article>
                <article className="question-card" style={{padding:15}}><h3>ج. القلب (Inversion)</h3><p>نبدّل ترتيب الفعل والضمير مع شرطة. أكثر رسمية، ويظهر في الكتابة واللغة الرسمية.</p><strong dir="ltr">Parlez-vous français ?</strong><p>هل تتحدثون الفرنسية؟</p><small className="muted">النطق: پارلي ڤو فرانسي؟</small><button className="sound-button" onClick={()=>speakQuestion('Parlez-vous français ?')}>🔊 استمع ببطء</button></article>
              </div>
              <div className="feedback feedback-detail" style={{marginTop:14}}><strong>قاعدة عملية للمبتدئ</strong><p>استخدم Est-ce que في البداية؛ فهي سهلة وواضحة. استخدم نبرة الصوت في الحديث غير الرسمي، وتعرّف إلى القلب لتفهم الأسئلة الرسمية والامتحانات.</p></div>
            </section>
            <section className="panel" style={{padding:20,marginBottom:18}}>
              <span className="section-kicker">2 · MOTS INTERROGATIFS</span><h2>أدوات الاستفهام الأساسية</h2>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,150px),1fr))',gap:9,marginTop:12}}>
                {[['Qui ?','مَن؟'],['Où ?','أين؟'],['Quand ?','متى؟'],['Pourquoi ?','لماذا؟'],['Comment ?','كيف؟'],['Combien ?','كم؟'],['Quel / Quelle ?','أيّ / ما؟'],['À quelle heure ?','في أي ساعة؟'],['Depuis quand ?','منذ متى؟'],['Avec qui ?','مع مَن؟']].map(([fr,ar])=><button key={fr} className="question-card" onClick={()=>speakQuestion(fr)} style={{padding:12,textAlign:'center',cursor:'pointer'}}><strong dir="ltr">{fr}</strong><div>{ar}</div><small className="muted">🔊 انقر للاستماع</small></button>)}
              </div>
              <div className="question-card" style={{padding:15,marginTop:14}}>
                <p><strong>Quel / Quelle / Quels / Quelles</strong> تتغير حسب جنس الاسم وعدده:</p>
                <p dir="ltr">Quel train ? — أي قطار؟ (مذكر مفرد)</p><p dir="ltr">Quelle heure ? — أي ساعة؟ (مؤنث مفرد)</p><p dir="ltr">Quels billets ? — أي تذاكر؟ (مذكر جمع)</p><p dir="ltr">Quelles valises ? — أي حقائب؟ (مؤنث جمع)</p>
              </div>
            </section>
            <section className="panel" style={{padding:20,marginBottom:18}}>
              <span className="section-kicker">3 · STRUCTURE</span><h2>ترتيب الكلمات داخل السؤال</h2>
              <div className="question-card" style={{padding:16,marginTop:12}}>
                <p><strong>أداة استفهام + est-ce que + الفاعل + الفعل؟</strong></p><p dir="ltr">Où est-ce que vous habitez ?</p><p>أين تسكنون؟</p>
                <p><strong>أداة استفهام + فعل + ضمير؟ (صيغة رسمية)</strong></p><p dir="ltr">Quand arrive le train ?</p><p>متى يصل القطار؟</p>
                <p><strong>Est-ce que + الفاعل + الفعل؟ (سؤال نعم / لا)</strong></p><p dir="ltr">Est-ce que le magasin est ouvert ?</p><p>هل المتجر مفتوح؟</p>
              </div>
              <div className="feedback feedback-detail" style={{marginTop:12}}><strong>انتبه إلى Qu’est-ce que وQu’est-ce qui</strong><p dir="ltr">Qu’est-ce que tu veux ?</p><p>ماذا تريد؟ (نسأل عن المفعول به).</p><p dir="ltr">Qu’est-ce qui se passe ?</p><p>ماذا يحدث؟ (نسأل عن الفاعل).</p></div>
            </section>
            <section className="panel" style={{padding:20,marginBottom:18}}>
              <span className="section-kicker">4 · POLITESSE</span><h2>كيف تسأل بأدب؟</h2><p>ابدأ بعبارة Excusez-moi أو Bonjour، ثم اطرح السؤال، واختم بـ s’il vous plaît أو merci.</p>
              <div style={{display:'grid',gap:9}}>
                {[['Excusez-moi, où se trouve la gare, s’il vous plaît ?','عذراً، أين تقع محطة القطار من فضلكم؟'],['Pourriez-vous m’aider, s’il vous plaît ?','هل يمكنكم مساعدتي من فضلكم؟'],['Je voudrais savoir si le magasin est ouvert.','أود أن أعرف ما إذا كان المتجر مفتوحاً.'],['Est-ce que vous pourriez répéter ?','هل يمكنكم إعادة الكلام؟']].map(([fr,ar])=><div className="question-card" style={{padding:13}} key={fr}><strong dir="ltr">{fr}</strong><p>{ar}</p><button className="sound-button" onClick={()=>speakQuestion(fr)}>🔊 استمع للنطق البطيء</button></div>)}
              </div>
            </section>
            <section className="panel" style={{padding:20,marginBottom:18}}>
              <span className="section-kicker">5 · SITUATIONS RÉELLES</span><h2>أسئلة جاهزة للمواقف اليومية</h2>
              <div style={{display:'flex',flexWrap:'wrap',gap:8,margin:'14px 0'}}>{QUESTION_CATEGORIES.map(category=><button key={category} className={questionCategory===category?'button button-primary':'sound-button'} onClick={()=>setQuestionCategory(category)}>{category}</button>)}</div>
              <div className="searchbox" style={{maxWidth:500,marginBottom:14}}><Languages size={17}/><input value={questionSearch} onChange={event=>setQuestionSearch(event.target.value)} placeholder="ابحث عن سؤال بالفرنسية أو العربية…"/></div>
              <div className="section-heading"><h3>عبارات وأسئلة مع الصوت</h3><span className="level-chip">{filtered.length} عبارة</span></div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(min(100%,260px),1fr))',gap:10}}>
                {filtered.map(phrase=><article className="question-card" key={phrase.fr} style={{padding:14,display:'grid',gap:7}}><span className="section-kicker">{phrase.category}</span><strong dir="ltr" lang="fr">{phrase.fr}</strong><span>{phrase.ar}</span><small className="muted">النطق التقريبي: {phrase.pronunciation}</small><small>{phrase.note}</small><button className="sound-button" onClick={()=>speakQuestion(phrase.fr)}>🔊 استمع ببطء</button></article>)}
              </div>
              {filtered.length===0&&<p>لا توجد نتائج. جرّب كلمة أخرى.</p>}
            </section>
            <section className="panel" style={{padding:20}}>
              <span className="section-kicker">6 · TESTEZ-VOUS</span><h2>اختبر قدرتك على طرح الأسئلة</h2><p className="muted small">10 أسئلة اختيار من متعدد. اختر الإجابة ثم اطلب التصحيح لمعرفة السبب.</p>
              {questionQuizDone?<div className="feedback feedback-detail"><h3>نتيجتك: {questionQuizScore} / 10</h3><p>{questionQuizScore>=8?'ممتاز! أصبحت قادراً على تكوين أسئلة أساسية.':'راجع القواعد والعبارات ثم أعد الاختبار.'}</p><button className="button button-primary" onClick={resetQuestionQuiz}>إعادة الاختبار</button></div>:<div className="question-card" style={{padding:18}}>
                <span className="section-kicker">السؤال {questionQuizIndex+1} من 10</span><h3 style={{margin:'12px 0'}}>{current.q}</h3><div style={{display:'grid',gap:8}}>{current.options.map((option,index)=><button key={option} disabled={questionQuizChecked} className={'answer-option'+(questionQuizChoice===index?' chosen':'')} onClick={()=>setQuestionQuizChoice(index)} style={{padding:12,textAlign:'left',direction:'ltr'}}>{option}</button>)}</div>
                {questionQuizChecked&&<div className="feedback feedback-detail" style={{marginTop:12}}><strong>{correct?'إجابة صحيحة ✓':'الإجابة الصحيحة: '+current.options[current.answer]}</strong><p>{current.explain}</p></div>}
                <div style={{marginTop:14}}>{!questionQuizChecked?<button className="button button-primary" disabled={questionQuizChoice===null} onClick={()=>{setQuestionQuizChecked(true);if(correct)setQuestionQuizScore(score=>score+1);}}>تصحيح الإجابة</button>:<button className="button button-primary" onClick={()=>{if(questionQuizIndex===9)setQuestionQuizDone(true);else{setQuestionQuizIndex(i=>i+1);setQuestionQuizChoice(null);setQuestionQuizChecked(false);}}}>{questionQuizIndex===9?'عرض النتيجة':'السؤال التالي'}</button>}</div>
              </div>}
            </section>
          </div>;
        })()}
        {(section === 'travel' || section === 'shopping') && contentReady && (() => {
          const isTravel = section === 'travel';
          const words = isTravel ? TRAVEL_WORDS : SHOPPING_WORDS;
          const title = isTravel ? 'السفر والمطار والتنقل' : 'التسوق والسوبر ماركت';
          const frenchTitle = isTravel ? 'VOYAGE · AÉROPORT · TRANSPORT' : 'ACHATS · SUPERMARCHÉ';
          const filtered = words.filter(word => (word.fr + ' ' + word.ar + ' ' + word.pronunciation).toLowerCase().includes(practicalQuery.trim().toLowerCase()));
          const question = words[(practicalIndex * 7 + 3) % words.length];
          const distractors = [words[(words.indexOf(question) + 11) % words.length], words[(words.indexOf(question) + 23) % words.length]];
          const options = [question, ...distractors].sort((a, b) => ((words.indexOf(a) + practicalIndex) % 3) - ((words.indexOf(b) + practicalIndex) % 3));
          const answerIndex = options.findIndex(word => word.fr === question.fr);
          const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/[’']/g, "'");
          const correct = practicalMode === 'write' ? normalize(practicalText) === normalize(question.fr) : practicalChoice === answerIndex;
          const resetQuiz = (mode: 'arfr' | 'frar' | 'write') => { setPracticalMode(mode); setPracticalIndex(0); setPracticalChoice(null); setPracticalText(''); setPracticalChecked(false); setPracticalScore(0); setPracticalDone(false); };
          return (
            <div className="page seasonal-page">
              <div className="page-title"><div><span className="section-kicker">{frenchTitle} · A1-A2</span><h1>{title}</h1><p>مفردات عملية للحياة اليومية في فرنسا وأوروبا. انقر على الصورة لسماع الاسم الفرنسي ببطء، وتعلّم المعنى والنطق ثم اختبر حفظك.</p></div><span className="level-chip">{words.length} مفردة</span></div>
              <div className="searchbox" style={{maxWidth:520,marginBottom:18}}><Languages size={17}/><input value={practicalQuery} onChange={event=>setPracticalQuery(event.target.value)} placeholder="ابحث بالفرنسية أو العربية أو النطق…" aria-label={'البحث في '+title}/></div>
              <section className="panel vocab-panel" style={{padding:20}}>
                <div className="section-heading"><div><span className="section-kicker">CARTES ILLUSTRÉES · AUDIO LENT</span><h2>البطاقات التفاعلية</h2><p className="muted small">انقر على الصورة لسماع الكلمة الفرنسية ببطء (0.58).</p></div><span className="level-chip">{filtered.length} / {words.length}</span></div>
                <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(min(100%, 175px), 1fr))',gap:12}}>
                  {filtered.map((word,index)=><article className="question-card" key={word.fr} style={{padding:13,display:'grid',gap:7,justifyItems:'center',textAlign:'center'}}>
                    <button type="button" onClick={()=>{
                      if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {setNotice('النطق الصوتي غير مدعوم في هذا المتصفح.');return;}
                      const engine=window.speechSynthesis;engine.cancel();
                      const utterance=new SpeechSynthesisUtterance(word.fr);utterance.lang='fr-FR';utterance.rate=0.58;utterance.pitch=1;
                      const voice=availableVoices.find(item=>(item.voiceURI||item.name)===selectedFrenchVoice)||availableVoices.find(item=>/^fr([_-]|$)/i.test(item.lang)&&/premium|enhanced|natural|amelie|audrey/i.test(item.name))||availableVoices.find(item=>/^fr([_-]|$)/i.test(item.lang));
                      if(voice)utterance.voice=voice;utterance.onerror=()=>setNotice('تعذر تشغيل النطق. تحقق من إعدادات الصوت.');engine.resume();engine.speak(utterance);
                    }} aria-label={'انقر لسماع '+word.fr} title={'استمع إلى '+word.fr} style={{width:'100%',minHeight:108,borderRadius:15,border:'1px solid var(--border,#e5e7eb)',background:'linear-gradient(145deg,#f0f7ff,#fff7e8)',cursor:'pointer',display:'grid',placeItems:'center',position:'relative'}}>
                      <span aria-hidden="true" style={{fontSize:56}}>{word.emoji}</span><span style={{position:'absolute',bottom:7,right:9,fontSize:13}}>🔊</span>
                    </button>
                    <strong lang="fr" dir="ltr" style={{fontSize:16}}>{word.fr}</strong><span className="word-ar">{word.ar}</span><small className="muted">النطق: {word.pronunciation}</small>
                  </article>)}
                </div>
                {filtered.length===0&&<div className="panel" style={{padding:16}}>لا توجد نتائج مطابقة. جرّب كلمة أخرى أو امسح البحث.</div>}
              </section>
              <section className="panel" style={{padding:20,marginTop:22}}>
                <div className="section-heading"><div><span className="section-kicker">ENTRAÎNEMENT · A1-A2</span><h2>تمارين تثبيت المفردات</h2><p className="muted small">ثلاثة أنماط: ترجمة، اختيار المعنى، وكتابة الكلمة من الذاكرة.</p></div></div>
                <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:16}}>
                  {([['arfr','١. عربي ← فرنسي'],['frar','٢. فرنسي ← عربي'],['write','٣. اكتب بالفرنسية']] as const).map(([mode,label])=><button key={mode} className={practicalMode===mode?'button button-primary':'sound-button'} onClick={()=>resetQuiz(mode)}>{label}</button>)}
                </div>
                {practicalDone?<div className="feedback feedback-detail"><strong>نتيجتك: {practicalScore} / 10</strong><p>{practicalScore>=8?'ممتاز! أنت تتذكر هذه المفردات جيداً.':'راجع البطاقات الصوتية ثم أعد الاختبار.'}</p><button className="button button-primary" onClick={()=>resetQuiz(practicalMode)}>إعادة الاختبار</button></div>:<div className="question-card" style={{padding:18}}>
                  <span className="section-kicker">السؤال {practicalIndex+1} / 10</span>
                  <h3 dir={practicalMode==='frar'?'ltr':'rtl'} lang={practicalMode==='frar'?'fr':'ar'} style={{fontSize:22,margin:'12px 0 18px'}}>{practicalMode==='frar'?question.fr:question.ar}</h3>
                  {practicalMode==='write'?<input value={practicalText} onChange={event=>setPracticalText(event.target.value)} disabled={practicalChecked} placeholder="Écrivez en français…" dir="ltr" style={{padding:12,width:'100%',maxWidth:420,borderRadius:10,border:'1px solid var(--border,#ddd)'}}/>:<div style={{display:'grid',gap:8}}>{options.map((option,index)=><button key={option.fr} className={'answer-option'+(practicalChoice===index?' chosen':'')} disabled={practicalChecked} onClick={()=>setPracticalChoice(index)} style={{padding:12,textAlign:practicalMode==='frar'?'right':'left',direction:practicalMode==='frar'?'rtl':'ltr'}}>{practicalMode==='frar'?option.ar:option.fr}</button>)}</div>}
                  {practicalChecked&&<div className="feedback feedback-detail" style={{marginTop:14}}><strong>{correct?'إجابة صحيحة ✓':'الإجابة الصحيحة: '+(practicalMode==='frar'?question.ar:question.fr)}</strong><p>{question.fr} = {question.ar} · النطق: {question.pronunciation}</p></div>}
                  <div style={{marginTop:16}}>{!practicalChecked?<button className="button button-primary" disabled={practicalMode==='write'?!practicalText.trim():practicalChoice===null} onClick={()=>{setPracticalChecked(true);if(correct)setPracticalScore(score=>score+1);}}>تصحيح الإجابة</button>:<button className="button button-primary" onClick={()=>{if(practicalIndex===9)setPracticalDone(true);else{setPracticalIndex(index=>index+1);setPracticalChoice(null);setPracticalText('');setPracticalChecked(false);}}}>{practicalIndex===9?'عرض النتيجة':'السؤال التالي'}</button>}</div>
                </div>}
              </section>
            </div>
          );
        })()}
        {section === 'seasonal' && contentReady && (
          <div className="page seasonal-page">
            <div className="page-title">
              <div>
                <span className="section-kicker">VOCABULAIRE THÉMATIQUE · A1</span>
                <h1>مفردات الفصول الأربعة</h1>
                <p>مجموعة مستقلة تضم 40 مفردة فرنسية من الصور التعليمية، مع المعنى العربي والنطق التقريبي والاستماع إلى النطق الفرنسي.</p>
              </div>
            </div>
            <div className="searchbox" style={{ maxWidth: 520, marginBottom: 18 }}>
              <Languages size={17} />
              <input
                value={seasonQuery}
                onChange={event => setSeasonQuery(event.target.value)}
                placeholder="ابحث بالفرنسية أو العربية أو النطق…"
                aria-label="البحث في مفردات الفصول"
              />
            </div>
            <div className="lesson-tabs" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
              <button className={seasonFilter === 'all' ? 'active' : ''} onClick={() => setSeasonFilter('all')}>كل الفصول · 40</button>
              {SEASONAL_VOCABULARY.map(season => (
                <button key={season.id} className={seasonFilter === season.id ? 'active' : ''} onClick={() => setSeasonFilter(season.id)}>
                  {season.emoji} {season.arabic} · 10
                </button>
              ))}
            </div>
            <div className="seasonal-groups">
              {SEASONAL_VOCABULARY.filter(season => seasonFilter === 'all' || season.id === seasonFilter).map(season => {
                const words = season.words.filter(word => (word.fr + ' ' + word.ar + ' ' + word.pronunciation).toLowerCase().includes(seasonQuery.trim().toLowerCase()));
                if (!words.length) return null;
                return (
                  <section className="panel vocab-panel" key={season.id} style={{ marginBottom: 20, padding: 20 }}>
                    <div className="section-heading">
                      <div>
                        <span className="section-kicker">{season.emoji} {season.arabic}</span>
                        <h2 lang="fr" dir="ltr">{season.title}</h2>
                        <p className="muted small">{season.description}</p>
                      </div>
                      <span className="level-chip">{words.length} / 10 مفردات</span>
                    </div>
                    <div className="vocab-list">
                      {words.map((word, index) => (
                        <div className="vocab-row vocab-picture-row" key={word.fr} style={{ alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                          <span className="word-index">{String(index + 1).padStart(2, '0')}</span>
                          <button
                            type="button"
                            className="vocab-picture-button"
                            title={'انقر للاستماع إلى ' + word.fr}
                            aria-label={'صورة ' + word.ar + '. انقر لسماع ' + word.fr + ' ببطء'}
                            onClick={() => {
                              if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
                                setNotice('النطق الصوتي غير مدعوم في هذا المتصفح. جرّب Chrome أو Safari محدّثاً.');
                                return;
                              }
                              const engine = window.speechSynthesis;
                              engine.cancel();
                              const utterance = new SpeechSynthesisUtterance(word.fr);
                              utterance.lang = 'fr-FR';
                              utterance.rate = 0.58;
                              utterance.pitch = 1;
                              const voice = availableVoices.find(item => (item.voiceURI || item.name) === selectedFrenchVoice)
                                || availableVoices.find(item => /^fr([_-]|$)/i.test(item.lang) && /premium|enhanced|natural|amelie|audrey/i.test(item.name))
                                || availableVoices.find(item => /^fr([_-]|$)/i.test(item.lang));
                              if (voice) utterance.voice = voice;
                              utterance.onerror = () => setNotice('تعذر تشغيل النطق. تحقق من إعدادات الصوت في الجهاز.');
                              engine.resume();
                              engine.speak(utterance);
                            }}
                            style={{ width: 104, height: 92, borderRadius: 16, border: '1px solid var(--border, #e5e7eb)', background: 'linear-gradient(145deg, #f0f7ff, #fff7e8)', display: 'grid', placeItems: 'center', cursor: 'pointer', flexShrink: 0, position: 'relative' }}
                          >
                            <span aria-hidden="true" style={{ fontSize: 49, lineHeight: 1 }}>{({
                              'Le papillon':'🦋','La grenouille':'🐸','Le nid':'🪺',"L'œuf":'🥚','Le poussin':'🐥','La tulipe':'🌷','La jonquille':'🌼','Le lièvre':'🐇','La coccinelle':'🐞',"L'agneau":'🐑',
                              'Le soleil':'☀️','Les lunettes de soleil':'🕶️','Le hamac':'🛏️','La chaise longue':'🏖️','Le palmier':'🌴','Le pique-nique':'🧺','La crème solaire':'🧴','La glace':'🍦','Le ballon de plage':'🏖️','La bouée':'🛟',
                              'Le cerf-volant':'🪁',"L'écureuil":'🐿️','Les feuilles mortes':'🍂','Le râteau à feuilles':'🧹','Le potiron':'🎃','La grappe de raisin':'🍇','Le maïs':'🌽','La flaque':'💧','Le hérisson':'🦔','Le parapluie':'☂️',
                              'Le bonhomme de neige':'⛄','La luge':'🛷','La stalactite de glace':'🧊','La neige':'❄️','La boule de neige':'🌨️','Le télésiège':'🚠','Le patin à glace':'⛸️','Le snowboard':'🏂',"L'ours blanc":'🐻‍❄️','Le ski':'🎿'
                            } as Record<string, string>)[word.fr] || '🖼️'}</span>
                            <span style={{ position: 'absolute', bottom: 5, right: 7, fontSize: 13, opacity: .75 }}>🔊</span>
                          </button>
                          <div className="word-main" style={{ minWidth: 130, flex: '1 1 145px' }}>
                            <strong lang="fr" dir="ltr">{word.fr}</strong>
                            <small>النطق: {word.pronunciation}</small>
                            <small style={{ color: 'var(--muted, #64748b)' }}>انقر على الصورة لسماع اللفظ ببطء</small>
                          </div>
                          <span className="word-ar">{word.ar}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })}
              {SEASONAL_VOCABULARY.filter(season => seasonFilter === 'all' || season.id === seasonFilter).every(season => !season.words.some(word => (word.fr + ' ' + word.ar + ' ' + word.pronunciation).toLowerCase().includes(seasonQuery.trim().toLowerCase()))) && (
                <div className="panel" style={{ padding: 20 }}>لا توجد مفردات مطابقة للبحث. جرّب كلمة أخرى.</div>
              )}
            </div>
            <section className="panel" style={{ padding: 20, marginTop: 22 }}>
              <div className="section-heading">
                <div>
                  <span className="section-kicker">PHRASES À MÉMORISER · A1</span>
                  <h2>جمل للحفظ والتكرار</h2>
                  <p className="muted small">جمل قصيرة من الحياة اليومية، موزعة على الفصول الأربعة. استمع إلى الجملة، اقرأ معناها، ثم كررها بصوت مرتفع.</p>
                </div>
                <span className="level-chip">{SEASONAL_SENTENCES.length} جملة</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: 12 }}>
                {SEASONAL_SENTENCES.filter(sentence => seasonFilter === 'all' || sentence.season === seasonFilter).map((sentence, index) => {
                  const season = SEASONAL_VOCABULARY.find(item => item.id === sentence.season);
                  return (
                    <article className="question-card" key={sentence.fr} style={{ padding: 15 }}>
                      <div className="section-kicker">{season?.emoji} {season?.arabic}</div>
                      <strong lang="fr" dir="ltr" style={{ display: 'block', fontSize: 17, margin: '8px 0', textAlign: 'left' }}>{sentence.fr}</strong>
                      <p className="word-ar" style={{ margin: '8px 0' }}>{sentence.ar}</p>
                      <button className="sound-button" onClick={() => {
                        if (!('speechSynthesis' in window)) { setNotice('النطق الصوتي غير مدعوم في هذا المتصفح.'); return; }
                        window.speechSynthesis.cancel();
                        const utterance = new SpeechSynthesisUtterance(sentence.fr);
                        utterance.lang = 'fr-FR';
                        utterance.rate = 0.78;
                        const voice = availableVoices.find(item => (item.voiceURI || item.name) === selectedFrenchVoice)
                          || availableVoices.find(item => /^fr([_-]|$)/i.test(item.lang));
                        if (voice) utterance.voice = voice;
                        window.speechSynthesis.speak(utterance);
                      }}>
                        <Headphones size={16} /> استمع إلى الجملة
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
            <section className="panel" style={{ padding: 20, marginTop: 22 }}>
              <div className="section-heading">
                <div>
                  <span className="section-kicker">ENTRAÎNEMENT · A1</span>
                  <h2>تمارين متعددة للتأكد من حفظ المفردات</h2>
                  <p className="muted small">اختر نوع التدريب. كل إجابة تحصل على تصحيح وشرح، وفي النهاية تظهر نتيجتك.</p>
                </div>
                <span className="level-chip">{seasonPracticeFinished ? 'اكتمل التدريب' : 'سؤال ' + (seasonPracticeIndex + 1) + ' / ' + SEASONAL_EXERCISES[seasonPracticeMode].length}</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
                {([
                  ['meaning', '١. معنى الكلمة'],
                  ['french', '٢. اختر الكلمة الفرنسية'],
                  ['fill', '٣. أكمل الجملة'],
                  ['write', '٤. اكتب الكلمة من الذاكرة']
                ] as const).map(([mode, label]) => (
                  <button
                    key={mode}
                    className={seasonPracticeMode === mode ? 'button button-primary' : 'sound-button'}
                    onClick={() => {
                      setSeasonPracticeMode(mode);
                      setSeasonPracticeIndex(0);
                      setSeasonPracticeChoice(null);
                      setSeasonPracticeText('');
                      setSeasonPracticeChecked(false);
                      setSeasonPracticeScore(0);
                      setSeasonPracticeFinished(false);
                    }}
                  >{label}</button>
                ))}
              </div>
              {seasonPracticeFinished ? (
                <div className="feedback feedback-detail">
                  <strong>نتيجتك: {seasonPracticeScore} / {SEASONAL_EXERCISES[seasonPracticeMode].length}</strong>
                  <p>{seasonPracticeScore === SEASONAL_EXERCISES[seasonPracticeMode].length ? 'ممتاز! أتقنت هذا التدريب.' : 'أعد مراجعة الكلمات والجمل، ثم أعد التدريب لتحسين نتيجتك.'}</p>
                  <button className="button button-primary" onClick={() => {
                    setSeasonPracticeIndex(0);
                    setSeasonPracticeChoice(null);
                    setSeasonPracticeText('');
                    setSeasonPracticeChecked(false);
                    setSeasonPracticeScore(0);
                    setSeasonPracticeFinished(false);
                  }}>إعادة التمرين</button>
                </div>
              ) : (() => {
                const questions = SEASONAL_EXERCISES[seasonPracticeMode];
                const question = questions[seasonPracticeIndex];
                const isWrite = seasonPracticeMode === 'write';
                const isCorrect = isWrite
                  ? seasonPracticeText.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/[’']/g, "'") === question.answerText.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/[’']/g, "'")
                  : seasonPracticeChoice === question.answerIndex;
                return (
                  <div className="question-card" style={{ padding: 18 }}>
                    <span className="section-kicker">{seasonPracticeMode === 'meaning' ? 'FRANÇAIS → ARABE' : seasonPracticeMode === 'french' ? 'ARABE → FRANÇAIS' : seasonPracticeMode === 'fill' ? 'COMPLÉTEZ LA PHRASE' : 'RAPPEL ACTIF'}</span>
                    <h3 lang={seasonPracticeMode === 'meaning' || seasonPracticeMode === 'fill' ? 'fr' : 'ar'} dir={seasonPracticeMode === 'meaning' || seasonPracticeMode === 'fill' ? 'ltr' : 'rtl'} style={{ fontSize: 21, margin: '12px 0 18px' }}>
                      {question.prompt}
                    </h3>
                    {isWrite ? (
                      <div style={{ display: 'grid', gap: 8, maxWidth: 520 }}>
                        <label htmlFor="season-word-answer">اكتب المقابل الفرنسي من الذاكرة</label>
                        <input
                          id="season-word-answer"
                          value={seasonPracticeText}
                          onChange={event => setSeasonPracticeText(event.target.value)}
                          placeholder="Écrivez le mot en français…"
                          disabled={seasonPracticeChecked}
                          dir="ltr"
                          lang="fr"
                          style={{ padding: 13, borderRadius: 10, border: '1px solid var(--border, #ddd)', fontSize: 17 }}
                        />
                      </div>
                    ) : (
                      <div style={{ display: 'grid', gap: 9 }}>
                        {question.options.map((option, index) => (
                          <button
                            key={option}
                            className={'answer-option' + (seasonPracticeChoice === index ? ' chosen' : '')}
                            disabled={seasonPracticeChecked}
                            onClick={() => setSeasonPracticeChoice(index)}
                            style={{ padding: 13, textAlign: seasonPracticeMode === 'french' ? 'left' : 'right', direction: seasonPracticeMode === 'french' ? 'ltr' : 'rtl', font: 'inherit', cursor: seasonPracticeChecked ? 'default' : 'pointer' }}
                          >{option}</button>
                        ))}
                      </div>
                    )}
                    {seasonPracticeChecked && (
                      <div className="feedback feedback-detail" style={{ marginTop: 14 }}>
                        <strong>{isCorrect ? 'إجابة صحيحة ✓' : 'الإجابة الصحيحة: ' + (isWrite ? question.answerText : question.options[question.answerIndex])}</strong>
                        <p>{question.explanation}</p>
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
                      {!seasonPracticeChecked ? (
                        <button
                          className="button button-primary"
                          disabled={isWrite ? !seasonPracticeText.trim() : seasonPracticeChoice === null}
                          onClick={() => {
                            setSeasonPracticeChecked(true);
                            if (isCorrect) setSeasonPracticeScore(score => score + 1);
                          }}
                        >تصحيح الإجابة</button>
                      ) : (
                        <button className="button button-primary" onClick={() => {
                          if (seasonPracticeIndex + 1 >= questions.length) setSeasonPracticeFinished(true);
                          else {
                            setSeasonPracticeIndex(index => index + 1);
                            setSeasonPracticeChoice(null);
                            setSeasonPracticeText('');
                            setSeasonPracticeChecked(false);
                          }
                        }}>{seasonPracticeIndex + 1 >= questions.length ? 'عرض النتيجة' : 'السؤال التالي'}</button>
                      )}
                    </div>
                  </div>
                );
              })()}
            </section>
            <section className="panel" style={{ padding: 20, marginTop: 22 }}>
              <div className="section-heading">
                <div>
                  <span className="section-kicker">RÉVISION · A1</span>
                  <h2>اختبر حفظك للمفردات</h2>
                  <p className="muted small">10 أسئلة قصيرة من الفصول الأربعة، مع تصحيح وشرح بعد كل إجابة.</p>
                </div>
                <span className="level-chip">{seasonQuizFinished ? 'اكتمل الاختبار' : 'سؤال ' + (seasonQuizIndex + 1) + ' / ' + SEASONAL_QUIZ.length}</span>
              </div>
              {seasonQuizFinished ? (
                <div className="feedback feedback-detail">
                  <strong>نتيجتك: {seasonQuizScore} / {SEASONAL_QUIZ.length}</strong>
                  <p>أعد مراجعة الكلمات التي أخطأت فيها، ثم أعد الاختبار لتثبيت المفردات.</p>
                  <button className="button button-primary" onClick={() => { setSeasonQuizIndex(0); setSeasonQuizAnswer(null); setSeasonQuizChecked(false); setSeasonQuizScore(0); setSeasonQuizFinished(false); }}>إعادة الاختبار</button>
                </div>
              ) : (
                (() => {
                  const question = SEASONAL_QUIZ[seasonQuizIndex];
                  return (
                    <div className="question-card">
                      <strong lang="fr" dir="ltr" style={{ fontSize: 20 }}>{question.word}</strong>
                      <div style={{ display: 'grid', gap: 9, marginTop: 16 }}>
                        {question.options.map((option, index) => (
                          <button
                            key={option}
                            className={'answer-option' + (seasonQuizAnswer === index ? ' chosen' : '')}
                            disabled={seasonQuizChecked}
                            onClick={() => setSeasonQuizAnswer(index)}
                            style={{ padding: 13, textAlign: 'right', font: 'inherit', cursor: seasonQuizChecked ? 'default' : 'pointer' }}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                      {seasonQuizChecked && (
                        <div className="feedback feedback-detail" style={{ marginTop: 14 }}>
                          <strong>{seasonQuizAnswer === question.answer ? 'إجابة صحيحة ✓' : 'الإجابة الصحيحة: ' + question.options[question.answer]}</strong>
                          <p>{question.explanation}</p>
                        </div>
                      )}
                      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
                        {!seasonQuizChecked ? (
                          <button className="button button-primary" disabled={seasonQuizAnswer === null} onClick={() => { setSeasonQuizChecked(true); if (seasonQuizAnswer === question.answer) setSeasonQuizScore(score => score + 1); }}>تصحيح الإجابة</button>
                        ) : (
                          <button className="button button-primary" onClick={() => {
                            if (seasonQuizIndex + 1 >= SEASONAL_QUIZ.length) setSeasonQuizFinished(true);
                            else { setSeasonQuizIndex(index => index + 1); setSeasonQuizAnswer(null); setSeasonQuizChecked(false); }
                          }}>{seasonQuizIndex + 1 >= SEASONAL_QUIZ.length ? 'عرض النتيجة' : 'السؤال التالي'}</button>
                        )}
                      </div>
                    </div>
                  );
                })()
              )}
            </section>
          </div>
        )}
        {section === 'lesson' && contentReady && (
          <div className="page lesson-page">
            <button className="back-link" onClick={() => setSection('course')}>
              <ChevronLeft size={16} />
              {t.course}
            </button>
            <div className="lesson-heading">
              <div>
                <span className="level-chip">{lesson.level}</span>
                <h1>{lesson.title}</h1>
                <p>{lesson.fr}</p>
              </div>
              <div className="lesson-duration">
                <Clock3 size={15} />
                {lesson.time}
              </div>
            </div>
            <LessonGoals fr={String((lesson as { fr?: string }).fr || '')} />
            <div className="lesson-progress">
              <div>
                <span>{t.completed}</span>
                <strong>{progress[lesson.id] ? '100%' : '25%'}</strong>
              </div>
              <div className="progress-track">
                <i style={{ width: progress[lesson.id] ? '100%' : '25%' }} />
              </div>
            </div>
            {SHOW_TEXTBOOK_AUDIO && enUnit(lesson.id) > 0 && (<section className="panel original-audio-panel" aria-label="Original textbook audio">
              <div className="section-heading">
                <div>
                  <span className="section-kicker">ENTRE NOUS 1 · AUDIO ORIGINAL</span>
                  <h2>استمع إلى تسجيلات هذا الدرس</h2>
                  <p className="muted small">تسجيلات الكتاب الأصلية لهذه الوحدة، مرتبة حسب نوع التدريب: استمع مرتين، ثم أعد الجمل بصوت مرتفع.</p>
                </div>
                <span className="level-chip">{originalTracks.filter(track => track.unit === enUnit(lesson.id)).length} تسجيل</span>
              </div>
              {audioLoadState === 'loading' && <p className="muted small">جارٍ تجهيز ملفات الصوت الأصلية…</p>}
              {audioLoadState === 'error' && <p className="muted small">تعذر تحميل قائمة التسجيلات.</p>}
              {audioLoadState === 'ready' && (
                <div className="original-track-list">
                  {originalTracks.filter(track => track.unit === enUnit(lesson.id)).map(track => (
                    <div className="lesson-audio-card" key={track.name}>
                      <div className="lesson-audio-icon"><Headphones size={19} /></div>
                      <div className="lesson-audio-meta">
                        <strong>{track.name.replace(/^\\d+\\s*·\\s*/, '')}</strong>
                        <small>Unité {track.unit} · Entre Nous 1</small>
                      </div>
                      <audio controls preload="none" src={track.url} aria-label={track.name} onError={() => setNotice('ملف ' + track.name + ' لم يُرفع إلى موارد المنصة بعد.')} />
                    </div>
                  ))}
                  {originalTracks.filter(track => track.unit === enUnit(lesson.id)).length === 0 && <p className="muted small">لا توجد تسجيلات لهذه الوحدة حالياً.</p>}
                </div>
              )}
            </section>)}
            <div className="lesson-tabs">
              {(['vocab', 'grammar', 'quiz'] as const).map(k => (
                <button
                  key={k}
                  className={tab === k ? 'selected' : ''}
                  onClick={() => setTab(k)}
                >
                  {k === 'vocab'
                    ? t.vocab
                    : k === 'grammar'
                      ? t.grammar
                      : t.quiz}
                  {k === 'quiz' && (
                    <span className="tab-count">{quizQuestions.length}</span>
                  )}
                </button>
              ))}
            </div>
            {tab === 'vocab' && (
              <div className="panel vocab-panel">
                <div className="section-heading">
                  <div>
                    <span className="section-kicker">{t.vocab}</span>
                    <h2>{lesson.fr}</h2>
                  </div>
                  <span className="level-chip">{lesson.words.length} mots</span>
                </div>
                {lesson.id === 'a1-00' ? (() => {
                  const vowels = ['A', 'E', 'I', 'O', 'U', 'Y'];
                  const letterWords = lesson.words.filter(word => alphabetFilter === 'all' || (alphabetFilter === 'vowels' ? vowels.includes(word.fr) : !vowels.includes(word.fr)));
                  const examples: Record<string, {sentence:string; rule:string; extra:string}> = {
                    A:{sentence:'Mon ami est gentil.',rule:'A صوت مفتوح واضح، مثل ami.',extra:'ami = صديق · avion = طائرة'},
                    B:{sentence:'Le bébé dort.',rule:'B يُنطق «بيه»، وصوته ثابت غالباً.',extra:'bébé = طفل · bonjour = مرحباً'},
                    C:{sentence:'J’aime le café.',rule:'C قبل a, o, u غالباً /k/، وقبل e, i, y غالباً /s/.',extra:'café = قهوة · cinéma = سينما'},
                    D:{sentence:'Dimanche, je dors.',rule:'D يُنطق «ديه»، وقد لا يُنطق في نهاية بعض الكلمات.',extra:'deux = اثنان · dimanche = الأحد'},
                    E:{sentence:'Je regarde le menu.',rule:'اسم E قصير، وله أصوات متعددة داخل الكلمات؛ تعلّمها بالسماع.',extra:'école = مدرسة · le = أداة تعريف'},
                    F:{sentence:'Ma famille est grande.',rule:'F يُنطق «إف»، وغالباً يظهر صوته /f/ في الكلمات.',extra:'famille = أسرة · français = فرنسي'},
                    G:{sentence:'Je vais à la gare.',rule:'G قبل a, o, u غالباً /g/، وقبل e, i, y غالباً /ژ/.',extra:'gare = محطة · girafe = زرافة'},
                    H:{sentence:'Mon hôtel est ici.',rule:'H غالباً لا يُنطق، لكن يوجد فرق بين h muet وh aspiré.',extra:'hôtel = فندق · homme = رجل'},
                    I:{sentence:'Ici, il y a un livre.',rule:'I يُنطق «إي»، وهو من حروف العلة.',extra:'ici = هنا · idée = فكرة'},
                    J:{sentence:'J’aime le jardin.',rule:'J يُنطق مثل «ژ» الفرنسية، وليس مثل J الإنجليزية.',extra:'jour = يوم · jardin = حديقة'},
                    K:{sentence:'Un kilo de pommes.',rule:'K يُنطق «كا»، ويظهر غالباً في كلمات دخيلة.',extra:'kilo = كيلوغرام · kiwi = كيوي'},
                    L:{sentence:'Le livre est là.',rule:'L يُنطق «إل»، وصوته واضح في بداية livre.',extra:'livre = كتاب · lune = قمر'},
                    M:{sentence:'Maman aime la musique.',rule:'M يُنطق «إم»، وقد يساهم في تكوين الأصوات الأنفية.',extra:'maman = أم · maison = منزل'},
                    N:{sentence:'La nuit est calme.',rule:'N يُنطق «إن»، وقد يساهم مع حرف علة في صوت أنفي.',extra:'nuit = ليل · neuf = تسعة'},
                    O:{sentence:'Une orange, s’il vous plaît.',rule:'O يُنطق «أو»، ويتغير الصوت بحسب الكتابة والسياق.',extra:'orange = برتقال · hôtel = فندق'},
                    P:{sentence:'Papa prépare le pain.',rule:'P يُنطق «پيه»، وانتبه إلى عدم إضافة حركة بعده.',extra:'papa = أب · porte = باب'},
                    Q:{sentence:'Quatre amis arrivent.',rule:'QU تُنطق غالباً /k/، مثل quatre.',extra:'quatre = أربعة · qui = مَن'},
                    R:{sentence:'La rue est longue.',rule:'R الفرنسية صوت حلقي؛ استمع وقلّد دون ضغط.',extra:'rue = شارع · rouge = أحمر'},
                    S:{sentence:'Le soleil brille.',rule:'S بين حرفين صوتيين قد تُنطق /z/، وفي مواضع أخرى /s/.',extra:'soleil = شمس · maison = منزل'},
                    T:{sentence:'La table est petite.',rule:'T يُنطق «تيه»، وقد لا يُنطق في نهاية بعض الكلمات.',extra:'table = طاولة · petit = صغير'},
                    U:{sentence:'Tu habites dans la rue.',rule:'U الفرنسي صوت خاص: دوّر الشفتين مع إبقاء اللسان قريباً من وضع «إي».',extra:'une = واحدة · tu = أنت'},
                    V:{sentence:'La ville est belle.',rule:'V يُنطق «ڤيه»، مع ملامسة الأسنان العليا للشفة السفلى.',extra:'ville = مدينة · vélo = دراجة'},
                    W:{sentence:'Le wagon est grand.',rule:'W اسمه double vé، ويظهر في كلمات دخيلة.',extra:'wagon = عربة · week-end = عطلة نهاية الأسبوع'},
                    X:{sentence:'Je prends un taxi.',rule:'X اسمه «إكس»، وقد يُنطق /ks/ أو /gz/ بحسب الكلمة.',extra:'taxi = سيارة أجرة · exercice = تمرين'},
                    Y:{sentence:'J’aime le yaourt.',rule:'Y اسمه i grec، وقد يعمل حرف علة.',extra:'yaourt = لبن · yoga = يوغا'},
                    Z:{sentence:'Zéro, c’est facile.',rule:'Z يُنطق «زيد»، وصوته غالباً /z/.',extra:'zéro = صفر · zone = منطقة'}
                  };
                  const speakFrench = (text:string, rate=0.78) => {
                    if (!('speechSynthesis' in window)) { setNotice('النطق الصوتي غير مدعوم في هذا المتصفح.'); return; }
                    const utterance = new SpeechSynthesisUtterance(text);
                    utterance.lang = 'fr-FR'; utterance.rate = rate;
                    const voices = window.speechSynthesis.getVoices();
                    const voice = voices.find(item => (item.voiceURI || item.name) === selectedFrenchVoice) || voices.find(item => /^fr[-_]/i.test(item.lang));
                    if (voice) utterance.voice = voice;
                    window.speechSynthesis.cancel(); window.speechSynthesis.speak(utterance);
                  };
                  const letterNames: Record<string,string> = {A:'a',B:'bé',C:'cé',D:'dé',E:'e',F:'effe',G:'gé',H:'ache',I:'i',J:'ji',K:'ka',L:'elle',M:'emme',N:'enne',O:'o',P:'pé',Q:'ku',R:'erre',S:'esse',T:'té',U:'u',V:'vé',W:'double vé',X:'ixe',Y:'i grec',Z:'zède'};
                  return <section className="alphabet-learning" dir="rtl">
                    <div className="alphabet-filter" role="group" aria-label="تصنيف الحروف">
                      <button className={alphabetFilter==='all'?'active':''} onClick={()=>setAlphabetFilter('all')}>الكل <span>26</span></button>
                      <button className={alphabetFilter==='vowels'?'active':''} onClick={()=>setAlphabetFilter('vowels')}>حروف العلة <span>6</span></button>
                      <button className={alphabetFilter==='other'?'active':''} onClick={()=>setAlphabetFilter('other')}>حروف أخرى <span>20</span></button>
                    </div>
                    <p className="alphabet-hint">ابدأ باسم الحرف، ثم استمع إلى الكلمة والجملة. اضغط «القواعد والأمثلة» لفتح ملاحظة النطق.</p>
                    <div className="alphabet-grid">
                      {letterWords.map(word => {
                        const letter=word.fr;
                        const parts=word.ar.split(' — ');
                        const pronunciation=parts[0] || '';
                        const example=parts[1] || '';
                        const opened=expandedLetter===letter;
                        const data=examples[letter] || examples.A;
                        return <article className="alphabet-card" key={letter}>
                          <div className="alphabet-card-top">
                            <div className="alphabet-letter" lang="fr">{letter}</div>
                            <div className="alphabet-info"><small>اسم الحرف</small><strong>{pronunciation}</strong><span lang="fr" dir="ltr">{example}</span><em>{word.en.split(' = ')[1] || word.en}</em></div>
                          </div>
                          <div className="alphabet-actions">
                            <button onClick={()=>speakFrench(letterNames[letter] || letter)}>◖ الحرف</button>
                            <button onClick={()=>speakFrench(example.replace(/\s*\(.*/,''))}>▶ الكلمة</button>
                            <button onClick={()=>speakFrench(data.sentence,0.82)}>☷ الجملة</button>
                          </div>
                          <button className="alphabet-rule-toggle" onClick={()=>setExpandedLetter(opened?'':letter)} aria-expanded={opened}>
                            <span>القواعد والأمثلة</span><b>{letter==='A'?5:letter==='C'||letter==='G'?5:letter==='E'?9:letter==='J'||letter==='W'?6:4}</b><span>{opened?'−':'‹'}</span>
                          </button>
                          {opened && <div className="alphabet-rule"><p>{data.rule}</p><small>{data.extra}</small><div lang="fr" dir="ltr">{data.sentence}</div><button onClick={()=>speakFrench(data.sentence)}>استمع إلى المثال</button></div>}
                        </article>;
                      })}
                    </div>
                    <div className="alphabet-method"><strong>طريقة التعلّم المقترحة</strong><ol><li>انظر إلى الحرف وقل اسمه ثلاث مرات.</li><li>استمع إلى اسم الحرف ثم كرّره.</li><li>استمع إلى الكلمة المثال وردّدها ببطء.</li><li>استمع إلى الجملة، ثم اقرأها بصوتك.</li><li>افتح القواعد والأمثلة ولاحظ صوت الحرف داخل الكلمة.</li></ol><p>ملاحظة: الكتابة العربية تقريبية فقط. حرف Y قد يعمل حرف علة، لذلك أدرجناه مع حروف العلة للتعلّم.</p></div>
                  </section>;
                })() : <div className="vocab-list">
                  {lesson.words.map((w, i) => (
                    <div className="vocab-row" key={w.fr}>
                      <span className="word-index">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="word-main">
                        <strong>{w.fr}</strong>
                        <small>{w.en}</small>
                      </div>
                      <span className="word-ar">{w.ar}</span>
                      <button
                        className="sound-button"
                        title="Listen to French pronunciation"
                        onClick={() => {
                          if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
                            setNotice('النطق الصوتي غير مدعوم في هذا المتصفح. افتح المنصة في Chrome أو Safari محدّثًا.');
                            return;
                          }
                          const engine = window.speechSynthesis;
                          try {
                            engine.cancel();
                            // Speak the French letter name explicitly so the browser cannot expand it to “majuscule/minuscule”.
                            const frenchLetterNames: Record<string, string> = {
                              A: 'a', B: 'bé', C: 'cé', D: 'dé', E: 'e', F: 'effe', G: 'gé', H: 'ache',
                              I: 'i', J: 'ji', K: 'ka', L: 'elle', M: 'emme', N: 'enne', O: 'o', P: 'pé',
                              Q: 'ku', R: 'erre', S: 'esse', T: 'té', U: 'u', V: 'vé', W: 'double vé',
                              X: 'ixe', Y: 'i grec', Z: 'zède'
                            };
                            const letter = w.fr.trim().split(/\s+/)[0].toUpperCase();
                            const spokenText = lesson.id === 'a1-00'
                              ? (frenchLetterNames[letter] || letter)
                              : w.fr.replace(/…/g, '.').trim();
                            const utterance = new SpeechSynthesisUtterance(spokenText);
                            utterance.lang = 'fr-FR';
                            utterance.rate = 0.82;
                            utterance.pitch = 1;
                            utterance.volume = 1;
                            const chooseVoice = () => {
                              const voices = engine.getVoices();
                              return voices.find(voice => (voice.voiceURI || voice.name) === selectedFrenchVoice)
                                || voices.find(voice => /^fr[-_]/i.test(voice.lang) && /premium|enhanced|natural|amelie|audrey/i.test(voice.name))
                                || voices.find(voice => /^fr[-_]/i.test(voice.lang))
                                || null;
                            };
                            const voice = chooseVoice();
                            if (voice) utterance.voice = voice;
                            utterance.onstart = () => {
                              if (lesson.id !== 'a1-00') setNotice('🔊 جارٍ نطق: ' + w.fr);
                            };
                            utterance.onend = () => {
                              if (lesson.id !== 'a1-00') setNotice('اكتمل النطق: ' + w.fr);
                            };
                            utterance.onerror = event => {
                              const reason = event.error || 'unknown';
                              setNotice('تعذّر تشغيل الصوت (' + reason + '). تحقق من مستوى الصوت، ثم جرّب «تجربة الصوت الفرنسي».');
                            };
                            engine.resume();
                            engine.speak(utterance);
                            if (lesson.id !== 'a1-00') setNotice('جارٍ تجهيز الصوت الفرنسي…');
                            window.setTimeout(() => {
                              if (lesson.id !== 'a1-00' && !engine.speaking && !engine.pending) {
                                setNotice('لم يبدأ الصوت. قد لا تتوفر أصوات فرنسية على الجهاز؛ افتح إعدادات macOS للصوت أو جرّب صوتًا آخر في المنصة.');
                              }
                            }, 1800);
                          } catch {
                            setNotice('تعذّر بدء النطق. أعد تحميل الصفحة وحاول مرة أخرى.');
                          }
                        }}
                      >
                        <Headphones size={17} />
                      </button>
                    </div>
                  ))}
                </div>}
                <div className="lesson-footer">
                  <span className="muted small">
                    💡 اقرأ الكلمة بصوت مرتفع ثم استمع إلى النطق.
                  </span>
                  <button
                    className="button button-primary"
                    onClick={() => setTab('grammar')}
                  >
                    {t.grammar}
                    <ChevronLeft size={17} />
                  </button>
                </div>
              </div>
            )}
            {tab === 'grammar' && (
              <div className="panel grammar-panel">
                <div className="grammar-symbol">Aa</div>
                <span className="section-kicker">{t.grammar}</span>
                <h2>{lesson.title}</h2>
                <p className="grammar-summary"><b>الخلاصة: </b><Mixed text={lesson.grammar} /></p>
                <LessonPlus fr={String((lesson as { fr?: string }).fr || '')} showGoals={false} />
                {lesson.id === 'a1-03' && (
                  <div className="panel foundation-detail-panel gender-number-lesson" style={{ marginTop: 18, padding: 20, display: 'grid', gap: 18 }}>
                    <div><span className="section-kicker">GRAMMAIRE · A1–A2</span><h3>1. كيف نعرف جنس الاسم الفرنسي؟</h3><p>كل اسم فرنسي له جنس نحوي: مذكر (masculin) أو مؤنث (féminin). احفظ الاسم دائماً مع أداته، لا منفرداً: <b dir="ltr">le livre</b> و<b dir="ltr">la table</b>. الأداة قرينة مفيدة، لكن لا توجد قاعدة شكلية مضمونة لكل الأسماء.</p>
                      <div className="vocabulary-word-grid">{[{fr:'le livre',ar:'الكتاب',note:'مذكر'},{fr:'un étudiant',ar:'طالب',note:'مذكر'},{fr:'la table',ar:'الطاولة',note:'مؤنث'},{fr:'une étudiante',ar:'طالبة',note:'مؤنث'}].map(item=><article className="vocabulary-word-card" key={item.fr}><strong dir="ltr">{item.fr}</strong><span className="vocabulary-arabic">{item.ar} · {item.note}</span></article>)}</div>
                    </div>
                    <div><h3>2. أسماء شائعة مع جنسها ومعناها ({GENDER_NOUNS.length} مفردة)</h3><p>ابحث بصرياً عن الأسماء وتعلّمها مع أداة التعريف. الاستماع إلى النطق متاح لكل بطاقة.</p>
                      <div className="vocabulary-word-grid">{GENDER_NOUNS.map(item=><article className="vocabulary-word-card" key={item.fr}><div className="vocabulary-word-top"><span>{item.gender === 'm' ? '🔵' : '🌸'}</span><small>{item.gender === 'm' ? 'Masculin · مذكر' : 'Féminin · مؤنث'}</small><button type="button" aria-label={'استمع إلى '+item.fr} onClick={()=>{if(!('speechSynthesis' in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(item.fr);u.lang='fr-FR';u.rate=.78;window.speechSynthesis.speak(u);}}>🔊</button></div><strong dir="ltr" lang="fr">{item.fr}</strong><span className="vocabulary-arabic">{item.ar}</span></article>)}</div>
                    </div>
                    <div><h3>3. تأنيث أسماء الأشخاص والمهن</h3><p>تختلف صيغة المؤنث بحسب نهاية الاسم: قد نضيف -e، أو نغيّر النهاية إلى -euse أو -rice أو -ère، وبعض الكلمات لا تتغير كتابتها.</p><div className="vocabulary-word-grid">{GENDER_PROFESSIONS.map(item=><article className="vocabulary-word-card" key={item[0]}><strong dir="ltr">{item[0]} → {item[1]}</strong><span className="vocabulary-arabic">{item[2]}</span></article>)}</div></div>
                    <div><h3>4. توافق الصفات مع الاسم</h3><p>تتبع الصفة جنس الاسم وعدده غالباً. في المؤنث نضيف -e في كثير من الحالات، وقد تتغير النهاية أو يتغير شكل الصفة.</p><div className="vocabulary-word-grid">{GENDER_ADJECTIVE_EXAMPLES.map(item=><article className="vocabulary-word-card" key={item[0]}><strong dir="ltr">{item[0]}</strong><strong dir="ltr" style={{color:'#4057c8'}}>{item[1]}</strong><span className="vocabulary-arabic">{item[2]}</span></article>)}</div></div>
                    <div><h3>5. تكوين الجمع: القواعد والأنماط والاستثناءات</h3><p>الأداة الأساسية للجمع هي <b dir="ltr">les</b> في المعرفة و<b dir="ltr">des</b> في التنكير. غالباً نضيف -s، لكن النهايات -s/-x/-z و-eau/-au/-eu و-al و-ou لها أنماط مختلفة واستثناءات.</p><div style={{display:'grid',gap:12}}>{GENDER_PLURAL_GROUPS.map(group=><article className="question-card" key={group.title}><h4>{group.title}</h4><p>{group.rule}</p><div className="vocabulary-word-grid">{group.examples.map(example=><div className="vocabulary-word-card" key={example[0]}><strong dir="ltr">{example[0]} → {example[1]}</strong><span className="vocabulary-arabic">{example[2]}</span></div>)}</div></article>)}</div></div>
                    <div><h3>6. تذكير سريع قبل الاختبار</h3><ul><li>احفظ كل اسم مع le أو la أو l’.</li><li>لا تعتمد على نهاية الكلمة وحدها لتحديد الجنس؛ توجد استثناءات.</li><li>في الجمع راقب نهاية الاسم: -s/-x/-z، -eau/-au/-eu، -al، -ou.</li><li>طابق الصفة مع الاسم في الجنس والعدد.</li><li>استخدم <b dir="ltr">C’est un étudiant / Ce sont des étudiants</b> عند التعريف بالمفرد والجمع.</li></ul><div className="example-box"><strong>مهمة تطبيقية</strong><div className="example-french" dir="ltr" lang="fr">C’est un étudiant sérieux. → Ce sont des étudiants sérieux.</div><span>اقرأ المثال، لاحظ الانتقال من المفرد إلى الجمع، ثم كوّن مثالاً من عندك.</span></div></div>
                    <div className="lesson-footer"><span className="muted small">اختبر فهمك عبر 50 سؤالاً مع التصحيح والتفسير.</span><button className="button button-primary" onClick={()=>setTab('quiz')}>ابدأ اختبار الجنس والعدد (50 سؤالاً) <ChevronLeft size={17}/></button></div>

                  </div>
                )}
                {lesson.level === 'Pré-A1' && PRE_A1_DETAILS[lesson.id] && (
                  <div className="panel foundation-detail-panel" style={{ marginTop: 18, padding: 20 }}>
                    <span className="section-kicker">PREMIERS PAS · دليل الدرس</span>
                    <h3>هدف الدرس</h3><p>{PRE_A1_DETAILS[lesson.id].objective}</p>
                    <h3>الشرح التفصيلي</h3><p>{PRE_A1_DETAILS[lesson.id].explanation}</p>
                    <h3>عبارات أساسية مع الترجمة</h3>
                    <div className="vocab-list">{PRE_A1_DETAILS[lesson.id].phrases.map((phrase, index) => <div className="vocab-row" key={phrase.fr}><span className="word-index">{String(index + 1).padStart(2, '0')}</span><div className="word-main"><strong lang="fr" dir="ltr">{phrase.fr}</strong><small>{phrase.ar}</small><small className="muted">{phrase.note}</small></div><button className="sound-button" onClick={() => { try { const utterance = new SpeechSynthesisUtterance(phrase.fr); utterance.lang = 'fr-FR'; utterance.rate = 0.82; window.speechSynthesis.speak(utterance); } catch { setNotice('تعذّر تشغيل النطق في هذا المتصفح.'); } }} aria-label={'استمع إلى ' + phrase.fr}><Headphones size={16} /></button></div>)}</div>
                    <h3>حوار بالفرنسية</h3><p dir="ltr" lang="fr" style={{whiteSpace:'pre-line',lineHeight:1.9}}>{PRE_A1_DETAILS[lesson.id].dialogue}</p>
                    <h3>ترجمة الحوار</h3><p style={{whiteSpace:'pre-line',lineHeight:1.9}}>{PRE_A1_DETAILS[lesson.id].translation}</p>
                    <h3>ملاحظات النطق</h3><p>{PRE_A1_DETAILS[lesson.id].pronunciation}</p>
                    <h3>تطبيق عملي</h3><ul>{PRE_A1_DETAILS[lesson.id].practice.map((task,index)=><li key={index}>{task}</li>)}</ul>
                    <div className="example-box"><strong>مهمة تواصل قصيرة</strong><div className="example-french" lang="fr" dir="ltr">{PRE_A1_DETAILS[lesson.id].phrases[0].fr}</div><span>اقرأ العبارة، استمع إليها، ثم استخدمها في موقف من حياتك.</span></div>
                  </div>
                )}

                {lesson.level !== 'Pré-A1' && lesson.level !== 'A1' && (
                  <div className="panel foundation-detail-panel" style={{ marginTop: 18, padding: 20 }}>
                    <span className="section-kicker">{lesson.level} · دليل المستوى</span>
                    <h3>هدف الدرس</h3><p>{(lesson as any).objective}</p>
                    <h3>الشرح والقواعد بالتفصيل</h3><p>{lesson.grammar}</p>
                    <h3>حوار تطبيقي بالفرنسية</h3><p dir="ltr" lang="fr" style={{whiteSpace:'pre-line',lineHeight:1.9}}>{(lesson as any).dialogue}</p>
                    <h3>ترجمة الحوار</h3><p style={{whiteSpace:'pre-line',lineHeight:1.9}}>{(lesson as any).translation}</p>
                    <h3>ملاحظات النطق والأداء</h3><p>{(lesson as any).pronunciation}</p>
                    <h3>تطبيقات ومهام إنتاج اللغة</h3><ul>{(((lesson as any).practice as string[] | undefined) || ['اكتب مثالاً من حياتك باستخدام قاعدة الدرس.','اقرأ المثال بصوت مرتفع وسجّل إجابتك للمراجعة.']).map((task,index)=><li key={index}>{task}</li>)}</ul>
                    <div className="example-box"><strong>مهمة تواصل</strong><div className="example-french" dir="ltr" lang="fr">{lesson.fr}</div><span>أنجز المهمة كتابةً ثم سجّل إجابتك شفهياً وراجع وضوح الفكرة ودقة اللغة.</span></div>
                  </div>
                )}

                {lesson.level === 'A1' && <div className="panel" style={{ marginTop: 18, padding: 20 }}>
                  <h3>شرح مبسّط وأمثلة عملية</h3>
                  <p>{({
                    'a1-01': 'التحية الرسمية: Bonjour, Monsieur/Madame. التعارف: Comment vous appelez-vous ? — Je m’appelle Karim. للسؤال عن الحال: Comment allez-vous ? — Très bien, merci. Et vous ? عند المغادرة: Au revoir, à bientôt. استخدم vous مع الأشخاص الذين لا تعرفهم أو في المواقف الرسمية، وtu مع الأصدقاء والأطفال.',
                    'a1-02': 'ضمائر الفاعل: je أنا، tu أنت، il هو، elle هي، nous نحن، vous أنتم/حضرتك، ils هم، elles هنّ. في أفعال -er نحذف -er ونضيف: e, es, e, ons, ez, ent. مثال parler: je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. انتبه: نهايتا -e و-es و-ent غالباً لا تُنطق منفصلة. أمثلة: J’habite à Nancy. Nous étudions le français. Vous travaillez ici ?',
                    'a1-03': 'أدوات التعريف: le للمذكر، la للمؤنث، l’ قبل حرف صوتي أو h صامت، les للجمع. أدوات التنكير: un للمذكر، une للمؤنث، des للجمع. أمثلة: un livre → le livre؛ une école → l’école؛ des amis → les amis. غالباً نضيف s للجمع في الكتابة: une étudiante / des étudiantes، لكن توجد استثناءات. احفظ الاسم مع أداته من البداية.',
                    'a1-04': 'أفراد الأسرة: les parents الوالدان، le frère الأخ، la sœur الأخت، le fils الابن، la fille الابنة. العمر مع avoir: J’ai trente ans. معلومات شخصية: Je suis irakien. J’habite à Nancy. Mon adresse est… Mon numéro de téléphone est… للسؤال: Quel âge avez-vous ? Où habitez-vous ? Quelle est votre nationalité ? لا تقل Je suis trente ans؛ الصحيح J’ai trente ans.',
                    'a1-05': 'للسؤال عن المكان: Où est la gare ? أين المحطة؟ Où se trouve la pharmacie ? أين الصيدلية؟ الاتجاهات: à gauche يساراً، à droite يميناً، tout droit إلى الأمام، près de قريب من، en face de مقابل، à côté de بجانب. مثال: La banque est à côté de la poste. — Continuez tout droit, puis tournez à gauche. استخدم s’il vous plaît وmerci عند طلب المساعدة.',
                    'a1-06': 'الطلب المهذب: Je voudrais un café, s’il vous plaît. أود قهوة من فضلك. De l’eau, s’il vous plaît. ماء من فضلك. Je prends un thé. سآخذ شايًا. للتكلفة: C’est combien ? كم السعر؟ L’addition, s’il vous plaît. الفاتورة من فضلك. مفردات: le fromage الجبن، le lait الحليب، le thé الشاي، le jus العصير، le sucre السكر. لاحظ: Je voudrais ألطف من الأمر المباشر.',
                    'a1-07': 'أيام الأسبوع: lundi الاثنين، mardi الثلاثاء، mercredi الأربعاء، jeudi الخميس، vendredi الجمعة، samedi السبت، dimanche الأحد. الوقت: Il est huit heures. الساعة الثامنة. À neuf heures في الساعة التاسعة. السؤال: Quelle heure est-il ? وما اليوم؟ Quel jour sommes-nous ? لتحديد موعد: J’ai un rendez-vous lundi à dix heures. الموعد يوم الاثنين الساعة العاشرة. aujourd’hui اليوم، demain غداً, hier أمس.',
                    'a1-08': 'السعر: Ça coûte combien ? كم ثمنه؟ Vous avez cette chemise en bleu ? هل لديكم هذا القميص بالأزرق؟ Vous avez quelle taille ? ما المقاس المتوفر؟ Je peux essayer ? هل يمكنني التجربة؟ Je prends celui-ci. سأختار هذا. cher/chère غالٍ/غالية، bon marché رخيص، petit/petite صغير، grand/grande كبير. عند الدفع: Je paie par carte. سأدفع بالبطاقة. Gardez la monnaie. احتفظ بالباقي.'
                  } as Record<string, string>)[lesson.id]}</p>
                  <h3>حوار قصير</h3>
                  <p style={{ whiteSpace: 'pre-line' }}>{({
                    'a1-01': 'A : Bonjour ! Comment vous appelez-vous ?\nB : Je m’appelle Karim. Et vous ?\nA : Moi, c’est Nadia. Enchantée !\nB : Enchanté. Comment allez-vous ?\nA : Très bien, merci.',
                    'a1-02': 'A : Vous habitez où ?\nB : J’habite à Nancy et j’étudie le français.\nA : Vous parlez français ?\nB : Un peu. Je parle arabe et anglais aussi.',
                    'a1-03': 'A : Qu’est-ce que c’est ?\nB : C’est un livre et une carte.\nA : Et là ?\nB : Ce sont des étudiants. L’étudiante est dans la classe.',
                    'a1-04': 'A : Vous avez des enfants ?\nB : Oui, j’ai trois enfants.\nA : Quel âge avez-vous ?\nB : J’ai trente ans. J’habite à Nancy.',
                    'a1-05': 'A : Excusez-moi, où est la gare ?\nB : Allez tout droit, puis tournez à droite.\nA : C’est loin ?\nB : Non, c’est à côté de la banque.\nA : Merci beaucoup !',
                    'a1-06': 'Serveur : Bonjour, vous désirez ?\nClient : Je voudrais un café et de l’eau, s’il vous plaît.\nServeur : Bien sûr. Autre chose ?\nClient : Non, merci. L’addition, s’il vous plaît.',
                    'a1-07': 'A : Quelle heure est-il ?\nB : Il est huit heures.\nA : Nous avons rendez-vous à neuf heures, lundi.\nB : D’accord. À demain !',
                    'a1-08': 'Client : Bonjour, combien coûte cette chemise ?\nVendeur : Elle coûte vingt euros.\nClient : Vous avez une taille moyenne ?\nVendeur : Oui, voici.\nClient : Merci, je la prends. Je peux payer par carte ?'
                  } as Record<string, string>)[lesson.id]}</p>
                  <h3>تدرّب بنفسك</h3>
                  <ul>
                    {((({
                      'a1-01': ['قدّم نفسك في 3 جمل: التحية والاسم والسؤال عن الحال.', 'سجّل صوتك وأعد الاستماع إلى النطق.'],
                      'a1-02': ['صرّف parler مع الضمائر السبعة كتابةً.', 'اكتب جملتين: أين تسكن وماذا تدرس.'],
                      'a1-03': ['اكتب 5 أسماء مع أداة التعريف المناسبة.', 'حوّل un livre وune amie إلى الجمع.'],
                      'a1-04': ['عرّف بثلاثة أفراد من أسرتك.', 'اكتب عمرك ومدينتك وجنسيتك بالفرنسية.'],
                      'a1-05': ['اشرح طريقاً من بيتك إلى محطة القطار.', 'كوّن سؤالين باستخدام Où est… ?'],
                      'a1-06': ['اطلب مشروباً وطعاماً بأدب في مقهى.', 'تدرّب على سؤال السعر وطلب الفاتورة.'],
                      'a1-07': ['قل الوقت لثلاث ساعات مختلفة.', 'حدّد موعداً في يوم وساعة باستخدام à.'],
                      'a1-08': ['اسأل عن سعر قطعة ملابس ومقاسها.', 'مثّل حوار شراء قصيراً من 4 جمل.']
                    } as Record<string, string[]>)[lesson.id]) || ['اكتب جملتين باستخدام مفردات الدرس.','تدرّب على قراءة الجمل بصوت مرتفع.']).map((task, index) => <li key={index}>{task}</li>)}
                  </ul>
                </div>}
                <div className="example-box">
                  <strong>Exemple</strong>
                  <div className="example-french">
                    {lesson.id === 'a1-01'
                      ? 'Je m’appelle Karim.'
                      : lesson.id === 'a1-02'
                        ? 'Nous parlons français.'
                        : lesson.id === 'a1-03'
                          ? 'Le livre et la maison.'
                          : ({
                              'a1-04': 'J’ai trente ans.',
                              'a1-05': 'Excusez-moi, où est la gare ?',
                              'a1-06': 'Je voudrais un café, s’il vous plaît.',
                              'a1-07': 'Il est huit heures.',
                              'a1-08': 'Ça coûte combien ?'
                            } as Record<string, string>)[lesson.id]
                            || PRE_A1_DETAILS[lesson.id]?.phrases?.[1]?.fr
                            || (lesson as { words?: { fr: string }[] }).words?.[0]?.fr
                            || ''}
                  </div>
                  <span>لاحظ تركيب الجملة ثم حاول تكوين مثال من حياتك.</span>
                </div>
            <section className="panel workshop-panel" aria-label="Writing and speaking workshop">
                <div className="section-heading workshop-heading"><div><span className="section-kicker">ATELIER A1 · Écrire et parler</span><h2>ورشة الكتابة وتكوين الجمل والتحدث</h2><p className="muted small">تدرّب خطوة بخطوة: رتّب الكلمات، اكتب إجابتك، ثم استمع إلى نطقك.</p></div><span className="level-chip">A1</span></div>
                <article className="workshop-card">
                  <div className="workshop-card-heading"><span className="workshop-step">1</span><div><strong>تكوين جملة بالترتيب الصحيح</strong><p>{writingTask.prompt}</p></div></div>
                  <p className="workshop-hint">تلميح: {writingTask.hint}</p>
                  <div className="workshop-word-pool">{[...writingTask.parts].sort((a,b)=>a.localeCompare(b)).map((part,i)=><button type="button" key={part+i} className="workshop-word-chip" onClick={()=>{setSentenceParts(p=>[...p,part]);setSentenceFeedback('');}}>{part}</button>)}</div>
                  <div className="workshop-answer-label">جملتك</div>
                  <div className="workshop-answer" aria-live="polite">{sentenceParts.length ? sentenceParts.map((part,i)=><button type="button" className="workshop-selected-word" key={part+i} onClick={()=>{setSentenceParts(p=>p.filter((_,index)=>index!==i));setSentenceFeedback('');}} title="إزالة الكلمة">{part}<span aria-hidden="true">×</span></button>) : <span className="muted">اضغط الكلمات بالترتيب لتكوين جملة…</span>}</div>
                  <div className="workshop-actions"><button type="button" className="workshop-action primary" onClick={checkSentence}>تحقق من الجملة</button><button type="button" className="workshop-action" onClick={()=>{setSentenceParts([]);setSentenceFeedback('');}}>إعادة المحاولة</button><button type="button" className="workshop-action" onClick={()=>{const u=new SpeechSynthesisUtterance(writingTask.model);u.lang='fr-FR';u.rate=.78;window.speechSynthesis.cancel();window.speechSynthesis.speak(u);}}>استمع إلى النموذج</button></div>
                  {sentenceFeedback && <p role="status" className="workshop-feedback">{sentenceFeedback}</p>}
                  <details className="workshop-model"><summary>عرض الجملة النموذجية والترجمة</summary><p lang="fr">{writingTask.model}</p><p dir="rtl">{lesson.id==='a1-01'?'اسمي كريم. أسكن في نانسي.':lesson.id==='a1-02'?'أتحدث العربية وأدرس الفرنسية.':lesson.id==='a1-03'?'الكتاب ممتع. المنزل كبير.':lesson.id==='a1-04'?'في أسرتي أربعة أشخاص. اسم أبي علي. لدي أخت.':lesson.id==='a1-05'?'اذهب مباشرة ثم انعطف يساراً. المحطة على اليمين.':lesson.id==='a1-06'?'مرحباً، أريد قهوة من فضلك. شكراً.':lesson.id==='a1-07'?'اليوم الاثنين. لدي موعد في التاسعة.':'أبحث عن قميص أزرق. كم ثمنه؟ سأشتريه.'}</p></details>
                </article>
                <article className="workshop-card">
                  <div className="workshop-card-heading"><span className="workshop-step">2</span><div><strong>كتابة جمل قصيرة بالفرنسية</strong><p>اكتب إجابتك عن الموضوع أعلاه، وابدأ بجملة واحدة ثم وسّعها تدريجياً.</p></div></div>
                  <label htmlFor="a1-writing" className="workshop-label">مساحة الكتابة</label>
                  <textarea id="a1-writing" className="workshop-textarea" rows={6} value={writing[lesson.id] || ''} onChange={e=>setWriting(p=>({...p,[lesson.id]:e.target.value}))} placeholder="Je m’appelle… J’habite à… J’aime…" />
                  <div className="workshop-actions"><button type="button" className="workshop-action primary" onClick={()=>{if(!writing[lesson.id]?.trim()){setNotice('اكتب جملة أولاً ثم استمع إليها.');return;}const u=new SpeechSynthesisUtterance(writing[lesson.id]);u.lang='fr-FR';u.rate=.78;window.speechSynthesis.cancel();window.speechSynthesis.speak(u);}}>استمع إلى كتابتي</button><button type="button" className="workshop-action" onClick={()=>setWriting(p=>({...p,[lesson.id]:''}))}>مسح الكتابة</button></div>
                  <p className="workshop-note">{learningSyncStatus === 'synced' ? 'تمت مزامنة تقدمك ومسودات الكتابة مع حسابك، ويمكنك استعادتها عند تسجيل الدخول من جهاز آخر.' : learningSyncStatus === 'saving' ? 'يجري حفظ تقدمك ومسوداتك في حسابك…' : learningSyncStatus === 'loading' ? 'يجري تحميل تقدمك ومسوداتك من حسابك…' : 'المزامنة السحابية غير متاحة حالياً؛ تبقى كتابتك محفوظة محلياً على هذا الجهاز حتى عودة الاتصال.'}</p>
                </article>
                <article className="workshop-card">
                  <div className="workshop-card-heading"><span className="workshop-step">3</span><div><strong>التسجيل والتدرّب على النطق</strong><p>اقرأ الجملة النموذجية أو ما كتبته، ثم سجّل صوتك واستمع إليه.</p></div></div>
                  <div className="workshop-record-controls">{!recording ? <button type="button" className="workshop-record-button" onClick={startRecording}><Mic size={19}/> ابدأ التسجيل</button> : <button type="button" className="workshop-record-button recording" onClick={stopRecording}>إيقاف التسجيل</button>}{recordedAudio && <audio className="workshop-audio" controls src={recordedAudio} />}</div>
                  {recordingMessage && <p role="status" className="workshop-note">{recordingMessage}</p>}
                  <p className="workshop-note">التسجيل متاح للاستماع في هذه الجلسة فقط؛ لا يُحفظ في حسابك أو يُرسل إلى المدرّس.</p>
                </article>
              </section>
                {['Pré-A1', 'A1'].includes(lesson.level) ? (
            <section className="podcast-section" aria-label="Podcast français avec traduction">
                <div className="podcast-heading">
                  <div className="podcast-heading-icon"><Headphones size={23} /></div>
                  <div>
                    <span className="section-kicker">PETIT PODCAST · A1</span>
                    <h2>حلقة استماع مرتبطة بالدرس</h2>
                    <p>استمع إلى الحلقة بعد التدريب، ثم انتقل إلى الاختبار.</p>
                  </div>
                  <span className="level-chip">حلقة الدرس</span>
                </div>
                <div className="podcast-grid">
                  {podcasts.filter(item => item.id === podcastForLesson(String((lesson as { fr?: string }).fr || '') + ' ' + lesson.title, Math.max(0, lessons.findIndex(other => other.id === lesson.id)))).map((episode) => {
                    const frenchKey = episode.id + '-fr';
                    const arabicKey = episode.id + '-ar';
                    const active = playingPodcast === frenchKey || playingPodcast === arabicKey;
                    const topicIcons = ['👋', '☀️', '📚', '👨‍👩‍👧‍👦', '🗺️', '☕', '🕒', '🛍️'];
                    const speakEpisode = (text: string, language: string, key: string, rate: number) => {
                      if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
                        setNotice('النطق غير مدعوم في هذا المتصفح. جرّب Chrome أو Safari محدّثاً.');
                        return;
                      }
                      const engine = window.speechSynthesis;
                      if (playingPodcast === key) {
                        engine.cancel();
                        setPlayingPodcast('');
                        return;
                      }
                      engine.cancel();
                      const utterance = new SpeechSynthesisUtterance(text);
                      utterance.lang = language;
                      utterance.rate = rate;
                      utterance.pitch = 1;
                      const voices = engine.getVoices();
                      const isFrench = language.toLowerCase().startsWith('fr');
                      const chosenName = isFrench ? selectedFrenchVoice : selectedArabicVoice;
                      const prefix = isFrench ? 'fr' : 'ar';
                      const voice = voices.find(item => (item.voiceURI || item.name) === chosenName)
                        || voices.find(item => item.lang.toLowerCase().startsWith(prefix) && /premium|enhanced|natural|amelie|audrey/i.test(item.name))
                        || voices.find(item => item.lang.toLowerCase().startsWith(prefix))
                        || null;
                      if (voice) utterance.voice = voice;
                      utterance.onstart = () => setNotice(language === 'fr-FR' ? 'استمع إلى الفرنسية: ' + episode.title : 'استمع إلى الترجمة العربية: ' + episode.title);
                      utterance.onend = () => setPlayingPodcast('');
                      utterance.onerror = () => { setPlayingPodcast(''); setNotice('تعذر تشغيل الصوت. تحقق من إعدادات الصوت في الجهاز.'); };
                      setPlayingPodcast(key);
                      engine.resume();
                      engine.speak(utterance);
                    };
                    return (
                      <article className={'podcast-card podcast-theme-' + episode.id} key={episode.id}>
                        <div className="podcast-card-top">
                          <span className="podcast-topic-icon">{topicIcons[episode.id - 1]}</span>
                          <span className="podcast-number">ÉPISODE {String(episode.id).padStart(2, '0')}</span>
                          <span className="podcast-level">A1 · 2 min</span>
                        </div>
                        <h3>{episode.title}</h3>
                        <div className="podcast-wave" aria-hidden="true">{Array.from({ length: 23 }, (_, i) => <i key={i} style={{ height: (8 + ((i * 7 + episode.id * 11) % 24)) + 'px' }} />)}</div>
                        <p className="podcast-french" lang="fr">{episode.fr}</p>
                        <details className="podcast-translation">
                          <summary>عرض الترجمة العربية</summary>
                          <p lang="ar" dir="rtl">{episode.ar}</p>
                        </details>
                        <div className="podcast-actions">
                          <button className={'podcast-play ' + (playingPodcast === frenchKey ? 'is-playing' : '')} onClick={() => speakEpisode(episode.fr, 'fr-FR', frenchKey, 0.78)}>
                            {playingPodcast === frenchKey ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />} {playingPodcast === frenchKey ? 'إيقاف الفرنسية' : 'استمع بالفرنسية'}
                          </button>
                          <button className="podcast-translate-play" onClick={() => speakEpisode(episode.ar, 'ar', arabicKey, 0.86)}>
                            {playingPodcast === arabicKey ? <Pause size={16} /> : <Languages size={16} />} الترجمة الصوتية
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
                ) : (() => {
                  const sameLevel = PODCAST.filter(item => item.lv === lesson.level);
                  const levelLessons = lessons.filter(item => item.level === lesson.level);
                  const episode = sameLevel.length ? sameLevel[Math.max(0, levelLessons.findIndex(item => item.id === lesson.id)) % sameLevel.length] : undefined;
                  if (!episode) return null;
                  return (
                    <div className="lesson-footer">
                      <span className="muted small">حلقة استماع من مستواك ({lesson.level}) مرتبطة بالدرس.</span>
                      <button className="button button-outline" onClick={() => { sessionStorage.setItem('ur-open-ep', String(episode.n)); setSection('podcast100'); }}>
                        استمع إلى الحلقة {episode.n} · <bdi lang="fr" dir="ltr">{episode.fr}</bdi>
                      </button>
                    </div>
                  );
                })()}
                <div className="lesson-footer">
                  <span className="muted small">
                    انتقل إلى الاختبار للتأكد من الفهم.
                  </span>
                  <button
                    className="button button-primary"
                    onClick={() => setTab('quiz')}
                  >
                    {t.quiz}
                    <ChevronLeft size={17} />
                  </button>
                </div>
              </div>
            )}
            {tab === 'quiz' && (
              <div className="quiz-layout">
                <div className="panel quiz-panel">
                  <div className="section-heading">
                    <div>
                      <span className="section-kicker">{t.quiz}</span>
                      <h2>{examMode ? (examSub ? 'اختبار نهاية المستوى الفرعي ' + examSub : 'الاختبار الختامي للمستوى ' + selectedTrack) : lesson.title}</h2>
                      <p className="quiz-intro">{examMode ? examSub ? 'اختبار قصير من ' + quizQuestions.length + ' سؤالاً من دروس ' + examSub + ' ومفرداتها. درجة الاجتياز 70%، وتظهر الإجابة والتفسير بعد التصحيح.' : 'اختبار مكثف من 50 سؤالاً يغطي مفردات المستوى وأسئلته. درجة الاجتياز 70%، وتظهر الإجابة والتفسير بعد التصحيح.' : 'أجب عن أسئلة الدرس والمفردات. بعد التصحيح ستظهر الإجابة النموذجية وسبب الخطأ وطريقة تذكّر القاعدة.'}</p>
                    </div>
                    <span className="level-chip">
                      {Object.keys(checked).length} / {quizQuestions.length}
                    </span>
                  </div>
                  {quizQuestions.map((q, i) => (
                    <div className="question-card" key={q.q}>
                      <div className="question-number">
                        {t.question} {i + 1}{' '}
                        <span>
                          {t.of} {quizQuestions.length}
                        </span>
                      </div>
                      <h3>{q.q}</h3>
                      <div className="answer-options">
                        {q.options.map((o, j) => (
                          <button
                            key={o}
                            className={
                              'answer-option ' +
                              (answers[i] === j ? 'chosen ' : '') +
                              (checked[i] && j === q.answer
                                ? ' answer-correct'
                                : '') +
                              (checked[i] && answers[i] === j && j !== q.answer
                                ? ' answer-wrong'
                                : '')
                            }
                            onClick={() => { setAnswers(p => ({ ...p, [i]: j })); if (checked[i]) setChecked(p => ({ ...p, [i]: false })); }}
                          >
                            <span className="option-letter">
                              {['A', 'B', 'C', 'D'][j]}
                            </span>
                            {o}
                            {checked[i] && j === q.answer && (
                              <CheckCircle2 size={17} />
                            )}
                          </button>
                        ))}
                      </div>
                      {checked[i] && (
                        <div
                          className={
                            'feedback ' +
                            (answers[i] === q.answer
                              ? 'feedback-good'
                              : 'feedback-bad')
                          }
                        >
                          <strong>
                            {answers[i] === q.answer ? t.correct : t.wrong}
                          </strong>
                          <div className="feedback-detail">
                            <p><strong>الإجابة الصحيحة:</strong> {q.options[q.answer]}</p>
                            <p><strong>لماذا؟</strong> {q.explain}</p>
                            {answers[i] !== q.answer && <p className="feedback-tip"><strong>سبب الخطأ:</strong> اختيارك «{q.options[answers[i]]}» لا يطابق معنى السؤال. أعد قراءة الكلمة، وقارنها بالمعنى الصحيح قبل الانتقال.</p>}
                            <p className="feedback-tip"><strong>تذكّر:</strong> لا تحفظ الإجابة وحدها؛ اقرأ المثال بصوتك، ثم كوّن جملة جديدة باستخدام المفردة أو القاعدة.</p>
                          </div>
                        </div>
                      )}
                      {!checked[i] && (
                        <button
                          className="text-button check-one"
                          disabled={answers[i] === undefined}
                          onClick={() => checkOne(i)}
                        >
                          {t.checkOne}
                          <ChevronLeft size={15} />
                        </button>
                      )}
                    </div>
                  ))}
                  <div className="quiz-actions">
                    <button
                      className="button button-outline"
                      onClick={() => {
                        setAnswers({});
                        setChecked({});
                      }}
                    >
                      <RotateCcw size={16} />
                      {t.retry}
                    </button>
                    <button
                      className="button button-primary"
                      onClick={() => {
                        checkAll();
                      }}
                    >
                      {t.checkAll}
                      <ChevronLeft size={16} />
                    </button>
                  </div>
                  {Object.keys(checked).length === quizQuestions.length && (
                    <div className="result-box">
                      <div className="result-icon">
                        <Trophy size={24} />
                      </div>
                      <div>
                        <strong>{t.allDone}</strong>
                        <p>
                          {correctCount} / {quizQuestions.length} —{' '}
                          {Math.round(
                            (correctCount / quizQuestions.length) * 100
                          )}
                          %
                        </p>
                      </div>
                      <button
                        className="button button-primary button-small"
                        onClick={markDone}
                      >
                        {t.save}
                      </button>
                    </div>
                  )}
                </div>
                <aside className="panel quiz-aside">
                  <div className="aside-icon">
                    <CircleHelp size={22} />
                  </div>
                  <h3>{examMode ? 'اختبار ' + (examSub || selectedTrack) : t.quiz}</h3>
                  <p>{t.choose}</p>
                  <div className="aside-score">
                    <span>Score</span>
                    <strong>
                      {Object.keys(checked).length
                        ? Math.round(
                            (correctCount / quizQuestions.length) * 100
                          )
                        : '—'}
                      %
                    </strong>
                  </div>
                  <div className="progress-track">
                    <i
                      style={{
                        width:
                          (Object.keys(checked).length /
                            lesson.questions.length) *
                            100 +
                          '%',
                      }}
                    />
                  </div>
                  <small className="muted">
                    يمكنك تصحيح كل سؤال منفرداً أو تصحيح الاختبار كاملاً.
                  </small>
                </aside>
              </div>
            )}
          </div>
        )}
        {section === 'practice' && (          <div className="page">
            <div className="page-title">
              <div>
                <span className="section-kicker">{t.practice}</span>
                <h1>{t.quiz}</h1>
                <p>اختبارات قصيرة ومراجعة منظمة ومحاكاة امتحان DELF A1.</p>
              </div>
            </div>
            <section className="delf-entry-card" aria-label="محاكاة امتحان DELF A1">
              <div className="delf-entry-copy"><span className="delf-entry-kicker">EXAMEN BLANC · DELF A1</span><h2>محاكاة امتحان DELF A1</h2><p>أربعة نماذج تدريبية، 50 سؤالاً في كل نموذج، مع مهام الكتابة والتحدث ونتيجة تفصيلية. ابدأ من هنا مباشرة.</p><div className="delf-entry-tags"><span>4 نماذج</span><span>200 سؤال</span><span>المهارات الأربع</span></div></div>
              <button className="button button-primary delf-entry-button" onClick={() => { setSection('a11-exams'); setA11Started(false); window.scrollTo({top:0,behavior:'smooth'}); }}>ابدأ محاكاة DELF A1 <ChevronLeft size={18}/></button>
            </section>
            {SHOW_TEXTBOOK_AUDIO && originalTracks.filter(track => track.unit === 9).length > 0 && (
              <section className="panel original-audio-panel" style={{ marginBottom: 18 }} aria-label="DELF A1 preparation audio">
                <div className="section-heading"><div><span className="section-kicker">PRÉPARATION AU DELF A1</span><h2>التدريب الصوتي للاستعداد لامتحان DELF A1</h2><p className="muted small">استمع إلى التسجيل ثم أعده قبل الانتقال إلى أسئلة الفهم السمعي. إذا لم يعمل الصوت، نزّل ملفات القرصين واستخرج تسجيلات MP3.</p><div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}><a className="sound-button" href="/resources/disc1.zip" download="Entre-Nous-1-Disc-1.zip">تنزيل Disc 1 ZIP</a><a className="sound-button" href="/resources/disc2.zip" download="Entre-Nous-1-Disc-2.zip">تنزيل Disc 2 ZIP</a></div></div><span className="level-chip">{originalTracks.filter(track => track.unit === 9).length} تسجيل</span></div>
                <div className="original-track-list">
                  {originalTracks.filter(track => track.unit === 9).map(track => <div className="lesson-audio-card" key={track.name}><div className="lesson-audio-icon"><Headphones size={19} /></div><div className="lesson-audio-meta"><strong>{track.name.replace(/^\\d+\\s*·\\s*/, '')}</strong><small>Préparation DELF A1 · Entre Nous 1</small></div><audio controls preload="none" src={track.url} aria-label={track.name} onError={() => setNotice('ملف ' + track.name + ' لم يُرفع إلى موارد المنصة بعد.')} /></div>)}
                </div>
              </section>
            )}
            <div className="course-grid">
              {lessons.map(l => (
                <button
                  key={l.id}
                  className="course-card"
                  onClick={() => {
                    openLesson(l.id);
                    setTab('quiz');
                  }}
                >
                  <div className="course-card-top">
                    <span className="level-chip">{l.level}</span>
                    <CircleHelp size={19} className="muted" />
                  </div>
                  <div className="course-emoji">✍️</div>
                  <h3>{l.title}</h3>
                  <p>{l.fr}</p>
                  <div className="course-card-foot">
                    <span>{arCount(l.questions.length + Math.min(5, (l.words || []).length), QUESTIONS)}</span>
                    <span>تصحيح فوري</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
        {section === 'progress' && (
          <div className="page">
            <div className="page-title">
              <div>
                <span className="section-kicker">{t.progress}</span>
                <h1>{t.progress}</h1>
                <p>
                  ملخص شامل لتقدّمك في كل أقسام المنصة، محفوظ في حسابك ومتزامن بين أجهزتك.
                </p>
              </div>
              <button className="button button-outline" onClick={reset}>
                <RotateCcw size={16} />
                {t.reset}
              </button>
            </div>
            <Suspense fallback={<div className="ur2-loading" role="status">جارٍ تحميل لوحة التقدّم...</div>}><ProgressDashboard courseDone={doneCount} courseTotal={lessons.length} onGo={setSection} /></Suspense>
            <div className="progress-summary">
              <div className="progress-big">
                <strong>
                  {Math.round((doneCount / lessons.length) * 100)}%
                </strong>
                <span>إكمال المنهج التجريبي</span>
                <div className="progress-track">
                  <i
                    style={{ width: (doneCount / lessons.length) * 100 + '%' }}
                  />
                </div>
              </div>
              <div className="progress-stat">
                <span>{t.completed}</span>
                <strong>
                  {doneCount} / {lessons.length}
                </strong>
              </div>
              <div className="progress-stat">
                <span>أعلى مستوى اجتزت امتحانه</span>
                <strong>{attainedLevel}</strong>
              </div>
            </div>
            <div className="panel progress-list">
              <h2>{t.path}</h2>
              {lessons.map((l, i) => (
                <div className="progress-line" key={l.id}>
                  <span
                    className={
                      'lesson-number ' + (progress[l.id] ? 'done' : '')
                    }
                  >
                    {progress[l.id] ? <CheckCircle2 size={18} /> : i + 1}
                  </span>
                  <div className="lesson-info">
                    <strong>{l.title}</strong>
                    <small lang="fr">{l.fr}</small>
                  </div>
                  <span
                    className={
                      'status-tag ' + (progress[l.id] ? 'status-done' : '')
                    }
                  >
                    {progress[l.id] ? 'مكتمل' : 'لم يبدأ'}
                  </span>
                  <button
                    className="text-button"
                    onClick={() => openLesson(l.id)}
                  >
                    {t.resume}
                    <ChevronLeft size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        {section === 'teacher' && <Suspense fallback={<div className="ur2-loading">جارٍ التحميل…</div>}><TeacherPanel role={accountProfile.role} /></Suspense>}
        {section === 'teacher-legacy' && (
          <div className="page">
            <div className="page-title">
              <div>
                <span className="section-kicker">{t.teacher}</span>
                <h1>{t.teacherTitle}</h1>
                <p>{t.teacherText}</p>
              </div>
              <div className="stat-icon purple">
                <Users size={22} />
              </div>
            </div>
            <div className="teacher-grid">
              <div className="panel teacher-main">
                <div className="teacher-hero-icon">
                  <GraduationCap size={28} />
                </div>
                <h2>حساب مجاني للمدرّس</h2>
                <p>
                  صُممت هذه المساحة لمراجعة فكرة الإحالات قبل ربطها بالحسابات
                  الفعلية.
                </p>
                <div className="feature-line">
                  <CheckCircle2 size={17} /> مشاركة رمز الإحالة مع الطلاب
                </div>
                <div className="feature-line">
                  <CheckCircle2 size={17} /> متابعة التسجيلات بعد تفعيل النظام
                </div>
                <div className="feature-line">
                  <LockKeyhole size={17} /> إحصاءات الإحالات الحقيقية غير موصولة
                  في هذه المعاينة
                </div>
                <div className="referral-code">
                  <div>
                    <small>{t.code}</small>
                    <strong>URFRE-TEACHER</strong>
                  </div>
                  <button
                    className="button button-primary button-small"
                    onClick={() => {
                      navigator.clipboard?.writeText('URFRE-TEACHER');
                      setNotice('تم نسخ الرمز التجريبي.');
                    }}
                  >
                    {t.copy}
                  </button>
                </div>
              </div>
              <div className="panel teacher-side">
                <div className="stat-icon green">
                  <ShieldCheck size={20} />
                </div>
                <h3>قبل الإطلاق</h3>
                <p>
                  سيُربط حساب المدرّس الفعلي برمز فريد وإحصاءات محفوظة في قاعدة
                  البيانات بعد استكمال اختبار الصلاحيات.
                </p>
                <div className="security-note">
                  <LockKeyhole size={17} />
                  <span>{t.billing}</span>
                </div>
              </div>
            </div>
            <div className="premium-card wide">
              <div className="premium-lock">
                <Headphones size={21} />
              </div>
              <div>
                <strong>{t.premium}</strong>
                <p>{t.locked}</p>
                <small>الأصوات الأصلية من أقراص الكتاب تحتاج إلى رفع ملفاتها وربطها قبل تأكيد توفرها.</small>
              </div>
            </div>
          </div>
        )}
        <footer className="footer">
          <span>منصة أور لتعلم الفرنسية · Pré-A1 → C1</span>
          <span>الإصدار 1.0 · Version 1.0</span>
        </footer>
      </main>
    </div>
  );
}
