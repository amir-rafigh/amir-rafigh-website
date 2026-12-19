"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import { navigation } from "../../data/navigation";
import styles from "../../styles/shared.module.css";

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  return (
    <div
      className={styles.navigation}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        className={styles.menuToggle}
        aria-label={open ? navigation.close : navigation.open}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.menuIcon} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
      <nav
        id={menuId}
        className={styles.nav}
        data-open={open}
        aria-label={navigation.label}
      >
        <ul className={styles.navList}>
          {navigation.links.map(({ href, label, available, primary }) => {
            const className = primary ? styles.orderLink : styles.navLink;

            return (
              <li key={href}>
                {available ? (
                  <Link
                    href={href}
                    className={className}
                    aria-current={pathname === href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </Link>
                ) : (
                  <span className={className} role="link" aria-disabled="true" title={navigation.pendingTitle}>
                    {label}
                    <small className={styles.pending}>{navigation.pending}</small>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
