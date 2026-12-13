import { Languages } from 'lucide-react';

type QuestionPhrase = (typeof import('../questionPhrases').QUESTION_PHRASES)[number];
type QuestionQuizItem = (typeof import('../questionPhrases').QUESTION_QUIZ)[number];
type StateSetter<T> = (value: T | ((previous: T) => T)) => void;

type Props = {
  QUESTION_CATEGORIES: string[];
  QUESTION_PHRASES: QuestionPhrase[];
  QUESTION_QUIZ: QuestionQuizItem[];
  questionCategory: string;
  setQuestionCategory: StateSetter<string>;
  questionSearch: string;
  setQuestionSearch: StateSetter<string>;
  questionQuizIndex: number;
  setQuestionQuizIndex: StateSetter<number>;
  questionQuizChoice: number | null;
  setQuestionQuizChoice: StateSetter<number | null>;
  questionQuizChecked: boolean;
  setQuestionQuizChecked: StateSetter<boolean>;
  questionQuizScore: number;
  setQuestionQuizScore: StateSetter<number>;
  questionQuizDone: boolean;
  setQuestionQuizDone: StateSetter<boolean>;
  availableVoices: SpeechSynthesisVoice[];
  selectedFrenchVoice: string;
  setNotice: (value: string) => void;
};

export default function QuestionsScreen(props: Props) {
  const {
    QUESTION_CATEGORIES, QUESTION_PHRASES, QUESTION_QUIZ,
    questionCategory, setQuestionCategory, questionSearch, setQuestionSearch,
    questionQuizIndex, setQuestionQuizIndex, questionQuizChoice, setQuestionQuizChoice,
    questionQuizChecked, setQuestionQuizChecked, questionQuizScore, setQuestionQuizScore,
    questionQuizDone, setQuestionQuizDone, availableVoices, selectedFrenchVoice, setNotice,
  } = props;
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
}
