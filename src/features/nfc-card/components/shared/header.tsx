import Link from "next/link";
import { navigation, productPath } from "../../data/navigation";
import Navigation from "./navigation";
import styles from "../../styles/shared.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link
          href={productPath}
          className={styles.brand}
          aria-label={navigation.brandLabel}
          dir="ltr"
          lang="en"
        >
          NFC<span> Card</span>
        </Link>
        <Navigation />
      </div>
    </header>
  );
}
