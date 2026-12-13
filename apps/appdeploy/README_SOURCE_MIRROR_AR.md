# نسخة مصدر AppDeploy — UR – Our French

**الغرض:** حفظ نسخة مصدر قابلة للمراجعة داخل مستودع GitHub دون تغيير تطبيق AppDeploy الحي أو تطبيق GitHub Pages/PWA الموجود.

## المصدر
- AppDeploy app id: `ur-french-test-preview-tdx9ma`
- Source snapshot: `1797168800635`
- Snapshot time: 2026-12-13 13:33:20 UTC
- Live app: https://ur-french-test-preview-tdx9ma.v2.appdeploy.ai/
- Mirror path: `apps/appdeploy/`
- Source files mirrored: 88

## حالة النسخة
هذه نسخة مصدر محفوظة، وليست نشر AppDeploy جديداً. لا تخلطها مع PWA الموجود في جذر المستودع. تطبيق AppDeploy يستخدم React/Vite و`@appdeploy/client` و`@appdeploy/sdk`، بينما PWA يستخدم HTML/JavaScript وSupabase.

## ما تم نسخه
- `backend/`
- `docs/`
- `src/`
- ملفات Vite وTypeScript وTailwind وPostCSS وpackage.json
- ملف إعداد واجهة تسجيل الدخول `appdeploy.auth-login.json`
- اختبارات `tests/tests.json`

## الأمان والخصوصية
- لم تُنسخ بيانات الطلاب أو سجلات التقدم أو أسرار AppDeploy.
- لم تُدرج ملفات .env أو مفاتيح API.
- جرى فحص أنماط مفاتيح شائعة؛ مفتاح Gemini نفسه لا يوجد في المصدر، لأن backend يقرأ `GEMINI_API_KEY` من مخزن أسرار AppDeploy.
- احتوى `backend/index.ts` الأصلي على عنوان بريد شخصي في قائمة المديرين. في هذه النسخة العامة استُبدل allowlist بقائمة فارغة `ADMIN_EMAILS: string[] = []`. لذلك لن تعمل صلاحيات المدير حتى تُعدّ قائمة المديرين بطريقة آمنة في بيئة النشر الخاصة.
- `appdeploy.auth-login.json` يحتوي إعدادات مظهر/طريقة شاشة الدخول فقط، وليس بيانات اعتماد.
- لا توجد بيانات طالب فعلية في هذا المرآة.

## الوسائط الصوتية المستثناة
يوجد في AppDeploy 119 ملف MP3 ضمن `public/resources/`. لم تُرفع هذه الملفات إلى المستودع العام لأن حقوقها ومصدر ترخيصها لم يتم التحقق منهما في هذه الجولة. بعض أسماء الموارد تشير إلى مقاطع مواد تعليمية/كتب، ولذلك لا يجوز افتراض أن نشرها العام مسموح.

انظر [قائمة الملفات المستثناة](ASSETS_NOT_INCLUDED_AR.md). الملفات بقيت في موارد تطبيق AppDeploy الحي ولم تُحذف أو تُعدّل.

## البناء والتشغيل
لا نعلن أن هذه النسخة مستقلة البناء حتى الآن:
- `package.json` الأصلي يسجل React/Vite/TypeScript.
- الواجهة والخلفية تستوردان `@appdeploy/client` و`@appdeploy/sdk`، وهما مرتبطان ببيئة AppDeploy في المشروع الحالي.
- يلزم إعداد نسخة محلية أو نشر خاص يوفّر SDK والخدمات والمتغيرات السرية.
- لا تشغّل نسخة عامة من backend قبل تعيين allowlist المديرين ومراجعة إعدادات الأسرار.
- لا يمكن اختبار كامل رحلة الصوت دون استعادة أصول MP3 المرخصة.

## التزامن مع AppDeploy
هذا Snapshot ثابت وليس مزامنة تلقائية. عند تعديل تطبيق AppDeploy:
1. خذ snapshot جديداً.
2. قارن ملفات المصدر.
3. راجع الأسرار والبيانات الشخصية والأصول.
4. حدّث هذا المجلد في فرع مستقل.
5. شغّل اختبارات البناء والقبول قبل الدمج.

## الملفات المرجعية
- [المواصفات وخارطة الطريق](../../docs/UR-3.0/README.md)
- [تدقيق البنية ومقارنة المصدرين](../../docs/UR-3.0/SOURCE_ARCHITECTURE_AUDIT_AR.md)
