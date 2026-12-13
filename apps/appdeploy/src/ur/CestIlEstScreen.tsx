type CestQuizItem = (typeof import('../cestIlEstLesson').CEST_IL_EST_QUIZ)[number];
type StateSetter<T> = (value: T | ((previous: T) => T)) => void;

type Props = {
  CEST_IL_EST_RULES: typeof import('../cestIlEstLesson').CEST_IL_EST_RULES;
  CEST_IL_EST_COMPARISONS: typeof import('../cestIlEstLesson').CEST_IL_EST_COMPARISONS;
  CEST_IL_EST_TONIC_PRONOUNS: typeof import('../cestIlEstLesson').CEST_IL_EST_TONIC_PRONOUNS;
  CEST_IL_EST_QUIZ: CestQuizItem[];
  cestQuizIndex: number;
  setCestQuizIndex: StateSetter<number>;
  cestChoice: number | null;
  setCestChoice: StateSetter<number | null>;
  cestChecked: boolean;
  setCestChecked: StateSetter<boolean>;
  cestScore: number;
  setCestScore: StateSetter<number>;
  cestDone: boolean;
  setCestDone: StateSetter<boolean>;
  availableVoices: SpeechSynthesisVoice[];
  selectedFrenchVoice: string;
  setNotice: (value: string) => void;
};

export default function CestIlEstScreen(props: Props) {
  const {
    CEST_IL_EST_RULES, CEST_IL_EST_COMPARISONS, CEST_IL_EST_TONIC_PRONOUNS, CEST_IL_EST_QUIZ,
    cestQuizIndex, setCestQuizIndex, cestChoice, setCestChoice, cestChecked, setCestChecked,
    cestScore, setCestScore, cestDone, setCestDone, availableVoices, selectedFrenchVoice, setNotice,
  } = props;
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
}
