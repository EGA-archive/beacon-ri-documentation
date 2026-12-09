import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ImgHTMLAttributes, type ReactNode } from "react";
import Icon from "../Icon/Icon";
import styles from "./ZoomImage.module.css";

/** Turned off inside components whose images aren't worth enlarging (LogoGrid). */
export const ZoomContext = createContext(true);

/** Images inside are shown as they are: not clickable, not enlargeable (MDX: <NoZoom>…</NoZoom>). */
export function NoZoom({ children }: { children: ReactNode }) {
  return <ZoomContext.Provider value={false}>{children}</ZoomContext.Provider>;
}

/** An area of the image to point out, in % of the image's width and height. */
export type ImageMark = { n: number; x: number; y: number; w: number; h: number };

/** A numbered marker, the same in the text (MDX `<Marker n={1} />`) and on the image. */
export function Marker({ n }: { n: number }) {
  return (
    <span className={styles.marker} aria-label={`marker ${n}`}>
      {n}
    </span>
  );
}

function Marks({ marks }: { marks: ImageMark[] }) {
  return (
    <>
      {marks.map((m) => (
        <span
          key={m.n}
          className={styles.mark}
          style={{ left: `${m.x}%`, top: `${m.y}%`, width: `${m.w}%`, height: `${m.h}%` }}
          aria-hidden="true"
        >
          <span className={`${styles.marker} ${styles.markerOnImage}`}>{m.n}</span>
        </span>
      ))}
    </>
  );
}

type ZoomImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  marks?: ImageMark[];
  /** false: no "Click to enlarge" line (when one hint covers several images). */
  hint?: boolean;
  /** The enlarged image is still fitted to the screen, but never wider than
   * this (CSS length), so short, wide images don't open huge (EntryTypesSchema). */
  zoomMaxWidth?: string;
};

/**
 * Every Markdown image in the content (screenshots, diagrams): it grows a
 * little on hover, shows a "Click to enlarge" line, and opens large in a
 * pop-up when clicked, with its description underneath (decided 2026-12-03).
 * In MDX, `<MarkedImage src alt marks={[…]} />` adds numbered areas.
 */
export default function ZoomImage({ src, alt = "", marks = [], hint = true, zoomMaxWidth, ...rest }: ZoomImageProps) {
  const zoomable = useContext(ZoomContext);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialogRef.current?.showModal();
  }, [open]);

  if (!zoomable || !src) return <img src={src} alt={alt} loading="lazy" {...rest} />;

  return (
    <>
      <button type="button" className={styles.trigger} onClick={() => setOpen(true)} aria-label={`Enlarge image: ${alt}`}>
        <span className={styles.frame}>
          <img src={src} alt={alt} loading="lazy" {...rest} />
          <Marks marks={marks} />
        </span>
        {hint && (
          <span className={styles.hint} aria-hidden="true">
            <span className={styles.hintPointer}>Click to enlarge</span>
            <span className={styles.hintTouch}>Tap to enlarge</span>
          </span>
        )}
      </button>
      {open && (
        <dialog
          ref={dialogRef}
          className={`${styles.dialog} ${zoomMaxWidth ? styles.capped : ""}`}
          style={zoomMaxWidth ? ({ "--zoom-max-width": zoomMaxWidth } as CSSProperties) : undefined}
          aria-label={alt || "Enlarged image"}
          onClose={() => setOpen(false)}
          // A click outside the picture (on the dimmed backdrop) closes it.
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        >
          <button type="button" className={styles.close} onClick={() => dialogRef.current?.close()} autoFocus>
            <Icon name="close" size={24} />
            <span className="visually-hidden">Close</span>
          </button>
          <figure className={styles.figure}>
            <span className={`${styles.frame} ${styles.largeFrame}`}>
              <img src={src} alt={alt} className={styles.large} />
              <Marks marks={marks} />
            </span>
            {alt && <figcaption className={styles.caption}>{alt}</figcaption>}
          </figure>
        </dialog>
      )}
    </>
  );
}

/** MDX: an image with numbered areas, e.g. <MarkedImage src alt marks={[{ n: 1, x, y, w, h }]} />. */
export function MarkedImage(props: ZoomImageProps) {
  return (
    <p>
      <ZoomImage {...props} />
    </p>
  );
}
