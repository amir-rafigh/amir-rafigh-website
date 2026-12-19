import { contact } from "@/config/contact";
import { siteName } from "@/config/site";

export const footer = {
  description: "کارت ویزیت هوشمند برای اشتراک‌گذاری اطلاعات تماس، شبکه‌های اجتماعی و معرفی کسب‌وکار شما.",
  socialLabel: "شبکه‌های اجتماعی",
  quickLinksLabel: "دسترسی سریع به سایت",
  quickLinksTitle: "دسترسی سریع",
  contactTitle: "ارتباط با ما",
  copyright: `تمامی حقوق مادی و معنوی متعلق به ${siteName.fa} است.`,
  siteLinks: [
    { href: "/", label: "صفحه اصلی" },
    { href: "/portfolio/fa", label: "رزومه و نمونه‌کارها" },
    { href: "/pricing", label: "تعرفه خدمات" },
  ],
  socialLinks: [
    { href: contact.instagramUrl, label: "Instagram" },
    { href: contact.telegramUrl, label: "Telegram" },
    { href: contact.linkedinUrl, label: "LinkedIn" },
    { href: contact.githubUrl, label: "GitHub" },
  ],
} as const;
