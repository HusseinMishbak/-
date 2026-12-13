# UR 3.0 — تدقيق البنية ومقارنة المصدرين

**تاريخ الفحص:** 13 ديسمبر 2026  
**الغرض:** تحديد المصدر الحالي لكل تطبيق قبل دمج أو نقل الشيفرة.

## 1. الخلاصة التنفيذية

يوجد تطبيقان مختلفان يحملان علامة UR:

1. تطبيق GitHub Pages/PWA في جذر المستودع `HusseinMishbak/-`، على الفرع `main`.
2. تطبيق AppDeploy React/Vite على:
   `https://ur-french-test-preview-tdx9ma.v2.appdeploy.ai/`

ليسا نسختين من نفس الشيفرة. تختلف واجهاتهما وبنية المحتوى وطريقة المصادقة ومخازن التقدم والتشغيل. لذلك لا يجوز مزامنة الملفات أو حسابات الطلاب بينهما بمجرد نسخ المجلدات.

## 2. تطبيق GitHub Pages/PWA — الفرع main

### 2.1 بنية التطبيق
- ملف الواجهة الرئيسي: `index.html`، نحو 459 KB.
- بيانات المنهج: `curriculum.js`، نحو 1.05 MB.
- ملفات JavaScript مستقلة للتقييم والاستماع والنطق والبودكاست والمراجعة والفوترة.
- `service-worker.js` لتخزين shell وتحديث الأصول.
- `supabase/` للمخطط والترحيلات ووظائف Edge.
- `mobile-app/` لتطبيق Capacitor.
- `ios-native/` لتطبيق SwiftUI.

يحمل `index.html` مكتبة Supabase JS وملفات من الجذر ويعرض أقساماً مثل home وvocab وgrammar وevaluations وresources وaccount وteacher وroadmap وcitizenship وplacement وlistening.

### 2.2 المحتوى
تقرير التدقيق الموجود في المستودع يفيد بأن بيانات المنهج تتضمن:
- خطة 80 أسبوعاً، بإجمالي 640 ساعة.
- 8 وحدات تأسيس A1، و6 دروس في كل وحدة.
- خارطة طريق تفصيلية للأسابيع 9–80.
- 288 سؤال اختبار أسبوعي.
- 200 مدخل مفردات إضافي.
- 80 حواراً ضمن مواد الاستماع.

يجب قراءة هذه الأرقام ضمن سياق PWA ومصدر `curriculum.js`، ولا تُنسب إلى تطبيق AppDeploy.

### 2.3 البرامج النصية
الصفحة الحالية تُحمّل `learning-games.js`، لكنها لا تُحمّل `learning-experience.js` ضمن قائمة scripts التي فُحصت. ملف `learning-experience.js` موجود في المستودع لكنه لا يظهر في قائمة التحميل.
الطبقة `gamification-layer.js` موجودة في فرع `feature/learning-product-redesign` وليست موجودة في `main` عند الفحص.
هذا يعني أن وجود ملف داخل المستودع لا يثبت أنه يعمل في التطبيق المنشور؛ يجب التحقق من التحميل والتهيئة.

### 2.4 المصادقة والبيانات
يستخدم PWA Supabase. يعرّف `supabase/schema.sql` جداول:
- `public.profiles`
- `public.student_progress`
- `public.quiz_attempts`
- `public.speaking_submissions`

وتوجد سياسات RLS، إضافة إلى مخزن `student-audio` لتسجيلات speaking وفق سياسات ملكية المستخدم/صلاحية المدرّس.

## 3. تطبيق AppDeploy React/Vite

### 3.1 البنية
- React 19 وReact DOM 19.
- Vite 8 وTypeScript 5.7.
- نقطة الدخول `src/main.tsx`.
- واجهة رئيسية `src/App.tsx`.
- مكونات تعليمية كثيرة تحت `src/ur/`.
- Backend في `backend/index.ts` باستخدام `@appdeploy/sdk`.
- عند الجرد: 76 ملفاً برمجياً، و119 ملف MP3 في موارد التطبيق، إضافة إلى ملفات إعداد/وثائق/اختبارات.

### 3.2 المحتوى الظاهر في المصدر
- 43 درساً موسعاً.
- 116 حلقة بودكاست.
- مكتبة مفردات: 32 تصنيفاً × 10 = 320 مدخلاً.
- 9 أنواع GameId.
- 11 نمطاً في المدرّس الذكي.
- مولد الحزم يبني 3 حزم من كل درس وحزمة من كل حلقة؛ الحساب 43×3 + 116 = 245، بينما وصف `index.html` يذكر 229. يجب إصلاح العدد ليكون ديناميكياً، مع التمييز بين الحزم وأنواع الألعاب والأنشطة.

### 3.3 التقدم والذاكرة
- مفتاح المتتبع المحلي: `ur-tracker-v1`.
- API: `GET/POST /api/ur-state`.
- مخازن AppDeploy المستخدمة في backend تشمل `profiles`, `learning_state`, `ur_state`, `teacher_codes`, `ai_usage`, `roster_all`, و`roster_<teacherId>`.
- `TrackerState` يحتوي lessons وdelf وpodcast وsrs وsrsMeta وreview وextraVocab وgames وxp وxpDays وlessonHistory وdelfHistory وdrafts وغيرها.

