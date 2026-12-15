import type { Metadata } from "next";
import { vazirmatn } from "@/app/fonts/vazirmatn";
import { persianProfile } from "@/data/portfolio-locales";
import "../globals.css";
import "./persian.css";

export const metadata: Metadata = {
  title: `${persianProfile.name} | ${persianProfile.role}`,
  description: persianProfile.bio,
  alternates: { languages: { en: "/", fa: "/persian" } },
};

export default function PersianLayout({ children }: LayoutProps<"/persian">) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.className}>
      <body>{children}</body>
    </html>
  );
}
