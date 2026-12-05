import Link from "next/link";

const categories = [
  {
    href: "/pricing/platforms",
    number: "۰۱",
    title: "سامانه‌های جامع و سفارشی",
    description: "برای کسب‌وکارهایی که به مدیریت یکپارچه، نقش‌های کاربری و گردش‌کارهای اختصاصی نیاز دارند.",
    tags: ["پنل مدیریت جامع", "فرایندهای اختصاصی", "اتصال به سرویس‌ها"],
    pricing: "برآورد اختصاصی پس از بررسی نیازها",
    action: "آشنایی با خدمات و نحوه برآورد",
    icon: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="8.5" y="16" width="7" height="5" rx="1" /><path d="M6.5 10v3h11v-3M12 13v3" /></>,
  },
  {
    href: "/pricing/websites",
    number: "۰۲",
    title: "وب‌سایت‌ها و منوهای دیجیتال",
    description: "برای معرفی کسب‌وکار، نمایش منوی رستوران و کافه و مدیریت محتوا با امکانات مورد نیاز شما.",
    tags: ["قالب آماده یا اختصاصی", "منوی دیجیتال", "امکانات انتخابی"],
    pricing: "تعرفه مشخص برای خدمات و امکانات",
    action: "مشاهده خدمات و تعرفه‌ها",
    icon: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01M7 13h4m-4 3h7m3-3h.01m0 3h.01" /></>,
  },
];

export default function PricingPage() {
  return (
    <main id="pricing-content" className="pricing-main pricing-overview" tabIndex={-1}>
      <section className="pricing-intro" aria-labelledby="pricing-title">
        <div>
          <p className="pricing-eyebrow">هر پروژه، راهکار متناسب با خودش</p>
          <h1 id="pricing-title">خدمات و تعرفه‌ها</h1>
          <p className="pricing-description">برای مشاهده خدمات و نحوه محاسبه هزینه، نوع پروژه خود را انتخاب کنید.</p>
        </div>
      </section>
      <nav className="pricing-categoryGrid" aria-label="انتخاب نوع پروژه">
        {categories.map((category) => (
          <Link className="pricing-categoryCard" href={category.href} key={category.href}>
            <div className="pricing-cardTop">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{category.icon}</svg>
              <span aria-hidden="true">{category.number}</span>
            </div>
            <h2>{category.title}</h2>
            <p className="pricing-cardDescription">{category.description}</p>
            <ul className="pricing-cardTags">{category.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            <div className="pricing-cardBottom">
              <p>{category.pricing}</p>
              <span className="pricing-cardAction">{category.action}<span aria-hidden="true">←</span></span>
            </div>
          </Link>
        ))}
      </nav>
      <p className="pricing-overviewNote">نوع راهکار بر اساس امکانات و فرایندهای مورد نیاز انتخاب می‌شود؛ هر دو دسته می‌توانند طراحی اختصاصی داشته باشند.</p>
    </main>
  );
}
