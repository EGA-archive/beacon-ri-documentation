import { icons, type IconName } from "./icons";
import styles from "./Icon.module.css";

type IconProps = {
  name: IconName;
  /** Width in pixels. Defaults to the icon's size in Figma; height scales with it. */
  size?: number;
};

/** A decorative icon. It takes the text colour (currentColor). */
export default function Icon({ name, size }: IconProps) {
  const icon = icons[name];
  const width = size ?? icon.width;
  const height = Math.round((width * icon.height) / icon.width);

  return (
    <svg
      className={styles.icon}
      width={width}
      height={height}
      viewBox={icon.viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: icon.svg }}
    />
  );
}

export type { IconName };
