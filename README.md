# مِداد (Midad)

حوّل أي كتاب (PDF أو EPUB أو TXT) إلى رحلة قصة بلا حرق أو إلى دورة قصيرة بدروس واختبارات وتمارين.
تطبيق ويب (PWA) من عائلة ميقات ودين وحب: نفس مشروع Supabase، ونفس حساب Google، ونفس نافذة التبرع و«تطبيقاتي».

## كيف يعمل
- `index.html` + `styles.css` + `app.js`: التطبيق كاملا، بدون أي سكربت داخلي (CSP صارم).
- `config.js`: رابط Supabase والمفتاح العام (آمن، تحميه RLS)، معلومات التبرع، وروابط التطبيقات الأخرى.
- `vendor/`: supabase-js وpdf.js وJSZip محمّلة محليا.
- Claude: التطبيق لا يرى مفتاح Claude أبدا. يرسل الطلب إلى Edge Function اسمها `midad-ai`،
  هي التي تتحقق من تسجيل الدخول، وتحسب الحد الشهري لكل مستخدم وللجميع، ثم تكلّم Claude.
- بدون تسجيل دخول يعمل «المحرك المجاني» على الهاتف بلا تكلفة.
- المزامنة: جدول `midad_records` (كتاب = سطر، والتقدّم = سطر `state`).

## التشغيل لأول مرة (مرة واحدة)
1. **Supabase → SQL Editor:** الصق محتوى `supabase/schema.sql` واضغط Run.
2. **Supabase → Edge Functions → Deploy a new function:** الاسم `midad-ai`، والصق `supabase/functions/midad-ai/index.ts`، ثم Deploy.
3. **Supabase → Edge Functions → Secrets:** أضف `ANTHROPIC_API_KEY` (من platform.claude.com).
   اختياري: `MIDAD_USER_CAP_CENTS` (افتراضي 50 = نصف دولار لكل مستخدم شهريا) و`MIDAD_GLOBAL_CAP_CENTS` (افتراضي 1000 = 10 دولارات للجميع شهريا).
4. **Supabase → Authentication → URL Configuration → Redirect URLs:** أضف `https://mouadb10.github.io/Bookssum/**`.
5. **GitHub → Settings → Pages:** Source = Deploy from a branch، Branch = `main` / root.
6. اختياري: ضع حدا شهريا للإنفاق في platform.claude.com (Limits).

## إصدار جديد
غيّر `VERSION` في `sw.js` في كل إصدار حتى يحصل الجميع على النسخة الجديدة.
