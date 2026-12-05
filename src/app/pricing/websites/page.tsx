import type { Metadata } from "next";
import { additionalFeatures, customTemplateServices, readyTemplateServices, recurringServices, type PricingIcon } from "@/data/pricing";
import { PricingCategoryNavigation } from "@/components/pricing-category-navigation";
import { persianProfile } from "@/data/portfolio-locales";

export const metadata: Metadata = {
  title: `تعرفه وب‌سایت‌ها و منوهای دیجیتال | ${persianProfile.name}`,
  description: "تعرفه طراحی منوی رستوران با قالب آماده و اختصاصی، پنل مدیریت و امکانات ثانویه به همراه خدمات خرید و تمدید.",
  alternates: { canonical: "/pricing/websites", languages: { fa: "/pricing/websites" } },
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

function Price({ amount }: { amount: number }) {
  return (
    <span className="pricing-price">
      <strong><bdi>{priceFormatter.format(amount)}</bdi></strong>
      <span>تومان</span>
    </span>
  );
}

const serviceSections = [
  { id: "ready-template", number: "۰۱", title: "طراحی وب‌سایت با قالب آماده", subtitle: "منوی رستوران با استفاده از قالب‌های موجود", items: readyTemplateServices },
  { id: "custom-template", number: "۰۲", title: "طراحی وب‌سایت با قالب اختصاصی", subtitle: "طراحی متناسب با هویت برند و نیازهای رستوران", items: customTemplateServices },
  { id: "features", number: "۰۳", title: "امکانات ثانویه", subtitle: "قابل افزودن به سرویس انتخابی", items: additionalFeatures },
];

export default function PricingPage() {
  return (
      <main id="pricing-content" className="pricing-main" tabIndex={-1}>
        <PricingCategoryNavigation current="websites" />
        <section className="pricing-intro" aria-labelledby="pricing-title">
          <div>
            <p className="pricing-eyebrow">شفاف، منعطف، متناسب با پروژه شما</p>
            <h1 id="pricing-title">وب‌سایت‌ها و منوهای دیجیتال</h1>
            <p className="pricing-description">ابتدا نوع وب‌سایت را انتخاب کنید، سپس امکانات مورد نیاز را اضافه کنید.</p>
          </div>
          <p className="pricing-currencyBadge"><span aria-hidden="true" />همه مبالغ به تومان</p>
        </section>

        {serviceSections.map((section) => (
          <section className="pricing-section" aria-labelledby={`${section.id}-title`} key={section.id}>
            <h2 id={`${section.id}-title`}><span className="pricing-sectionNumber" aria-hidden="true">{section.number}</span>{section.title}</h2>
            <p className="pricing-sectionSubtitle">{section.subtitle}</p>
            <div className="pricing-tableFrame">
              <table className="pricing-table">
                <caption className="sr-only">{section.title} و تعرفه هر خدمت به تومان</caption>
                <thead><tr><th scope="col">{section.id === "features" ? "امکانات" : "نوع خدمت"}</th><th scope="col">توضیحات</th><th scope="col">تعرفه</th></tr></thead>
                <tbody>
                  {section.items.map((service) => (
                    <tr key={service.id}>
                      <th scope="row"><div className="pricing-serviceName"><Icon name={service.icon} /><span className="pricing-itemTitle">{service.title}</span></div></th>
                      <td className="pricing-detail">{service.description}</td>
                      <td><Price amount={service.price} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        <section className="pricing-section" aria-labelledby="recurring-services-title">
          <h2 id="recurring-services-title"><span className="pricing-sectionNumber" aria-hidden="true">۰۴</span>خدمات خرید و تمدید</h2>
          <p className="pricing-sectionSubtitle">هزینه این خدمات جدا از طراحی و پیاده‌سازی محاسبه می‌شود.</p>
          <ul className="pricing-renewalList">
            {recurringServices.map((service) => (
              <li key={service.id}>
                <div className="pricing-serviceName"><Icon name={service.icon} /><span className="pricing-itemTitle">{service.title}</span></div>
                <p>{service.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <aside className="pricing-notice" aria-label="توضیحات تعرفه‌ها">
          <Icon name="info" />
          <p>تمام مبالغ به تومان هستند. هزینه خرید و تمدید دامنه، سرور و هاست، سرویس و مصرف پیامک جداگانه محاسبه می‌شود.</p>
        </aside>
      </main>
  );
}
