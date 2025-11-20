# سیستم رزرو نوبت آنلاین پزشکی با هوش مصنوعی

## نمای کلی پروژه

این پروژه یک سیستم کامل رزرو نوبت آنلاین برای کلینیک پزشکی است که با هوش مصنوعی Gemini قدرت گرفته است. سیستم شامل پنل بیمار، پنل پزشکان و پنل مدیریت است.

## ویژگی‌های اصلی

### پنل بیمار
- جستجو و مشاهده پزشکان بر اساس تخصص
- دستیار هوشمند AI برای تشخیص تخصص مورد نیاز بر اساس علائم
- مشاهده پروفایل کامل پزشکان با نظرات بیماران
- رزرو آنلاین نوبت
- ثبت نظرات و امتیازدهی

### پنل پزشکان
- مشاهده نوبت‌های رزرو شده
- تایید یا لغو نوبت‌ها
- مدیریت زمان‌های در دسترس
- مشاهده نظرات و امتیاز

### پنل مدیریت
- آمار کلی نوبت‌ها
- مدیریت وضعیت نوبت‌ها
- تولید گزارش‌های هوشمند روزانه با AI

## معماری پروژه

### Backend (Node.js + Express)
- **فریمورک**: Express.js
- **پایگاه داده**: SQLite (better-sqlite3)
- **پورت**: 8000
- **API Endpoints**:
  - `/api/doctors` - مدیریت پزشکان
  - `/api/appointments` - مدیریت نوبت‌ها
  - `/api/reviews` - مدیریت نظرات
  - `/api/ai/analyze-symptoms` - تحلیل علائم با AI
  - `/api/ai/generate-report` - تولید گزارش روزانه

### Frontend (React + TypeScript + Vite)
- **فریمورک**: React 19
- **زبان**: TypeScript
- **ابزار Build**: Vite
- **پورت**: 5000
- **UI**: Tailwind CSS + Lucide Icons

### پایگاه داده
- **نوع**: SQLite
- **فایل**: `server/clinic.db`
- **جداول**:
  - `doctors` - اطلاعات پزشکان
  - `appointments` - نوبت‌های رزرو شده
  - `reviews` - نظرات بیماران

## ساختار فایل‌ها

```
├── server/
│   ├── server.js          # سرور Express
│   ├── database.js        # تنظیمات و schema دیتابیس
│   └── clinic.db          # فایل SQLite
├── components/
│   ├── AdminPanel.tsx
│   ├── DoctorCard.tsx
│   ├── DoctorDashboard.tsx
│   ├── DoctorProfile.tsx
│   └── SymptomChecker.tsx
├── services/
│   ├── apiService.ts      # سرویس ارتباط با API
│   └── geminiService.ts   # سرویس AI
├── App.tsx                # کامپوننت اصلی
├── types.ts               # تعاریف TypeScript
└── vite.config.ts         # تنظیمات Vite
```

## نصب و اجرا

### پیش‌نیازها
- Node.js 20+
- کلید API Gemini (برای ویژگی‌های AI)

### مراحل نصب
1. بسته‌ها قبلاً نصب شده‌اند
2. برای اجرا نیازی به کار خاصی ندارید - Workflow ها به صورت خودکار اجرا می‌شوند

### تنظیم کلید API
برای فعال‌سازی ویژگی‌های هوش مصنوعی، باید کلید API Gemini را در متغیر محیطی `GEMINI_API_KEY` تنظیم کنید.

## Workflows

دو workflow اصلی پروژه:

1. **Backend Server**: اجرای سرور Express روی پورت 8000
2. **Frontend**: اجرای Vite dev server روی پورت 5000

هر دو workflow به صورت خودکار راه‌اندازی می‌شوند.

## امنیت

- کلید API Gemini فقط در سمت سرور استفاده می‌شود
- تمام درخواست‌های AI از طریق backend پراکسی می‌شوند
- بررسی خطاها در تمام درخواست‌های API

## تغییرات اخیر

### 20 نوامبر 2025
- ساخت بک‌اند کامل با Express.js و SQLite
- پیاده‌سازی API endpoints برای CRUD operations
- اتصال فرانت‌اند به بک‌اند
- رفع مشکلات snake_case vs camelCase
- افزودن error handling به API calls
- حذف GEMINI_API_KEY از bundle فرانت‌اند
- تنظیم پورت فرانت‌اند روی 5000
- راه‌اندازی Workflow ها

## توسعه آینده

- افزودن احراز هویت
- ارسال پیامک تاییدیه
- پرداخت آنلاین
- تقویم نوبت‌دهی
- چت آنلاین با پزشک
