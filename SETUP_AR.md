# خطوات تشغيل البورتفوليو — ELARABY

## 1. فك الضغط وافتح المجلد في Visual Studio
- فك ملف `elaraby-portfolio.zip` في مكان ثابت، مثلاً `C:\projects\elaraby-portfolio`
- افتح المجلد ده في Visual Studio (الـ IDE البنفسجي)

## 2. ثبّت الحزم (مرة واحدة بس)
افتح التيرمينال جوه Visual Studio (Terminal → New Terminal) واكتب:
```bash
npm install
```
هياخد دقيقة أو اتنين، وهينزّل `node_modules`.

## 3. شغّل الموقع
```bash
npm run dev
```
افتح المتصفح على: http://localhost:3000

## 4. فورم التواصل (Formspree) — مهم
الفورم مش هيبعت إيميلات لحد ما تظبط الخدمة:
1. اعمل حساب مجاني على https://formspree.io
2. اعمل Form جديد، وخد لينك الـ Endpoint بتاعه
3. اعمل ملف اسمه `.env.local` في جذر المشروع، واكتب فيه:
```
FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxx
```
4. أعد تشغيل `npm run dev`

من غير الخطوة دي، الفورم هيرجع خطأ 503 وهيطلع لينك الإيميل المباشر بدل الإرسال.

## 5. النشر على الإنترنت (Vercel)
1. ارفع المشروع على GitHub
2. من https://vercel.com/new اعمل Import للريبو
3. ضيف متغير البيئة `FORMSPREE_ENDPOINT` في إعدادات المشروع
4. Deploy — وهيطلعلك لينك عام للموقع

## ملاحظات
- ملف `globals.css` فيه سطر `@import "tailwindcss";` في أوله — ده ضروري عشان
  كلاس `antialiased` وباقي كلاسات Tailwind تشتغل.
- الـ README الافتراضي بتاع create-next-app اتبدل بملف README خاص بالمشروع.
- الفورم فيه حماية من السبام: حقل Honeypot مخفي + حد 3 إرسالات كل 10 دقايق لنفس الـ IP.

## فحص الجودة (اتعملت وعدّت كلها بتاريخ 29-11-2026)
```bash
npm run lint        # صفر أخطاء
npm run typecheck   # صفر أخطاء TypeScript
npm run build       # بناء إنتاجي ناجح — الصفحة الرئيسية Static والـ API Dynamic
```
