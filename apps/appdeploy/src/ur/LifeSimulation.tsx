import { useEffect, useMemo, useRef, useState } from 'react';
import { api } from '@appdeploy/client';
import {
  ArrowRight, CheckCircle2, ChevronLeft, Clock3, MessageCircle, Mic, MicOff,
  RotateCcw, Sparkles, Volume2, XCircle,
} from 'lucide-react';
import { addVocabWord, recordLifeSimulation, useTracker } from './tracker';
import { listenOnce, recognitionSupported, speak, type Speaker } from './speech';
import './life-simulation.css';

type ChoiceQuality = 'great' | 'okay' | 'weak';
type LifeChoice = {
  id: string;
  nextTurnId?: string;
  fr: string;
  ar: string;
  quality: ChoiceQuality;
  accepted?: string[];
  feedback: string;
  replyFr: string;
  replyAr: string;
};
type LifeTurn = {
  id: string;
  speaker: Speaker;
  speakerName: string;
  incomingFr: string;
  incomingAr: string;
  taskAr: string;
  modelMeaning: string;
  choices: LifeChoice[];
};
type LifeScenario = {
  id: string;
  title: string;
  french: string;
  level: 'A1' | 'A2';
  emoji: string;
  duration: string;
  setting: string;
  objective: string;
  startTurnId: string;
  maxTurns: number;
  turns: LifeTurn[];
  vocabulary: [string, string][];
};

