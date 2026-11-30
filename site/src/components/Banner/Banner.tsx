import type { ReactNode } from "react";
import Icon, { type IconName } from "../Icon/Icon";
import styles from "./Banner.module.css";

type BannerProps = {
  icon: IconName;
  title: string;
  /** Path to a QR code image shown on the right. */
  qr: string;
  qrAlt: string;
  /** Usually the link, written in MDX. */
  children: ReactNode;
};

/** A full-width call-to-action box with an icon, a message, a link and a QR code. */
export default function Banner({ icon, title, qr, qrAlt, children }: BannerProps) {
  return (
    <section className={styles.banner}>
      <span className={styles.icon}>
        <Icon name={icon} />
      </span>
      <div className={styles.text}>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.body}>{children}</div>
      </div>
      <div className={styles.qr}>
        <span className={styles.qrLabel} aria-hidden="true">
          or scan this QR <Icon name="arrow-right" size={12} />
        </span>
        <img src={qr} alt={qrAlt} width={96} height={96} />
      </div>
    </section>
  );
}
