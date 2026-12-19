import Link from "next/link";
import { contact } from "@/config/contact";
import { footer } from "../../data/footer";
import { productPath } from "../../data/navigation";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  TelegramIcon,
} from "@/components/contact-icons";
import styles from "../../styles/shared.module.css";

const socialIcons = {
  Instagram: InstagramIcon,
  Telegram: TelegramIcon,
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerGrid}>
          <div className={styles.brandColumn}>
            <Link href={productPath} className={styles.brand} dir="ltr" lang="en">
              NFC<span> Card</span>
            </Link>
            <p className={styles.description}>{footer.description}</p>
            <ul className={styles.socialList} aria-label={footer.socialLabel}>
              {footer.socialLinks.map(({ href, label }) => {
                if (!href) return null;
                const Icon = socialIcons[label];
                return (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                      <Icon />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label={footer.quickLinksLabel}>
            <h2 className={styles.footerHeading}>{footer.quickLinksTitle}</h2>
            <ul className={styles.footerLinks}>
              {footer.siteLinks.map(({ href, label }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="nfc-contact-heading">
            <h2 id="nfc-contact-heading" className={styles.footerHeading}>{footer.contactTitle}</h2>
            <ul className={styles.contactList}>
              {contact.tel && (
                <li>
                  <a href={`tel:${contact.tel}`}>
                    <PhoneIcon />
                    <bdi dir="ltr">{contact.tel}</bdi>
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`}>
                    <MailIcon />
                    <bdi dir="ltr">{contact.email}</bdi>
                  </a>
                </li>
              )}
            </ul>
          </section>
        </div>
        <div className={styles.copyright}>
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