### 3.4 ملاحظة XP مؤكدة
في `recordGame()` يتم تحديث أفضل نسبة لكل لعبة بواسطة `Math.max`، لكن `S.xp` و`S.xpDays[today]` يزدادان في كل استدعاء. لا يظهر مفتاح idempotency في الدالة. لذلك يمكن أن يزيد XP مع تكرار اللعب إذا تم استدعاء الدالة لكل محاولة. يجب فحص المستدعين وتطبيق سياسة مكافآت لا تكافئ التكرار غير المحدود.

### 3.5 المراجعة
- بطاقات المفردات الحالية تبني المجموعة من مفردات الدروس والبودكاست والمفردات الإضافية.
- المكتبة الموضوعية `vocabularyLibrary.ts` لا تُستورد مباشرة في `Flashcards.tsx`.
- `recordCard()` يقبل حالياً تقييماً ثنائياً: معروف/غير معروف.
- مراجعة الأسئلة تحفظ داخل `review` وتستخدم صناديق وفواصل زمنية.

## 4. مقارنة مختصرة

| المجال | GitHub PWA | AppDeploy |
|---|---|---|
| الواجهة | HTML + JavaScript | React + TypeScript |
| النشر | GitHub Pages / PWA | AppDeploy |
| المصادقة | Supabase Auth | AppDeploy Auth |
| مخزن التقدم | Supabase student_progress/quiz_attempts | AppDeploy ur_state/learning_state |
| المناهج | curriculum.js، خطة أسبوعية ممتدة | LESSONS_PLUS ومناهج حسب المستوى |
| المفردات | مناهج/موارد PWA | 320 مدخلاً موضوعياً ومفردات الدروس/البودكاست |
| الألعاب | learning-games.js وملفات أخرى | Games.tsx وgamePacks.ts |
| الصوت | Speech APIs وملفات/تسجيلات PWA | voiceGuard/speech.ts و119 ملف MP3 |
| تطبيقات الهاتف | Capacitor وSwiftUI | لا يثبت هذا الفحص وجود حزمة هاتف مستقلة في مشروع AppDeploy |

## 5. اختلاف الفروع في GitHub

مقارنة `main` مع `feature/learning-product-redesign` أظهرت:
- الحالة: diverged.
- `main` متقدم بـ21 التزاماً غير موجودة في فرع feature.
- فرع feature متقدم بـ7 التزامات غير موجودة في main.
- من إضافات feature: `PRODUCT_DEVELOPMENT_PLAN.md` و`gamification-layer.js` و`ui/gamification-layer.css` وتعديلات صغيرة أخرى.
- طلب الدمج السابق PR #11 بُني على feature، لذلك لا ينبغي إعادة توجيهه مباشرة إلى main لأن ذلك قد يضم التزامات feature الأخرى.

**الإجراء:** إنشاء فرع توثيق نظيف من `main` وفتح PR مستقل، وعدم دمج PR #11 في main.

## 6. خط الأساس للاختبارات والنسخ

### GitHub
على commit `910f3d70e15da43c9743dfe1ccc6b52ec93eeb5c` كانت آخر تشغيلات ظاهرة:
- URFRE validation: success.
- Build iOS simulator: success.
- Build Android test APK: success.

### AppDeploy
- آخر نسخة ظاهرة: v99، بتاريخ 2026-12-13 13:33:20 UTC.
- الحالة: ready.
- validation: valid.
- لقطة QA الأخيرة لا تعرض أخطاء Frontend أو Network.
- ملف الاختبارات يتضمن 10 سيناريوهات؛ أداة التحقق تقترح تجميعها أو تقليلها إلى 3–5.
- سجل AppDeploy يعرض إصدارات مصدر من v9 إلى v99 في النتيجة المسترجعة.

**حدود مهمة:** إصدارات AppDeploy تحفظ لقطات مصدر التطبيق، ولا تثبت وجود نسخة احتياطية لبيانات الطلاب. لم يتم تصدير أو قراءة سجلات طلاب حقيقية، ولم يتم اختبار restore لبيانات طالب أو مزامنة جهازين.

## 7. قرار معمارية مقترح

اعتماد مستودع GitHub كمرجع لإدارة الشيفرة، مع إبقاء التطبيقين منفصلين حتى اكتمال مطابقة المحتوى والبيانات:

```text
/
  index.html + curriculum.js + *.js     # PWA الحالي (لا يُنقل أو يستبدل)
  supabase/                              # مخطط PWA وعملياته
  mobile-app/
  ios-native/
  apps/
    appdeploy/                           # مصدر React/Vite المنقول بعد مراجعة الأسرار
  packages/
    content-schema/                      # مخطط محتوى مشترك مستقبلي
    vocabulary-registry/                 # معرفات المفردات والبيانات المحايدة
  docs/
    UR-3.0/
```

لا ينفذ نقل ملفات AppDeploy إلى `apps/appdeploy` قبل:
1. فحص الأسرار والبيانات الشخصية والأصول الصوتية.
2. فصل إعدادات AppDeploy عن المستودع العام.
3. توثيق متطلبات بناء ونشر frontend/backend.
4. اختبار البناء بعد النقل.
5. التحقق من أن النقل لا يغيّر التطبيق المنشور.

## 8. القرار النهائي للمرحلة صفر

لا يوجد حالياً مصدر واحد موحد للمنتج كله. كل تطبيق يظل له مصدر تشغيل وبيانات مستقلان. GitHub يصبح مرجع إدارة التطوير؛ ويجري نقل شيفرة AppDeploy إليه في مجلد منفصل بعد مراجعة الأسرار والحقوق، لا عبر استبدال PWA الحالي.

لم تُجرَ أي تغييرات على الكود المنشور أو قاعدة بيانات الطلاب خلال هذا التدقيق.