const SCENARIOS: LifeScenario[] = [
  {
    id: 'doctor-visit',
    title: 'زيارة الطبيب',
    french: 'Chez le médecin',
    level: 'A2',
    emoji: '🩺',
    duration: '3–4 دقائق',
    setting: 'في عيادة طبيب عام',
    objective: 'صف الأعراض، وأجب عن الأسئلة الأساسية بوضوح وهدوء.',
    startTurnId: "doctor-start", maxTurns: 3,
    vocabulary: [['avoir mal à la tête', 'يشعر بألم في الرأس'], ['la fièvre', 'الحمّى'], ['un médicament', 'دواء'], ['un rendez-vous', 'موعد'], ['depuis hier', 'منذ أمس']],
    turns: [
      {
        id: "doctor-start",
        speaker: 'N', speakerName: 'الطبيبة',
        incomingFr: 'Bonjour. Qu’est-ce qui vous amène aujourd’hui ?',
        incomingAr: 'مرحباً. ما الذي أتى بك اليوم؟',
        taskAr: 'أخبر الطبيبة أنك تعاني من ألم في الرأس منذ أمس.',
        modelMeaning: 'أعاني من ألم في الرأس منذ أمس.',
        choices: [
          { id: 'best', nextTurnId: "doctor-path", fr: 'J’ai mal à la tête depuis hier.', ar: 'أعاني من ألم في الرأس منذ أمس.', quality: 'great', accepted: ['J’ai mal à la tête depuis hier soir.'], feedback: 'صياغة دقيقة وطبيعية لوصف الألم وبدايته.', replyFr: 'D’accord. Je vais vous poser quelques questions.', replyAr: 'حسناً. سأطرح عليك بعض الأسئلة.' },
          { id: 'okay', nextTurnId: "doctor-clarify", fr: 'J’ai une douleur à la tête depuis hier.', ar: 'لديّ ألم في الرأس منذ أمس.', quality: 'okay', feedback: 'المعنى مفهوم. التعبير الأكثر شيوعاً في هذا السياق هو «J’ai mal à la tête».', replyFr: 'Je comprends. Depuis hier, donc.', replyAr: 'فهمت. إذن منذ أمس.' },
          { id: 'weak', nextTurnId: "doctor-repair", fr: 'Je suis mal à la tête depuis hier.', ar: 'تركيب غير صحيح للتعبير عن الألم.', quality: 'weak', feedback: 'نقول «J’ai mal à…» وليس «Je suis mal à…».', replyFr: 'Pardon ? Pouvez-vous reformuler, s’il vous plaît ?', replyAr: 'عذراً، هل يمكنك إعادة صياغة الجملة من فضلك؟' },
        ],
      },
      {
        id: "doctor-path",
        speaker: 'N', speakerName: 'الطبيبة',
        incomingFr: 'Avez-vous de la fièvre ?',
        incomingAr: 'هل تعاني من الحمّى؟',
        taskAr: 'أجب: لا، ليست لديّ حمّى.',
        modelMeaning: 'لا، ليست لديّ حمّى.',
        choices: [
          { id: 'best', nextTurnId: "doctor-close", fr: 'Non, je n’ai pas de fièvre.', ar: 'لا، ليست لديّ حمّى.', quality: 'great', accepted: ['Non, je n’ai pas la fièvre.'], feedback: 'نفي صحيح. بعد النفي نستخدم غالباً «de» مع الاسم غير المحدد.', replyFr: 'Très bien. Prenez-vous des médicaments actuellement ?', replyAr: 'جيد. هل تتناول أدوية حالياً؟' },
          { id: 'okay', nextTurnId: "doctor-close", fr: 'Non, pas de fièvre.', ar: 'لا، لا توجد حمّى.', quality: 'okay', feedback: 'رد قصير ومفهوم في المحادثة اليومية.', replyFr: 'D’accord. Prenez-vous des médicaments actuellement ?', replyAr: 'حسناً. هل تتناول أدوية حالياً؟' },
          { id: 'weak', nextTurnId: "doctor-close", fr: 'Je ne suis pas fièvre.', ar: 'تركيب غير صحيح.', quality: 'weak', feedback: '«Fièvre» اسم، لذلك نستخدم الفعل «avoir»: avoir de la fièvre.', replyFr: 'Je n’ai pas bien compris votre réponse.', replyAr: 'لم أفهم إجابتك جيداً.' },
        ],
      },
            {
        id: "doctor-clarify", speaker: "N", speakerName: "الطبيبة",
        incomingFr: "Pouvez-vous préciser où se situe la douleur ?", incomingAr: "هل يمكنك تحديد مكان الألم؟",
        taskAr: "وضح أن الألم في الجهة اليمنى من الرأس.", modelMeaning: "الألم في الجهة اليمنى من الرأس.",
        choices: [
          { id: "best", fr: "La douleur est du côté droit de la tête.", ar: "الألم في الجهة اليمنى من الرأس.", quality: "great", feedback: "إجابة واضحة وتحدد موضع الألم.", replyFr: "Merci, je note cette précision.", replyAr: "شكراً، سأدوّن هذه المعلومة.", nextTurnId: "doctor-close" },
          { id: "okay", fr: "C’est à droite, ici.", ar: "إنه في الجهة اليمنى هنا.", quality: "okay", feedback: "رد مفهوم، ويمكن إضافة كلمة tête لتوضيح موضع الألم.", replyFr: "Merci, je note cette précision.", replyAr: "شكراً، سأدوّن هذه المعلومة.", nextTurnId: "doctor-close" },
          { id: "weak", fr: "Ma tête droite mal.", ar: "تركيب غير سليم.", quality: "weak", feedback: "استخدم «La douleur est…» أو «J’ai mal…» لتكوين جملة سليمة.", replyFr: "Merci, je note cette précision.", replyAr: "شكراً، سأدوّن هذه المعلومة.", nextTurnId: "doctor-close" }
        ],
      },
      {
        id: "doctor-repair", speaker: "N", speakerName: "الطبيبة",
        incomingFr: "Je n’ai pas bien compris. Depuis quand avez-vous mal ?", incomingAr: "لم أفهم جيداً. منذ متى تشعر بالألم؟",
        taskAr: "أعد توضيح أن الألم بدأ أمس.", modelMeaning: "بدأ الألم أمس.",
        choices: [
          { id: "best", fr: "La douleur a commencé hier.", ar: "بدأ الألم أمس.", quality: "great", feedback: "استخدم passé composé لتوضيح بداية الألم.", replyFr: "Je vous écoute, prenez votre temps.", replyAr: "أنا أستمع إليك، خذ وقتك.", nextTurnId: "doctor-close" },
          { id: "okay", fr: "Depuis hier.", ar: "منذ أمس.", quality: "okay", feedback: "إجابة مختصرة مناسبة للسؤال.", replyFr: "Je vous écoute, prenez votre temps.", replyAr: "أنا أستمع إليك، خذ وقتك.", nextTurnId: "doctor-close" },
          { id: "weak", fr: "Hier je douleur.", ar: "تركيب غير صحيح.", quality: "weak", feedback: "استخدم «depuis hier» أو «la douleur a commencé hier».", replyFr: "Je vous écoute, prenez votre temps.", replyAr: "أنا أستمع إليك، خذ وقتك.", nextTurnId: "doctor-close" }
        ],
      },
{
        id: "doctor-close",
        speaker: 'N', speakerName: 'الطبيبة',
        incomingFr: 'Prenez-vous des médicaments actuellement ?',
        incomingAr: 'هل تتناول أدوية في الوقت الحالي؟',
        taskAr: 'قل: لا أتناول أي دواء حالياً.',
        modelMeaning: 'لا أتناول أي دواء في الوقت الحالي.',
        choices: [
          { id: 'best', fr: 'Non, je ne prends aucun médicament actuellement.', ar: 'لا، لا أتناول أي دواء حالياً.', quality: 'great', accepted: ['Je ne prends aucun médicament actuellement.'], feedback: 'استخدمت النفي «ne… aucun» بصورة سليمة.', replyFr: 'Merci pour ces précisions. Nous allons procéder à un examen.', replyAr: 'شكراً على هذه التوضيحات. سنجري الفحص الآن.' },
          { id: 'okay', fr: 'Non, je ne prends pas de médicaments.', ar: 'لا، لا أتناول أدوية.', quality: 'okay', feedback: 'إجابة طبيعية ومفهومة، وإن كانت أقل تحديداً من المطلوب.', replyFr: 'Très bien, merci.', replyAr: 'جيد جداً، شكراً.' },
          { id: 'weak', fr: 'Je ne prends aucun médecine.', ar: 'استخدمت اسماً غير صحيح بعد aucun.', quality: 'weak', feedback: 'كلمة «médicament» مذكرة، أما «médecine» فتعني الطب أو الدواء في سياقات مختلفة.', replyFr: 'Pouvez-vous répéter plus clairement ?', replyAr: 'هل يمكنك الإعادة بوضوح أكثر؟' },
        ],
      },
    ],
  },
  {
    id: 'train-station',
    title: 'في محطة القطار',
    french: 'À la gare',
    level: 'A1',
    emoji: '🚆',
    duration: '3 دقائق',
    setting: 'شباك بيع التذاكر',
    objective: 'اشتر تذكرة، وحدد نوع الرحلة، واسأل عن الرصيف.',
    startTurnId: "train-start", maxTurns: 3,
    vocabulary: [['un billet', 'تذكرة'], ['un aller-retour', 'ذهاب وإياب'], ['un aller simple', 'ذهاب فقط'], ['un quai', 'رصيف القطار'], ['un train', 'قطار']],
    turns: [
      {
        id: "train-start",
        speaker: 'J', speakerName: 'موظف المحطة',
        incomingFr: 'Bonjour. Quelle est votre destination ?',
        incomingAr: 'مرحباً. ما وجهتك؟',
        taskAr: 'اطلب تذكرة إلى مدينة نانسي بأدب.',
        modelMeaning: 'أود تذكرة إلى نانسي من فضلك.',
        choices: [
          { id: 'best', nextTurnId: "train-path", fr: 'Je voudrais un billet pour Nancy, s’il vous plaît.', ar: 'أود تذكرة إلى نانسي من فضلك.', quality: 'great', accepted: ['Je souhaiterais un billet pour Nancy, s’il vous plaît.'], feedback: 'صيغة مهذبة ومناسبة للتعامل مع الموظف.', replyFr: 'Bien sûr. Un aller simple ou un aller-retour ?', replyAr: 'بكل سرور. تذكرة ذهاب فقط أم ذهاب وإياب؟' },
          { id: 'okay', nextTurnId: "train-clarify", fr: 'Un billet pour Nancy, s’il vous plaît.', ar: 'تذكرة إلى نانسي من فضلك.', quality: 'okay', feedback: 'صيغة مختصرة صحيحة ومهذبة.', replyFr: 'Très bien. Un aller simple ou un aller-retour ?', replyAr: 'جيد. ذهاب فقط أم ذهاب وإياب؟' },
          { id: 'weak', nextTurnId: "train-repair", fr: 'Je veux Nancy billet.', ar: 'ترتيب الكلمات غير صحيح.', quality: 'weak', feedback: 'استخدم «un billet pour Nancy»، ويمكنك جعل الطلب ألطف بقول «Je voudrais…».', replyFr: 'Pardon, un billet pour quelle destination ?', replyAr: 'عذراً، تذكرة إلى أي وجهة؟' },
        ],
      },
      {
        id: "train-path",
        speaker: 'J', speakerName: 'موظف المحطة',
        incomingFr: 'Vous souhaitez un aller simple ou un aller-retour ?',
        incomingAr: 'هل تريد تذكرة ذهاب فقط أم ذهاب وإياب؟',
        taskAr: 'اختر تذكرة ذهاب وإياب.',
        modelMeaning: 'تذكرة ذهاب وإياب من فضلك.',
        choices: [
          { id: 'best', nextTurnId: "train-close", fr: 'Un aller-retour, s’il vous plaît.', ar: 'ذهاب وإياب من فضلك.', quality: 'great', feedback: 'هذه هي العبارة المعتادة لطلب تذكرة ذهاب وإياب.', replyFr: 'Très bien. Le prochain train part à quinze heures.', replyAr: 'حسناً. ينطلق القطار القادم عند الساعة الثالثة.' },
          { id: 'okay', nextTurnId: "train-close", fr: 'Je prends un aller-retour.', ar: 'سآخذ تذكرة ذهاب وإياب.', quality: 'okay', feedback: 'صحيح ومفهوم. إضافة «s’il vous plaît» تجعل الطلب أكثر تهذيباً.', replyFr: 'Très bien. Le prochain train part à quinze heures.', replyAr: 'حسناً. ينطلق القطار القادم عند الساعة الثالثة.' },
          { id: 'weak', nextTurnId: "train-close", fr: 'Je reviens billet.', ar: 'تركيب غير مفهوم في هذا السياق.', quality: 'weak', feedback: 'احفظ التعبير كوحدة واحدة: «un aller-retour».', replyFr: 'Vous voulez un aller-retour ?', replyAr: 'هل تريد تذكرة ذهاب وإياب؟' },
        ],
      },
            {
        id: "train-clarify", speaker: "J", speakerName: "موظف المحطة",
        incomingFr: "Vous avez dit Nancy, c’est bien cela ?", incomingAr: "قلت نانسي، أهذا صحيح؟",
        taskAr: "أكد أن وجهتك هي نانسي.", modelMeaning: "نعم، نانسي من فضلك.",
        choices: [
          { id: "best", fr: "Oui, Nancy, s’il vous plaît.", ar: "نعم، نانسي من فضلك.", quality: "great", feedback: "تأكيد واضح ومهذب للوجهة.", replyFr: "Parfait. Voici les possibilités de train.", replyAr: "ممتاز. إليك خيارات القطارات.", nextTurnId: "train-close" },
          { id: "okay", fr: "Oui, c’est Nancy.", ar: "نعم، إنها نانسي.", quality: "okay", feedback: "المعنى صحيح، وإضافة s’il vous plaît أكثر تهذيباً.", replyFr: "Parfait. Voici les possibilités de train.", replyAr: "ممتاز. إليك خيارات القطارات.", nextTurnId: "train-close" },
          { id: "weak", fr: "Non, train Nancy.", ar: "لا، قطار نانسي.", quality: "weak", feedback: "أجب بنعم أو لا ثم أعد ذكر اسم الوجهة بوضوح.", replyFr: "Parfait. Voici les possibilités de train.", replyAr: "ممتاز. إليك خيارات القطارات.", nextTurnId: "train-close" }
        ],
      },
      {
        id: "train-repair", speaker: "J", speakerName: "موظف المحطة",
        incomingFr: "Pardon, quelle destination avez-vous indiquée ?", incomingAr: "عذراً، ما الوجهة التي ذكرتها؟",
        taskAr: "أعد ذكر الوجهة بعبارة بسيطة.", modelMeaning: "أريد الذهاب إلى نانسي.",
        choices: [
          { id: "best", fr: "Je vais à Nancy.", ar: "أنا ذاهب إلى نانسي.", quality: "great", feedback: "جملة بسيطة وصحيحة لتحديد الوجهة.", replyFr: "Merci. Je vais vérifier les horaires.", replyAr: "شكراً. سأتحقق من مواعيد القطارات.", nextTurnId: "train-close" },
          { id: "okay", fr: "Nancy, s’il vous plaît.", ar: "نانسي من فضلك.", quality: "okay", feedback: "اسم الوجهة مفهوم في سياق شراء التذكرة.", replyFr: "Merci. Je vais vérifier les horaires.", replyAr: "شكراً. سأتحقق من مواعيد القطارات.", nextTurnId: "train-close" },
          { id: "weak", fr: "Je veux aller Nancy.", ar: "أريد الذهاب نانسي.", quality: "weak", feedback: "يجب استعمال حرف الجر «à»: aller à Nancy.", replyFr: "Merci. Je vais vérifier les horaires.", replyAr: "شكراً. سأتحقق من مواعيد القطارات.", nextTurnId: "train-close" }
        ],
      },
{
        id: "train-close",
        speaker: 'J', speakerName: 'موظف المحطة',
        incomingFr: 'Le train part à quinze heures.',
        incomingAr: 'ينطلق القطار عند الساعة الثالثة.',
        taskAr: 'اسأل بأدب: من أي رصيف ينطلق القطار؟',
        modelMeaning: 'من أي رصيف ينطلق القطار؟',
        choices: [
          { id: 'best', fr: 'De quel quai part le train ?', ar: 'من أي رصيف ينطلق القطار؟', quality: 'great', accepted: ['Le train part de quel quai ?'], feedback: 'سؤال صحيح عن الرصيف باستخدام «de quel quai».', replyFr: 'Le train part du quai numéro deux.', replyAr: 'ينطلق القطار من الرصيف رقم اثنين.' },
          { id: 'okay', fr: 'Quel est le quai, s’il vous plaît ?', ar: 'ما رقم الرصيف من فضلك؟', quality: 'okay', feedback: 'سؤال مفهوم. الصيغة الأولى أكثر تحديداً حول رصيف انطلاق هذا القطار.', replyFr: 'Le train part du quai numéro deux.', replyAr: 'ينطلق القطار من الرصيف رقم اثنين.' },
          { id: 'weak', fr: 'Où est le train quai ?', ar: 'تركيب غير سليم للسؤال.', quality: 'weak', feedback: 'ابدأ بـ«De quel quai… ?» للسؤال عن الرصيف الذي ينطلق منه القطار.', replyFr: 'Le quai numéro deux.', replyAr: 'الرصيف رقم اثنين.' },
        ],
      },
    ],
  },
  {
    id: 'school-meeting',
    title: 'لقاء في المدرسة',
    french: 'À l’école',
    level: 'A2',
    emoji: '🎒',
    duration: '3–4 دقائق',
    setting: 'الاستقبال وموعد مع المعلمة',
    objective: 'اطلب موعداً، واشرح سبب الزيارة، وحدد موعد متابعة.',
    startTurnId: "school-start", maxTurns: 3,
    vocabulary: [['une enseignante', 'معلّمة'], ['prendre rendez-vous', 'يحجز موعداً'], ['les progrès', 'التقدّم'], ['la scolarité', 'المسار الدراسي'], ['la semaine prochaine', 'الأسبوع المقبل']],
    turns: [
      {
        id: "school-start",
        speaker: 'N', speakerName: 'موظفة المدرسة',
        incomingFr: 'Bonjour. Comment puis-je vous aider ?',
        incomingAr: 'مرحباً. كيف يمكنني مساعدتك؟',
        taskAr: 'اطلب موعداً مع معلمة ابنتك.',
        modelMeaning: 'أود أخذ موعد مع معلمة ابنتي.',
        choices: [
          { id: 'best', nextTurnId: "school-path", fr: 'Je voudrais prendre rendez-vous avec l’enseignante de ma fille.', ar: 'أود أخذ موعد مع معلمة ابنتي.', quality: 'great', accepted: ['Je souhaite prendre rendez-vous avec l’enseignante de ma fille.'], feedback: 'استخدمت التعبير الصحيح «prendre rendez-vous avec».', replyFr: 'Bien sûr. Quel est le sujet de votre demande ?', replyAr: 'بكل سرور. ما موضوع طلبك؟' },
          { id: 'okay', nextTurnId: "school-clarify", fr: 'Je voudrais parler au professeur de ma fille.', ar: 'أود التحدث إلى معلم ابنتي.', quality: 'okay', feedback: 'مفهومة وطبيعية، لكنها لا تطلب موعداً بشكل صريح.', replyFr: 'D’accord. Quel est le sujet de votre demande ?', replyAr: 'حسناً. ما موضوع طلبك؟' },
          { id: 'weak', nextTurnId: "school-repair", fr: 'Je veux voir école ma fille.', ar: 'تركيب غير سليم.', quality: 'weak', feedback: 'استخدم «prendre rendez-vous» لطلب موعد، و«avec» قبل الشخص.', replyFr: 'Vous souhaitez rencontrer qui exactement ?', replyAr: 'من الشخص الذي ترغب في مقابلته تحديداً؟' },
        ],
      },
      {
        id: "school-path",
        speaker: 'N', speakerName: 'موظفة المدرسة',
        incomingFr: 'Quel est le sujet de votre demande ?',
        incomingAr: 'ما موضوع طلبك؟',
        taskAr: 'قل إنك تريد الحديث عن تقدّم ابنتك في اللغة الفرنسية.',
        modelMeaning: 'أريد التحدث عن تقدّم ابنتي في الفرنسية.',
        choices: [
          { id: 'best', nextTurnId: "school-close", fr: 'Je voudrais parler des progrès de ma fille en français.', ar: 'أود التحدث عن تقدّم ابنتي في الفرنسية.', quality: 'great', feedback: 'صياغة واضحة ومحترمة لشرح سبب المقابلة.', replyFr: 'Je comprends. Souhaitez-vous un rendez-vous cette semaine ?', replyAr: 'فهمت. هل تريد موعداً هذا الأسبوع؟' },
          { id: 'okay', nextTurnId: "school-close", fr: 'Je voudrais parler du français de ma fille.', ar: 'أود التحدث عن الفرنسية لدى ابنتي.', quality: 'okay', feedback: 'المعنى مفهوم، لكن «les progrès en français» أدق عند الحديث عن التقدّم الدراسي.', replyFr: 'D’accord. Souhaitez-vous un rendez-vous cette semaine ?', replyAr: 'حسناً. هل تريد موعداً هذا الأسبوع؟' },
          { id: 'weak', nextTurnId: "school-close", fr: 'Ma fille progrès français parler.', ar: 'مجموعة كلمات بلا تركيب سليم.', quality: 'weak', feedback: 'استخدم الفعل «parler de» ثم عبارة «les progrès de ma fille».', replyFr: 'Pouvez-vous préciser votre demande ?', replyAr: 'هل يمكنك توضيح طلبك؟' },
        ],
      },
            {
        id: "school-clarify", speaker: "N", speakerName: "موظفة المدرسة",
        incomingFr: "Vous souhaitez rencontrer l’enseignante principale ?", incomingAr: "هل ترغب في مقابلة المعلمة الرئيسية؟",
        taskAr: "أكد أنك تريد مقابلة معلمة ابنتك.", modelMeaning: "نعم، أود مقابلة معلمتها.",
        choices: [
          { id: "best", fr: "Oui, je voudrais rencontrer son enseignante.", ar: "نعم، أود مقابلة معلمتها.", quality: "great", feedback: "إجابة واضحة وتستخدم son للإشارة إلى معلمتها.", replyFr: "Très bien. Je vais regarder son emploi du temps.", replyAr: "جيد. سأراجع جدولها.", nextTurnId: "school-close" },
          { id: "okay", fr: "Oui, son professeur, s’il vous plaît.", ar: "نعم، معلمتها من فضلك.", quality: "okay", feedback: "مفهوم، ويمكن استعمال enseignante لمطابقة جنس المعلمة.", replyFr: "Très bien. Je vais regarder son emploi du temps.", replyAr: "جيد. سأراجع جدولها.", nextTurnId: "school-close" },
          { id: "weak", fr: "Oui, parler école elle.", ar: "نعم، أتحدث مدرسة هي.", quality: "weak", feedback: "استخدم «rencontrer son enseignante» بدلاً من تجميع الكلمات.", replyFr: "Très bien. Je vais regarder son emploi du temps.", replyAr: "جيد. سأراجع جدولها.", nextTurnId: "school-close" }
        ],
      },
      {
        id: "school-repair", speaker: "N", speakerName: "موظفة المدرسة",
        incomingFr: "Avec quelle personne souhaitez-vous prendre rendez-vous ?", incomingAr: "مع أي شخص ترغب في حجز موعد؟",
        taskAr: "وضح أنك تريد مقابلة معلمة ابنتك.", modelMeaning: "أريد موعداً مع معلمة ابنتي.",
        choices: [
          { id: "best", fr: "Avec l’enseignante de ma fille, s’il vous plaît.", ar: "معلمة ابنتي من فضلك.", quality: "great", feedback: "استخدمت avec لتحديد الشخص المطلوب.", replyFr: "Très bien. Quel est le motif du rendez-vous ?", replyAr: "جيد. ما سبب الموعد؟", nextTurnId: "school-close" },
          { id: "okay", fr: "La professeure de ma fille.", ar: "معلمة ابنتي.", quality: "okay", feedback: "عبارة اسمية مفهومة في هذا السياق.", replyFr: "Très bien. Quel est le motif du rendez-vous ?", replyAr: "جيد. ما سبب الموعد؟", nextTurnId: "school-close" },
          { id: "weak", fr: "Je veux rendez-vous fille école.", ar: "أريد موعد ابنتي مدرسة.", quality: "weak", feedback: "قل «un rendez-vous avec l’enseignante de ma fille».", replyFr: "Très bien. Quel est le motif du rendez-vous ?", replyAr: "جيد. ما سبب الموعد؟", nextTurnId: "school-close" }
        ],
      },
{
        id: "school-close",
        speaker: 'N', speakerName: 'موظفة المدرسة',
        incomingFr: 'Souhaitez-vous un rendez-vous cette semaine ?',
        incomingAr: 'هل ترغب في موعد هذا الأسبوع؟',
        taskAr: 'اطلب موعداً بعد ظهر يوم الخميس إن أمكن.',
        modelMeaning: 'نعم، الخميس بعد الظهر إن أمكن.',
        choices: [
          { id: 'best', fr: 'Oui, jeudi après-midi, si possible.', ar: 'نعم، الخميس بعد الظهر إن أمكن.', quality: 'great', feedback: 'تعبير موجز وطبيعي لتحديد الوقت مع «si possible».', replyFr: 'Parfait. Je vous propose jeudi à quinze heures.', replyAr: 'ممتاز. أقترح عليك الخميس في الساعة الثالثة.' },
          { id: 'okay', fr: 'Je suis libre jeudi après-midi.', ar: 'أنا متفرغ بعد ظهر الخميس.', quality: 'okay', feedback: 'إجابة صحيحة، لكن يمكن جعلها أكثر تعاوناً بإضافة «si possible».', replyFr: 'Très bien. Jeudi à quinze heures ?', replyAr: 'جيد. الخميس في الساعة الثالثة؟' },
          { id: 'weak', fr: 'Jeudi demain après-midi.', ar: 'تحديد زمني غير واضح.', quality: 'weak', feedback: 'لا تجمع «demain» مع يوم محدد ما لم يكن الغد هو الخميس فعلاً. قل «jeudi après-midi».', replyFr: 'Quel jour vous conviendrait ?', replyAr: 'أي يوم يناسبك؟' },
        ],
      },
    ],
  },
  {
    id: 'admin-office',
    title: 'استفسار إداري',
    french: 'À l’accueil administratif',
    level: 'A2',
    emoji: '🏛️',
    duration: '3–4 دقائق',
    setting: 'مكتب استقبال الخدمات الإدارية',
    objective: 'اطلب معلومة، وحدد الجهة، واستفسر عن الوثائق المطلوبة.',
    startTurnId: "admin-start", maxTurns: 3,
    vocabulary: [['un renseignement', 'معلومة / استفسار'], ['une démarche', 'إجراء إداري'], ['un service', 'مصلحة / قسم'], ['un document', 'وثيقة'], ['à fournir', 'يتعين تقديمه']],
    turns: [
      {
        id: "admin-start",
        speaker: 'J', speakerName: 'موظف الاستقبال',
        incomingFr: 'Bonjour. Quel renseignement souhaitez-vous obtenir ?',
        incomingAr: 'مرحباً. ما المعلومة التي ترغب في الحصول عليها؟',
        taskAr: 'قل إنك تحتاج إلى معلومات حول الإجراءات الإدارية.',
        modelMeaning: 'أحتاج إلى معلومات حول الإجراءات الإدارية.',
        choices: [
          { id: 'best', nextTurnId: "admin-path", fr: 'J’ai besoin de renseignements sur les démarches administratives.', ar: 'أحتاج إلى معلومات حول الإجراءات الإدارية.', quality: 'great', accepted: ['Je voudrais des renseignements sur les démarches administratives.'], feedback: 'استخدمت «renseignements sur» بصورة مناسبة.', replyFr: 'Bien sûr. Vous savez quel service contacter ?', replyAr: 'بالطبع. هل تعرف أي مصلحة ينبغي التواصل معها؟' },
          { id: 'okay', nextTurnId: "admin-clarify", fr: 'Je voudrais des informations sur mes démarches.', ar: 'أود الحصول على معلومات حول إجراءاتي.', quality: 'okay', feedback: 'صياغة صحيحة، ويمكن تحديد «administratives» عندما لا يكون نوع الإجراء واضحاً.', replyFr: 'D’accord. Vous savez quel service contacter ?', replyAr: 'حسناً. هل تعرف أي مصلحة ينبغي التواصل معها؟' },
          { id: 'weak', nextTurnId: "admin-repair", fr: 'Je demande papier administratif.', ar: 'تركيب مختصر وغير واضح.', quality: 'weak', feedback: 'قل «des renseignements sur les démarches administratives» لطلب معلومات عن الإجراءات.', replyFr: 'De quel service avez-vous besoin ?', replyAr: 'ما المصلحة التي تحتاج إليها؟' },
        ],
      },
      {
        id: "admin-path",
        speaker: 'J', speakerName: 'موظف الاستقبال',
        incomingFr: 'Vous savez quel service contacter ?',
        incomingAr: 'هل تعرف أي مصلحة يجب التواصل معها؟',
        taskAr: 'اطلب من الموظف أن يحدد لك المصلحة المختصة.',
        modelMeaning: 'هل يمكنك أن تدلني على المصلحة المختصة؟',
        choices: [
          { id: 'best', nextTurnId: "admin-close", fr: 'Pouvez-vous m’indiquer le service compétent ?', ar: 'هل يمكنك أن تدلني على المصلحة المختصة؟', quality: 'great', feedback: 'سؤال مهذب ومناسب عند عدم معرفة الجهة المسؤولة.', replyFr: 'Oui. Je vais vous orienter vers le service concerné.', replyAr: 'نعم. سأوجهك إلى المصلحة المعنية.' },
          { id: 'okay', nextTurnId: "admin-close", fr: 'Quel service dois-je contacter ?', ar: 'أي مصلحة يجب أن أتواصل معها؟', quality: 'okay', feedback: 'سؤال مباشر وصحيح. الصيغة الأولى أكثر تهذيباً.', replyFr: 'Je vais vous orienter vers le service concerné.', replyAr: 'سأوجهك إلى المصلحة المعنية.' },
          { id: 'weak', nextTurnId: "admin-close", fr: 'Où le service ?', ar: 'سؤال ناقص وغير محدد.', quality: 'weak', feedback: 'استخدم «Quel service dois-je contacter ?» أو «Pouvez-vous m’indiquer… ?».', replyFr: 'Quel type de démarche souhaitez-vous effectuer ?', replyAr: 'ما نوع الإجراء الذي ترغب في القيام به؟' },
        ],
      },
            {
        id: "admin-clarify", speaker: "J", speakerName: "موظف الاستقبال",
        incomingFr: "Quel type de démarche souhaitez-vous effectuer ?", incomingAr: "ما نوع الإجراء الذي ترغب في القيام به؟",
        taskAr: "قل إنك تريد معلومات عن ملفك الإداري.", modelMeaning: "أريد معلومات عن ملفي الإداري.",
        choices: [
          { id: "best", fr: "Je souhaite obtenir des informations sur mon dossier administratif.", ar: "أرغب في الحصول على معلومات حول ملفي الإداري.", quality: "great", feedback: "صيغة مهذبة ومحددة لموضوع الاستفسار.", replyFr: "Très bien. Je vais vous indiquer le service concerné.", replyAr: "جيد. سأحدد لك المصلحة المعنية.", nextTurnId: "admin-close" },
          { id: "okay", fr: "C’est pour mon dossier.", ar: "هذا بخصوص ملفي.", quality: "okay", feedback: "المعنى مفهوم، لكن ذكر نوع المعلومة أدق.", replyFr: "Très bien. Je vais vous indiquer le service concerné.", replyAr: "جيد. سأحدد لك المصلحة المعنية.", nextTurnId: "admin-close" },
          { id: "weak", fr: "Je veux savoir mon dossier.", ar: "أريد أن أعرف ملفي.", quality: "weak", feedback: "استخدم «des informations sur mon dossier».", replyFr: "Très bien. Je vais vous indiquer le service concerné.", replyAr: "جيد. سأحدد لك المصلحة المعنية.", nextTurnId: "admin-close" }
        ],
      },
      {
        id: "admin-repair", speaker: "J", speakerName: "موظف الاستقبال",
        incomingFr: "Vous avez besoin d’un renseignement ou d’un document ?", incomingAr: "هل تحتاج إلى معلومة أم إلى وثيقة؟",
        taskAr: "وضح أنك تحتاج إلى معلومات أولاً.", modelMeaning: "أحتاج إلى معلومات من فضلك.",
        choices: [
          { id: "best", fr: "J’ai besoin d’un renseignement, s’il vous plaît.", ar: "أحتاج إلى معلومة من فضلك.", quality: "great", feedback: "رد مباشر ومهذب يناسب سؤال الموظف.", replyFr: "Bien sûr. Je vais vous renseigner.", replyAr: "بالطبع، سأقدم لك المعلومة.", nextTurnId: "admin-close" },
          { id: "okay", fr: "Des informations, s’il vous plaît.", ar: "معلومات من فضلك.", quality: "okay", feedback: "رد مختصر ومفهوم.", replyFr: "Bien sûr. Je vais vous renseigner.", replyAr: "بالطبع، سأقدم لك المعلومة.", nextTurnId: "admin-close" },
          { id: "weak", fr: "Je besoin information.", ar: "أنا أحتاج معلومة.", quality: "weak", feedback: "الفعل الصحيح «avoir besoin de»: j’ai besoin de…", replyFr: "Bien sûr. Je vais vous renseigner.", replyAr: "بالطبع، سأقدم لك المعلومة.", nextTurnId: "admin-close" }
        ],
      },
{
        id: "admin-close",
        speaker: 'J', speakerName: 'موظف الاستقبال',
        incomingFr: 'Souhaitez-vous connaître les documents nécessaires ?',
        incomingAr: 'هل ترغب في معرفة الوثائق اللازمة؟',
        taskAr: 'اطلب قائمة الوثائق التي يجب تقديمها.',
        modelMeaning: 'هل يمكنك إعطائي قائمة الوثائق المطلوب تقديمها؟',
        choices: [
          { id: 'best', fr: 'Oui, pourriez-vous me donner la liste des documents à fournir ?', ar: 'نعم، هل يمكنك إعطائي قائمة الوثائق المطلوب تقديمها؟', quality: 'great', feedback: 'استعملت صيغة الشرط المهذبة «pourriez-vous» وعبارة «à fournir».', replyFr: 'Bien sûr. Voici la liste des documents à préparer.', replyAr: 'بكل سرور. هذه قائمة الوثائق التي ينبغي إعدادها.' },
          { id: 'okay', fr: 'Oui, la liste des documents, s’il vous plaît.', ar: 'نعم، قائمة الوثائق من فضلك.', quality: 'okay', feedback: 'طلب قصير ومفهوم في الاستقبال.', replyFr: 'Bien sûr. Voici la liste des documents.', replyAr: 'بكل سرور. هذه قائمة الوثائق.' },
          { id: 'weak', fr: 'Je donne les documents liste.', ar: 'ترتيب الكلمات لا يؤدي المعنى المقصود.', quality: 'weak', feedback: 'عندما تطلب قائمة استخدم «me donner la liste».', replyFr: 'Quels documents voulez-vous exactement ?', replyAr: 'ما الوثائق التي تريد معرفتها تحديداً؟' },
        ],
      },
    ],
  },
  {
    id: 'job-interview',
    title: 'مقابلة عمل',
    french: 'Un entretien d’embauche',
    level: 'A2',
    emoji: '💼',
    duration: '3–4 دقائق',
    setting: 'مقابلة أولية مع مسؤول التوظيف',
    objective: 'قدّم نفسك، وتحدث عن خبرتك، وحدد موعد بدء العمل.',
    startTurnId: "job-start", maxTurns: 3,
    vocabulary: [['un entretien', 'مقابلة'], ['une expérience', 'خبرة'], ['un poste', 'وظيفة'], ['disponible', 'متاح'], ['une équipe', 'فريق']],
    turns: [
      {
        id: "job-start",
        speaker: 'N', speakerName: 'مسؤولة التوظيف',
        incomingFr: 'Bonjour. Pouvez-vous vous présenter en quelques mots ?',
        incomingAr: 'مرحباً. هل يمكنك تقديم نفسك في كلمات قليلة؟',
        taskAr: 'قدّم نفسك وعبّر عن اهتمامك بالوظيفة.',
        modelMeaning: 'اسمي سمير وأنا متحمس جداً لهذه الوظيفة.',
        choices: [
          { id: 'best', nextTurnId: "job-path", fr: 'Je m’appelle Samir et je suis très motivé par ce poste.', ar: 'اسمي سمير وأنا متحمس جداً لهذه الوظيفة.', quality: 'great', accepted: ['Je m’appelle Samir et ce poste m’intéresse beaucoup.'], feedback: 'تقديم واضح ومهني ويربط التعريف بالنفس بالوظيفة.', replyFr: 'Merci. Pouvez-vous nous parler de votre expérience ?', replyAr: 'شكراً. هل يمكنك أن تحدثنا عن خبرتك؟' },
          { id: 'okay', nextTurnId: "job-clarify", fr: 'Je suis Samir. Je souhaite rejoindre votre équipe.', ar: 'أنا سمير. أرغب في الانضمام إلى فريقكم.', quality: 'okay', feedback: 'إجابة جيدة ومهذبة، لكنها لا تذكر مباشرة الوظيفة التي تتقدم إليها.', replyFr: 'Très bien. Pouvez-vous nous parler de votre expérience ?', replyAr: 'جيد جداً. هل يمكنك أن تحدثنا عن خبرتك؟' },
          { id: 'weak', nextTurnId: "job-repair", fr: 'Moi Samir travail beaucoup.', ar: 'تركيب غير مهني وغير مكتمل.', quality: 'weak', feedback: 'ابدأ بـ«Je m’appelle…» ثم عبّر عن دافعك بجملة كاملة.', replyFr: 'Pouvez-vous vous présenter plus précisément ?', replyAr: 'هل يمكنك تقديم نفسك بصورة أكثر تحديداً؟' },
        ],
      },
      {
        id: "job-path",
        speaker: 'N', speakerName: 'مسؤولة التوظيف',
        incomingFr: 'Pouvez-vous nous parler de votre expérience ?',
        incomingAr: 'هل يمكنك أن تحدثنا عن خبرتك؟',
        taskAr: 'قل إن لديك خبرة سنتين في خدمة العملاء.',
        modelMeaning: 'عملت سنتين في خدمة العملاء.',
        choices: [
          { id: 'best', nextTurnId: "job-close", fr: 'J’ai travaillé deux ans dans le service client.', ar: 'عملت سنتين في خدمة العملاء.', quality: 'great', accepted: ['J’ai deux ans d’expérience dans le service client.'], feedback: 'تركيب واضح لذكر الخبرة ومدتها ومجالها.', replyFr: 'C’est intéressant. Quand seriez-vous disponible pour commencer ?', replyAr: 'هذا مثير للاهتمام. متى ستكون متاحاً للبدء؟' },
          { id: 'okay', nextTurnId: "job-close", fr: 'J’ai de l’expérience avec les clients.', ar: 'لدي خبرة في التعامل مع العملاء.', quality: 'okay', feedback: 'صحيح، لكنه لا يوضح مدة الخبرة.', replyFr: 'D’accord. Quand seriez-vous disponible ?', replyAr: 'حسناً. متى ستكون متاحاً؟' },
          { id: 'weak', nextTurnId: "job-close", fr: 'Je travaille client deux année.', ar: 'تركيب غير صحيح.', quality: 'weak', feedback: 'استخدم «J’ai travaillé» للماضي، و«deux ans» للمدة.', replyFr: 'Depuis combien de temps avez-vous travaillé dans ce domaine ?', replyAr: 'منذ متى عملت في هذا المجال؟' },
        ],
      },
            {
        id: "job-clarify", speaker: "N", speakerName: "مسؤولة التوظيف",
        incomingFr: "Quel poste vous intéresse exactement ?", incomingAr: "ما الوظيفة التي تهمك تحديداً؟",
        taskAr: "حدد أنك مهتم بوظيفة موظف استقبال.", modelMeaning: "أنا مهتم بوظيفة موظف استقبال.",
        choices: [
          { id: "best", fr: "Je suis intéressé par le poste d’agent d’accueil.", ar: "أنا مهتم بوظيفة موظف استقبال.", quality: "great", feedback: "تحديد واضح للوظيفة باستخدام être intéressé par.", replyFr: "Très bien. Quelles compétences pouvez-vous apporter ?", replyAr: "جيد. ما المهارات التي يمكنك تقديمها؟", nextTurnId: "job-close" },
          { id: "okay", fr: "Le poste à l’accueil m’intéresse.", ar: "وظيفة الاستقبال تهمني.", quality: "okay", feedback: "صياغة سليمة وطبيعية.", replyFr: "Très bien. Quelles compétences pouvez-vous apporter ?", replyAr: "جيد. ما المهارات التي يمكنك تقديمها؟", nextTurnId: "job-close" },
          { id: "weak", fr: "Je veux travail accueil.", ar: "أريد عمل استقبال.", quality: "weak", feedback: "استخدم «le poste d’agent d’accueil» بدلاً من الترجمة الحرفية.", replyFr: "Très bien. Quelles compétences pouvez-vous apporter ?", replyAr: "جيد. ما المهارات التي يمكنك تقديمها؟", nextTurnId: "job-close" }
        ],
      },
      {
        id: "job-repair", speaker: "N", speakerName: "مسؤولة التوظيف",
        incomingFr: "Pouvez-vous préciser le type de poste que vous recherchez ?", incomingAr: "هل يمكنك توضيح نوع الوظيفة التي تبحث عنها؟",
        taskAr: "أعد توضيح الوظيفة التي تبحث عنها.", modelMeaning: "أبحث عن وظيفة في مجال الاستقبال.",
        choices: [
          { id: "best", fr: "Je recherche un poste dans le domaine de l’accueil.", ar: "أبحث عن وظيفة في مجال الاستقبال.", quality: "great", feedback: "تعبير مهني مناسب لتحديد مجال البحث.", replyFr: "Merci pour cette précision.", replyAr: "شكراً على هذا التوضيح.", nextTurnId: "job-close" },
          { id: "okay", fr: "Je cherche un travail à l’accueil.", ar: "أبحث عن عمل في الاستقبال.", quality: "okay", feedback: "جملة صحيحة وبسيطة.", replyFr: "Merci pour cette précision.", replyAr: "شكراً على هذا التوضيح.", nextTurnId: "job-close" },
          { id: "weak", fr: "Je recherche accueil travail.", ar: "أبحث استقبال عمل.", quality: "weak", feedback: "استخدم «je recherche un poste dans…».", replyFr: "Merci pour cette précision.", replyAr: "شكراً على هذا التوضيح.", nextTurnId: "job-close" }
        ],
      },
{
        id: "job-close",
        speaker: 'N', speakerName: 'مسؤولة التوظيف',
        incomingFr: 'Quand seriez-vous disponible pour commencer ?',
        incomingAr: 'متى ستكون متاحاً للبدء؟',
        taskAr: 'قل إنك متاح ابتداءً من يوم الاثنين المقبل.',
        modelMeaning: 'أنا متاح ابتداءً من يوم الاثنين المقبل.',
        choices: [
          { id: 'best', fr: 'Je suis disponible à partir de lundi prochain.', ar: 'أنا متاح ابتداءً من يوم الاثنين المقبل.', quality: 'great', feedback: 'استخدمت «à partir de» لتحديد بداية التوفر.', replyFr: 'Parfait. Nous vous contacterons très prochainement.', replyAr: 'ممتاز. سنتواصل معك قريباً.' },
          { id: 'okay', fr: 'Je peux commencer lundi prochain.', ar: 'يمكنني البدء يوم الاثنين المقبل.', quality: 'okay', feedback: 'صحيح وطبيعي في مقابلة العمل.', replyFr: 'Très bien. Nous vous contacterons prochainement.', replyAr: 'جيد جداً. سنتواصل معك قريباً.' },
          { id: 'weak', fr: 'Lundi je travail possible.', ar: 'تركيب غير سليم.', quality: 'weak', feedback: 'قل «Je peux commencer…» أو «Je suis disponible à partir de…».', replyFr: 'Quelle date serait possible pour vous ?', replyAr: 'ما التاريخ المناسب لك؟' },
        ],
      },
    ],
  },
  {
    id: 'market-shopping',
    title: 'التسوق في السوق',
    french: 'Au marché',
    level: 'A1',
    emoji: '🧺',
    duration: '3 دقائق',
    setting: 'بسطة خضار ومخبز صغير',
    objective: 'اطلب الكمية، وأضف مشترياتك، ثم اسأل عن الدفع بالبطاقة.',
    startTurnId: "market-start", maxTurns: 3,
    vocabulary: [['un kilo de', 'كيلوغرام من'], ['une baguette', 'خبز باغيت'], ['un litre de', 'لتر من'], ['payer par carte', 'يدفع بالبطاقة'], ['s’il vous plaît', 'من فضلك']],
    turns: [
      {
        id: "market-start",
        speaker: 'J', speakerName: 'البائع',
        incomingFr: 'Bonjour. Qu’est-ce que vous désirez ?',
        incomingAr: 'مرحباً. ماذا ترغب؟',
        taskAr: 'اطلب كيلوغراماً من التفاح من فضلك.',
        modelMeaning: 'أود كيلوغراماً من التفاح من فضلك.',
        choices: [
          { id: 'best', nextTurnId: "market-path", fr: 'Je voudrais un kilo de pommes, s’il vous plaît.', ar: 'أود كيلوغراماً من التفاح من فضلك.', quality: 'great', accepted: ['Un kilo de pommes, s’il vous plaît.'], feedback: 'صيغة مناسبة لطلب الكمية في السوق.', replyFr: 'Bien sûr. Vous souhaitez autre chose ?', replyAr: 'بكل سرور. هل ترغب في شيء آخر؟' },
          { id: 'okay', nextTurnId: "market-clarify", fr: 'Je prends un kilo de pommes.', ar: 'سآخذ كيلوغراماً من التفاح.', quality: 'okay', feedback: 'صيغة صحيحة، لكن إضافة «s’il vous plaît» تجعل الطلب ألطف.', replyFr: 'Très bien. Vous souhaitez autre chose ?', replyAr: 'جيد. هل ترغب في شيء آخر؟' },
          { id: 'weak', nextTurnId: "market-repair", fr: 'Je veux pommes un kilo.', ar: 'ترتيب الكلمات غير صحيح.', quality: 'weak', feedback: 'نقول «un kilo de pommes»، ونضع الكمية قبل اسم المنتج.', replyFr: 'Un kilo de quoi, exactement ?', replyAr: 'كيلوغرام من ماذا تحديداً؟' },
        ],
      },
      {
        id: "market-path",
        speaker: 'J', speakerName: 'البائع',
        incomingFr: 'Vous souhaitez autre chose ?',
        incomingAr: 'هل ترغب في شيء آخر؟',
        taskAr: 'أضف خبز باغيت ولتر حليب إلى طلبك.',
        modelMeaning: 'نعم، خبز باغيت ولتر حليب من فضلك.',
        choices: [
          { id: 'best', nextTurnId: "market-close", fr: 'Oui, une baguette et un litre de lait, s’il vous plaît.', ar: 'نعم، خبز باغيت ولتر حليب من فضلك.', quality: 'great', feedback: 'استخدمت أدوات الكمية بصورة سليمة: une baguette وun litre de lait.', replyFr: 'Très bien. Ce sera tout ?', replyAr: 'جيد. هل هذا كل شيء؟' },
          { id: 'okay', nextTurnId: "market-close", fr: 'Oui, je prends aussi du pain et du lait.', ar: 'نعم، سآخذ أيضاً بعض الخبز والحليب.', quality: 'okay', feedback: 'المعنى صحيح، لكنه لا يحدد نوع الخبز أو كمية الحليب.', replyFr: 'D’accord. Ce sera tout ?', replyAr: 'حسناً. هل هذا كل شيء؟' },
          { id: 'weak', nextTurnId: "market-close", fr: 'Je veux lait et baguette litre.', ar: 'التركيب لا يوضح الكميات بصورة سليمة.', quality: 'weak', feedback: 'استعمل «un litre de lait» و«une baguette».', replyFr: 'Vous voulez quelle quantité de lait ?', replyAr: 'ما كمية الحليب التي تريدها؟' },
        ],
      },
            {
        id: "market-clarify", speaker: "J", speakerName: "البائع",
        incomingFr: "Vous préférez des pommes rouges ou vertes ?", incomingAr: "هل تفضل التفاح الأحمر أم الأخضر؟",
        taskAr: "اختر التفاح الأحمر.", modelMeaning: "أفضل التفاح الأحمر من فضلك.",
        choices: [
          { id: "best", fr: "Je préfère les pommes rouges, s’il vous plaît.", ar: "أفضل التفاح الأحمر من فضلك.", quality: "great", feedback: "استخدمت préférer مع المفعول بصورة صحيحة.", replyFr: "Très bien. Je vous en mets un kilo.", replyAr: "جيد. سأضع لك كيلوغراماً.", nextTurnId: "market-close" },
          { id: "okay", fr: "Les rouges, s’il vous plaît.", ar: "الأحمر من فضلك.", quality: "okay", feedback: "إجابة مختصرة وطبيعية بعد عرض الخيارين.", replyFr: "Très bien. Je vous en mets un kilo.", replyAr: "جيد. سأضع لك كيلوغراماً.", nextTurnId: "market-close" },
          { id: "weak", fr: "Rouge pomme, oui.", ar: "تفاح أحمر، نعم.", quality: "weak", feedback: "كوّن جملة باستخدام «je préfère».", replyFr: "Très bien. Je vous en mets un kilo.", replyAr: "جيد. سأضع لك كيلوغراماً.", nextTurnId: "market-close" }
        ],
      },
      {
        id: "market-repair", speaker: "J", speakerName: "البائع",
        incomingFr: "Quelle quantité de pommes souhaitez-vous ?", incomingAr: "ما كمية التفاح التي ترغب فيها؟",
        taskAr: "حدد أنك تريد كيلوغراماً واحداً.", modelMeaning: "أريد كيلوغراماً واحداً من التفاح.",
        choices: [
          { id: "best", fr: "Je voudrais un kilo de pommes.", ar: "أود كيلوغراماً من التفاح.", quality: "great", feedback: "تركيب سليم للكمية والاسم.", replyFr: "Très bien, un kilo.", replyAr: "جيد، كيلوغرام واحد.", nextTurnId: "market-close" },
          { id: "okay", fr: "Un kilo, s’il vous plaît.", ar: "كيلوغرام واحد من فضلك.", quality: "okay", feedback: "رد مختصر مناسب للسوق.", replyFr: "Très bien, un kilo.", replyAr: "جيد، كيلوغرام واحد.", nextTurnId: "market-close" },
          { id: "weak", fr: "Je veux une kilo pommes.", ar: "أريد كيلوغرام تفاح.", quality: "weak", feedback: "نقول un kilo de pommes لأن kilo مذكر ونستعمل de.", replyFr: "Très bien, un kilo.", replyAr: "جيد، كيلوغرام واحد.", nextTurnId: "market-close" }
        ],
      },
{
        id: "market-close",
        speaker: 'J', speakerName: 'البائع',
        incomingFr: 'Ce sera tout ? Vous payez comment ?',
        incomingAr: 'هل هذا كل شيء؟ كيف ستدفع؟',
        taskAr: 'أكد أن هذا كل شيء، واسأل إن كان بإمكانك الدفع بالبطاقة.',
        modelMeaning: 'نعم، شكراً. هل يمكنني الدفع بالبطاقة؟',
        choices: [
          { id: 'best', fr: 'Oui, merci. Je peux payer par carte ?', ar: 'نعم، شكراً. هل يمكنني الدفع بالبطاقة؟', quality: 'great', accepted: ['Oui, merci. Est-ce que je peux payer par carte ?'], feedback: 'سؤال طبيعي ومناسب عند صندوق الدفع.', replyFr: 'Oui, bien sûr. Vous pouvez payer sans contact.', replyAr: 'نعم، بالتأكيد. يمكنك الدفع دون تلامس.' },
          { id: 'okay', fr: 'Par carte bancaire, s’il vous plaît.', ar: 'بالبطاقة المصرفية من فضلك.', quality: 'okay', feedback: 'إجابة مختصرة ومفهومة عن طريقة الدفع.', replyFr: 'Très bien. Voici votre ticket.', replyAr: 'جيد. هذه فاتورتك.' },
          { id: 'weak', fr: 'Je paye la carte ?', ar: 'صياغة غير سليمة للسؤال عن وسيلة الدفع.', quality: 'weak', feedback: 'استخدم الفعل «payer par carte»، ولا تقل «payer la carte».', replyFr: 'Vous souhaitez payer comment ?', replyAr: 'كيف ترغب في الدفع؟' },
        ],
      },
    ],
  },
];

