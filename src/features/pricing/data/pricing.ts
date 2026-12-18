export type PricingIcon = "code" | "wordpress" | "calendar" | "chart" | "message" | "payment" | "globe" | "search";

export type PricingItem = {
  id: string;
  title: string;
  description: string;
  price: number;
  icon: PricingIcon;
};

// All prices are in toman.
export const readyTemplateServices: PricingItem[] = [
  {
    id: "static-restaurant-menu",
    title: "طراحی منوی استاتیک رستوران",
    description: "نمایش آبشاری دسته‌بندی‌ها، تصویر، نام و محتویات غذاها",
    price: 15_000_000,
    icon: "wordpress",
  },
  {
    id: "product-search",
    title: "جستجوی محصولات",
    description: "امکان جستجو در لیست محصولات و غذاها",
    price: 500_000,
    icon: "search",
  },
  {
    id: "ready-menu-admin",
    title: "پنل مدیریت منو",
    description: "مدیریت دسته‌بندی‌ها، حذف و افزودن غذاها و تصاویر آن‌ها",
    price: 4_500_000,
    icon: "code",
  },
  {
    id: "landing-contact-pages",
    title: "طراحی صفحات لندینگ و تماس با ما",
    description: "طراحی صفحات معرفی و ارتباط با رستوران",
    price: 8_000_000,
    icon: "code",
  },
];

export const customTemplateServices: PricingItem[] = [
  {
    id: "custom-menu-page",
    title: "طراحی صفحه منو",
    description: "طراحی اختصاصی صفحه منوی رستوران",
    price: 25_000_000,
    icon: "code",
  },
  {
    id: "custom-product-search",
    title: "جستجوی محصولات",
    description: "امکان جستجو در لیست محصولات و غذاها",
    price: 1_500_000,
    icon: "search",
  },
  {
    id: "custom-menu-admin",
    title: "پنل مدیریت منو",
    description: "مدیریت دسته‌بندی‌ها، حذف و افزودن غذاها و تصاویر آن‌ها",
    price: 5_000_000,
    icon: "code",
  },
  {
    id: "landing-contact-pages",
    title: "طراحی صفحات لندینگ و تماس با ما",
    description: "طراحی صفحات معرفی و ارتباط با رستوران",
    price: 10_000_000,
    icon: "code",
  },
];

export const additionalFeatures: PricingItem[] = [
  { id: "sms", title: "سیستم پیامک‌رسانی", description: "پیاده‌سازی اتصال به سرویس پیامک و ارسال اعلان‌ها", price: 4_500_000, icon: "message" },
  { id: "reservation", title: "سیستم رزرواسیون", description: "رزرو نوبت و مدیریت زمان‌بندی", price: 6_000_000, icon: "calendar" },
  { id: "payment", title: "درگاه پرداخت", description: "اتصال و راه‌اندازی پرداخت آنلاین", price: 9_000_000, icon: "payment" },
  { id: "survey", title: "نظرسنجی", description: "ساخت فرم و نمایش نتایج", price: 1_500_000, icon: "chart" },
  { id: "languages", title: "چندزبانه‌سازی", description: "افزودن زبان‌های انگلیسی و عربی", price: 1_000_000, icon: "globe" },
];

export const recurringServices: Omit<PricingItem, "price">[] = [
  { id: "domain", title: "خرید و تمدید دامنه", description: "ماهانه / سالانه", icon: "globe" },
  { id: "hosting", title: "خرید و تمدید سرور و هاست", description: "ماهانه / سالانه", icon: "code" },
  { id: "sms-subscription", title: "خرید و تمدید سرویس پیامک‌رسانی", description: "خرید و تمدید سرویس ارائه‌دهنده پیامک", icon: "message" },
];
