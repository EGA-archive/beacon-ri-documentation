import type { RefObject } from "react";
import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import styles from "./Header.module.css";

type HeaderProps = {
  menuOpen: boolean;
  onMenuToggle: () => void;
  menuButtonRef?: RefObject<HTMLButtonElement | null>;
};

/** Top bar with the menu button (small screens only), the site title and the search field. */
export default function Header({ menuOpen, onMenuToggle, menuButtonRef }: HeaderProps) {
  return (
    <header className={styles.header}>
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
        Beacon v2 PI / RI documentation
      </Link>
      {/* Search is not built yet; the field is shown disabled so the layout matches the design. */}
      <label className={styles.search}>
        <Icon name="search" size={16} />
        <span className="visually-hidden">Search (coming soon)</span>
        <input type="search" placeholder="Search keywords" disabled />
      </label>
    </header>
  );
}
