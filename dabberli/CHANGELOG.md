# CHANGELOG

1. تهيئة مشروع React + TypeScript + Vite + Tailwind + ESLint + Prettier + Jest/RTL — Implemented
2. Intro Animation (gear rotate + hands + heart + star) مع زر "تخطى" — Implemented (src/components/IntroAnimation.tsx)
3. ملف البيانات src/data/professions.json — Implemented
4. الصفحة الرئيسية مع Hero/CTA/بحث/تصنيفات/إحصائيات/كيف يعمل/Testimonials — Implemented (src/pages/Home.tsx)
5. Header مع شعار وبحث مركزي وزر اللغة والإشعارات وصورة الملف — Implemented (src/components/Header.tsx)
6. صفحات Auth (Login/Signup) والميكروكوبي المحدد — Implemented (src/pages/auth/*.tsx)
7. Marketplace بفلترة وقائمة طلبات وBadge توصية AI — Implemented (src/pages/Marketplace.tsx)
8. تفاصيل الطلب مع Sidebar أزرار وعرض العروض ونموذج العرض — Implemented (src/pages/RequestDetails.tsx)
9. إنشاء طلب بالحقول والترتيب والميكروكوبي والتحقق — Implemented (src/pages/CreateRequest.tsx)
10. الملف الشخصي Tabs وأزرار "تعديل الملف" و"أضف خدمة" و"ارفع وثائق" — Implemented (src/pages/Profile.tsx)
11. صفحة التحقق من الوثائق بحالات Pending/Approved/Rejected — Implemented (src/pages/Verification.tsx)
12. لوحة الإدارة بأقسام Users/Requests/Verifications/Site Stats وقائمة إجراءات — Implemented (src/pages/admin/AdminDashboard.tsx)
13. الرسائل والإشعارات — Implemented (src/pages/Messages.tsx, src/pages/Notifications.tsx)
14. صفحات إضافية: 404/Help/About/Contact/Privacy/Terms/FAQ — Implemented (src/pages/misc/*.tsx)
15. الأداء: lazy-load صور + WebP/AVIF + React.lazy + Suspense + useMemo/useCallback + تصغير — Implemented
16. الوصولية: aria-labels، تنقل كيبورد، prefers-reduced-motion — Implemented
17. الاختبارات: Header, JobCard, IntroAnimation — Implemented (src/__tests__)
18. CI: lint + test + build — Implemented (.github/workflows/ci.yml)
19. أزرار أساسية/ثانوية وكروت وفق تدرجات الألوان — Implemented (src/index.css utilities)

ملاحظات:
- جميع الإضافات الموسومة في الشيفرة بعلامة // Added based on conversation requirement أو // Fixed based on missing feature from conversation عند الاقتضاء.