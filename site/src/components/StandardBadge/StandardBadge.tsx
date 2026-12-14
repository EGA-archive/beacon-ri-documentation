import Icon from "../Icon/Icon";
import styles from "./StandardBadge.module.css";

type StandardBadgeProps = {
  /** The label between the two lines, e.g. "A GA4GH standard". */
  label: string;
  /** Logo image path in public/, without its box (the component draws it). Without it, a placeholder shows. */
  logo?: string;
  logoAlt: string;
  /** Where the logo leads (opens in a new tab). */
  href?: string;
};

/**
 * "— A GA4GH STANDARD —" over the standard's logo in a white box
 * (design: Beacon Overview, section 3, 2026-12-10). With `href`, the logo is
 * a link; hovered, the box grows a little and turns light blue (Figma and
 * team, 2026-12-11).
 */
export default function StandardBadge({ label, logo, logoAlt, href }: StandardBadgeProps) {
  return (
    <div className={styles.badge}>
      <p className={styles.label}>{label}</p>
      {logo ? (
        href ? (
          <a className={styles.logo} href={href} target="_blank" rel="noopener noreferrer">
            <img src={logo} alt={logoAlt} width={391} height={95} />
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        ) : (
          <div className={styles.logo}>
            <img src={logo} alt={logoAlt} width={391} height={95} />
          </div>
        )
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
