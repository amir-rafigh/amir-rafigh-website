import type { Metadata } from "next";
import { siteName } from "@/config/site";

export const metadata: Metadata = {
  title: `سامانه‌های جامع و سفارشی | ${siteName.fa}`,
  description: "طراحی سامانه‌های جامع با مدیریت یکپارچه و برآورد اختصاصی بر اساس نیازهای پروژه.",
  alternates: { canonical: "/pricing/platforms", languages: { fa: "/pricing/platforms" } },
};

export { default } from "@/features/pricing/components/platforms-page";
