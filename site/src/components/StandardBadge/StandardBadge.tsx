import Icon from "../Icon/Icon";
import styles from "./StandardBadge.module.css";

type StandardBadgeProps = {
  /** The label between the two lines, e.g. "A GA4GH standard". */
  label: string;
  /** Logo image path in public/, exported with its white box. Without it, a placeholder shows. */
  logo?: string;
  logoAlt: string;
};

/**
 * "— A GA4GH STANDARD —" over the standard's logo in a white box
 * (design: Beacon Overview, section 3, 2026-12-10).
 */
export default function StandardBadge({ label, logo, logoAlt }: StandardBadgeProps) {
  return (
    <div className={styles.badge}>
      <p className={styles.label}>{label}</p>
      {/* The logo file brings its own white box (Figma export) */}
      {logo ? (
        <img src={logo} alt={logoAlt} className={styles.logo} />
      ) : (
        <div className={styles.logoBox}>
          <span className={styles.missing}>
            <Icon name="placeholder" size={24} />
            <span>Image needed: {logoAlt}</span>
          </span>
        </div>
      )}
    </div>
  );
}
