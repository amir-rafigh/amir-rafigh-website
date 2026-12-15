import type { profile as portfolioProfile } from "@/data/portfolio";

export function contactFile(profile: typeof portfolioProfile) {
  const familyName = profile.name.slice(profile.firstName.length).trim();
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${familyName};${profile.firstName};;;`,
    `FN:${profile.name}`,
    `TITLE:${profile.role}`,
    `TEL;TYPE=CELL:${profile.tel}`,
    `EMAIL:${profile.email}`,
    `URL:${profile.telegramUrl}`,
    `URL:${profile.instagramUrl}`,
    "END:VCARD",
    "",
  ].join("\r\n");

  return new Response(vcard, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="amir-rafigh.vcf"',
    },
  });
}
