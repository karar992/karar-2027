# نشر JAMEELA 2027 مجاناً

## Cloudflare Pages
1. ارفع مجلد المشروع إلى مستودع GitHub جديد.
2. افتح Cloudflare Dashboard ثم Workers & Pages ثم Create application ثم Pages.
3. اربط مستودع GitHub.
4. اختر Framework preset: Vite.
5. Build command: `npm run build`.
6. Build output directory: `dist`.
7. اضغط Save and Deploy. سيعطيك Cloudflare رابطاً على نطاق `pages.dev`.

## Netlify
1. ارفع المشروع إلى GitHub.
2. من Netlify اختر Add new site ثم Import an existing project.
3. اختر المستودع؛ إعدادات البناء موجودة في `netlify.toml` (build: `npm run build`, publish: `dist`).
4. اضغط Deploy site لتحصل على رابط `netlify.app`.

لا يمكن إكمال خطوة الربط والنشر من هذه البيئة دون تسجيل دخولك أو تفويض حساب الاستضافة. لا تضع كلمات مرورك أو رموز الدخول داخل المحادثة.
