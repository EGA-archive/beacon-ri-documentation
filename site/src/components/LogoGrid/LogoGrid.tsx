import type { ReactNode } from "react";
import { ZoomContext } from "../ZoomImage/ZoomImage";
import styles from "./LogoGrid.module.css";

/** A row of partner logos, wrapping on small screens (General Information, "Collaborators"). Logos aren't zoomable. */
export default function LogoGrid({ children }: { children: ReactNode }) {
  return (
    <ZoomContext.Provider value={false}>
      <div className={styles.grid}>{children}</div>
    </ZoomContext.Provider>
  );
}
