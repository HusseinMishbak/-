import { useState } from 'react';
import { LESSONS_PLUS, LESSON_ERRORS } from './lessonData';
import { LESSON_GUIDE } from './lessonGuide';
import { PRODUCTION_TASKS, type ProductionTask } from './productionTasks';
import { normalizeFr } from './speech';
import { recordLesson, useTracker } from './tracker';
import { Mixed, PronounceLine, QuickQuiz, SpeakButton } from './ui';

// يربط الدرس الحالي في المنصة بالشرح الموسّع عبر العنوان الفرنسي
export function findLessonPlus(fr: string) {
  const key = normalizeFr(fr || '');
  if (!key) return undefined;
  return LESSONS_PLUS.find(l => normalizeFr(l.fr) === key);
}

// أهداف الدرس «أستطيع أن…»؛ تُعرض في أعلى صفحة الدرس قبل المفردات
export function LessonGoals({ fr }: { fr: string }) {
  const lesson = findLessonPlus(fr);
  const guide = lesson ? LESSON_GUIDE[lesson.id] : undefined;
  if (!guide) return null;
  return (
    <section className="ur2 ur2-cando" dir="rtl" aria-label="أهداف الدرس">
      <b>🎯 بنهاية هذا الدرس أستطيع أن:</b>
      <ul>
        {guide.can.map(c => (
          <li key={c}>
            <Mixed text={c} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function LessonPlus({ fr, onEpisode, showGoals = true }: { fr: string; onEpisode?: () => void; showGoals?: boolean }) {
  const lesson = findLessonPlus(fr);
  const [open, setOpen] = useState(true);
  const st = useTracker();
  if (!lesson) return null;
  const errors = LESSON_ERRORS[lesson.id] || [];
  const guide = LESSON_GUIDE[lesson.id];
  return (
    <section className="ur2 ur2-lesson" dir="rtl">
      <button type="button" className="ur2-lesson-head" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span>📘 الدرس خطوة بخطوة: الأهداف، المفردات، القاعدة، التدريب</span>
        <span>
          {st.lessons[lesson.id] ? '✓ ' + st.lessons[lesson.id].score + '% · ' : ''}
          {open ? '▲' : '▼'}
        </span>
      </button>
      {open && (
        <div className="ur2-lesson-body">
          {showGoals && guide && (
            <div className="ur2-cando">
              <b>🎯 بنهاية هذا الدرس أستطيع أن:</b>
              <ul>
                {guide.can.map(c => (
                  <li key={c}>
                    <Mixed text={c} />
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="ur2-intro">
            <Mixed text={lesson.intro} />
          </p>

          {guide?.steps && (
            <div className="ur2-steps">
              <h3>🪜 الشرح خطوة بخطوة</h3>
              <ol>
                {guide.steps.map((s, i) => (
                  <li key={i}>
                    <b>
                      <Mixed text={s.t} />
                    </b>
                    <p>
                      <Mixed text={s.d} />
                    </p>
                    <div className="ur2-voc">
                      <SpeakButton text={s.ex[0]} />
                      <div>
                        <b dir="ltr" lang="fr">
                          {s.ex[0]}
                        </b>
                        <small>{s.ex[1]}</small>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
              {guide.pitfall && (
                <p className="ur2-pitfall">
                  ⚠️ <b>انتبه:</b> <Mixed text={guide.pitfall} />
                </p>
              )}
            </div>
          )}

          <h3>🗂️ المفردات مع النطق</h3>
          <div className="ur2-vgrid">
            {lesson.voc.map(([f, a]) => (
              <div className="ur2-voc" key={f}>
                <SpeakButton text={f} />
                <div>
                  <b dir="ltr" lang="fr">
                    {f}
                  </b>
                  <small>{a}</small>
                </div>
              </div>
            ))}
          </div>

          <div className="ur2-gram">
            <h3>
              📐 القاعدة: <Mixed text={lesson.g.t} />
            </h3>
            <ul>
              {lesson.g.p.map((p, i) => (
                <li key={i}>
                  <Mixed text={p} />
                </li>
              ))}
            </ul>
          </div>

          <h3>💬 أمثلة</h3>
          <div className="ur2-list">
            {lesson.ex.map(([f, a]) => (
              <div className="ur2-voc" key={f}>
                <SpeakButton text={f} />
                <div>
                  <b dir="ltr" lang="fr">
                    {f}
                  </b>
                  <small>{a}</small>
                </div>
              </div>
            ))}
          </div>

          {errors.length > 0 && (
            <>
              <h3>⚠️ أخطاء شائعة</h3>
              <div className="ur2-errors">
                {errors.map(([wrong, right, why], i) => (
                  <div className="ur2-err" key={i}>
                    <div className="bad">
                      ✗ <Mixed text={wrong} />
                    </div>
                    <div className="ok">
                      ✓ <Mixed text={right} />
                    </div>
                    <small>
                      <Mixed text={why} />
                    </small>
                  </div>
                ))}
              </div>
            </>
          )}

          <h3>🎙️ تدريب النطق</h3>
          <p className="ur2-muted small">استمع (🔊 أو 🐢 للبطء)، ثم اضغط الميكروفون وانطق الجملة: نلوّن الكلمات الصحيحة بالأخضر.</p>
          {lesson.sp.map(s => (
            <PronounceLine key={s} text={s} />
          ))}

          {lesson.id === 'a1-04' && onEpisode && (
            <div className="ur2-note">
              <b>🎧 حلقة مرتبطة بالدرس: الألوان وتوافق الصفات في الجنس والعدد.</b>
              <p>
                <button type="button" className="ur2-btn" onClick={onEpisode}>
                  استمع إلى الحلقة 18 · <bdi lang="fr" dir="ltr">Les couleurs</bdi>
                </button>
              </p>
            </div>
          )}

          {(PRODUCTION_TASKS[lesson.id] || []).length > 0 && (
            <>
              <h3>📝 مهام إنتاج</h3>
              <p className="ur2-muted small">اكتب إجابتك أولاً، ثم قارنها بالنموذج. توجد صياغات صحيحة أخرى.</p>
              {PRODUCTION_TASKS[lesson.id].map((t, i) => (
                <ProductionItem key={lesson.id + i} task={t} />
              ))}
            </>
          )}

          <h3>✍️ تمارين إضافية</h3>
          <QuickQuiz
            key={lesson.id}
            items={lesson.q.map(([q, o, a, ex]) => ({ q, o, a, ex }))}
            onFinish={(s, total) => recordLesson(lesson.id, Math.round((100 * s) / total), lesson.voc.map(v => v[0]))}
          />
        </div>
      )}
    </section>
  );
}

function ProductionItem({ task }: { task: ProductionTask }) {
  const [text, setText] = useState('');
  const [shown, setShown] = useState(false);
  return (
    <div className="ur2-card" style={{ marginBottom: 12 }}>
      <b>{task.kind === 'résumé' ? 'تلخيص' : 'إعادة صياغة'}:</b> {task.prompt}
      <p dir="ltr" lang="fr" style={{ textAlign: 'left' }}>{task.source}</p>
      <textarea className="ur2-input" dir="ltr" lang="fr" rows={3} style={{ width: '100%' }} value={text} onChange={e => setText(e.target.value)} placeholder="Écrivez votre réponse…" />
      <button type="button" className="ur2-btn ghost sm" onClick={() => setShown(v => !v)} disabled={!text.trim() && !shown}>
        {shown ? 'إخفاء النموذج' : 'قارن بالنموذج'}
      </button>
      {shown && (
        <p dir="ltr" lang="fr" className="ur2-okbox" style={{ textAlign: 'left' }}>
          ✅ {task.model}
        </p>
      )}
    </div>
  );
}
