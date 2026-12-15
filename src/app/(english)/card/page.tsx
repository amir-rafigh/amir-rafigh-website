import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, InstagramIcon, PhoneIcon, TelegramIcon } from "@/components/portfolio-icons";
import { profile } from "@/data/portfolio";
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

const socials = [
  { name: "Telegram", href: profile.telegramUrl, Icon: TelegramIcon, color: "business-telegram" },
  { name: "Instagram", href: profile.instagramUrl, Icon: InstagramIcon, color: "business-instagram" },
  { name: "WhatsApp", href: `https://wa.me/${profile.tel.replace(/\D/g, "")}`, Icon: WhatsAppIcon, color: "business-whatsapp" },
];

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

export default function CardPage() {
  const phone = profile.tel.replace(/^(\+98)(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3 $4");

  return (
    <main className="business-page">
      <article className="business-card" aria-labelledby="name">
        <Cover />
        <div className="business-toolbar">
          <Link href="/" aria-label={`View ${profile.name}’s portfolio`} prefetch={false}>
            <svg width="36" height="36" viewBox="0 0 48 48" fill="none" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m16 15-9 9 9 9m16-18 9 9-9 9" stroke="currentColor" />
              <path d="m27 13-6 22" stroke="var(--accent)" />
            </svg>
          </Link>
          <ShareCard name={profile.name} />
        </div>
        <div className="business-portrait">
          <Image {...profile.portrait} alt={profile.portrait.alt} sizes="320px" loading="eager" />
        </div>
        <h1 id="name">{profile.name}</h1>
        <p className="business-role">{profile.role}</p>
        <a className="business-phone" href={`tel:${profile.tel}`}>
          <PhoneIcon /> {phone}
        </a>
        <a className="business-save" href="/card/amir-rafigh.vcf" download>
          <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" aria-hidden="true">
            <circle cx="9" cy="7" r="4" />
            <path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M19 7v6m-3-3h6" />
          </svg>
          Save Contact
        </a>
        <nav className="business-socials" aria-label="Social profiles">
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
