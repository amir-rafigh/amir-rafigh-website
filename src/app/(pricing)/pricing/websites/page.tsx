import type { Metadata } from "next";
import { siteName } from "@/config/site";

export const metadata: Metadata = {
  title: `تعرفه وب‌سایت‌ها و منوهای دیجیتال | ${siteName.fa}`,
  description: "تعرفه طراحی منوی رستوران با قالب آماده و اختصاصی، پنل مدیریت و امکانات ثانویه به همراه خدمات خرید و تمدید.",
  alternates: { canonical: "/pricing/websites", languages: { fa: "/pricing/websites" } },
};

export { default } from "@/features/pricing/components/websites-page";
