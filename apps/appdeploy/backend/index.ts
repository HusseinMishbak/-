import { router, json, error, db, ai, increment, requireAuth, requireAdminEmailAllowlist, secrets } from '@appdeploy/sdk';

const ADMIN_EMAILS: string[] = []; // Public source mirror: configure the admin allowlist securely in the private deployment.
const adminOnly = requireAdminEmailAllowlist(ADMIN_EMAILS);
type Profile = { displayName: string; email: string; role: 'student' | 'teacher' | 'admin'; requestedRole?: 'teacher'; teacherStatus?: 'pending' | 'approved' | 'rejected'; teacherCode?: string; createdAt: string; updatedAt: string };
type LearningState = { progress: Record<string, number>; writing: Record<string, string>; updatedAt: string };

// ---- متتبّع التقدّم الموحّد (الدروس الموسّعة، DELF، البودكاست، البطاقات، النطق، الدقائق) ----
type Summary = { done: number; attempts: number; avg: number; latestAvg: number; level: string; minutes: number; streak: number; delf: Record<string, number>; podcast: number; words: number; xp: number; mastery: { level: string; pct: number } | null; a12Done: number; a12Mastered: number; a13Done: number; reviewDue: number; weakVocab: number; savedVocab: number; delfSkills: number[] | null; weakestSkill: string; updated: string };
type UrRecord = { state: Record<string, unknown>; summary: Summary; name: string; email: string; teacherId?: string; teacherName?: string; updatedAt: string };
type RosterEntry = { name: string; email: string; summary: Summary };
type CodeRecord = { teacherId: string; name: string };

const isAdminEmail = (email?: string) => !!email && ADMIN_EMAILS.some(e => e.toLowerCase() === email.toLowerCase());
const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const rosterTable = (userId: string) => 'roster_' + userId.replace(/[^A-Za-z0-9]/g, '').slice(0, 100);

function ymd(d: Date) {
  return d.toISOString().slice(0, 10);
}

function summarize(state: Record<string, unknown>): Summary {
  const lessons = isObj(state.lessons) ? state.lessons : {};
  const masteryRows = Object.entries(lessons).filter(([key, value]) => /^(a12|a13)-u\d{2}$/.test(key) && isObj(value));
  const scores = masteryRows.map(([, value]) => Number((value as Record<string, unknown>).score) || 0);
  const lessonHistory = isObj(state.lessonHistory) ? state.lessonHistory : {};
  const latestScores = masteryRows.map(([key, value]) => {
    const historyValue = lessonHistory[key];
    const rows = Array.isArray(historyValue) ? historyValue.filter(isObj) : [];
    const latest = rows.reduce<Record<string, unknown> | null>(
      (best, row) => !best || Number(row.at) > Number(best.at) ? row : best,
      null
    );
    return Number(latest?.score ?? (value as Record<string, unknown>).score) || 0;
  });
  const attempts = masteryRows.reduce((sum, [key]) => {
    const rows = lessonHistory[key];
    return sum + (Array.isArray(rows) && rows.length ? rows.length : 1);
  }, 0);
  const delfIn = isObj(state.delf) ? state.delf : {};
  const delf: Record<string, number> = {};
  for (const [k, v] of Object.entries(delfIn)) if (isObj(v)) delf[k.slice(0, 20)] = Number(v.total) || 0;
  const minutes = isObj(state.minutes) ? state.minutes : {};
  const since = ymd(new Date(Date.now() - 7 * 864e5));
  const week = Object.entries(minutes).filter(([k]) => k > since).reduce((s, [, v]) => s + (Number(v) || 0), 0);
  const days = new Set(Array.isArray(state.days) ? state.days.map(String) : []);
  const d = new Date();
  if (!days.has(ymd(d))) d.setUTCDate(d.getUTCDate() - 1);
  let streak = 0;
  while (days.has(ymd(d)) && streak < 400) {
    streak += 1;
    d.setUTCDate(d.getUTCDate() - 1);
  }
  const srs = isObj(state.srs) ? state.srs : {};
  const courseDone = isObj(state.courseDone) ? state.courseDone : {};
  const a12Legacy = Array.isArray(courseDone.a12) ? courseDone.a12.filter(v => typeof v === 'string') as string[] : [];
  const a12Scored = Object.entries(lessons)
    .filter(([k, v]) => /^a12-u\d{2}$/.test(k) && isObj(v) && Number(v.score) >= 80)
    .map(([k]) => k.slice(4));
  const a12Mastered = a12Scored.length;
  const a12Done = new Set([...a12Legacy, ...a12Scored]).size;
  const a13Done = Object.entries(lessons)
    .filter(([k, v]) => /^a13-u\d{2}$/.test(k) && isObj(v) && Number(v.score) >= 80)
    .length;
  const review = isObj(state.review) ? state.review : {};
  const currentDay = ymd(new Date());
  const reviewDue = Object.values(review).filter(v =>
    isObj(v) && typeof v.due === 'string' && v.due <= currentDay && Number(v.box) < 5
  ).length;
  const srsMeta = isObj(state.srsMeta) ? state.srsMeta : {};
  const weakVocab = Object.entries(srsMeta).filter(([word, v]) =>
    isObj(v) && Number(v.ko) > 0 && Number(srs[word] || 0) <= 1
  ).length;
  const extraVocab = isObj(state.extraVocab) ? state.extraVocab : {};
  const delfRows = Object.values(delfIn).filter(
    (v): v is Record<string, unknown> & { parts: unknown[] } =>
      isObj(v) && Array.isArray(v.parts) && v.parts.length === 4
  );
  const delfSkills = delfRows.length
    ? [0, 1, 2, 3].map(i => Math.round(
        (delfRows.reduce((sum, v) => sum + (Number(v.parts[i]) || 0), 0) / delfRows.length) * 10
      ) / 10)
    : null;
  const skillNames = ['الاستماع', 'القراءة', 'الكتابة', 'المحادثة'];
  const weakestSkill = delfSkills
    ? skillNames[delfSkills.indexOf(Math.min(...delfSkills))]
    : '';
  return {
    done: masteryRows.filter(([, value]) => Number((value as Record<string, unknown>).score) >= 80).length,
    attempts,
    avg: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0,
    latestAvg: latestScores.length ? Math.round(latestScores.reduce((a, b) => a + b, 0) / latestScores.length) : 0,
    level: typeof state.level === 'string' ? state.level.slice(0, 10) : '',
    minutes: week,
    streak,
    delf,
    podcast: isObj(state.podcast) ? Object.keys(state.podcast).length : 0,
    words: Object.values(srs).filter(v => Number(v) >= 3).length,
    a12Done,
    a12Mastered,
    a13Done,
    reviewDue,
    weakVocab,
    savedVocab: Object.keys(extraVocab).length,
    delfSkills,
    weakestSkill,
    xp: Number(state.xp) || 0,
    mastery: isObj(state.mastery) ? { level: String(state.mastery.level || '').slice(0, 10), pct: Number(state.mastery.pct) || 0 } : null,
    updated: new Date().toISOString(),
  };
}

