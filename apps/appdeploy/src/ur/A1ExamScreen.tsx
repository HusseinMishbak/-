import { Clock3, Headphones, Mic } from 'lucide-react';

type ExamModel = {
  id: string;
  title: string;
  focus: string;
  duration: string;
  instructions: string;
  questions: Array<{ q: string; answer: number; domain: string; passage?: string; audio?: string; options: string[]; explain: string }>;
  writing: { title: string; prompt: string; example: string; checklist: string[] };
  speaking: { title: string; prompt: string; example: string; checklist: string[] };
};

type Props = {
  A1_EXAM_MODELS: ExamModel[];
  a11ModelIndex: number;
  setA11ModelIndex: (value: number) => void;
  a11Started: boolean;
  setA11Started: (value: boolean) => void;
  a11Answers: Record<number, number>;
  setA11Answers: (value: Record<number, number> | ((previous: Record<number, number>) => Record<number, number>)) => void;
  a11Submitted: boolean;
  setA11Submitted: (value: boolean) => void;
  a11Scores: Record<number, number>;
  setA11Scores: (value: Record<number, number> | ((previous: Record<number, number>) => Record<number, number>)) => void;
  a11QuestionSet: ExamModel['questions'];
  setA11QuestionSet: (value: ExamModel['questions']) => void;
  a11Production: { writing: string; speaking: string };
  setA11Production: (value: { writing: string; speaking: string } | ((previous: { writing: string; speaking: string }) => { writing: string; speaking: string })) => void;
  a11TimeLeft: number;
  setA11TimeLeft: (value: number) => void;
  progress: Record<string, number>;
  setProgress: (value: Record<string, number> | ((previous: Record<string, number>) => Record<string, number>)) => void;
  availableVoices: SpeechSynthesisVoice[];
  selectedFrenchVoice: string;
  setNotice: (value: string) => void;
  recording: boolean;
  recordedAudio: string;
  recordingMessage: string;
  startRecording: () => void | Promise<void>;
  stopRecording: () => void;
};

export default function A1ExamScreen(props: Props) {
  const {
    A1_EXAM_MODELS, a11ModelIndex, setA11ModelIndex, a11Started, setA11Started,
    a11Answers, setA11Answers, a11Submitted, setA11Submitted, a11Scores,
    setA11Scores, a11QuestionSet, setA11QuestionSet, a11Production,
    setA11Production, a11TimeLeft, setA11TimeLeft, progress, setProgress,
    availableVoices, selectedFrenchVoice, setNotice, recording, recordedAudio,
    recordingMessage, startRecording, stopRecording,
  } = props;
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
}
