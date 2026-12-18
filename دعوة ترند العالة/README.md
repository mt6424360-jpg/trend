# ترند العالة — دعوة إلكترونية

دعوة عربية ثابتة مبنية بـ React وVite، ما تحتاجش خادم أو قاعدة بيانات.

## قبل ما تنشر

في أول ملف `src/App.tsx` تلقى بيانات `event`: نص الدعوة `invitation` والأبيات `verse`، المكان `venue` والزي `dressCode`. الموعد والعدّاد مضبوطين على 24 ديسمبر 2026، الساعة 5 مساءً بتوقيت ليبيا. تقدر تضيف رابط الخريطة في `mapsUrl` ورابط عدسة سناب شات في `snapchatUrl`.

## النشر على GitHub Pages

1. ارفع ملفات المشروع إلى مستودع GitHub.
2. في المستودع اختَر **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. من **Actions → Publish invitation** شغّل **Run workflow**، أو ارفع التعديلات إلى فرع `main` لتشغيل النشر تلقائيًا.
4. بعد نجاح النشر، تلقى رابط الدعوة في **Settings → Pages**.

لإنشاء الملفات الجاهزة للنشر يدويًا: `pnpm install --frozen-lockfile` ثم `pnpm build --mode pages`. الناتج داخل `dist/`.
