import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import Icon from "../Icon/Icon";
import Sidebar from "../Sidebar/Sidebar";
import styles from "./Layout.module.css";

type LayoutProps = {
  /** Section id, used for the section's accent colour (data-section → --accent). */
  section?: string;
  /** Full-width block between the top bar and the content (intro banner). */
  hero?: ReactNode;
  /** The content sets its own side padding and width (DocPage). */
  fullWidth?: boolean;
  /** No padding at all: the home page's sections run from the top bar to the footer. */
  flush?: boolean;
  /** A page of cards (frontmatter wide: true): the top bar title lines up with its narrower indent. */
  wide?: boolean;
  children: ReactNode;
};

/**
 * The page frame: sidebar on the left, top bar and content on the right.
 * On small screens the sidebar is hidden behind a burger button and slides
 * in over the page, as on the old site.
 */
export default function Layout({ section, hero, fullWidth, flush, wide, children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Keyboard focus moves into the menu when it opens, and back to the burger
  // button when it closes.
  useEffect(() => {
    if (menuOpen) closeButtonRef.current?.focus();
    else if (wasOpen.current) menuButtonRef.current?.focus();
    wasOpen.current = menuOpen;
  }, [menuOpen]);

  // Close the menu after navigating, and with the Escape key.
  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // The top bar title starts where the page's text starts.
  const titleAlign = flush ? styles.alignHome : !fullWidth ? "" : wide ? styles.alignWide : styles.alignText;

  return (
    <div className={`${styles.layout} ${titleAlign}`} data-section={section}>
      <div id="site-menu" className={`${styles.sidebar} ${menuOpen ? styles.sidebarOpen : ""}`}>
        <button type="button" ref={closeButtonRef} className={styles.closeButton} onClick={() => setMenuOpen(false)}>
          <Icon name="close" size={24} />
          <span className="visually-hidden">Close menu</span>
        </button>
        <Sidebar />
      </div>
      {menuOpen && <div className={styles.backdrop} onClick={() => setMenuOpen(false)} aria-hidden="true" />}
      <div className={styles.main}>
        <Header menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((open) => !open)} menuButtonRef={menuButtonRef} />
        <main>
          {hero}
          <div className={`${styles.content} ${fullWidth ? styles.fullWidth : ""} ${flush ? styles.flush : ""}`}>{children}</div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
