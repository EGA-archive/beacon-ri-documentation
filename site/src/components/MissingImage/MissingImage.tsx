import Icon from "../Icon/Icon";
import styles from "./MissingImage.module.css";

type MissingImageProps = {
  /** What the picture will show: written in the box, and its alt text once it arrives. */
  alt: string;
};

/**
 * A visible gap where a design picture (diagram, screenshot) hasn't been
 * exported yet, so it isn't forgotten or redrawn from a screenshot. Replace it
 * with a Markdown image once the file is in public/images/.
 */
export default function MissingImage({ alt }: MissingImageProps) {
  return (
    <figure className={styles.box} role="img" aria-label={`${alt} (image needed)`}>
      <Icon name="placeholder" size={24} />
      <figcaption>
        <strong>Image needed:</strong> {alt}
      </figcaption>
    </figure>
  );
}
