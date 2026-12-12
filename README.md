# UR — أور الفرنسية

منصة عربية لتعلّم اللغة الفرنسية من المستوى A1 إلى B2 والتحضير لامتحان DELF B2.

French-learning platform for Arabic speakers, from A1 to B2, with DELF B2 preparation.

**الموقع:** https://husseinmishbak.github.io/-/

## مكوّنات المستودع

| المسار | الوصف |
| --- | --- |
| `index.html` وملفات `*.js` في الجذر | تطبيق الويب (PWA) المنشور على GitHub Pages |
| `ui/` | ملفات التنسيق |
| `supabase/` | مخطط قاعدة البيانات، الترحيلات، ودوال Edge (الحسابات والفوترة) |
| `mobile-app/` | تطبيق iOS وAndroid المبني بـ Capacitor — راجع [`mobile-app/README.md`](mobile-app/README.md) |
| `ios-native/` | تطبيق iPhone أصلي بـ SwiftUI — راجع [`ios-native/README.md`](ios-native/README.md) |
| `scripts/` | أدوات تدقيق المنهج وفحص الروابط |
| `docs/` | أدلة الإعداد والتقارير |

## التوثيق

- [إعداد Supabase والنشر](docs/SUPABASE_SETUP.md)
- [تثبيت الإصدار الثاني (PWA)](docs/V2_INSTALL.md)
- [إعداد الفوترة](docs/BILLING_SETUP_AR.md)
- [تقرير تدقيق المنهج](docs/reports/CURRICULUM-AUDIT-REPORT.md)
- [تقرير ضمان الجودة 2026-10-19](docs/reports/QA_REPORT_URFRE_2026-10-19.md)

## التشغيل محلياً

```bash
python3 -m http.server 8000
```

ثم افتح http://localhost:8000

## الفحوص

```bash
node scripts/audit-curriculum.js
node scripts/check-links.js
```
