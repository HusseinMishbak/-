import {
  Activity, ArrowLeft, BookOpen, Brain, Clock3, Mic, MessageCircle, RotateCcw, Sparkles, Target,
} from 'lucide-react';
import { LESSONS_PLUS } from './lessonData';
import { buildAdaptivePlan, type AdaptiveAction } from './adaptiveLearningEngine';
import { useTracker } from './tracker';
import './adaptive-learning.css';

const ACTION_ICONS: Record<AdaptiveAction['type'], typeof Brain> = {
  memory: Brain,
  review: RotateCcw,
  flashcards: Brain,
  lesson: BookOpen,
  life: MessageCircle,
  pronunciation: Mic,
  delf: Target,
  placement: Target,
  course: Activity,
};

export default function AdaptiveLearning({
  onGo,
  onLesson,
}: {
  onGo: (section: string) => void;
  onLesson: (fr: string) => void;
}) {
  const state = useTracker();
  const plan = buildAdaptivePlan(state);
  const weakLesson = plan.weakLessonId
    ? LESSONS_PLUS.find(lesson => lesson.id === plan.weakLessonId)
    : undefined;

  const start = (action: AdaptiveAction) => {
    switch (action.type) {
      case 'memory':
        onGo('memory');
        break;
      case 'review':
        onGo('review');
        break;
      case 'flashcards':
        onGo('flashcards');
        break;
      case 'lesson': {
        const lesson = LESSONS_PLUS.find(item => item.id === action.lessonId);
        if (lesson) onLesson(lesson.fr);
        else onGo('course');
        break;
      }
      case 'life':
        onGo('life-simulation');
        break;
      case 'pronunciation':
        onGo('pron-lab');
        break;
      case 'delf':
        onGo('delf-official');
        break;
      case 'placement':
        onGo('placement');
        break;
      default:
        onGo('course');
    }
  };

  return (
    <section className="adaptive-panel" dir="rtl" aria-labelledby="adaptive-title">
      <header className="adaptive-header">
        <div>
          <span className="adaptive-kicker"><Sparkles size={14} /> UR ADAPTIVE LEARNING</span>
          <h2 id="adaptive-title">مدرّب التعلّم التكيفي</h2>
          <p>خطة تدريب تتغير بحسب نتائجك والمراجعات المستحقة، لا بحسب التخمين.</p>
        </div>
        <span className="adaptive-evidence">{plan.evidenceLabel}</span>
      </header>

      <div className="adaptive-level-note">
        <span>مرحلة الدراسة الحالية</span>
        <strong>{plan.level}</strong>
        <small>
          {plan.levelSource === 'placement'
            ? 'مستوى مرتبط بنتيجة تحديد المستوى المحفوظة'
            : plan.levelSource === 'selected'
              ? 'المستوى الذي اخترته في مسارك'
              : 'لم يُسجّل مستوى بعد؛ نستخدم Pré-A1 كبداية مؤقتة'}
        </small>
      </div>

      <div className="adaptive-evidence-grid">
        <article className="adaptive-evidence-card">
          <span>نتائج الدروس</span>
          <strong>{plan.lessonAverage == null ? '—' : plan.lessonAverage + '%'}</strong>
          <small>{plan.lessonAttempts
            ? plan.lessonEvidenceLabel === 'best-scores'
              ? plan.lessonAttempts + ' درس له نتيجة محفوظة'
              : plan.lessonAttempts + ' محاولة مسجلة'
            : 'لا توجد نتائج محفوظة'}</small>
        </article>
        <article className="adaptive-evidence-card">
          <span>ذاكرة مستحقة</span>
          <strong>{plan.memoryDue}</strong>
          <small>بطاقات حان موعد مراجعتها</small>
        </article>
        <article className="adaptive-evidence-card">
          <span>محاكاة الحياة</span>
          <strong>{plan.lifeAverage == null ? '—' : plan.lifeAverage + '%'}</strong>
          <small>{plan.lifeScenarios ? plan.lifeScenarios + ' مواقف لها نتائج' : 'لم تُسجل محاولة بعد'}</small>
        </article>
        <article className="adaptive-evidence-card">
          <span>وقت الدراسة</span>
          <strong>{plan.weeklyMinutes}</strong>
          <small>دقيقة خلال آخر سبعة أيام</small>
        </article>
      </div>

      {(plan.reviewDue > 0 || plan.weakWords > 0 || plan.pronunciationAttempts > 0) && (
        <div className="adaptive-signal-row">
          {plan.reviewDue > 0 && <span><RotateCcw size={14} /> {plan.reviewDue} سؤال مراجعة مستحق</span>}
          {plan.weakWords > 0 && <span><Brain size={14} /> {plan.weakWords} مفردة ذات سجل أخطاء</span>}
          {plan.pronunciationAttempts > 0 && (
            <span><Mic size={14} /> النطق: {plan.pronunciationAverage}% من {plan.pronunciationAttempts} محاولة</span>
          )}
        </div>
      )}

      <div className="adaptive-plan-heading">
        <div>
          <span className="adaptive-kicker">TODAY’S ADAPTIVE PLAN</span>
          <h3>ماذا نقترح أن تفعل اليوم؟</h3>
        </div>
        <span><Clock3 size={15} /> نحو {plan.sessionMinutes} دقيقة</span>
      </div>

      <div className="adaptive-actions">
        {plan.recommendations.map((action, index) => {
          const Icon = ACTION_ICONS[action.type];
          const targetLesson = action.lessonId ? LESSONS_PLUS.find(item => item.id === action.lessonId) : undefined;
          const detail = targetLesson ? targetLesson.ar : action.reason;
          return (
            <article className="adaptive-action-card" key={action.id}>
              <div className="adaptive-action-top">
                <span className="adaptive-action-icon"><Icon size={18} /></span>
                <span className="adaptive-action-rank">الأولوية {index + 1} · {action.duration} دقائق</span>
              </div>
              <h4>{action.title}</h4>
              <p>{targetLesson ? action.reason.replace(action.lessonId || '', targetLesson.ar) : detail}</p>
              <button type="button" onClick={() => start(action)}>
                ابدأ هذه الخطوة <ArrowLeft size={15} />
              </button>
            </article>
          );
        })}
      </div>

      <footer className="adaptive-transparency">
        <strong>كيف بُنيت هذه الخطة؟</strong>
        <p>{plan.explanation}</p>
        {weakLesson && (
          <small>الدرس الذي يحتاج إلى تثبيت وفق النتائج المحفوظة: {weakLesson.ar}.</small>
        )}
      </footer>
    </section>
  );
}
