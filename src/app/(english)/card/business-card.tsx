import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, InstagramIcon, PhoneIcon, TelegramIcon } from "@/components/portfolio-icons";
import { profile } from "@/data/portfolio";
import { persianProfile, portfolioCopy, type Locale } from "@/data/portfolio-locales";
import { vazirmatn } from "@/app/fonts/vazirmatn";
import { ShareCard } from "./share-card";
import "./card.css";

export const metadata: Metadata = {
  title: `${profile.name} | Digital Business Card`,
  description: `Save contact details for ${profile.name}, ${profile.role}.`,
  alternates: null,
};

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
      <path d="M3 21l1.4-5A9.3 9.3 0 1 1 8 19.6Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.2 7.1c.3-.3.6-.3 1-.3h.4c.3 0 .4.1.6.5l1 2.3c.1.3 0 .5-.2.7l-.8 1c-.2.2-.2.4 0 .6.9 1.5 2 2.4 3.5 3 .3.1.4.1.6-.1l1-1.3c.2-.2.4-.2.7-.1l2.1 1c.3.2.4.3.3.7-.1 1.6-1.8 2.5-3.1 2.3-2.2-.3-4.9-1.8-7-4.6C6.5 10.4 6.7 8.5 8.2 7.1Z" />
    </svg>
  );
}

export const persianMetadata: Metadata = {
  title: `${persianProfile.name} | کارت ویزیت دیجیتال`,
  description: `اطلاعات تماس ${persianProfile.name}، ${persianProfile.role} را ذخیره کنید.`,
  alternates: null,
};

function Cover() {
  return (
    <svg className="business-cover" viewBox="0 0 440 210" preserveAspectRatio="none" fill="none" aria-hidden="true">
      {Array.from({ length: 32 }, (_, i) => (
        <path
          key={i}
          stroke="currentColor"
          strokeWidth=".85"
          opacity={0.78 - i * 0.02}
          d={`M-5 ${78 + i * 3.6} C95 ${74 + i * 5} 142 ${215 - i * 5.2} 245 ${126 - i * 1.5} S366 ${104 + i * 3.6} 445 ${68 + i * 3.2}`}
        />
      ))}
    </svg>
  );
}

export function BusinessCard({ theme, locale = "en" }: { theme: "modern" | "minimal" | "luxury"; locale?: Locale }) {
  const fa = locale === "fa";
  const person = fa ? persianProfile : profile;
  const copy = portfolioCopy[locale];
  const socials = [
    { name: copy.telegram, href: profile.telegramUrl, Icon: TelegramIcon, color: "business-telegram" },
    { name: copy.instagram, href: profile.instagramUrl, Icon: InstagramIcon, color: "business-instagram" },
    { name: fa ? "واتس‌اپ" : "WhatsApp", href: `https://wa.me/${profile.tel.replace(/\D/g, "")}`, Icon: WhatsAppIcon, color: "business-whatsapp" },
  ];
  const phone = profile.tel.replace(/^(\+98)(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3 $4");

  return (
    <main className="business-page" data-theme={theme}>
      <article className="business-card" aria-labelledby="name">
        <Cover />
        <div className="business-toolbar">
          <Link href={fa ? "/persian" : "/"} aria-label={fa ? `نمونه‌کارهای ${person.name}` : `View ${person.name}’s portfolio`} prefetch={false}>
            <svg width="36" height="36" viewBox="0 0 48 48" fill="none" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m16 15-9 9 9 9m16-18 9 9-9 9" stroke="currentColor" />
              <path d="m27 13-6 22" stroke="var(--accent)" />
            </svg>
          </Link>
          <Link
            className={`business-language ${vazirmatn.className}`}
            href={`${fa ? "" : "/persian"}/card/${theme}`}
            hrefLang={fa ? "en" : "fa"}
            lang={fa ? "en" : "fa"}
            dir={fa ? "ltr" : "rtl"}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <ellipse cx="12" cy="12" rx="4" ry="10" />
              <path d="M2 12h20" />
            </svg>
            {fa ? "English" : "تبدیل به فارسی"}
          </Link>
          <ShareCard name={person.name} locale={locale} />
        </div>
        <div className="business-portrait">
          <Image {...person.portrait} alt={person.portrait.alt} sizes="320px" loading="eager" />
        </div>
        <h1 id="name">{person.name}</h1>
        <p className="business-role">{person.role}</p>
        <a className="business-phone" href={`tel:${profile.tel}`}>
          <PhoneIcon /> <bdi dir="ltr">{fa ? phone.replace(/\d/g, digit => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]) : phone}</bdi>
        </a>
        <a className="business-save" href={`${fa ? "/persian" : ""}/card/amir-rafigh.vcf`} download>
          <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" aria-hidden="true">
            <circle cx="9" cy="7" r="4" />
            <path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M19 7v6m-3-3h6" />
          </svg>
          {fa ? "ذخیره مخاطب" : "Save Contact"}
        </a>
        <nav className="business-socials" aria-label={fa ? "شبکه‌های اجتماعی" : "Social profiles"}>
          {socials.map(({ name, href, Icon, color }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer">
              <span className={color}><Icon /></span>
              {name}
              <ArrowUpRight />
            </a>
          ))}
        </nav>
      </article>
    </main>
  );
}
