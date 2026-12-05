import type { Metadata } from "next";
import Link from "next/link";
import { additionalFeatures, websiteServices, type PricingIcon } from "@/data/pricing";
import { persianProfile } from "@/data/portfolio-locales";
import "./pricing.css";

export const metadata: Metadata = {
  title: `خدمات و تعرفه‌ها | ${persianProfile.name}`,
  description: "خدمات طراحی وب‌سایت با قالب اختصاصی و وردپرس، به همراه تعرفه نمونه امکانات افزوده.",
  alternates: { canonical: "/persian/pricing", languages: { fa: "/persian/pricing" } },
};

function Icon({ name }: { name: PricingIcon | "info" | "arrow" }) {
  const artwork = {
    code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18" />,
    wordpress: <><circle cx="12" cy="12" r="10" /><path d="m4 8 4 11 4-10 4 10 4-11M3 8h5m2 0h5m-1 0 3 9" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v5m10-5v5M3 11h18m-13 5h3" /></>,
    chart: <path d="M3 21h18M6 17v-5m6 5V7m6 10V3" />,
    message: <path d="M21 11.5a8.5 8.5 0 0 1-9 8.5 10 10 0 0 1-4-.8L3 21l1.8-5A8 8 0 0 1 3 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z" />,
    payment: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h3" /></>,
    globe: <><circle cx="12" cy="12" r="10" /><ellipse cx="12" cy="12" rx="4" ry="10" /><path d="M3 8h18M3 16h18" /></>,
    search: <><circle cx="10.5" cy="10.5" r="7.5" /><path d="m16 16 6 6" /></>,
    info: <><circle cx="12" cy="12" r="10" /><path d="M12 11v6m0-10v.01" /></>,
    arrow: <path d="M20 12H4m6-6-6 6 6 6" />,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {artwork[name]}
    </svg>
  );
}

const priceFormatter = new Intl.NumberFormat("fa-IR");

function Price({ amount, startingFrom = false }: { amount: number; startingFrom?: boolean }) {
  return (
    <span className="pricing-price">
      {startingFrom && <span>از</span>}
      <strong><bdi>{priceFormatter.format(amount)}</bdi></strong>
      <span>تومان</span>
    </span>
  );
}

export default function PricingPage() {
  return (
    <div className="pricing-page">
      <a className="skip-link" href="#pricing-content">رفتن به محتوای اصلی</a>
      <header className="pricing-header">
        <div className="pricing-headerMain">
          <Link className="pricing-brand" href="/persian" aria-label={`${persianProfile.name} — خانه`}>
            <span aria-hidden="true" dir="ltr">AR<span>.</span></span>
          </Link>
          <nav className="pricing-navigation" aria-label="منوی اصلی">
            <Link href="/persian">خانه</Link>
            <Link href="/persian#projects">نمونه‌کارها</Link>
            <Link href="/persian/pricing" aria-current="page">خدمات و تعرفه‌ها</Link>
          </nav>
        </div>
        <Link className="pricing-backLink" href="/persian#projects">
          <span>بازگشت به نمونه‌کارها</span><Icon name="arrow" />
        </Link>
      </header>

      <main id="pricing-content" className="pricing-main" tabIndex={-1}>
        <section className="pricing-intro" aria-labelledby="pricing-title">
          <div>
            <p className="pricing-eyebrow">شفاف، منعطف، متناسب با پروژه شما</p>
            <h1 id="pricing-title">خدمات و تعرفه‌ها</h1>
            <p className="pricing-description">ابتدا نوع وب‌سایت را انتخاب کنید، سپس امکانات مورد نیاز را اضافه کنید.</p>
          </div>
          <p className="pricing-sampleBadge"><span aria-hidden="true" />قیمت‌ها نمونه هستند</p>
        </section>

        <section className="pricing-section" aria-labelledby="website-services-title">
          <h2 id="website-services-title"><span className="pricing-sectionNumber" aria-hidden="true">۰۱</span>طراحی و راه‌اندازی وب‌سایت</h2>
          <div className="pricing-tableFrame">
            <table className="pricing-table">
              <caption className="sr-only">خدمات طراحی وب‌سایت و تعرفه پایه نمونه به تومان</caption>
              <thead><tr><th scope="col">نوع خدمت</th><th scope="col">شامل</th><th scope="col">تعرفه پایه</th></tr></thead>
              <tbody>
                {websiteServices.map((service) => (
                  <tr key={service.id}>
                    <th scope="row">
                      <div className="pricing-serviceName">
                        <Icon name={service.icon} />
                        <div><span className="pricing-itemTitle">{service.title}</span><p className="pricing-itemDescription">{service.description}</p></div>
                      </div>
                    </th>
                    <td className="pricing-detail">{service.includes}</td>
                    <td><Price amount={service.price} startingFrom /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pricing-tableNote">مبلغ نهایی بر اساس تعداد صفحات و نیازهای پروژه مشخص می‌شود.</p>
        </section>

        <section className="pricing-section" aria-labelledby="features-title">
          <h2 id="features-title"><span className="pricing-sectionNumber" aria-hidden="true">۰۲</span>امکانات افزوده</h2>
          <p className="pricing-sectionSubtitle">قابل افزودن به سرویس انتخابی</p>
          <div className="pricing-tableFrame">
            <table className="pricing-table">
              <caption className="sr-only">امکانات افزوده و تعرفه نمونه هر امکان به تومان</caption>
              <thead><tr><th scope="col">امکانات</th><th scope="col">توضیحات</th><th scope="col">تعرفه نمونه</th></tr></thead>
              <tbody>
                {additionalFeatures.map((feature) => (
                  <tr key={feature.id}>
                    <th scope="row"><div className="pricing-serviceName"><Icon name={feature.icon} /><span className="pricing-itemTitle">{feature.title}</span></div></th>
                    <td className="pricing-detail">{feature.description}</td>
                    <td><Price amount={feature.price} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="pricing-notice" aria-label="توضیحات تعرفه‌ها">
          <Icon name="info" />
          <p>تمام مبالغ نمونه و به تومان هستند. هزینه دامنه، هاست و مصرف پیامک جداگانه محاسبه می‌شود.</p>
        </aside>
      </main>

      <footer className="pricing-footer">
        <p>انتخاب خدمت + امکانات مورد نیاز = برآورد پروژه</p>
      </footer>
    </div>
  );
}
