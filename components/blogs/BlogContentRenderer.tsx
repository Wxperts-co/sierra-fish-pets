import React from "react";
import Link from "next/link";

interface BlogContentRendererProps {
  content: string;
  specialistQuote?: {
    quote: string;
    author: string;
  };
}

/**
 * Parses inline markdown tokens: [label](url), **bold**, __bold__, *italic*, _italic_, and `code`.
 */
function formatInlineMarkdown(text: string): React.ReactNode {
  const tokenRegex =
    /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*]+)\*|_([^_]+)_|`([^`]+)`)/g;
  const elements: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      elements.push(text.slice(lastIdx, match.index));
    }

    if (match[2] !== undefined && match[3] !== undefined) {
      const linkText = match[2];
      const url = match[3].trim();
      const isExternal = /^https?:\/\//i.test(url);
      elements.push(
        isExternal ? (
          <a
            key={`link-${match.index}`}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#005AA9] hover:underline font-bold transition-colors"
          >
            {linkText}
          </a>
        ) : (
          <Link
            key={`link-${match.index}`}
            href={url}
            className="text-[#005AA9] hover:underline font-bold transition-colors"
          >
            {linkText}
          </Link>
        )
      );
    } else if (match[4] !== undefined || match[5] !== undefined) {
      elements.push(
        <strong key={`bold-${match.index}`} className="font-bold text-slate-900">
          {match[4] ?? match[5]}
        </strong>
      );
    } else if (match[6] !== undefined || match[7] !== undefined) {
      elements.push(
        <em key={`em-${match.index}`} className="italic">
          {match[6] ?? match[7]}
        </em>
      );
    } else if (match[8] !== undefined) {
      elements.push(
        <code
          key={`code-${match.index}`}
          className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 font-mono text-[0.85em]"
        >
          {match[8]}
        </code>
      );
    }

    lastIdx = tokenRegex.lastIndex;
  }

  if (lastIdx < text.length) {
    elements.push(text.slice(lastIdx));
  }

  return elements.length > 0 ? elements : text;
}

const BULLET_LINE_RE = /^(\s*)(?:[-*•])\s+(.*)$/;
const ORDERED_LINE_RE = /^(\s*)\d+[.)]\s+(.*)$/;
const TABLE_SEP_RE = /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/;

function splitTableRow(line: string): string[] {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);
  return trimmed.split("|").map((cell) => cell.trim());
}

function getColumnAlignments(sepLine: string): Array<"left" | "center" | "right"> {
  return splitTableRow(sepLine).map((cell) => {
    const c = cell.trim();
    const startsColon = c.startsWith(":");
    const endsColon = c.endsWith(":");
    if (startsColon && endsColon) return "center";
    if (endsColon) return "right";
    return "left";
  });
}

interface ListNode {
  text: string;
  children: { ordered: boolean; items: ListNode[] } | null;
}

function parseListBlock(
  lines: string[],
  startIdx: number,
  baseIndent: number,
  ordered: boolean
): { items: ListNode[]; nextIdx: number } {
  const items: ListNode[] = [];
  let i = startIdx;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      // Allow a single blank line if the next line continues the same list
      if (i + 1 < lines.length) {
        const nextBullet = lines[i + 1].match(BULLET_LINE_RE);
        const nextOrdered = lines[i + 1].match(ORDERED_LINE_RE);
        const nextMatch = nextBullet || nextOrdered;
        if (nextMatch && nextMatch[1].length >= baseIndent) {
          i++;
          continue;
        }
      }
      break;
    }

    const bulletMatch = line.match(BULLET_LINE_RE);
    const orderedMatch = line.match(ORDERED_LINE_RE);
    const match = bulletMatch || orderedMatch;
    if (!match) break;

    const indent = match[1].length;
    const isLineOrdered = Boolean(orderedMatch && !bulletMatch);

    if (indent < baseIndent) break;

    if (indent > baseIndent && items.length > 0) {
      const sub = parseListBlock(lines, i, indent, isLineOrdered);
      items[items.length - 1].children = {
        ordered: isLineOrdered,
        items: sub.items,
      };
      i = sub.nextIdx;
      continue;
    }

    if (isLineOrdered !== ordered && indent === baseIndent) {
      break;
    }

    items.push({ text: match[2], children: null });
    i++;
  }

  return { items, nextIdx: i };
}

function renderListTree(
  items: ListNode[],
  ordered: boolean,
  keyPrefix: string,
  depth = 0
): React.ReactNode {
  const ListTag = ordered ? "ol" : "ul";
  const listClass = ordered
    ? "list-decimal pl-6 space-y-2 my-4 text-slate-600"
    : "list-disc pl-6 space-y-2 my-4 text-slate-600";
  const nestedClass = ordered
    ? "list-decimal pl-6 space-y-1.5 mt-2 text-slate-600"
    : "list-[circle] pl-6 space-y-1.5 mt-2 text-slate-600";

  return (
    <ListTag key={keyPrefix} className={depth === 0 ? listClass : nestedClass}>
      {items.map((item, idx) => (
        <li
          key={`${keyPrefix}-li-${idx}`}
          className="font-medium text-sm md:text-base leading-relaxed"
        >
          <span>{formatInlineMarkdown(item.text)}</span>
          {item.children &&
            renderListTree(
              item.children.items,
              item.children.ordered,
              `${keyPrefix}-sub-${idx}`,
              depth + 1
            )}
        </li>
      ))}
    </ListTag>
  );
}

export default function BlogContentRenderer({
  content,
  specialistQuote,
}: BlogContentRendererProps) {
  if (!content || !content.trim()) {
    return null;
  }

  const trimmedContent = content.trim();
  const isHtml = /^<(p|h[1-6]|ul|ol|table|blockquote|div|hr)\b/i.test(trimmedContent);

  if (isHtml) {
    return (
      <div className="space-y-4">
        <div
          className={
            "text-slate-600 font-medium leading-relaxed text-sm md:text-base " +
            "[&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:font-extrabold [&_h2]:text-slate-900 [&_h2]:mt-8 [&_h2]:mb-4 [&_h2]:border-b [&_h2]:border-slate-100 [&_h2]:pb-3 [&_h2]:leading-tight [&_h2]:tracking-tight " +
            "[&_h3]:text-xl [&_h3]:md:text-2xl [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:mt-6 [&_h3]:mb-3 [&_h3]:tracking-tight " +
            "[&_h4]:text-lg [&_h4]:md:text-xl [&_h4]:font-bold [&_h4]:text-slate-900 [&_h4]:mt-5 [&_h4]:mb-2 " +
            "[&_p]:mb-5 [&_p]:leading-relaxed " +
            "[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ul]:my-4 [&_ul_ul]:list-[circle] [&_ul_ul]:mt-2 " +
            "[&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_ol]:my-4 " +
            "[&_li]:leading-relaxed [&_li>p]:mb-1 " +
            "[&_blockquote]:my-6 [&_blockquote]:pl-5 [&_blockquote]:border-l-4 [&_blockquote]:border-[#005AA9] [&_blockquote]:bg-blue-50/40 [&_blockquote]:py-3 [&_blockquote]:pr-4 [&_blockquote]:rounded-r-xl [&_blockquote]:text-slate-700 [&_blockquote]:italic " +
            "[&_hr]:my-8 [&_hr]:border-slate-200 " +
            "[&_a]:text-[#005AA9] [&_a]:hover:underline [&_a]:font-bold " +
            "[&_strong]:font-bold [&_strong]:text-slate-900 " +
            "[&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:text-slate-800 [&_code]:font-mono [&_code]:text-[0.85em] " +
            "[&_table]:w-full [&_table]:border-collapse [&_table]:my-6 [&_table]:rounded-2xl [&_table]:overflow-hidden [&_table]:border [&_table]:border-slate-200 [&_table]:bg-white [&_table]:shadow-sm " +
            "[&_thead]:bg-slate-100/90 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:font-extrabold [&_th]:text-slate-900 [&_th]:border [&_th]:border-slate-200 [&_th>p]:mb-0 " +
            "[&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-600 [&_td]:border [&_td]:border-slate-100 [&_td]:align-top [&_td>p]:mb-0"
          }
          dangerouslySetInnerHTML={{ __html: trimmedContent }}
        />

        {specialistQuote && specialistQuote.quote && (
          <blockquote className="my-8 pl-6 border-l-2 border-slate-900 italic text-slate-800 text-base md:text-lg relative py-2 space-y-2">
            <span className="absolute -left-3 -top-3 text-5xl text-slate-200 font-serif leading-none select-none">
              “
            </span>
            <p className="leading-relaxed font-medium">
              &quot;{specialistQuote.quote}&quot;
            </p>
            <cite className="block text-xs font-bold tracking-widest text-slate-400 not-italic uppercase mt-2">
              — {specialistQuote.author}
            </cite>
          </blockquote>
        )}
      </div>
    );
  }

  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const renderedElements: React.ReactNode[] = [];
  let isFirstParagraph = true;
  let paragraphCount = 0;
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(?:---|\*\*\*|___)\s*$/.test(trimmed)) {
      renderedElements.push(
        <hr key={`hr-${i}`} className="my-8 border-slate-200" />
      );
      i++;
      continue;
    }

    // Headings
    if (trimmed.startsWith("# ")) {
      renderedElements.push(
        <h2
          key={`h2-${i}`}
          className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-8 mb-4 border-b border-slate-100 pb-3 leading-tight tracking-tight"
        >
          {formatInlineMarkdown(trimmed.slice(2))}
        </h2>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      renderedElements.push(
        <h3
          key={`h3-${i}`}
          className="text-xl md:text-2xl font-bold text-slate-900 mt-6 mb-3 tracking-tight"
        >
          {formatInlineMarkdown(trimmed.slice(3))}
        </h3>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith("### ")) {
      renderedElements.push(
        <h4
          key={`h4-${i}`}
          className="text-lg md:text-xl font-bold text-slate-900 mt-5 mb-2"
        >
          {formatInlineMarkdown(trimmed.slice(4))}
        </h4>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith("#### ")) {
      renderedElements.push(
        <h5
          key={`h5-${i}`}
          className="text-base md:text-lg font-bold text-slate-900 mt-4 mb-2"
        >
          {formatInlineMarkdown(trimmed.slice(5))}
        </h5>
      );
      i++;
      continue;
    }

    // Markdown Table (header line + separator line)
    if (
      rawLine.includes("|") &&
      i + 1 < lines.length &&
      TABLE_SEP_RE.test(lines[i + 1])
    ) {
      const headers = splitTableRow(rawLine);
      const alignments = getColumnAlignments(lines[i + 1]);
      const rows: string[][] = [];
      let rowIdx = i + 2;

      while (rowIdx < lines.length) {
        const rowLine = lines[rowIdx];
        if (!rowLine.trim() || !rowLine.includes("|")) break;
        rows.push(splitTableRow(rowLine));
        rowIdx++;
      }

      renderedElements.push(
        <div
          key={`table-${i}`}
          className="my-6 w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100/90 border-b border-slate-200">
              <tr>
                {headers.map((header, hIdx) => (
                  <th
                    key={`th-${hIdx}`}
                    style={{ textAlign: alignments[hIdx] || "left" }}
                    className="px-4 py-3 font-extrabold text-slate-900 whitespace-nowrap border-r border-slate-200/70 last:border-r-0"
                  >
                    {formatInlineMarkdown(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row, rIdx) => (
                <tr
                  key={`tr-${rIdx}`}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  {headers.map((_, cIdx) => (
                    <td
                      key={`td-${rIdx}-${cIdx}`}
                      style={{ textAlign: alignments[cIdx] || "left" }}
                      className="px-4 py-3 text-slate-600 font-medium border-r border-slate-100 last:border-r-0 align-top"
                    >
                      {formatInlineMarkdown(row[cIdx] ?? "")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

      i = rowIdx;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith("> ")) {
      const quoteLines: string[] = [];
      let qIdx = i;
      while (qIdx < lines.length && lines[qIdx].trim().startsWith("> ")) {
        quoteLines.push(lines[qIdx].trim().slice(2));
        qIdx++;
      }
      renderedElements.push(
        <blockquote
          key={`bq-${i}`}
          className="my-6 pl-5 border-l-4 border-[#005AA9] bg-blue-50/40 py-3 pr-4 rounded-r-xl text-slate-700 italic font-medium text-sm md:text-base"
        >
          {formatInlineMarkdown(quoteLines.join(" "))}
        </blockquote>
      );
      i = qIdx;
      continue;
    }

    // Bullet or Ordered List
    const bulletMatch = rawLine.match(BULLET_LINE_RE);
    const orderedMatch = rawLine.match(ORDERED_LINE_RE);
    if (bulletMatch || orderedMatch) {
      const isOrdered = Boolean(orderedMatch && !bulletMatch);
      const baseIndent = (bulletMatch || orderedMatch)![1].length;
      const { items, nextIdx } = parseListBlock(lines, i, baseIndent, isOrdered);
      renderedElements.push(
        renderListTree(items, isOrdered, `list-${i}`)
      );
      i = nextIdx;
      continue;
    }

    // Paragraph (collect consecutive non-special lines)
    const paraLines: string[] = [];
    let pIdx = i;
    while (pIdx < lines.length) {
      const pLine = lines[pIdx];
      const pTrimmed = pLine.trim();
      if (
        !pTrimmed ||
        pTrimmed.startsWith("# ") ||
        pTrimmed.startsWith("## ") ||
        pTrimmed.startsWith("### ") ||
        pTrimmed.startsWith("#### ") ||
        pTrimmed.startsWith("> ") ||
        /^(?:---|\*\*\*|___)\s*$/.test(pTrimmed) ||
        BULLET_LINE_RE.test(pLine) ||
        ORDERED_LINE_RE.test(pLine) ||
        (pLine.includes("|") &&
          pIdx + 1 < lines.length &&
          TABLE_SEP_RE.test(lines[pIdx + 1]))
      ) {
        break;
      }
      paraLines.push(pLine);
      pIdx++;
    }

    const paraText = paraLines.join("\n").trim();
    paragraphCount++;

    if (isFirstParagraph && paraText.length > 0) {
      isFirstParagraph = false;
      const firstLetter = paraText.charAt(0);
      const restText = paraText.slice(1);

      renderedElements.push(
        <p
          key={`p-${i}`}
          className="text-slate-600 leading-relaxed font-medium mb-5 text-sm md:text-base whitespace-pre-line"
        >
          <span className="float-left text-4xl md:text-5xl font-black text-slate-900 border border-slate-800 w-12 h-12 flex items-center justify-center mr-3.5 mt-1 bg-white select-none">
            {firstLetter}
          </span>
          {formatInlineMarkdown(restText)}
        </p>
      );
    } else {
      renderedElements.push(
        <p
          key={`p-${i}`}
          className="text-slate-600 leading-relaxed font-medium mb-5 text-sm md:text-base whitespace-pre-line"
        >
          {formatInlineMarkdown(paraText)}
        </p>
      );
    }

    if (paragraphCount === 2 && specialistQuote && specialistQuote.quote) {
      renderedElements.push(
        <blockquote
          key={`quote-${i}`}
          className="my-8 pl-6 border-l-2 border-slate-900 italic text-slate-800 text-base md:text-lg relative py-2 space-y-2"
        >
          <span className="absolute -left-3 -top-3 text-5xl text-slate-200 font-serif leading-none select-none">
            “
          </span>
          <p className="leading-relaxed font-medium">
            &quot;{specialistQuote.quote}&quot;
          </p>
          <cite className="block text-xs font-bold tracking-widest text-slate-400 not-italic uppercase mt-2">
            — {specialistQuote.author}
          </cite>
        </blockquote>
      );
    }

    i = pIdx;
  }

  return <>{renderedElements}</>;
}
