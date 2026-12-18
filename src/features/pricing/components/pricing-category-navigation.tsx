import Link from "next/link";

export function PricingCategoryNavigation({ current }: { current: "platforms" | "websites" }) {
  return (
    <nav className="pricing-categoryNavigation" aria-label="دسته‌بندی خدمات">
      <Link href="/pricing">همه خدمات</Link>
      <Link href="/pricing/platforms" aria-current={current === "platforms" ? "page" : undefined}>سامانه‌های جامع و سفارشی</Link>
      <Link href="/pricing/websites" aria-current={current === "websites" ? "page" : undefined}>وب‌سایت‌ها و منوهای دیجیتال</Link>
    </nav>
  );
}
