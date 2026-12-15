import { persianProfile } from "@/data/portfolio-locales";
import { contactFile } from "@/app/(english)/card/contact-file";

export function GET() {
  return contactFile(persianProfile);
}
