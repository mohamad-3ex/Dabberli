# CHANGELOG

1. إنشاء مشروع React + TypeScript + Vite مع Tailwind و ESLint و Prettier و Jest و RTL — Implemented
2. إضافة Intro Animation للشعار مع زر تخطي — Implemented
3. إنشاء الصفحات: Home, Auth (Login, Signup), Marketplace, Request Details, Create Request, Profile, Verify, Admin Dashboard, Messages, Notifications, Help, Terms, Privacy, About Us, Contact Us, FAQ, 404 — Implemented
4. إنشاء مكونات: IntroAnimation, Header, Footer, CategoryCard, JobCard, ProviderCard, GradientButton, Input, Modal, Toast, ParticlesBackground — Implemented
5. تدفقات التسجيل كمزوّد خدمة مع تحقق الوثائق — Implemented (واجهة فقط)
6. واجهة تعبئة الرصيد والدفع عبر MTN Cash و Syriatel Cash — Implemented (واجهة فقط، دون مفاتيح حقيقية)
7. الوصولية و pref-reduced-motion و lazy images — Implemented
8. البيانات: src/data/professions.json و mockUsers و mockRequests — Implemented (قائمة مبدئية قابلة للتوسعة)
9. اختبارات: Header, JobCard, IntroAnimation — Implemented (أساسية)
10. سكربتات npm: dev, build, preview, lint, test — Implemented
11. CI: GitHub Actions lint → test → build — Implemented
12. DELIVERY.md و README — Implemented
13. Microcopy عربي افتراضي + خيار إنجليزي — Implemented (بنية بسيطة i18n)
14. وصولية: aria-attributes و alt و prefers-reduced-motion — Implemented
15. Lighthouse مستهدف: أداء ≥85، وصولية ≥90 — Notes (يتأثر بمحتوى بيئة التشغيل)

Notes:
- لا توجد مفاتيح دفع حقيقية. استخدم `.env.example` كمرجع.
- بعض المحتوى نصي/توضيحي ويمكن توسيعه لاحقًا.

Fixed based on missing feature from conversation
- استبدال صور JobCard بمكون LazyImage مع دعم IntersectionObserver — Implemented
- إزالة line-clamp غير الضرورية لضمان توافق Tailwind الافتراضي — Implemented