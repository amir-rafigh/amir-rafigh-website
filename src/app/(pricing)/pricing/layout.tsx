import type { Metadata } from "next";
import Link from "next/link";
import { vazirmatn } from "@/app/fonts/vazirmatn";
import { siteName } from "@/config/site";
import "@/styles/base.css";
import "@/styles/persian.css";
import "@/features/pricing/styles/pricing.css";

export const metadata: Metadata = {
  title: `خدمات و تعرفه‌ها | ${siteName.fa}`,
  description: "انتخاب خدمات طراحی سامانه‌های جامع و سفارشی یا وب‌سایت‌ها و منوهای دیجیتال.",
  alternates: { canonical: "/pricing", languages: { fa: "/pricing" } },
};

export default function PricingLayout({ children }: LayoutProps<"/pricing">) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.className}>
      <body>
        <div className="pricing-page">
          <a className="skip-link" href="#pricing-content">رفتن به محتوای اصلی</a>
          <header className="pricing-header">
            <div className="pricing-headerMain">
              <Link className="pricing-brand" href="/" aria-label={`${siteName.fa} — خانه`}>
                <span aria-hidden="true" dir="ltr">AR<span>.</span></span>
              </Link>
              <nav className="pricing-navigation" aria-label="منوی اصلی">
                <Link href="/">خانه</Link>
                <Link href="/portfolio/fa#projects">نمونه‌کارها</Link>
                <Link href="/pricing">خدمات و تعرفه‌ها</Link>
              </nav>
            </div>
            <Link className="pricing-backLink" href="/portfolio/fa#projects">
              <span>بازگشت به نمونه‌کارها</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12H4m6-6-6 6 6 6" /></svg>
            </Link>
          </header>
          {children}
          <footer className="pricing-footer"><p>راهکار متناسب با نیاز شما، برآورد متناسب با پروژه شما</p></footer>
        </div>
      </body>
    </html>
  );
}
