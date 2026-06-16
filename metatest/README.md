# MetaTest — پروتوتایپ بصری

پلتفرم مدیریت کنکور | MetaTest Visual Prototype

## اجرای محلی

```bash
npm install
npm run dev
```

سپس مرورگر را روی `http://localhost:3000` باز کنید.

---

## اکانت‌های دمو

| نقش | شماره موبایل | رمز عبور |
|-----|-------------|---------|
| دانش‌آموز | 09121234567 | student123 |
| معلم | 09129876543 | teacher123 |
| مشاور | 09125551234 | counselor123 |
| مدیر مدرسه | 09120001111 | admin123 |

یا از دکمه‌های **ورود سریع دمو** در صفحه لاگین استفاده کنید.

---

## آپلود پروژه روی GitHub

### ۱. ساخت مخزن جدید در GitHub

1. به [github.com](https://github.com) بروید و وارد حساب خود شوید.
2. روی دکمه **New** (یا **+** بالا) کلیک کنید.
3. نام مخزن را وارد کنید، مثلاً: `metatest`
4. visibility را روی **Public** یا **Private** تنظیم کنید.
5. **Initialize this repository with a README** را **غیر فعال** بگذارید.
6. روی **Create repository** کلیک کنید.

### ۲. آپلود پروژه

در پوشه پروژه دستورات زیر را اجرا کنید:

```bash
git init
git add .
git commit -m "feat: MetaTest visual prototype"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/metatest.git
git push -u origin main
```

`YOUR_USERNAME` را با نام کاربری GitHub خود جایگزین کنید.

---

## دیپلوی روی Vercel

### روش ۱ — از طریق وبسایت Vercel (ساده‌تر)

1. به [vercel.com](https://vercel.com) بروید و با حساب GitHub وارد شوید.
2. روی **Add New → Project** کلیک کنید.
3. مخزن `metatest` را از لیست پیدا کرده و **Import** کنید.
4. تنظیمات پیش‌فرض را تغییر ندهید (Vercel Next.js را تشخیص می‌دهد).
5. روی **Deploy** کلیک کنید.
6. پس از چند دقیقه، یک URL عمومی مثل `https://metatest-xxx.vercel.app` دریافت می‌کنید.

### روش ۲ — از طریق CLI

```bash
npm install -g vercel
vercel login
vercel
```

دستورالعمل‌های CLI را دنبال کنید. در پایان یک URL عمومی دریافت خواهید کرد.

---

## ساختار پروژه

```
src/
├── app/
│   ├── login/           # صفحه ورود
│   ├── student/         # داشبورد دانش‌آموز
│   ├── teacher/         # داشبورد معلم
│   ├── counselor/       # داشبورد مشاور
│   └── admin/           # داشبورد مدیر مدرسه
└── components/
    ├── Sidebar.tsx       # منوی کناری
    ├── Topbar.tsx        # نوار بالا
    ├── StatCard.tsx      # کارت آمار
    └── DashboardLayout.tsx # لایه‌بندی اصلی
```

---

## تکنولوژی

- **Next.js 15** + TypeScript
- **Tailwind CSS** (RTL)
- **Recharts** برای نمودارها
- **Lucide React** برای آیکون‌ها
- **Vazirmatn** فونت فارسی از Google Fonts
- داده‌های mock (بدون بکند یا دیتابیس)
