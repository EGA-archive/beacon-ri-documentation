import styles from "./Video.module.css";

type VideoProps = {
  /** The YouTube video id, e.g. "nXMr_DXtzI8". */
  youtube: string;
  /** What the video is, for screen readers. */
  title: string;
};

/**
 * A YouTube video, full width at 16:9 (design: Template UI Introduction,
 * "BTUI walkthrough video"). Uses YouTube's privacy-enhanced address
 * (youtube-nocookie.com), so no YouTube cookies are set until it's played.
 */
export default function Video({ youtube, title }: VideoProps) {
  return (
    <div className={styles.video}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtube)}`}
        title={title}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}
