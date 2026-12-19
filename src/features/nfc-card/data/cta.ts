import { navigation } from "./navigation";

export const cta = {
  order: { label: "سفارش NFC کارت", route: navigation.links[2] },
  templates: { label: "مشاهده قالب‌ها", route: navigation.links[1] },
} as const;
