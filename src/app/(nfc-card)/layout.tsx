import { vazirmatn } from "@/app/fonts/vazirmatn";
import "@/styles/base.css";
import "@/styles/persian.css";
import "@/styles/intro.css";

export default function NfcCardLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.className}>
      <body>{children}</body>
    </html>
  );
}
