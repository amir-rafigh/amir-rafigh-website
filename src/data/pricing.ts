export type PricingIcon = "code" | "wordpress" | "calendar" | "chart" | "message" | "payment" | "globe" | "search";

type PricingItem = {
  id: string;
  title: string;
  description: string;
  price: number;
  icon: PricingIcon;
};

// Sample amounts in toman. Update these values when the final tariffs are set.
export const websiteServices: (PricingItem & { includes: string })[] = [
  {
    id: "custom-website",
    title: "طراحی وب‌سایت با قالب اختصاصی",
    description: "طراحی متناسب با هویت برند شما",
    includes: "طراحی رابط کاربری، نسخه موبایل، راه‌اندازی",
    price: 45_000_000,
    icon: "code",
  },
  {
    id: "wordpress-website",
    title: "طراحی وب‌سایت با قالب آماده وردپرس",
    description: "راه‌اندازی سریع با قالب‌های موجود",
    includes: "نصب قالب، شخصی‌سازی، تنظیمات اولیه",
    price: 18_000_000,
    icon: "wordpress",
  },
];

export const additionalFeatures: PricingItem[] = [
  { id: "reservation", title: "رزرواسیون", description: "رزرو نوبت و مدیریت زمان‌بندی", price: 6_000_000, icon: "calendar" },
  { id: "survey", title: "نظرسنجی", description: "ساخت فرم و نمایش نتایج", price: 2_500_000, icon: "chart" },
  { id: "sms", title: "پیاده‌سازی سرویس پیامک", description: "اتصال به پنل پیامک و اعلان‌ها", price: 3_500_000, icon: "message" },
  { id: "payment", title: "درگاه پرداخت", description: "اتصال و راه‌اندازی پرداخت آنلاین", price: 2_000_000, icon: "payment" },
  { id: "languages", title: "چندزبانه‌سازی", description: "افزودن زبان دوم به وب‌سایت", price: 5_000_000, icon: "globe" },
  { id: "seo", title: "سئوی اولیه", description: "تنظیمات پایه برای موتورهای جستجو", price: 4_000_000, icon: "search" },
];
