import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Icon from "../Icon/Icon";
import type { SearchEntry, SearchResult } from "../../search/searchIndex";
import { queryWords } from "../../search/query";
import { CONTACT } from "../../content/contact";
import styles from "./Search.module.css";

// The index is built once, the first time the field is used.
let indexPromise: Promise<{ index: SearchEntry[]; search: typeof import("../../search/searchIndex").search }> | undefined;
const loadIndex = () =>
  (indexPromise ??= import("../../search/searchIndex").then((m) => ({ index: m.buildIndex(), search: m.search })));

/** The result's address: its section, with ?q= so the page highlights the words. */
const resultHref = (r: SearchResult, query: string) =>
  `${r.path}?q=${encodeURIComponent(query.trim())}${r.sectionId ? `#${encodeURIComponent(r.sectionId)}` : ""}`;

/** Wraps each query word in <mark> (in the result's product colour). */
function marked(text: string, query: string): ReactNode[] {
  const words = queryWords(query);
  if (words.length === 0) return [text];
  const pattern = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return text.split(pattern).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

/**
 * The search field in the top bar. Typing lists the matching sections of
 * every page (page, section, product, a bit of text); choosing one opens that
 * section with the words highlighted. Keyboard: ↑/↓ to move, Enter to open,
 * Escape to close.
 */
export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  // Set by ↑/↓ (not by the mouse), so only the keyboard scrolls the list.
  const movedByKeyboard = useRef(false);

  useEffect(() => {
    let cancelled = false;
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }
    loadIndex().then(({ index, search }) => {
      if (cancelled) return;
      setReady(true);
      setResults(search(index, query));
      setActive(0);
    });
    return () => {
      cancelled = true;
    };
  }, [query]);

  // ↑/↓ keep the highlighted result in view, scrolling the list if needed.
  useEffect(() => {
    if (!movedByKeyboard.current) return;
    movedByKeyboard.current = false;
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);

  // Leaving the page closes the list.
  useEffect(() => setOpen(false), [pathname]);

  const go = (r: SearchResult | undefined) => {
    if (!r) return;
    setOpen(false);
    inputRef.current?.blur();
    navigate(resultHref(r, query));
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      movedByKeyboard.current = true;
      setOpen(true);
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      movedByKeyboard.current = true;
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const showList = open && query.trim().length >= 2;
  const optionId = (i: number) => `${listId}-${i}`;

  return (
    <div className={styles.search}>
      <label className={styles.field}>
        <Icon name="search" size={16} />
        <span className="visually-hidden">Search the documentation</span>
        <input
          ref={inputRef}
          type="search"
          placeholder="Search keywords"
          value={query}
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showList && results.length > 0 ? optionId(active) : undefined}
          onFocus={() => {
            loadIndex();
            setOpen(true);
          }}
          onBlur={() => setOpen(false)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
        />
        {/* Our own clear button, in the site's icon style (the browser's is hidden) */}
        {query && (
          <button
            type="button"
            className={styles.clear}
            // mousedown: keep the focus in the field, so the list stays open
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
          >
            <Icon name="close" size={14} />
            <span className="visually-hidden">Clear search</span>
          </button>
        )}
      </label>

      {showList && (
        <div className={styles.panel}>
          {results.length > 0 ? (
            <ul id={listId} role="listbox" className={styles.results} aria-label="Search results">
              {results.map((r, i) => (
                <li
                  key={`${r.path}#${r.sectionId ?? ""}`}
                  id={optionId(i)}
                  role="option"
                  aria-selected={i === active}
                  data-section={r.section}
                  className={`${styles.result} ${i === active ? styles.active : ""}`}
                  // mousedown, not click: the field's blur would close the list first
                  onMouseDown={(e) => {
                    e.preventDefault();
                    go(r);
                  }}
                  onMouseEnter={() => {
                    movedByKeyboard.current = false;
                    setActive(i);
                  }}
                >
                  <span className={styles.where}>
                    {r.sectionName} › {r.pageTitle}
                  </span>
                  {r.sectionTitle && <span className={styles.heading}>{marked(r.sectionTitle, query)}</span>}
                  <span className={styles.snippet}>{marked(r.snippet, query)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p id={listId} className={styles.empty} role="status">
              {ready ? `No results for “${query.trim()}”.` : "Searching…"}
            </p>
          )}
          {/* A way out when the answer isn't in the docs (common practice in doc search). */}
          <p className={styles.help}>
            Can’t find what you’re looking for?{" "}
            {CONTACT.href ? (
              <a href={CONTACT.href} onMouseDown={(e) => e.preventDefault()}>
                {CONTACT.label}
              </a>
            ) : (
              <span className={styles.missing}>{CONTACT.label} (link needed)</span>
            )}
          </p>
        </div>
      )}
    </div>
  );
}
