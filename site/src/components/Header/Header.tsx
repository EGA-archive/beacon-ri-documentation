import { useEffect, useRef, type RefObject } from "react";
import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import Search from "../Search/Search";
import { REGISTER_BEACON } from "../../content/contact";
import styles from "./Header.module.css";

type HeaderProps = {
  menuOpen: boolean;
  onMenuToggle: () => void;
  menuButtonRef?: RefObject<HTMLButtonElement | null>;
};

/** Top bar with the menu button (small screens only), the site title, the search (see Search) and the "Register your Beacon" button. */
export default function Header({
  menuOpen,
  onMenuToggle,
  menuButtonRef,
}: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null);

  // The bar is sticky, and taller on phones (the search wraps under the title):
  // publish its real height so jumps to #anchors land below it (global.css).
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      root.style.setProperty(
        "--sticky-header-height",
        `${header.offsetHeight}px`
      );
    });
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <header ref={headerRef} className={styles.header}>
      <button
        type="button"
        ref={menuButtonRef}
        className={styles.menuButton}
        aria-controls="site-menu"
        aria-expanded={menuOpen}
        onClick={onMenuToggle}
      >
        <Icon name="menu" size={24} />
        <span className="visually-hidden">Open menu</span>
      </button>
      <Link to="/" className={styles.title}>
        CRG Beacon Documentation
      </Link>
      <div className={styles.actions}>
        <Search />
        <a
          className={styles.register}
          href={REGISTER_BEACON.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {REGISTER_BEACON.label}
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </div>
    </header>
  );
}
