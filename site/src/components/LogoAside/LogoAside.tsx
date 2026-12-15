import type { ReactNode } from "react";
import styles from "./LogoAside.module.css";

/** Text with a partner logo beside it, centred on the text (BTUI Introduction,
    "Development and Collaboration", design 2026-12-15). Stacks on narrow
    screens, logo under the text. The logo isn't zoomable. */
export default function LogoAside({ logo, alt, children }: { logo: string; alt: string; children: ReactNode }) {
  return (
    <div className={styles.aside}>
      <div className={styles.text}>{children}</div>
      <img className={styles.logo} src={logo} alt={alt} />
    </div>
  );
}
