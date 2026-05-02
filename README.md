# 🛣 دَرْب AI — v3

منصة ذكاء الطرق الأولى عربياً · React 18 + Leaflet + Google Auth

---

## ⚡ تشغيل سريع (3 خطوات)

```bash
# 1. تثبيت المكتبات
npm install

# 2. تشغيل محلي
npm start
```

الموقع بيفتح تلقائياً على **http://localhost:3000**

---

## 🔑 حسابات الدخول (mock)

| الاسم | الإيميل | كلمة المرور |
|-------|---------|-------------|
| أحمد السيد | ahmed@example.com | darb123 |
| د. منى العتيبي | mona@example.com | darb123 |
| م. خالد الرشيد | khaled@example.com | darb123 |

أو سجّل حساب جديد من شاشة التسجيل.

---

## 🌐 Google Sign-In (اختياري)

لتفعيل Google popup الحقيقي، ضع Client ID في `.env.local`:

```
REACT_APP_GOOGLE_CLIENT_ID=xxxx.apps.googleusercontent.com
```

تاخده من [Google Cloud Console](https://console.cloud.google.com) ← APIs & Services ← Credentials ← Create OAuth 2.0 Client ID

لو تركته فارغ، الموقع يشتغل بـ mock fallback تلقائياً بدون أي مشكلة.

---

## 🚀 Build للـ Production

```bash
npm run build
```

الـ build بيتحط في مجلد `/build` — جاهز للرفع على Netlify / Vercel / أي static host.

### رفع على Netlify
الملف `netlify.toml` جاهز — بس اربط الـ repo وهيتبني تلقائياً.

---

## 📁 هيكل المشروع

```
src/
├── components/
│   ├── landing/        ← صفحة الـ Landing + AuthBox
│   ├── map/            ← MapCanvas (Leaflet)
│   ├── sidebar/        ← Left & Right sidebars
│   ├── layout/         ← Navbar + MobileNav
│   └── ...             ← Fleet, Parking, Gamification, ...
├── hooks/
│   ├── useAppState.js  ← كل الـ state المركزي
│   ├── useGoogleAuth.js← Google Identity Services hook
│   └── useTheme.js
├── services/
│   └── api.js          ← API layer (جاهز للربط بباك اند)
└── data/
    └── mockData.js     ← Mock DB + Auth Service
```

---

## 🔌 ربط باك اند حقيقي

1. في `Landing.jsx` — أزل تعليق `// [API]` وفعّل `authAPI`
2. في `useAppState.js` — نفس الشيء لـ `login/logout`
3. ضع `REACT_APP_API_URL` في `.env.local`
