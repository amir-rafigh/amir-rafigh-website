import { introduction } from "../../data/introduction";
import styles from "../../styles/hero.module.css";
import { CtaButtons } from "../shared/cta-buttons";
import NfcDemo from "./nfc-demo";

export default function Hero() {
  const { title, highlight, description } = introduction.hero;

  return (
    <section className={styles.hero} aria-labelledby="nfc-title">
      <div className={styles.copy}>
        <h1 id="nfc-title">{title} <bdi>{highlight}</bdi></h1>
        <p>{description}</p>
        <div className={styles.actions}>
          <CtaButtons />
        </div>
      </div>
      <NfcDemo />
    </section>
  );
}
