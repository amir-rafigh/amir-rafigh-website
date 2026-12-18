import Link from "next/link";
import { PricingCategoryNavigation } from "@/features/pricing/components/pricing-category-navigation";
export default function PlatformsPricingPage() {
  return (
    <main id="pricing-content" className="pricing-main" tabIndex={-1}>
      <PricingCategoryNavigation current="platforms" />
      <section className="pricing-intro" aria-labelledby="platforms-title">
        <div>
          <p className="pricing-eyebrow">مدیریت یکپارچه، متناسب با فرایندهای کسب‌وکار</p>
          <h1 id="platforms-title">سامانه‌های جامع و سفارشی</h1>
          <p className="pricing-description">راهکارهایی با ماژول‌های مرتبط، سطح دسترسی کاربران و گردش‌کارهای اختصاصی.</p>
        </div>
      </section>
      <section className="pricing-platformPanel" aria-labelledby="estimate-title">
        <p className="pricing-eyebrow">نحوه محاسبه هزینه</p>
        <h2 id="estimate-title">برآورد اختصاصی بر اساس نیاز پروژه</h2>
        <p>تعرفه پس از مشخص‌شدن ماژول‌ها، نقش‌های کاربری، گردش‌کارها و اتصال به سرویس‌های دیگر تعیین می‌شود. در جلسه بررسی نیازها، محدوده پروژه، زمان‌بندی و هزینه اجرا مشخص خواهد شد.</p>
        <Link className="pricing-consultLink" href="/portfolio/fa#contact">گفت‌وگو درباره پروژه<span aria-hidden="true">←</span></Link>
      </section>
    </main>
  );
}
