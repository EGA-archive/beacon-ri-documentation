import styles from "./HomeButtons.module.css";

export type HomeButton = { label: string; href?: string };

const isExternal = (href: string) => /^https?:/.test(href);

/**
 * The home page's button row (design: Beacon Overview, sections 1 and 3):
 * the first button filled, the others outlined, centred. A button without
 * `href` shows "(link needed)".
 */
export default function HomeButtons({ buttons }: { buttons: HomeButton[] }) {
  return (
    <div className={styles.actions}>
      {buttons.map((button, i) => {
        const kind = i === 0 ? styles.primary : styles.secondary;
        // Link not known yet: show the button, clearly marked, so it isn't forgotten.
        if (!button.href) {
          return (
            <span key={button.label} className={`${styles.button} ${kind} ${styles.missing}`} title="Link needed">
              {button.label} (link needed)
            </span>
          );
        }
        const external = isExternal(button.href);
        return (
          <a
            key={button.label}
            className={`${styles.button} ${kind}`}
            href={button.href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {button.label}
            {external && <span className="visually-hidden"> (opens in a new tab)</span>}
          </a>
        );
      })}
    </div>
  );
}
