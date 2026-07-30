# MK NOVA STUDIO — معرض إعلانات سينمائية

موقع معرض فاخر لعرض الإعلانات فقط. لا متجر، لا سلّة، لا دفع.
مبني على **Next.js 14 (App Router)** + **TypeScript** + **Tailwind CSS**، عربي بالكامل باتجاه RTL، وجاهز للنشر على Vercel بلا إعدادات إضافية.

---

## التشغيل محليًا

```bash
npm install
npm run dev
```

ثم افتح `http://localhost:3000`.

أوامر أخرى:

```bash
npm run build   # بناء الإنتاج
npm run start   # تشغيل نسخة الإنتاج
npm run lint    # فحص الأخطاء
```

> المشروع لا يعتمد على أي مكتبة خارجية غير Next وReact وTailwind. كل الحركة والانتقالات مكتوبة بـ CSS و IntersectionObserver.

---

## النشر على Vercel

1. ارفع المجلد إلى مستودع على GitHub.
2. من لوحة Vercel: **Add New → Project** ثم اختر المستودع.
3. Vercel يتعرّف على Next.js تلقائيًا — لا تغيّر أي إعداد بناء.
4. (اختياري) أضف متغيّر البيئة:

   | المفتاح | القيمة |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | رابط موقعك النهائي، مثلًا `https://mknova.studio` |

5. **Deploy**.

أو من الطرفية مباشرة:

```bash
npm i -g vercel
vercel
vercel --prod
```

---

## هيكل المشروع

```
mk-nova-studio/
├── package.json
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── .eslintrc.json
├── .env.example
├── public/
│   └── robots.txt
└── src/
    ├── app/
    │   ├── layout.tsx            # الجذر: RTL، الخطوط، الهيدر والفوتر
    │   ├── globals.css           # الأساس، حبيبات الفيلم، تقليل الحركة
    │   ├── page.tsx              # الرئيسية
    │   ├── not-found.tsx         # صفحة 404
    │   ├── sitemap.ts            # خريطة الموقع
    │   ├── work/
    │   │   ├── page.tsx          # فهرس الأعمال
    │   │   └── [slug]/page.tsx   # صفحة العمل الواحد
    │   ├── studio/page.tsx       # عن الاستوديو والمراحل والمعايير
    │   └── contact/page.tsx      # التواصل
    ├── components/
    │   ├── SiteHeader.tsx        # التنقّل + قائمة الهاتف
    │   ├── SiteFooter.tsx
    │   ├── Gate.tsx              # شاشة العرض (العنصر المميّز)
    │   ├── GateFrame.tsx         # علامات الزوايا السينمائية
    │   ├── Timecode.tsx          # قارئ تايم كود حيّ 24 إطار/ث
    │   ├── Poster.tsx            # غلاف بديل يُرسم بالـ CSS
    │   ├── ReelIndex.tsx         # قائمة الأعمال + البوابة الثابتة
    │   ├── ShotList.tsx          # قائمة اللقطات المرقّمة
    │   ├── SpecStrip.tsx         # شريط المواصفات المتحرّك
    │   ├── Reveal.tsx            # كشف عند التمرير
    │   └── BriefForm.tsx         # نموذج الطلب
    ├── data/
    │   ├── site.ts               # اسم الاستوديو والتواصل والتنقّل
    │   └── projects.ts           # كل الأعمال
    └── lib/
        └── utils.ts
```

---

## كيف تضيف عملًا جديدًا

كل المحتوى في ملف واحد: `src/data/projects.ts`.

1. ضع الفيديو في `public/video/my-ad.mp4` وصورة الغلاف في `public/poster/my-ad.jpg`.
2. انسخ القالب المعلّق في أسفل الملف وأضفه إلى مصفوفة `projects`.
3. املأ `video` و `poster` بالمسارين.

الصفحة والمسار `/work/my-ad` وخريطة الموقع تُنشأ تلقائيًا.

**لا صور؟ لا مشكلة.** إن تركت `poster` و`video` فارغين، يرسم `Poster.tsx` غلافًا متدرّجًا من لوني المشروع في `tone` — يبقى المعرض مكتمل الشكل قبل رفع أي أصول.

---

## كيف تغيّر الهوية

| ما تريد تغييره | الملف |
|---|---|
| اسم الاستوديو، البريد، الهاتف، المدينة، الروابط الاجتماعية | `src/data/site.ts` |
| روابط القائمة العلوية | `src/data/site.ts` ← `nav` |
| شريط المواصفات المتحرّك | `src/data/site.ts` ← `specStrip` |
| الألوان | `tailwind.config.ts` ← `colors` |
| الخطوط | `src/app/layout.tsx` |
| الأعمال | `src/data/projects.ts` |

### اللوحة اللونية

| الاسم | القيمة | الاستعمال |
|---|---|---|
| `ink` | `#0A0C10` | خلفية القاعة المظلمة |
| `panel` | `#12151C` | البطاقات والحقول |
| `line` | `#1E232D` | كل الخطوط الفاصلة |
| `bone` | `#EDE7DA` | النصوص |
| `brass` | `#C8A45D` | النحاس — اللون المميّز |
| `glow` | `#F0D28C` | توهّج التفاعل |
| `dailies` | `#6E8CA8` | البيانات التقنية |

### الخطوط

- **Reem Kufi** — العناوين فقط.
- **IBM Plex Sans Arabic** — النصوص والواجهة.
- **IBM Plex Mono** — التايم كود والنسب والمواصفات.

---

## ملاحظات

- الموقع يحترم `prefers-reduced-motion`: تتوقّف الحبيبات والانتقالات وقارئ التايم كود.
- التنقّل بلوحة المفاتيح مدعوم، مع حلقة تركيز نحاسية ورابط «تخطَّ إلى المحتوى».
- نموذج التواصل بلا خادم: يفتح رسالة جاهزة في بريد الزائر. لربطه بخدمة فعلية (Resend أو Formspree)، عدّل `BriefForm.tsx` وحده.
- كل الصفحات ثابتة (SSG) — سريعة ورخيصة على Vercel.