function normalizeAnswer(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('fr-FR')
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9' ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function pointsFor(quality: ChoiceQuality): number {
  return quality === 'great' ? 10 : quality === 'okay' ? 7 : 0;
}

function qualityLabel(quality: ChoiceQuality): string {
  return quality === 'great' ? 'رد ممتاز' : quality === 'okay' ? 'رد مفهوم' : 'يحتاج إلى تصحيح';
}

export default function LifeSimulation() {
  const tracker = useTracker();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [turnIndex, setTurnIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<LifeChoice | null>(null);
  const [turnResults, setTurnResults] = useState<Array<{ turnId: string; choice: LifeChoice }>>([]);
  const [activeTurnId, setActiveTurnId] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [typedNotice, setTypedNotice] = useState('');
  const [aiReview, setAiReview] = useState('');
  const [aiError, setAiError] = useState('');
  const [aiBusy, setAiBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [speechError, setSpeechError] = useState('');
  const [finished, setFinished] = useState(false);
  const completionSaved = useRef(false);
  const voiceStopRef = useRef<(() => void) | null>(null);
  const processedTurns = useRef(new Set<number>());
  const typedAnswerRef = useRef('');
  const aiRequestId = useRef(0);

  const activeScenario = SCENARIOS.find(scenario => scenario.id === activeId) || null;
  const activeTurn = activeScenario?.turns.find(turn => turn.id === activeTurnId) || null;
  const routeLabel = activeTurnId?.endsWith('-clarify')
    ? 'مسار التوضيح'
    : activeTurnId?.endsWith('-repair')
      ? 'مسار إعادة الصياغة'
      : activeTurnId?.endsWith('-path')
        ? 'المسار الأساسي'
        : activeTurnId?.endsWith('-start')
          ? 'بداية الموقف'
          : 'المحطة الختامية';
  const completedScenarios = Object.values(tracker.lifeSim || {}).filter(item => item.completed > 0).length;
  const totalRuns = Object.values(tracker.lifeSim || {}).reduce((sum, item) => sum + item.completed, 0);
  const vocabularyCount = useMemo(() => SCENARIOS.reduce((sum, scenario) => sum + scenario.vocabulary.length, 0), []);
  const canUseMicrophone = recognitionSupported();

  const stopVoiceCapture = () => {
    voiceStopRef.current?.();
    voiceStopRef.current = null;
    setListening(false);
  };

  const startVoiceCapture = () => {
    if (!recognitionSupported()) {
      setSpeechError('التعرّف الصوتي غير متاح في هذا المتصفح. يمكنك كتابة الرد بدلاً من ذلك.');
      return;
    }
    stopVoiceCapture();
    setSpeechError('');
    setListening(true);
    voiceStopRef.current = listenOnce(
      text => {
        const value = text.trim().slice(0, 600);
        if (!value) return;
        typedAnswerRef.current = value;
        setTypedAnswer(value);
        setTypedNotice('التقط الميكروفون هذه العبارة. راجعها ثم اختر المطابقة السريعة أو اطلب تحليل المدرّس الذكي.');
        setAiReview('');
        setAiError('');
      },
      code => setSpeechError(code === 'not-allowed' || code === 'service-not-allowed'
        ? 'لم يُسمح باستخدام الميكروفون. فعّل الإذن من إعدادات المتصفح.'
        : code === 'no-speech'
          ? 'لم نلتقط كلاماً. حاول مرة أخرى أو اكتب الرد.'
          : 'تعذّر استخدام التعرف الصوتي. يمكنك كتابة الرد بدلاً من ذلك.'),
      () => {
        setListening(false);
        voiceStopRef.current = null;
      },
    );
  };

  useEffect(() => () => {
    aiRequestId.current += 1;
    voiceStopRef.current?.();
    voiceStopRef.current = null;
  }, []);

  const start = (id: string) => {
    stopVoiceCapture();
    setSpeechError('');
    const scenario = SCENARIOS.find(item => item.id === id);
    setActiveId(id);
    setActiveTurnId(scenario?.startTurnId || null);
    setTurnIndex(0);
    setScore(0);
    setSelected(null);
    setTurnResults([]);
    setTypedAnswer('');
    typedAnswerRef.current = '';
    aiRequestId.current += 1;
    setTypedNotice('');
    setAiReview('');
    setAiError('');
    setAiBusy(false);
    setFinished(false);
    completionSaved.current = false;
    processedTurns.current.clear();
  };

  const returnToScenarios = () => {
    stopVoiceCapture();
    setActiveId(null);
    setSelected(null);
    setFinished(false);
    setTypedAnswer('');
    typedAnswerRef.current = '';
    aiRequestId.current += 1;
    setAiBusy(false);
    setTypedNotice('');
    setAiReview('');
    setAiError('');
  };

  const choose = (choice: LifeChoice) => {
    stopVoiceCapture();
    setSelected(choice);
    setTypedNotice('');
    setTypedAnswer('');
    typedAnswerRef.current = '';
    aiRequestId.current += 1;
    setAiBusy(false);
    setAiReview('');
    setAiError('');
  };

  const checkTypedAnswer = () => {
    stopVoiceCapture();
    if (!activeTurn || !typedAnswer.trim()) return;
    const value = normalizeAnswer(typedAnswer);
    const match = activeTurn.choices.find(choice =>
      [choice.fr, ...(choice.accepted || [])].some(candidate => normalizeAnswer(candidate) === value),
    );
    if (match) {
      choose(match);
      setTypedNotice('تمت مطابقة إجابتك مع صياغة مقبولة في هذا الموقف.');
      return;
    }
    setTypedNotice('لم نطابق العبارة حرفياً مع النماذج المحفوظة. هذا لا يعني بالضرورة أنها خاطئة؛ يمكنك تجربة صياغة أخرى أو مقارنة الخيارات المتاحة.');
  };

  const reviewWithAiTeacher = async () => {
    if (!activeScenario || !activeTurn || !typedAnswer.trim() || aiBusy || listening) return;
    const learnerText = typedAnswer.trim().slice(0, 600);
    const requestId = ++aiRequestId.current;
    const context = [
      'أنت الآن مصحح لغوي لرد واحد في محاكاة موقف حياتي فرنسي، وليس محادثة مفتوحة.',
      'لا تواصل الحوار ولا تطرح سؤالاً جديداً. لا تمنح درجة DELF ولا تقيّم الطالب على شبكة امتحان كاملة.',
      'افهم المعنى الذي قصده الطالب أولاً، واقبل أي إعادة صياغة فرنسية صحيحة وطبيعية حتى لو اختلفت عن الجملة النموذجية.',
      'قيّم: هل الرد ينجز المهمة؟ هل القواعد وأدوات التعريف وحروف الجر طبيعية؟ هل مستوى اللغة مناسب؟',
      'أجب بالعربية في أربعة أسطر قصيرة: (1) الحكم: مناسب / مفهوم مع تحسين / يحتاج تصحيحاً، (2) سبب محدد، (3) صياغة طبيعية محسّنة بالفرنسية، (4) قاعدة واحدة أو تعبير مفيد.',
      'إن كان رد الطالب صحيحاً، قل ذلك بوضوح ولا تخترع خطأ. لا تقدّم نصيحة طبية أو إدارية أو مهنية؛ هذا تدريب لغوي فقط.',
      'الموقف: ' + activeScenario.title + ' — ' + activeScenario.french + '.',
      'المكان: ' + activeScenario.setting + '. المستوى: ' + activeScenario.level + '.',
      'كلام الطرف الآخر: ' + activeTurn.incomingFr + ' (' + activeTurn.incomingAr + ').',
      'المهمة: ' + activeTurn.taskAr + '. المعنى المستهدف: ' + activeTurn.modelMeaning + '.',
      'لا تستخدم أي معلومات خارج هذه المهمة لتقييم الطالب.',
    ].join('\n');
    setAiBusy(true);
    setAiReview('');
    setAiError('');
    try {
      const response = await api.post('/api/ai-teacher', {
        mode: 'life-review',
        style: 'ar',
        level: activeScenario.level,
        messages: [{ role: 'user', content: learnerText }],
        context,
      });
      const reply = String(response.data?.reply || '').trim();
      if (requestId === aiRequestId.current && typedAnswerRef.current.trim().slice(0, 600) === learnerText) {
        if (!reply) setAiError('لم يصل تعليق من المدرّس الذكي. حاول مرة أخرى.');
        else setAiReview(reply);
      }
    } catch (error) {
      if (requestId !== aiRequestId.current) return;
      const status = (error as { response?: { status?: number } })?.response?.status;
      const details = JSON.stringify((error as { response?: { data?: unknown } })?.response?.data ?? '');
      setAiError(status === 401
        ? 'يتطلب تحليل الرد تسجيل الدخول إلى حساب UR.'
        : status === 429
          ? (/Too many/i.test(details) ? 'أرسلت طلبات كثيرة خلال دقيقة واحدة. انتظر قليلاً ثم أعد المحاولة.' : 'وصلت إلى حد استخدام المدرّس الذكي حالياً.')
          : 'تعذّر الوصول إلى المدرّس الذكي الآن. يمكنك متابعة التدريب بالخيارات المحفوظة.');
    } finally {
      if (requestId === aiRequestId.current) setAiBusy(false);
    }
  };

  const adoptTypedReply = (quality: ChoiceQuality) => {
    if (!activeTurn || !typedAnswer.trim()) return;
    const template = activeTurn.choices.find(choice => choice.quality === quality) || activeTurn.choices[0];
    const acceptedReply: LifeChoice = {
      id: 'typed-' + quality,
      nextTurnId: template.nextTurnId,
      fr: typedAnswer.trim().slice(0, 600),
      ar: activeTurn.modelMeaning,
      quality,
      feedback: aiReview || 'اعتمدت هذه الصياغة بعد مراجعة المدرّس الذكي والتقييم الذاتي.',
      replyFr: template.replyFr,
      replyAr: template.replyAr,
    };
    choose(acceptedReply);
    setTypedNotice('تم اعتماد صياغتك للمتابعة. النقاط تعكس تقييمك الذاتي بعد مراجعة التصحيح.');
  };

  const advance = () => {
    stopVoiceCapture();
    if (!activeScenario || !activeTurn || !selected || completionSaved.current || processedTurns.current.has(turnIndex)) return;
    processedTurns.current.add(turnIndex);
    const nextScore = score + pointsFor(selected.quality);
    const nextResults = [...turnResults, { turnId: activeTurn.id, choice: selected }];
    const nextTurn = selected.nextTurnId
      ? activeScenario.turns.find(turn => turn.id === selected.nextTurnId)
      : undefined;
    setTurnResults(nextResults);
    setScore(nextScore);
    if (nextTurn) {
      setActiveTurnId(nextTurn.id);
      setTurnIndex(current => current + 1);
      setSelected(null);
      setTypedAnswer('');
      typedAnswerRef.current = '';
      aiRequestId.current += 1;
      setAiBusy(false);
      setTypedNotice('');
      setAiReview('');
      setAiError('');
      return;
    }
    const percent = Math.round(nextScore / (nextResults.length * 10) * 100);
    completionSaved.current = true;
    recordLifeSimulation(activeScenario.id, percent, nextResults.length);
    activeScenario.vocabulary.forEach(([fr, ar]) => addVocabWord(fr, ar, activeScenario.level, 'life-simulation'));
    setFinished(true);
  };

  const retry = () => {
    stopVoiceCapture();
    setSelected(null);
    setTypedAnswer('');
    typedAnswerRef.current = '';
    aiRequestId.current += 1;
    setAiBusy(false);
    setTypedNotice('');
    setAiReview('');
    setAiError('');
  };

  if (activeScenario && finished) {
    const record = tracker.lifeSim?.[activeScenario.id];
    const finalScore = turnResults.length ? Math.round((score / (turnResults.length * 10)) * 100) : 0;
    return (
      <main className="page life-simulation" dir="rtl">
        <header className="life-header">
          <div><span className="section-kicker">UR LIFE SIMULATION · MISSION COMPLETE</span><h1>أحسنت! أنهيت الموقف</h1><p>{activeScenario.title} · <span lang="fr" dir="ltr">{activeScenario.french}</span></p></div>
          <span className="life-hero-icon">{activeScenario.emoji}</span>
        </header>
        <section className="life-complete-card">
          <div className="life-complete-score"><strong>{finalScore}%</strong><span>نتيجة هذه المحاولة</span></div>
          <div className="life-complete-copy">
            <h2>{finalScore >= 90 ? 'تواصل ممتاز!' : finalScore >= 70 ? 'أداء جيد. واصل التدريب.' : 'خطوة مهمة في طريق التعلم.'}</h2>
            <p>أكملت {turnResults.length} تفاعلات في المسار الذي اخترته. أُضيفت مفردات هذا الموقف إلى مختبر الذاكرة للمراجعة لاحقاً.</p>
            <p className="life-complete-best">أفضل نتيجة محفوظة: {record?.bestScore ?? finalScore}% · عدد المحاولات: {record?.attempts ?? 1}</p>
          </div>
          <section className="life-recap">
            <h3>مراجعة الحوار</h3>
            {turnResults.map(result => {
              const turn = activeScenario.turns.find(item => item.id === result.turnId)!;
              const best = turn.choices.find(choice => choice.quality === 'great');
              return (
                <article className="life-recap-row" key={result.turnId}>
                  <div className="life-recap-heading">
                    <span>التفاعل {turnResults.findIndex(item => item.turnId === result.turnId) + 1}</span>
                    <b className={'recap-' + result.choice.quality}>{qualityLabel(result.choice.quality)}</b>
                  </div>
                  <p className="life-recap-task">{turn.taskAr}</p>
                  <p className="life-recap-answer" lang="fr" dir="ltr">{result.choice.fr}</p>
                  {result.choice.quality !== 'great' && best && (
                    <div className="life-recap-correction">
                      <span>صياغة موصى بها</span>
                      <strong lang="fr" dir="ltr">{best.fr}</strong>
                    </div>
                  )}
                  <small>{result.choice.feedback}</small>
                  <button type="button" className="life-recap-speak" onClick={() => speak(result.choice.fr, 0.84, 'X')}><Volume2 size={14} /> استمع إلى ردك</button>
                </article>
              );
            })}
          </section>
          <div className="life-complete-actions">
            <button type="button" className="life-primary" onClick={() => start(activeScenario.id)}><RotateCcw size={17} /> أعد المحاكاة</button>
            <button type="button" className="life-secondary" onClick={returnToScenarios}>اختر موقفاً آخر <ArrowRight size={16} /></button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page life-simulation" dir="rtl">
      <header className="life-header">
        <div>
          <span className="section-kicker">UR LIFE SIMULATION · FRENCH IN REAL LIFE</span>
          <h1><MessageCircle size={28} /> محاكاة الحياة</h1>
          <p>تدرّب على مواقف فرنسية عملية. استمع إلى الطرف الآخر، واختر ردك أو اكتبه، ثم لاحظ أثر كلماتك في الحوار.</p>
        </div>
        <span className="life-hero-icon">🌍</span>
      </header>

      <section className="life-overview-stats" aria-label="ملخص تقدم المحاكاة">
        <article><span>مواقف متاحة</span><strong>{SCENARIOS.length}</strong></article>
        <article><span>أنجزتها</span><strong>{completedScenarios} / {SCENARIOS.length}</strong></article>
        <article><span>إجمالي المحاولات</span><strong>{totalRuns}</strong></article>
        <article><span>مفردات قابلة للمراجعة</span><strong>{vocabularyCount}</strong></article>
      </section>

      {!activeScenario ? (
        <section className="life-scenario-area">
          <div className="life-section-heading"><div><span className="section-kicker">CHOOSE YOUR SITUATION</span><h2>أين تريد أن تستخدم الفرنسية اليوم؟</h2><p>كل موقف يتكون من ثلاثة تفاعلات قصيرة. يمكنك إعادة المحاولة لتحسين نتيجتك.</p></div></div>
          <div className="life-scenario-grid">
            {SCENARIOS.map(scenario => {
              const record = tracker.lifeSim?.[scenario.id];
              return (
                <article className="life-scenario-card" key={scenario.id}>
                  <div className="life-scenario-card-top"><span className="life-scenario-emoji">{scenario.emoji}</span><span className={'life-level level-' + scenario.level.toLowerCase()}>{scenario.level}</span></div>
                  <h3>{scenario.title}</h3>
                  <div className="life-scenario-fr" lang="fr" dir="ltr">{scenario.french}</div>
                  <p>{scenario.objective}</p>
                  <div className="life-scenario-meta"><span><Clock3 size={14} /> {scenario.duration}</span><span>{scenario.turns.length} حوارات</span></div>
                  {record?.completed ? <div className="life-scenario-record"><CheckCircle2 size={15} /> أُنجز {record.completed} مرة · أفضل نتيجة {record.bestScore}%</div> : <div className="life-scenario-record muted">لم تبدأ هذا الموقف بعد</div>}
                  <button type="button" className="life-start-button" onClick={() => start(scenario.id)}>ابدأ الموقف <ArrowRight size={16} /></button>
                </article>
              );
            })}
          </div>
        </section>
      ) : activeTurn ? (
        <section className="life-session">
          <div className="life-session-top">
            <button type="button" className="life-back-link" onClick={returnToScenarios}><ChevronLeft size={17} /> كل المواقف</button>
            <div className="life-session-title"><span>{activeScenario.emoji}</span><div><strong>{activeScenario.title}</strong><small lang="fr" dir="ltr">{activeScenario.french} · {activeScenario.level}</small></div></div>
            <div className="life-session-counter">التفاعل {turnIndex + 1} / {activeScenario.maxTurns}</div>
          </div>
          <div className="life-progress-track"><i style={{ width: (Math.min(100, ((turnIndex + (selected ? 1 : 0)) / activeScenario.maxTurns) * 100)) + '%' }} /></div>

          <div className="life-setting-strip"><span>المكان: {activeScenario.setting}</span><span>الهدف: {activeScenario.objective}</span><span className="life-route-label">{routeLabel}</span></div>

          <article className="life-dialogue-card">
            <div className="life-dialogue-heading"><span className="life-speaker-avatar">{activeTurn.speaker === 'N' ? '👩‍💼' : '👨‍💼'}</span><div><strong>{activeTurn.speakerName}</strong><small>الطرف الآخر في الحوار</small></div><button type="button" className="life-speak-button" onClick={() => speak(activeTurn.incomingFr, 0.84, activeTurn.speaker)}><Volume2 size={17} /> استمع</button></div>
            <p className="life-incoming-fr" lang="fr" dir="ltr">{activeTurn.incomingFr}</p>
            <p className="life-incoming-ar">{activeTurn.incomingAr}</p>
          </article>

          <section className="life-response-area">
            <div className="life-task-prompt"><span>دورك الآن</span><strong>{activeTurn.taskAr}</strong></div>
            {!selected ? (
              <>
                <div className="life-choice-grid">
                  {activeTurn.choices.map((choice, index) => (
                    <button type="button" className="life-choice" key={choice.id} onClick={() => choose(choice)}>
                      <span className="life-choice-index">{index + 1}</span><bdi lang="fr" dir="ltr">{choice.fr}</bdi>
                    </button>
                  ))}
                </div>
                <div className="life-free-response">
                  <label htmlFor="life-free-answer">أو اكتب ردك بنفسك بالفرنسية</label>
                  <div className="life-free-response-row"><input id="life-free-answer" type="text" lang="fr" dir="ltr" maxLength={600} value={typedAnswer} onChange={event => { stopVoiceCapture(); typedAnswerRef.current = event.target.value; setTypedAnswer(event.target.value); setTypedNotice(''); setAiReview(''); setAiError(''); setSpeechError(''); }} onKeyDown={event => { if (event.key === 'Enter') checkTypedAnswer(); }} placeholder="Écris ta réponse en français…" /><button type="button" onClick={checkTypedAnswer} disabled={!typedAnswer.trim() || listening}>مطابقة سريعة</button><button type="button" className={'life-voice-button' + (listening ? ' active' : '')} onClick={listening ? stopVoiceCapture : startVoiceCapture} aria-label={listening ? 'إيقاف تسجيل الرد' : 'تحدث بالفرنسية'} aria-pressed={listening} title={canUseMicrophone ? 'تحدث بالفرنسية' : 'الميكروفون غير مدعوم في هذا المتصفح'}><span>{listening ? <MicOff size={16} /> : <Mic size={16} />}</span>{listening ? 'إيقاف' : 'تحدث'}</button></div>
                  {speechError && <p className="life-ai-error" role="alert">{speechError}</p>}
                  {typedNotice && <p className="life-typed-notice" role="status">{typedNotice}</p>}
                  <div className="life-ai-review-actions">
                    <button type="button" className="life-ai-review-button" onClick={reviewWithAiTeacher} disabled={!typedAnswer.trim() || aiBusy || listening}>
                      {aiBusy ? <><span className="life-ai-spinner" /> يجري التحليل…</> : <><Sparkles size={15} /> حلّل ردي مع المدرّس الذكي</>}
                    </button>
                    <small>تحليل اختياري يستخدم رسالة واحدة من حصة المدرّس الذكي. يرسل ردك الحالي وسياق المهمة فقط.</small>
                  </div>
                  {aiError && <p className="life-ai-error" role="alert">{aiError}</p>}
                  {aiReview && <>
                    <article className="life-ai-review-result" aria-live="polite"><div><Sparkles size={16} /><strong>مراجعة المدرّس الذكي</strong></div><p>{aiReview}</p></article>
                    <div className="life-ai-grade-options">
                      <strong>كيف تقيّم ردك بعد قراءة التصحيح؟</strong>
                      <div>
                        <button type="button" className="self-great" onClick={() => adoptTypedReply('great')}>مناسب للموقف · 10</button>
                        <button type="button" className="self-okay" onClick={() => adoptTypedReply('okay')}>مفهوم مع تحسين · 7</button>
                        <button type="button" className="self-weak" onClick={() => adoptTypedReply('weak')}>يحتاج تصحيحاً · 0</button>
                      </div>
                      <small>هذا تقييم ذاتي للمتعلم، وليس درجة آلية يفرضها المدرّس الذكي.</small>
                    </div>
                  </>}
                  <small>المطابقة السريعة تقارن بالنماذج المحفوظة فقط. تحليل المدرّس الذكي يفحص المعنى والصياغة ويمكنه قبول رد صحيح مختلف.</small>
                </div>
              </>
            ) : (
              <div className={'life-result-panel quality-' + selected.quality}>
                <div className="life-result-title">
                  {selected.quality === 'great' ? <CheckCircle2 size={19} /> : selected.quality === 'okay' ? <CheckCircle2 size={19} /> : <XCircle size={19} />}
                  <strong>{qualityLabel(selected.quality)}</strong>
                  <span>{pointsFor(selected.quality)} / 10 نقاط</span>
                </div>
                <p className="life-selected-answer" lang="fr" dir="ltr">{selected.fr}</p>
                <button type="button" className="life-own-answer-audio" onClick={() => speak(selected.fr, 0.84, 'X')}><Volume2 size={14} /> استمع إلى ردك بالفرنسية</button>
                <p className="life-selected-meaning">{selected.ar}</p>
                {typedNotice && <p className="life-typed-notice" role="status">{typedNotice}</p>}
                <p className="life-feedback">{selected.feedback}</p>
                {selected.quality === 'weak' && (
                  <div className="life-model-answer"><span>الصياغة المقترحة</span><strong lang="fr" dir="ltr">{activeTurn.choices.find(choice => choice.quality === 'great')?.fr}</strong><small>{activeTurn.modelMeaning}</small></div>
                )}
                <div className="life-other-speaker-reply"><span>{activeTurn.speakerName} يرد:</span><p lang="fr" dir="ltr">{selected.replyFr}</p><small>{selected.replyAr}</small><button type="button" onClick={() => speak(selected.replyFr, 0.84, activeTurn.speaker)}><Volume2 size={15} /> استمع إلى الرد</button></div>
                <div className="life-result-actions">
                  {selected.quality === 'weak' && <button type="button" className="life-secondary" onClick={retry}><RotateCcw size={16} /> حاول مجدداً</button>}
                  <button type="button" className="life-primary" onClick={advance}>{selected.nextTurnId ? 'تابع المسار' : 'إنهاء الموقف'} <ArrowRight size={16} /></button>
                </div>
              </div>
            )}
          </section>
        </section>
      ) : null}
    </main>
  );
}
