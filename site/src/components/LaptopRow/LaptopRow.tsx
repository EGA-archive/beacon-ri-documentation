import styles from "./LaptopRow.module.css";

/**
 * The row of product laptops under "Are you running a Beacon?" (design:
 * Beacon Overview, section 7, 2026-12-10): the toolbox's laptop pictures side
 * by side, the 2nd and 4th a little higher, fading to white towards the
 * bottom (the design's fade image, public/images/home/laptops-fade.png).
 * Decorative: the products are named in the toolbox above.
 */
export default function LaptopRow({ images }: { images: string[] }) {
  return (
    <div className={styles.row} aria-hidden="true">
      {images.map((src) => (
        <img key={src} src={src} alt="" className={styles.laptop} loading="lazy" />
      ))}
    </div>
  );
}
