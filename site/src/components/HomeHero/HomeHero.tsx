import type { ReactNode } from "react";
import HomeButtons, { type HomeButton } from "../HomeButtons/HomeButtons";
import styles from "./HomeHero.module.css";

type HomeHeroProps = {
  /** The page's main heading. <strong> words are Space Grotesk Bold, the rest Light.
      A prop, not children: as children, MDX would wrap it in a paragraph. */
  title: ReactNode;
  /** The grey line(s) under the heading. */
  text: string;
  /** Optional (none since 2026-12-11). The first is filled, the others
      outlined. Leave `href` out while the link is missing. */
  buttons?: HomeButton[];
};

/**
 * The home page's opening block (design: Beacon Overview, element 1,
 * 2026-12-10): a large centred heading, a short line under it, and buttons
 * if any (the team took them out on 2026-12-11).
 */
export default function HomeHero({ title, text, buttons }: HomeHeroProps) {
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.text}>{text}</p>
      {buttons && buttons.length > 0 && <HomeButtons buttons={buttons} />}
    </section>
  );
}
