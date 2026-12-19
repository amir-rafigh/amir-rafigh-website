import type { ReactNode } from "react";
import Header from "@/features/nfc-card/components/shared/header";
import Footer from "@/features/nfc-card/components/shared/footer";
import styles from "@/features/nfc-card/styles/shared.module.css";

export default function NfcProductLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.layout}>
      <Header />
      <div className={styles.content}>{children}</div>
      <Footer />
    </div>
  );
}
