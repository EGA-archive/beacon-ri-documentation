import type { ReactNode } from "react";

/**
 * Colours two things in code blocks (design: Data Tools Configuration File):
 * comments (from # to the end of the line) and values (quoted text,
 * True/False/None/true/false/null and numbers). No library: a small scanner,
 * one line at a time, that knows when a # or a number is inside quotes.
 *
 * - python, yaml: comments and values
 * - json: values only; keys (a quoted name followed by ":") stay in the text
 *   colour, and JSON has no comments (decided 2026-12-01, Template UI)
 * - bash: comments only (curl examples hold whole JSON bodies in quotes,
 *   which would otherwise turn entirely red)
 * - other languages: unchanged
 */
type Kind = "comment" | "value";
export type Classes = Record<Kind, string>;

type Rule = { values: boolean; comments: boolean; plainKeys?: boolean };

const RULES: Record<string, Rule> = {
  python: { values: true, comments: true },
  yaml: { values: true, comments: true },
  json: { values: true, comments: false, plainKeys: true },
  bash: { values: false, comments: true },
};

const KEYWORD = /^(True|False|None|true|false|null)\b/;
const NUMBER = /^-?\d+(\.\d+)?\b/;

export function highlight(code: string, language: string | undefined, classes: Classes): ReactNode {
  const rule = language ? RULES[language] : undefined;
  if (!rule) return code;

  const out: ReactNode[] = [];
  let plain = "";
  const push = (kind: Kind, text: string) => {
    if (plain) out.push(plain);
    plain = "";
    out.push(
      <span key={out.length} className={classes[kind]}>
        {text}
      </span>,
    );
  };

  for (const line of code.split(/(?<=\n)/)) {
    let i = 0;
    while (i < line.length) {
      const c = line[i];
      const prev = i === 0 ? " " : line[i - 1];
      // A comment: # at the start of the line or after a space, outside quotes.
      if (rule.comments && c === "#" && /\s/.test(prev)) {
        const end = line.endsWith("\n") ? line.length - 1 : line.length;
        push("comment", line.slice(i, end));
        i = end;
        continue;
      }
      // Quoted text: coloured as a value, or skipped whole (so a # inside it isn't a comment).
      if (c === "'" || c === '"') {
        let j = i + 1;
        while (j < line.length && line[j] !== c) j += line[j] === "\\" ? 2 : 1;
        const text = line.slice(i, Math.min(j + 1, line.length));
        const isKey = rule.plainKeys && /^\s*:/.test(line.slice(i + text.length));
        if (rule.values && !isKey) push("value", text);
        else plain += text;
        i += text.length;
        continue;
      }
      // Keywords and numbers, only where a word starts.
      if (rule.values && !/[\w.]/.test(prev)) {
        const m = line.slice(i).match(KEYWORD) ?? line.slice(i).match(NUMBER);
        if (m) {
          push("value", m[0]);
          i += m[0].length;
          continue;
        }
      }
      plain += c;
      i++;
    }
  }
  if (plain) out.push(plain);
  return out;
}