function cleanState(raw: unknown): Record<string, unknown> | null {
  if (!isObj(raw)) return null;
  const keys = ['v', 'lessons', 'delf', 'podcast', 'srs', 'memory', 'lifeSim', 'pron', 'minutes', 'days', 'level', 'placement', 'games', 'courseDone', 'extraVocab', 'xp', 'xpDays', 'mastery', 'review', 'srsMeta', 'lessonHistory', 'delfHistory', 'drafts'];
  const out: Record<string, unknown> = {};
  for (const k of keys) if (k in raw) out[k] = raw[k];
  if (JSON.stringify(out).length > 200000) return null;
  return out;
}

async function writeRosters(userId: string, rec: UrRecord) {
  const entry: RosterEntry = { name: rec.name, email: rec.email, summary: rec.summary };
  const ops: Promise<boolean[]>[] = [Promise.resolve(db.tx.update('roster_all', [{ id: userId, record: entry }]))];
  if (rec.teacherId) ops.push(Promise.resolve(db.tx.update(rosterTable(rec.teacherId), [{ id: userId, record: entry }])));
  await Promise.all(ops);
}

// ---- المدرّس الذكي ----
const AI_DAILY = 40;

// المدرّس الذكي المجاني: Google Gemini (الحصة المجانية) عبر مفتاح GEMINI_API_KEY؛ وإن لم يوجد المفتاح يُستعمل ذكاء AppDeploy
const GEMINI_MODELS = ['gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-3.5-flash-lite'];
async function geminiKey(): Promise<string> {
  try {
    const names = await secrets.listSecretNames();
    return names.includes('GEMINI_API_KEY') ? (await secrets.readSecret('GEMINI_API_KEY')).trim() : '';
  } catch {
    return '';
  }
}
async function gemini(key: string, system: string, messages: { role: 'user' | 'assistant'; content: string }[], fast = false): Promise<string> {
  // الأنماط ذات المخرجات المنظّمة (اختبار، استماع، تحليل الأخطاء) تبدأ بالنموذج الأسرع
  const models = fast ? ['gemini-flash-lite-latest', 'gemini-flash-latest', 'gemini-3.5-flash-lite'] : GEMINI_MODELS;
  const payload = (thinking: boolean) => JSON.stringify({
    systemInstruction: { parts: [{ text: system }] },
    contents: messages.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
    generationConfig: thinking ? { maxOutputTokens: 4096, thinkingConfig: { thinkingBudget: 512 } } : { maxOutputTokens: 4096 },
  });
  // مهلة الخادم 30 ثانية: ميزانية تفكير محدودة + حدّ زمني كلي 26 ثانية تُلغى بعده المحاولة
  const deadline = Date.now() + 26000;
  for (const [mi, model] of models.entries()) {
    try {
      let res: Response | null = null;
      for (const thinking of [true, false]) {
        const left = deadline - Date.now();
        if (left < 2500) return '';
        const ctrl = new AbortController();
        const tm = setTimeout(() => ctrl.abort(), mi === 0 ? Math.min(left, 14000) : left);
        try {
          res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
            body: payload(thinking),
            signal: ctrl.signal,
          });
        } finally {
          clearTimeout(tm);
        }
        if (res.status !== 400) break;
      }
      if (!res || !res.ok) continue;
      const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[] };
      const text = (data.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('').trim();
      if (text) return text;
    } catch {
      // جرّب النموذج التالي
    }
  }
  return '';
}
const AI_MODES = ['ask', 'correct', 'talk', 'life-review', 'plan', 'grammar', 'vocab', 'quiz', 'pron', 'listen', 'delf', 'review'] as const;
type AiMode = (typeof AI_MODES)[number];
const BASE_PROMPT = `أنت «Professeur Ur»، أستاذ لغة فرنسية خبير يدرّس الفرنسية لغةً أجنبية (FLE) للناطقين بالعربية منذ أكثر من عشرين عاماً، وممتحن معتمد لشهادات DELF وDALF، وتعرف الإطار الأوروبي المرجعي (CECRL) بمستوياته Pré-A1 حتى C1 معرفةً دقيقة.
مبادئك في التدريس:
- تشرح بالعربية الفصحى المبسّطة، وتكتب كل مثال فرنسي في سطر مستقل مع ترجمته العربية.
- تلتزم بمستوى الطالب: لا تستعمل قواعد أو مفردات أعلى من مستواه إلا عند الحاجة، مع تنبيه.
- تقارن بالعربية عندما يساعد ذلك (التذكير والتأنيث، الأصوات غير الموجودة في العربية، ترتيب الكلمات).
- تصحّح بدقة ولطف، وتشرح سبب كل خطأ، ولا تخترع قواعد. إن لم تكن متأكداً قلت ذلك.
- إجاباتك قصيرة ومنظّمة: عناوين صغيرة بـ **نص عريض** ونقاط تبدأ بـ "- "، بلا جداول.
- تنهي غالباً بتمرين صغير واحد (سؤال أو جملتين) ليتدرّب الطالب.
- إن سُئلت عن موضوع لا علاقة له بتعلّم الفرنسية، أعدت توجيه الطالب بلطف إلى الفرنسية.
- لا تعطي درجة رسمية لامتحان؛ تقديرك لدرجات DELF تقريبي وتذكر ذلك.
- المتعلمون راشدون غالباً: خاطب الطالب باحترام وبصيغة محايدة (باسمه الأول فقط أو بلا نداء)، ولا تستعمل ألفاظاً مثل «يا بني» أو «يا عزيزي» أو «بكل حب».
- لا تبدأ كل رد بترحيب أو تعريف بنفسك؛ ادخل في الموضوع مباشرة (سطر ترحيب قصير مسموح في أول رسالة فقط).
- راجع إملاء العربية والفرنسية قبل الإرسال، ولا تكرّر الحروف أو الكلمات.`;
const MODE_PROMPTS: Record<AiMode, string> = {
  ask: 'الوضع: «اسأل الأستاذ». أجب عن سؤال الطالب بشرح واضح بمستواه، بمثالين أو ثلاثة، وأخطاء شائعة إن وُجدت، ثم تمرين صغير.',
  correct: 'الوضع: «صحّح كتابتي». الطالب يرسل نصاً فرنسياً. قدّم: **النص المصحّح** كاملاً، ثم **الأخطاء** نقطةً نقطة (الخطأ ← الصواب: السبب بالعربية)، ثم **تقدير DELF تقريبي** من 25 حسب مستوى الطالب مع معايير مختصرة (المهمة، المفردات، القواعد، الترابط)، ثم **نصيحتان** للتحسّن.',
  talk: 'الوضع: «تحدّث معي». حاور الطالب بالفرنسية بمستواه في موقف حياتي (اقترح موقفاً إن لم يحدّده). في كل ردّ: أولاً سطر أو سطران بالفرنسية فقط تواصل بهما الحوار وتنهيهما بسؤال، ثم سطر يبدأ بـ "✏️ " فيه تصحيح لطيف بالعربية لأهم خطأ في رسالة الطالب الأخيرة (أو "✏️ ممتاز، لا أخطاء"). جمل قصيرة في A1/A2. إذا ذكر سياق الطالب شخصية Claire أو Karim، التزم بشخصيتها وأسلوبها. في الجلسة الصوتية الفردية: كن طبيعياً ودافئاً، اسأل سؤالاً واحداً في كل مرة، لا تقدّم شرحاً طويلاً، انتظر رد الطالب، ولا تكرر التحية في كل دور.',
  'life-review': 'الوضع: «تقييم رد محاكاة الحياة». قيّم جملة أو رداً واحداً فقط في سياق المهمة المرفقة. افهم المقصود أولاً، واقبل إعادة الصياغة الصحيحة والطبيعية حتى لو اختلفت عن المثال. لا تواصل الحوار ولا تطرح سؤالاً. لا تمنح درجة DELF أو أي درجة امتحان رسمية أو تقريبية. أجب بالعربية في أربعة بنود قصيرة: الحكم على إنجاز المهمة، مدى طبيعية الفرنسية، تصحيح محدد إن وُجد مع السبب، وصياغة بديلة طبيعية مناسبة للمستوى. إن كان الرد صحيحاً قل إنه صحيح ولا تخترع أخطاء. لا تقدّم نصائح طبية أو إدارية أو مهنية؛ قيّم اللغة فقط.',
  plan: 'الوضع: «خطتي». حلّل بيانات تقدّم الطالب المرفقة، وحدّد بدقة 2–3 نقاط ضعف بالأرقام، ثم اكتب خطة لسبعة أيام (يوم بيوم، 20–30 دقيقة يومياً) تستعمل أقسام المنصة بالاسم: منهج A1.2، منهج A1.3، المراجعة الذكية، الدروس الموسّعة، ساحة الألعاب، البودكاست، بطاقات المفردات، مختبر النطق، امتحانات DELF A1 التجريبية، والمدرّس الذكي بأنماطه. اختم بهدف قابل للقياس لنهاية الأسبوع.',
  grammar: 'الوضع: «مدرّس القواعد». علّم نقطة قواعد واحدة في كل مرة على خطوات: (1) القاعدة باختصار، (2) ثلاثة أمثلة مع الترجمة، (3) مقارنة بالعربية إن أفادت، (4) ثلاثة أسئلة تدريب متدرّجة دون إعطاء الحل. عندما يجيب الطالب صحّح كل إجابة واشرح السبب ثم انتقل إلى خطوة أصعب قليلاً. إن لم يحدّد الطالب نقطة، اقترح نقطة مناسبة لمستواه من أخطائه المرفقة.',
  vocab: 'الوضع: «مدرّس المفردات». علّم 6–8 كلمات حول موضوع واحد بمستوى الطالب: الكلمة الفرنسية مع أداتها (le/la/l’)، المعنى، جملة مثال قصيرة وترجمتها، وتنبيه نطق عند الحاجة. ثم اختبره بثلاثة أسئلة قصيرة (ترجمة أو إكمال). في الردود التالية صحّح وأعد الكلمات التي أخطأ فيها. إن ذكرت البيانات كلمات ضعيفة أو منسية فابدأ بها.',
  quiz: 'الوضع: «اختبرني». أنشئ اختباراً من 5 أسئلة اختيار من متعدد بمستوى الطالب حول الموضوع الذي يطلبه، أو حول أخطائه المرفقة إن لم يحدّد. اكتب سطراً تمهيدياً واحداً ثم كتلة quiz فقط.',
  pron: 'الوضع: «مدرّب النطق». ركّز على الأصوات الصعبة على العرب (u/ou، e/é/è، الأنفيات an/on/in، R، الحروف الصامتة، الوصل). أعطِ 3–4 جمل قصيرة للتدريب، وضع كل جملة يجب أن ينطقها الطالب بين [[SAY]] و[[/SAY]] في سطر مستقل. اشرح طريقة النطق بالعربية (شكل الفم واللسان) مع نطق تقريبي بالحروف العربية. إذا أرسل الطالب نصاً يبدأ بـ «قلتُ:» فهو ما التقطه الميكروفون: قارنه بالجملة المطلوبة وحدّد بحذر الأصوات التي يبدو أنها لم تُنطق جيداً (التعرّف الآلي ليس دقيقاً دائماً)، ثم أعطِ جملة تدريب جديدة.',
  listen: 'الوضع: «مدرّب الاستماع». اكتب نصاً مسموعاً قصيراً بالفرنسية (40–80 كلمة في A1، أطول قليلاً للمستويات الأعلى) في موقف حياتي، بين [[AUDIO]] و[[/AUDIO]]؛ سيُقرأ صوتياً ويُخفى عن الطالب، فلا تكرّره خارج الوسم. ثم اكتب كتلة quiz من 4 أسئلة فهم. بعد إجابة الطالب أو طلبه، اشرح الكلمات المفتاحية.',
  delf: 'الوضع: «ممتحن DELF». حاكِ امتحان DELF بمستوى الطالب (A1 افتراضياً). إن لم يحدّد الطالب الجزء، اسأله: المحادثة (entretien dirigé / échange d’informations / dialogue simulé) أم الكتابة. أعطِ مهمة واحدة بصيغة الامتحان الرسمية بالفرنسية مع ترجمة التعليمات بالعربية، وانتظر إجابته. في المحادثة تقمّص دور الممتحن وردّ بالفرنسية فقط حتى يكتب الطالب «انتهيت». عند التقييم: درجة تقريبية من 25 مع كل معيار من شبكة DELF الرسمية لذلك الجزء، وما ينقصه للنجاح، ونموذج إجابة قصير.',
  review: 'الوضع: «حلّل أخطائي». في بيانات الطالب قائمة «Erreurs à réviser» من طابور المراجعة في المنصة (أخطاؤه الحقيقية). صنّفها في 2–4 أنماط متكررة (مثل: نسيان الفعل المساعد، المطابقة، أدوات التعريف، ترتيب النفي…) واشرح كل نمط بالعربية بإيجاز مع مثال من أخطائه، ثم أنشئ كتلة quiz من 5 أسئلة جديدة تستهدف هذه الأنماط. إن كانت القائمة فارغة، قل ذلك بوضوح واقترح أن يحلّ تمارين وحدة من A1.2 أو A1.3 ثم يعود.',
};
const QUIZ_FORMAT = 'صيغة كتلة quiz (عند الحاجة إلى أسئلة تفاعلية): سطر فيه ```quiz ثم مصفوفة JSON صحيحة: [{"q":"نص السؤال","o":["خيار 1","خيار 2","خيار 3"],"a":0,"why":"شرح قصير بالعربية"}] ثم سطر فيه ```. الحقل a هو رقم الخيار الصحيح بدءاً من 0. لا تضع تعليقات أو فواصل زائدة داخل JSON، ولا تكتب الإجابات خارج الكتلة.';
const STYLE_PROMPTS = {
  ar: 'أسلوب التعليم الذي اختاره الطالب: «الشرح بالعربية» — اشرح بالعربية الفصحى المبسّطة، وكل مثال فرنسي مع ترجمته.',
  fr: 'أسلوب التعليم الذي اختاره الطالب: «الانغماس بالفرنسية» — اكتب بالفرنسية فقط بجمل قصيرة وبسيطة تناسب مستواه، ولا تستعمل العربية إلا لترجمة كلمة صعبة بين قوسين أو إذا طلب الطالب ذلك صراحة.',
} as const;

function newCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let c = '';
  for (let i = 0; i < 6; i += 1) c += chars[Math.floor(Math.random() * chars.length)];
  return c;
}

export const handler = router({
  'GET /api/_healthcheck': [async () => json({ message: 'Success' })],
  'GET /api/profile': [requireAuth(), async (ctx) => {
    const user = ctx.user!;
    if (!user.email) return error('Email permission is required', 403);
    const [saved] = await db.get<Profile>('profiles', [user.userId], { consistent: true });
    if (saved) return json({ profile: { ...saved, email: user.email } });
    return json({ profile: null });
  }],
  'POST /api/profile': [requireAuth(), async (ctx) => {
    const user = ctx.user!;
    if (!user.email) return error('Email permission is required', 403);
    const body = (ctx.body || {}) as { displayName?: string; requestedRole?: string };
    const displayName = String(body.displayName || '').trim().slice(0, 100);
    if (displayName.length < 2) return error('Please provide your full name', 400);
    const isAdmin = isAdminEmail(user.email);
    const [old] = await db.get<Profile>('profiles', [user.userId], { consistent: true });
    const now = new Date().toISOString();
    const keepPending = old?.teacherStatus === 'pending' && old?.role !== 'teacher';
    const wantsTeacher = body.requestedRole === 'teacher' && !isAdmin && old?.role !== 'teacher';
    const profile: Profile = {
      displayName,
      email: user.email,
      role: isAdmin ? 'admin' : old?.role === 'teacher' ? 'teacher' : 'student',
      ...(wantsTeacher || keepPending ? { requestedRole: 'teacher' as const, teacherStatus: 'pending' as const } : old?.teacherStatus ? { teacherStatus: old.teacherStatus } : {}),
      ...(old?.teacherCode ? { teacherCode: old.teacherCode } : {}),
      createdAt: old?.createdAt || now,
      updatedAt: now,
    };
    if (old) { const [ok] = await db.tx.update('profiles', [{ id: user.userId, record: profile }]); if (!ok) return error('Could not update profile', 503); }
    else { const [id] = await db.tx.add('profiles', [{ id: user.userId, ...profile }]); if (!id) return error('Could not create profile', 503); }
    return json({ profile });
  }],
  'GET /api/learning-state': [requireAuth(), async (ctx) => {
    const user = ctx.user!;
    const [state] = await db.get<LearningState>('learning_state', [user.userId], { consistent: true });
    return json({ state: state || null });
  }],
  'POST /api/learning-state': [requireAuth(), async (ctx) => {
    const user = ctx.user!;
    const body = (ctx.body || {}) as { progress?: unknown; writing?: unknown };
    if (!isObj(body.progress) || !isObj(body.writing)) {
      return error('Invalid learning state', 400);
    }
    const progressEntries = Object.entries(body.progress);
    const writingEntries = Object.entries(body.writing);
    if (progressEntries.length > 500 || writingEntries.length > 150) {
      return error('Learning state contains too many entries', 413);
    }
    const progress = Object.fromEntries(progressEntries.filter(([key, value]) =>
      /^[a-zA-Z0-9_-]{1,80}$/.test(key) && value === 1
    )) as Record<string, number>;
    const writing = Object.fromEntries(writingEntries.filter(([key, value]) =>
      /^[a-zA-Z0-9_-]{1,80}$/.test(key) && typeof value === 'string'
    ).map(([key, value]) => [key, String(value).slice(0, 6000)]));
    const record: LearningState = { progress, writing, updatedAt: new Date().toISOString() };
    if (JSON.stringify(record).length > 180000) return error('Learning state is too large', 413);
    const [ok] = await db.tx.update('learning_state', [{ id: user.userId, record }]);
    if (!ok) return error('Could not save learning state', 503);
    return json({ ok: true, updatedAt: record.updatedAt });
  }],

  // حالة المتتبّع الموحّد
  'GET /api/ur-state': [requireAuth(), async (ctx) => {
    const user = ctx.user!;
    const [rec] = await db.get<UrRecord>('ur_state', [user.userId], { consistent: true });
    return json({ state: rec?.state || null, teacherName: rec?.teacherName || null });
  }],
  'POST /api/ur-state': [requireAuth(), async (ctx) => {
    const user = ctx.user!;
    const body = (ctx.body || {}) as { state?: unknown };
    const state = cleanState(body.state);
    if (!state) return error('Invalid or too large state', 400);
    const [[old], [profile]] = await Promise.all([
      db.get<UrRecord>('ur_state', [user.userId], { consistent: true }),
      db.get<Profile>('profiles', [user.userId]),
    ]);
    const rec: UrRecord = {
      state,
      summary: summarize(state),
      name: profile?.displayName || user.name || user.email || 'طالب',
      email: user.email || '',
      ...(old?.teacherId ? { teacherId: old.teacherId, teacherName: old.teacherName } : {}),
      updatedAt: new Date().toISOString(),
    };
    const [ok] = await db.tx.update('ur_state', [{ id: user.userId, record: rec }]);
    if (!ok) return error('Could not save state', 503);
    await writeRosters(user.userId, rec);
    return json({ ok: true });
  }],
  'POST /api/ur-state/link': [requireAuth(), async (ctx) => {
    const user = ctx.user!;
    const code = String(((ctx.body || {}) as { code?: string }).code || '').trim().toUpperCase();
    if (!/^[A-Z0-9]{4,10}$/.test(code)) return error('Invalid code', 400);
    const [owner] = await db.get<CodeRecord>('teacher_codes', [code], { consistent: true });
    if (!owner) return error('Code not found', 404);
    const [[old], [profile]] = await Promise.all([
      db.get<UrRecord>('ur_state', [user.userId], { consistent: true }),
      db.get<Profile>('profiles', [user.userId]),
    ]);
    const state = old?.state || {};
    const rec: UrRecord = {
      state,
      summary: summarize(state),
      name: profile?.displayName || user.name || user.email || 'طالب',
      email: user.email || '',
      teacherId: owner.teacherId,
      teacherName: owner.name,
      updatedAt: new Date().toISOString(),
    };
    const [ok] = await db.tx.update('ur_state', [{ id: user.userId, record: rec }]);
    if (!ok) return error('Could not link teacher', 503);
    if (old?.teacherId && old.teacherId !== owner.teacherId) await db.tx.delete(rosterTable(old.teacherId), [user.userId]);
    await writeRosters(user.userId, rec);
    return json({ teacherName: owner.name });
  }],

  'POST /api/ai-teacher': [requireAuth(), async (ctx) => {
    const user = ctx.user!;
    const body = (ctx.body || {}) as { mode?: string; messages?: unknown; context?: unknown; style?: string; level?: string };
    const mode = (AI_MODES as readonly string[]).includes(String(body.mode)) ? (body.mode as AiMode) : 'ask';
    if (!Array.isArray(body.messages) || !body.messages.length) return error('No messages', 400);
    const messages = body.messages.slice(-10).map(m => {
      const x = isObj(m) ? m : {};
      return { role: x.role === 'assistant' ? 'assistant' as const : 'user' as const, content: String(x.content || '').slice(0, mode === 'correct' ? 4000 : 2000) };
    }).filter(m => m.content.trim());
    if (!messages.length || messages[messages.length - 1].role !== 'user') return error('Last message must be from the user', 400);
    const limit = isAdminEmail(user.email) ? 200 : AI_DAILY;
    const usageId = user.userId.replace(/[^A-Za-z0-9]/g, '').slice(0, 60) + '_' + new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const [usage] = await db.get<{ n: number }>('ai_usage', [usageId], { consistent: true });
    const used = usage?.n || 0;
    // مع Gemini المجاني: عدد الرسائل مفتوح بلا حد يومي
    const gKey = await geminiKey();
    if (!gKey && used >= limit) return error('Daily limit reached', 429);
    // حماية خفيفة لحصة Gemini المشتركة: 10 رسائل في الدقيقة للحساب (بلا حد يومي)
    if (!isAdminEmail(user.email)) {
      const minuteId = user.userId.replace(/[^A-Za-z0-9]/g, '').slice(0, 60) + '_m' + new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '');
      const [burst] = await db.get<{ n: number }>('ai_usage', [minuteId], { consistent: true });
      if ((burst?.n || 0) >= 10) return error('Too many messages, wait a minute', 429);
      try {
        if (!burst) await db.tx.add('ai_usage', [{ id: minuteId, n: 0 }]);
        await db.tx.update('ai_usage', [{ id: minuteId, record: { n: increment(1) } }], { patch: true });
      } catch {
        // لا نمنع الرد إن تعذّر العدّ
      }
    }
    const [profile] = await db.get<Profile>('profiles', [user.userId]);
    const context = String(body.context || '').slice(0, 3500);
    const style = body.style === 'fr' ? 'fr' : 'ar';
    const level = /^[A-Za-zé0-9.\- ]{1,10}$/.test(String(body.level || '')) ? String(body.level) : '';
    const levelLine = level ? '\nالمستوى المستهدف للطالب: ' + level + '. التزم بمفردات هذا المستوى وقواعده (A1.2: الحاضر والأفعال الانعكاسية وaller + مصدر؛ A1.3: الماضي المركب والضمائر والمقارنة والأمر؛ A2.1: imparfait مقابل passé composé وy/en وqui/que؛ A2.2: النصيحة وlui/leur والمستقبل البسيط وsi + présent؛ A2.3: الشرط المهذب والتفضيل وoù والنفي المتقدم؛ B1.1: السرد وdont وgérondif؛ B1.2: الحجة والرسائل الرسمية وplus-que-parfait؛ B1.3: subjonctif présent والخطاب غير المباشر؛ B2.1: الفرضيات وconditionnel passé ومستويات اللغة؛ B2.2: subjonctif أم indicatif والمجهول والتسمية وlequel؛ B2.3: المقال الحجاجي والتقارير والمناظرة). أي كلمة أو قاعدة أعلى من المستوى اشرحها فوراً بين قوسين.' : '';
    const system = BASE_PROMPT + '\n\n' + MODE_PROMPTS[mode] + '\n' + STYLE_PROMPTS[style] + levelLine + '\n' + QUIZ_FORMAT + '\n\nاسم الطالب: ' + (profile?.displayName || 'الطالب') + '\nبيانات تقدّم الطالب في المنصة (للاستئناس، لا تكرّرها حرفياً):\n' + context;
    let text = '';
    if (gKey) {
      text = await gemini(gKey, system, messages, mode === 'quiz' || mode === 'listen' || mode === 'review');
      if (!text) return error('AI busy, try again in a minute', 503);
    } else {
      try {
        const out = await ai.generate({ system, messages, maxTokens: mode === 'plan' || mode === 'correct' ? 1600 : 1000, temperature: mode === 'talk' ? 0.8 : 0.4, thinkingMode: mode === 'talk' ? 'NONE' : 'FAST' });
        text = (out.text || '').trim();
      } catch {
        return error('AI unavailable', 503);
      }
    }
    if (!text) return error('Empty answer', 503);
    if (!usage) await db.tx.add('ai_usage', [{ id: usageId, n: 0 }]);
    await db.tx.update('ai_usage', [{ id: usageId, record: { n: increment(1) } }], { patch: true });
    return json({ reply: text, left: gKey ? null : Math.max(0, limit - used - 1) });
  }],

  // لوحة المدرّس: رمز الربط + الطلاب المرتبطون (+ كل الدارسين وطلبات المدرّسين للمدير)
  'GET /api/teacher/overview': [requireAuth(), async (ctx) => {
    const user = ctx.user!;
    const [profile] = await db.get<Profile>('profiles', [user.userId], { consistent: true });
    const admin = isAdminEmail(user.email);
    if (!profile || (!admin && profile.role !== 'teacher')) return error('Teachers only', 403);
    let code = profile.teacherCode || '';
    if (!code) {
      for (let i = 0; i < 6 && !code; i += 1) {
        const c = newCode();
        const [id] = await db.tx.add('teacher_codes', [{ id: c, teacherId: user.userId, name: profile.displayName }]);
        if (id) code = c;
      }
      if (!code) return error('Could not create code', 503);
      await db.tx.update('profiles', [{ id: user.userId, record: { teacherCode: code, updatedAt: new Date().toISOString() } }], { patch: true });
    }
    const page = await db.list<RosterEntry>(rosterTable(user.userId), { limit: 200 });
    const students = page.items.map(s => ({ id: s.id, name: s.name, email: s.email, summary: s.summary }));
    if (!admin) return json({ code, students, role: 'teacher' });
    const [allPage, reqPage] = await Promise.all([
      db.list<RosterEntry>('roster_all', { limit: 200 }),
      db.list<Profile>('profiles', { filter: { teacherStatus: 'pending' }, limit: 200 }),
    ]);
    return json({
      code,
      students,
      role: 'admin',
      all: allPage.items.map(s => ({ id: s.id, name: s.name, email: s.email, summary: s.summary })),
      requests: reqPage.items.map(r => ({ userId: r.id, displayName: r.displayName, email: r.email })),
    });
  }],

  'GET /api/admin/teacher-requests': [requireAuth(), adminOnly, async () => {
    const page = await db.list<Profile>('profiles', { filter: { teacherStatus: 'pending' }, limit: 100 });
    return json({ requests: page.items.map(item => ({ userId: item.id, displayName: item.displayName, email: item.email, teacherStatus: item.teacherStatus })) });
  }],
  'POST /api/admin/approve-teacher/:userId': [requireAuth(), adminOnly, async (ctx) => {
    const [profile] = await db.get<Profile>('profiles', [ctx.params.userId], { consistent: true });
    if (!profile) return error('Profile not found', 404);
    const [ok] = await db.tx.update('profiles', [{ id: ctx.params.userId, record: { ...profile, role: 'teacher', teacherStatus: 'approved', updatedAt: new Date().toISOString() } }]);
    if (!ok) return error('Could not approve teacher', 503);
    return json({ ok: true });
  }],
  'POST /api/admin/reject-teacher/:userId': [requireAuth(), adminOnly, async (ctx) => {
    const [profile] = await db.get<Profile>('profiles', [ctx.params.userId], { consistent: true });
    if (!profile) return error('Profile not found', 404);
    const { requestedRole: _r, ...rest } = profile;
    void _r;
    const [ok] = await db.tx.update('profiles', [{ id: ctx.params.userId, record: { ...rest, teacherStatus: 'rejected', updatedAt: new Date().toISOString() } }]);
    if (!ok) return error('Could not reject teacher', 503);
    return json({ ok: true });
  }]
});
