import type { ReactNode } from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import styles from "./Layout.module.css";

type LayoutProps = {
  /** Section id, used for the section's accent colour (data-section → --accent). */
  section?: string;
  children: ReactNode;
};

/** The page frame: sidebar on the left, top bar and content on the right. */
export default function Layout({ section, children }: LayoutProps) {
  return (
    <div className={styles.layout} data-section={section}>
      <div className={styles.sidebar}>
        <Sidebar />
      </div>
      <div className={styles.main}>
        <Header />
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
