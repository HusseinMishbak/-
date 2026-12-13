import {
  CheckCircle2,
  ChevronLeft,
  CircleHelp,
  Clock3,
  Headphones,
  Languages,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import LessonPlus, { LessonGoals } from './LessonPlus';
import { Mixed } from './ui';

type Props = Record<string, any>;

export default function LessonScreen(props: Props) {
  const { lesson, progress, tab, setTab, t, SHOW_TEXTBOOK_AUDIO, enUnit, originalTracks, audioLoadState, setNotice, quizQuestions, answers, setAnswers, checked, setChecked, checkOne, checkAll, correctCount, markDone, alphabetFilter, setAlphabetFilter, expandedLetter, setExpandedLetter, selectedFrenchVoice, availableVoices, writing, setWriting, learningSyncStatus, recording, recordedAudio, recordingMessage, startRecording, stopRecording, sentenceParts, setSentenceParts, sentenceFeedback, setSentenceFeedback, checkSentence, writingTask, podcasts, podcastForLesson, playingPodcast, setPlayingPodcast, selectedArabicVoice, setSection, examMode, examSub, selectedTrack, PODCAST, PRE_A1_DETAILS, GENDER_NOUNS, GENDER_PROFESSIONS, GENDER_PLURAL_GROUPS, GENDER_ADJECTIVE_EXAMPLES, lessons } = props;

  return (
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
  );
}
