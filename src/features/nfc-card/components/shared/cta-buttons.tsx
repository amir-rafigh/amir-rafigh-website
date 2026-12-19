import Link from "next/link";
import { cta } from "../../data/cta";
import { navigation } from "../../data/navigation";
import styles from "../../styles/cta-buttons.module.css";

type CtaProps = { disabled?: boolean };

function CtaLink({ item, variant, disabled = false }: CtaProps & {
  item: (typeof cta)[keyof typeof cta];
  variant: "primary" | "secondary";
}) {
  const className = `${styles.button} ${styles[variant]}`;
  if (disabled || !item.route.available) {
    return (
      <button type="button" className={className} disabled title={navigation.pendingTitle}>
        {item.label}
      </button>
    );
  }
  return <Link href={item.route.href} className={className}>{item.label}</Link>;
}

export function OrderButton(props: CtaProps) {
  return <CtaLink item={cta.order} variant="primary" {...props} />;
}

export function TemplatesButton(props: CtaProps) {
  return <CtaLink item={cta.templates} variant="secondary" {...props} />;
}

export function CtaButtons() {
  return (
    <div className={styles.group}>
      <OrderButton />
      <TemplatesButton />
    </div>
  );
}
