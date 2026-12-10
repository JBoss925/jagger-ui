import { Fragment } from "react";
import PaperMath from "./PaperMath";

export type InlineSegment =
  | { kind: "text"; value: string }
  | { kind: "code"; value: string }
  | { kind: "math"; value: string };

/**
 * Parses lightweight inline markup inside paper prose, bullets, and captions:
 *   `code`   -> monospace inline code pill
 *   $latex$  -> KaTeX-typeset inline math pill
 *
 * Escaped delimiters (`\` or `\$`) render literally. Backtick spans are scanned
 * before math spans so code identifiers like `$heap` or `$fn_1` stay code.
 */
export function parseInlineText(text: string): InlineSegment[] {
  const segments: InlineSegment[] = [];
  let plain = "";
  let i = 0;

  const flushPlain = () => {
    if (plain.length > 0) {
      segments.push({ kind: "text", value: plain });
      plain = "";
    }
  };

  while (i < text.length) {
    const ch = text[i];

    // Escaped backtick or dollar sign -> literal character
    if (ch === "\\" && i + 1 < text.length && (text[i + 1] === "`" || text[i + 1] === "$")) {
      plain += text[i + 1];
      i += 2;
      continue;
    }

    // Inline code: `...`
    if (ch === "`") {
      let end = i + 1;
      while (end < text.length) {
        if (text[end] === "\\" && end + 1 < text.length && text[end + 1] === "`") {
          end += 2;
          continue;
        }
        if (text[end] === "`") break;
        end += 1;
      }
      if (end < text.length && end > i + 1) {
        const inner = text.slice(i + 1, end).replace(/\\`/g, "`");
        flushPlain();
        segments.push({ kind: "code", value: inner });
        i = end + 1;
        continue;
      }
    }

    // Inline LaTeX math: $...$ (reject empty or space-padded currency like "$ 5")
    if (ch === "$" && i + 1 < text.length && !/\s/.test(text[i + 1])) {
      let end = i + 1;
      while (end < text.length) {
        if (text[end] === "\\" && end + 1 < text.length) {
          end += 2;
          continue;
        }
        if (text[end] === "$") break;
        end += 1;
      }
      if (end < text.length && end > i + 1 && !/\s/.test(text[end - 1])) {
        const inner = text.slice(i + 1, end);
        flushPlain();
        segments.push({ kind: "math", value: inner });
        i = end + 1;
        continue;
      }
    }

    plain += ch;
    i += 1;
  }

  flushPlain();
  return segments;
}

type PaperInlineTextProps = {
  text: string;
};

export function PaperInlineText({ text }: PaperInlineTextProps) {
  if (!text.includes("`") && !text.includes("$")) {
    return <>{text}</>;
  }

  const segments = parseInlineText(text);
  return (
    <>
      {segments.map((segment, index) => {
        if (segment.kind === "code") {
          return (
            <code key={`code-${index}`} className="paper-inline-code">
              {segment.value}
            </code>
          );
        }
        if (segment.kind === "math") {
          return (
            <span key={`math-${index}`} className="paper-inline-math">
              <PaperMath tex={segment.value} />
            </span>
          );
        }
        return <Fragment key={`text-${index}`}>{segment.value}</Fragment>;
      })}
    </>
  );
}

export default PaperInlineText;
