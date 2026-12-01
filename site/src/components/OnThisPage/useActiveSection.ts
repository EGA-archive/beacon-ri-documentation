import { useEffect, useState } from "react";

/**
 * Which section the reader is in, from the scroll position: the last listed
 * heading whose top has passed a line a quarter of the way down the window
 * (at the very bottom of the page, the last heading; at the very top, none).
 * Once the reader scrolls, the URL's #hash follows it, without adding browser
 * history entries or scrolling. Opening a page doesn't change its URL.
 */
export function useActiveSection(ids: string[]): string | undefined {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    if (ids.length === 0) return;
    let frame = 0;

    const update = (writeHash: boolean) => {
      frame = 0;
      const line = window.innerHeight / 4;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current: string | undefined;
      let found = 0;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) found++;
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // Just after moving to another page the list can still be the old
      // page's: change nothing until it matches this page.
      if (found === 0) return;
      if (atBottom && window.scrollY > 0) current = ids[ids.length - 1];
      if (window.scrollY === 0) current = undefined;

      setActive(current);
      if (!writeHash) return;
      const hash = current ? `#${current}` : "";
      if (decodeURIComponent(window.location.hash) !== hash) {
        // replaceState: no history entry, no scroll jump, no hashchange event
        window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}${hash}`);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => update(true));
    };

    // Wait for a deep link's first scroll (DocPage scrolls once fonts load).
    const start = window.setTimeout(() => update(false), 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.clearTimeout(start);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids.join(" ")]); // eslint-disable-line react-hooks/exhaustive-deps

  return active;
}
