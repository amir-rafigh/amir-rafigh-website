import { profile } from "@/data/portfolio";
import { contactFile } from "../contact-file";

export function GET() {
  return contactFile(profile);
}
