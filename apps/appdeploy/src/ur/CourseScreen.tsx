import { BookOpen, CheckCircle2, Clock3, Play } from 'lucide-react';
import SubLevelStrip from './SubLevelStrip';
import { arCount, AXES, LESSONS } from './arNum';
import { subOf, subOrder } from './journey';

type Props = {
  t: Record<string, any>;
  query: string;
  setQuery: (value: string) => void;
  CEFR_TRACKS: any[];
  lessons: any[];
  progress: Record<string, any>;
  selectedTrack: string;
  setSelectedTrack: (value: string) => void;
  setExamMode: (value: boolean) => void;
  setExamSub: (value: string | null) => void;
  setLessonId: (value: string) => void;
  setAnswers: (value: Record<string, any>) => void;
  setChecked: (value: Record<string, any>) => void;
  setTab: (value: string) => void;
  setSection: (value: string) => void;
  journey: any[];
  openStep: (step: any) => void;
  startSubExam: (id: string) => void;
  filtered: any[];
  openLesson: (id: string) => void;
};

export default function CourseScreen({
  t, query, setQuery, CEFR_TRACKS, lessons, progress, selectedTrack,
  setSelectedTrack, setExamMode, setExamSub, setLessonId, setAnswers,
  setChecked, setTab, setSection, journey, openStep, startSubExam,
  filtered, openLesson,
}: Props) {
  const section = 'course';
  return (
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

  );
}
