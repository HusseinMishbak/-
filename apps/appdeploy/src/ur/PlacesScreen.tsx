type PlaceQuizItem = (typeof import('../placePrepositions').PLACE_QUIZ)[number];
type StateSetter<T> = (value: T | ((previous: T) => T)) => void;

type Props = {
  PLACE_PREPOSITIONS: typeof import('../placePrepositions').PLACE_PREPOSITIONS;
  PLACE_CONTRACTED_ARTICLES: typeof import('../placePrepositions').PLACE_CONTRACTED_ARTICLES;
  PLACE_USAGE_NOTES: typeof import('../placePrepositions').PLACE_USAGE_NOTES;
  PLACE_TEXTBOOK_EXERCISE: typeof import('../placePrepositions').PLACE_TEXTBOOK_EXERCISE;
  PLACE_QUIZ: PlaceQuizItem[];
  placeQuizIndex: number;
  setPlaceQuizIndex: StateSetter<number>;
  placeChoice: number | null;
  setPlaceChoice: StateSetter<number | null>;
  placeChecked: boolean;
  setPlaceChecked: StateSetter<boolean>;
  placeScore: number;
  setPlaceScore: StateSetter<number>;
  placeDone: boolean;
  setPlaceDone: StateSetter<boolean>;
  availableVoices: SpeechSynthesisVoice[];
  selectedFrenchVoice: string;
  setNotice: (value: string) => void;
};

export default function PlacesScreen(props: Props) {
  const {
    PLACE_PREPOSITIONS, PLACE_CONTRACTED_ARTICLES, PLACE_USAGE_NOTES,
    PLACE_TEXTBOOK_EXERCISE, PLACE_QUIZ, placeQuizIndex, setPlaceQuizIndex,
    placeChoice, setPlaceChoice, placeChecked, setPlaceChecked, placeScore,
    setPlaceScore, placeDone, setPlaceDone, availableVoices, selectedFrenchVoice, setNotice,
  } = props;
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
}
