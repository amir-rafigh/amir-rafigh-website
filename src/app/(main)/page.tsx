import Link from "next/link";
import { PortfolioAnchor } from "@/components/portfolio-anchor";
import { siteName } from "@/config/site";

export const metadata = { title: siteName.fa + " | توسعه وب و محصولات دیجیتال" };

export default function Home() {
  return (
    <main className="intro">
      <PortfolioAnchor />
      <h1>{siteName.fa}</h1>
      <p>توسعه‌دهنده وب و طراح محصولات دیجیتال</p>
      <nav aria-label="بخش‌های سایت">
        <Link href="/portfolio/fa">رزومه و نمونه‌کارها</Link>
        <Link href="/pricing">خدمات و تعرفه‌ها</Link>
        <Link href="/products/nfc-card">کارت ویزیت هوشمند NFC</Link>
        <Link href="/portfolio" lang="en">English portfolio</Link>
      </nav>
    </main>
  );
}
