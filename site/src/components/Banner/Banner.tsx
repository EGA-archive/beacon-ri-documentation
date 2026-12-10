import type { ReactNode } from "react";
import Icon, { type IconName } from "../Icon/Icon";
import styles from "./Banner.module.css";

type BannerProps = {
  icon: IconName;
  title: string;
  /** Path to a QR code image shown under the link. */
  qr: string;
  qrAlt: string;
  /** Usually the link, written in MDX. */
  children: ReactNode;
};

/**
 * A call-to-action box: icon, message, link, then "or scan this QR" and the
 * QR code. Inside a <CardGrid> it is a card two columns wide (design:
 * Resources, 2026-12-10).
 */
export default function Banner({ icon, title, qr, qrAlt, children }: BannerProps) {
  return (
    <section className={styles.banner} data-link-icons>
      <span className={styles.icon}>
        <Icon name={icon} />
      </span>
      <div className={styles.text}>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.body}>{children}</div>
      </div>
      <div className={styles.qr}>
        <span className={styles.qrLabel} aria-hidden="true">
          or scan this QR
        </span>
        <img src={qr} alt={qrAlt} width={96} height={96} />
      </div>
    </section>
  );
}
