import { lazy, Suspense } from 'react';
import { BookOpen, CheckCircle2, ChevronLeft, Clock3, Headphones, ShieldCheck, Sparkles } from 'lucide-react';
import HomeHeroV2 from './HomeHeroV2';
import { WeekBars } from './WeekBars';
import { themeIsV2 } from './themeSwitch';

const HomeExtras = lazy(() => import('./HomeExtras'));

type Props = {
  journey: any[];
  curStep: any;
  trk: any;
  t: Record<string, any>;
  accountName: string;
  doneCount: number;
  lessons: any[];
  progress: Record<string, any>;
  weekMinutes: () => number;
  openStep: (step: any) => void;
  openLesson: (id: string) => void;
  setSection: (section: string) => void;
  onLesson: (fr: string) => void;
};

export default function HomeScreen({
  journey, curStep, trk, t, accountName, doneCount, lessons, progress,
  weekMinutes, openStep, openLesson, setSection, onLesson,
}: Props) {
  const section = 'home';
  return (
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
            <Suspense fallback={null}><HomeExtras onGo={setSection} onLesson={onLesson} /></Suspense>
          </div>
        )}

  );
}
