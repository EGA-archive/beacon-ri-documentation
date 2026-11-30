import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import styles from "./Header.module.css";

/** Top bar with the site title and the search field. */
export default function Header() {
  return (
    <header className={styles.header}>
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
