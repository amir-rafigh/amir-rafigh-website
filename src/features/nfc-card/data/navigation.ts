export const productPath = "/products/nfc-card";

export const navigation = {
  brandLabel: "صفحه معرفی کارت NFC",
  label: "ناوبری محصول NFC",
  open: "باز کردن منو",
  close: "بستن منو",
  pending: "به‌زودی",
  pendingTitle: "به‌زودی فعال می‌شود",
  links: [
    { href: productPath, label: "معرفی محصول", available: true, primary: false },
    { href: `${productPath}/templates`, label: "نمونه قالب‌ها", available: false, primary: false },
    { href: `${productPath}/order`, label: "سفارش محصول", available: false, primary: true },
  ],
} as const;
