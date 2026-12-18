import type { Metadata } from "next";
import { vazirmatn } from "@/app/fonts/vazirmatn";
import { persianProfile } from "@/features/portfolio/data/portfolio-locales";
import "@/styles/base.css";
import "@/features/portfolio/styles/portfolio.css";
import "@/styles/persian.css";
import "@/features/portfolio/styles/persian.css";

export const metadata: Metadata = {
  title: `${persianProfile.name} | ${persianProfile.role}`,
  description: persianProfile.bio,
  alternates: { languages: { en: "/portfolio", fa: "/portfolio/fa" } },
};

export default function PersianLayout({ children }: LayoutProps<"/portfolio/fa">) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.className}>
      <body>{children}</body>
    </html>
  );
}
