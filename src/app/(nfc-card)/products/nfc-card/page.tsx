import { siteName } from "@/config/site";
import Hero from "@/features/nfc-card/components/introduction/hero";
import { introduction } from "@/features/nfc-card/data/introduction";

export const metadata = { title: `${introduction.pageTitle} | ${siteName.fa}` };

export default function NfcCardPage() {
  return (
    <main>
      <Hero />
    </main>
  );
}
