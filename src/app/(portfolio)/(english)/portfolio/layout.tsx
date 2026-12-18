import type { Metadata } from "next";
import localFont from "next/font/local";
import { profile } from "@/features/portfolio/data/portfolio";
import "@/styles/base.css";
import "@/features/portfolio/styles/portfolio.css";

const montserrat = localFont({
  src: "../../../fonts/montserrat.woff2",
  weight: "400 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: [profile.name, profile.role].join(" | "),
  description: "Explore the work, services, and projects of " + profile.name + ".",
  alternates: { languages: { en: "/portfolio", fa: "/portfolio/fa" } },
};

export default function RootLayout({ children }: LayoutProps<"/portfolio">) {
  return (
    <html lang="en" dir="ltr" className={montserrat.className}>
      <body>{children}</body>
    </html>
  );
}
