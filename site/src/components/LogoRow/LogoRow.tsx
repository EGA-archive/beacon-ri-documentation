import type { ReactNode } from "react";
import styles from "./LogoRow.module.css";

/* The text column's full width (--article-max-width in tokens.css). */
const COLUMN_WIDTH = 812;

/** Partner logos in a centred row under a paragraph (BTUI Introduction,
    "Development and Collaboration", design 2026-12-15). Use with <Logo>s. */
export function LogoRow({ children }: { children: ReactNode }) {
  return <div className={styles.row}>{children}</div>;
}

/** One logo. `width`: its size in pixels when the text column is at full
    width. It shrinks with the column, down to 60% of that, so the logos
    stay side by side on a phone. Not zoomable. */
export function Logo({ src, alt, width }: { src: string; alt: string; width: number }) {
  const share = ((width / COLUMN_WIDTH) * 100).toFixed(2);
  return (
    <img
      className={styles.logo}
      src={src}
      alt={alt}
      style={{ width: `clamp(${Math.round(width * 0.6)}px, ${share}%, ${width}px)` }}
    />
  );
}
