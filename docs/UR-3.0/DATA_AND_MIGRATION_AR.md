# UR 3.0 — معمارية البيانات وحماية تقدم الطلاب

## 1. النطاق

يحدد هذا المستند طريقة بناء طبقة بيانات موحدة فوق البيانات القائمة مع الحفاظ على معرفات الطلاب ونتائجهم.

## 2. الكيانات المقترحة

### VocabularyEntry
- id: UUID أو slug ثابت لا يتغير بعد النشر.
- french: الصيغة المعروضة.
- lemma: صيغة القاموس.
- arabic_meanings: قائمة معانٍ عند تعدد المعنى.
- gender/article/plural عند الحاجة.
- level وtopic وtags.
- phonetic_hint اختياري.
- audio_asset_id وimage_asset_id.
- example_french وexample_arabic.
- usage_note وcollocations.
- source_refs: روابط معرفات الدروس والحلقات.
- content_version.

### LearnerVocabularyState
- learner_id.
- vocabulary_id.
- status.
- box أو stability/difficulty وفق الخوارزمية المعتمدة لاحقاً.
- due_at.
- last_reviewed_at.
- seen_count.
- correct_count.
- lapse_count.
- last_response.
- updated_at.
- event_id أو revision لمنع تكرار الأحداث.

### LearningAttempt
- attempt_id فريد.
- learner_id.
- activity_id.
- activity_type.
- content_version.
- started_at / completed_at.
- raw_score / max_score.
- mastery_result.
- event_source.
- idempotency_key.

### XPEvent
- event_id فريد.
- learner_id.
- reason.
- amount.
- earned_at.
- activity_attempt_id.
- policy_version.

### MemoryAsset
- asset_id.
- kind: image/audio/illustration.
- uri.
- license/source/creator.
- alt_text.
- locale.
- attribution_required.
- content_hash.

## 3. فصل المحتوى عن تقدم الطالب

يجب عدم وضع الصورة أو الملف الصوتي نفسه داخل سجل المتعلم.
يُخزن المحتوى والوسائط في سجل مشترك، بينما يشير تقدم الطالب إليه بمعرف.
لا يُسجل النص الحساس أو التسجيل الصوتي الشخصي افتراضياً. لا تحفظ التسجيلات الخام إلا بعد غرض واضح وموافقة وسياسة حذف.

## 4. التوافق الخلفي

المفاتيح الحالية التي يجب جردها قبل أي تعديل:
- ur-tracker-v1
- ur-voice-v2 وur-voice-v1 للترحيل الصوتي السابق
- ur-podcast-v1
- مفاتيح المسارات والوحدات والكتابات المحفوظة في المكونات
- extraVocab وsrs وsrsMeta وreview داخل TrackerState.

لا تنقل أو تعيد تسمية أي مفتاح قبل:
1. تصدير عينة اختبارية.
2. حصر كل من يقرأ/يكتب المفتاح.
3. اختبار التحويل من الإصدار القديم للجديد.
4. اختبار الرجوع/الاستعادة.
5. التحقق من الحسابات الحقيقية دون عرض محتواها في سجلات CI.

## 5. مزامنة موثوقة

- احفظ محلياً أولاً.
- أنشئ حدثاً/نسخة بمُعرّف فريد.
- أرسل إلى الخادم.
- لا تظهر حالة "متزامن" إلا بعد تأكيد الخادم.
- أعد المحاولة مع exponential backoff.
- احتفظ بقائمة الأحداث غير المتزامنة.
- ادمج آخر إجابة SRS حسب revision/updated_at موثوق، لا بأخذ أكبر صندوق دائماً.
- سجّل تعارضات قابلة للفحص دون تسريب بيانات شخصية.

## 6. قواعد المكافآت

- حدث XP idempotent.
- نفس attempt_id لا يمنح النقاط مرتين.
- تحدد سياسة نقاط مستقلة عن واجهة المستخدم.
- إعادة اللعبة تدريبياً مسموحة، لكنها لا تمنح XP غير محدود.
- نقاط الإتقان تعتمد على قياس محدد ومعلن.
- لا يكافأ مجرد فتح صفحة أو تشغيل صوت.

## 7. وسائط الذاكرة

كل أصل بصري/صوتي يحتاج:
- ترخيص أو إثبات ملكية.
- وصفاً مناسباً وإتاحة.
- حجم/صيغة محسنة.
- بديل نصي عند غياب الوسيط.
- سياسة تخزين مؤقت.
- عدم ربط صور أو تسجيلات من مصادر غير موثوقة.

## 8. اختبارات الترحيل

- طالب قديم له تقدم محلي فقط.
- طالب مسجل وله تقدم محلي وسحابي.
- نشاط حدث أثناء انقطاع الاتصال.
- جهازان يرسلان إجابتين مختلفتين للكلمة نفسها.
- إعادة إرسال حدث سبق أن وصل.
- ترحيل extraVocab.
- ترحيل srs وsrsMeta.
- غياب/تلف جزء من مخزن محلي.
- استعادة النسخة الاحتياطية.

## 9. شرط الإطلاق

لا يُنشر أي ترحيل إنتاجي حتى تمر اختبارات عدم الفقد، ويكون هناك rollback قابل للتنفيذ، مع سجل نجاح مزامنة من الخادم.


## 10. واقع مصدري البيانات الحاليين

### GitHub Pages / PWA
المخطط الموجود في `supabase/schema.sql` يعرّف على الأقل:
- `public.profiles`
- `public.student_progress`
- `public.quiz_attempts`
- `public.speaking_submissions`
- مخزن صوت `student-audio` مع سياسات وصول مبنية على معرف المستخدم.

### AppDeploy React/Vite
المصدر الخلفي `backend/index.ts` يستخدم مخازن AppDeploy التالية:
- `profiles`
- `learning_state`
- `ur_state`
- `teacher_codes`
- `ai_usage`
- `roster_all`
- `roster_<teacherId>` لكل مدرّس مرتبط.

حالة `ur_state` تضم ملخصاً وحالة تقدم تشمل: الدروس، DELF، البودكاست، SRS، النطق، الدقائق، الأيام، المستوى، تحديد المستوى، الألعاب، إكمال المناهج، المفردات الإضافية، XP، المراجعة، سجل المحاولات والمسودات.

### قرار التوافق
لا يوجد في الفحص الحالي جدول ربط موثق بين:
- UUID الخاص بـ Supabase Auth
- AppDeploy userId
- سجلات PWA في `student_progress`
- سجل AppDeploy في `ur_state`

لذلك لا تنفذ أي عملية نسخ تلقائي للحسابات أو التقدم. يجب تصميم Crosswalk مصادق عليه واختبار استعادة وتطابق هوية قبل التخطيط لأي ترحيل.

### النسخ الاحتياطي
- Git commits تحمي شيفرة PWA وملفات المستودع.
- AppDeploy version history يحفظ إصدارات مصدر التطبيق.
- لا يُعد أي منهما وحده نسخة احتياطية لبيانات الطلاب أو التسجيلات الصوتية الخاصة بهم.
- يجب الحصول على نسخة بيانات من كل نظام عبر آليته المعتمدة واختبار استعادتها بحساب تجريبي قبل اعتبار بوابة حماية البيانات مكتملة.
