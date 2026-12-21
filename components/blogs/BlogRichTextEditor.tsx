"use client";

import React, { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import LinkExtension from "@tiptap/extension-link";
import {
  Table,
  TableRow,
  TableHeader,
  TableCell,
} from "@tiptap/extension-table";
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  Heading4,
  List,
  ListOrdered,
  Quote,
  Link2,
  Table as TableIcon,
  Plus,
  Trash2,
  Undo2,
  Redo2,
  Minus,
} from "lucide-react";

interface BlogRichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inlineMarkdownToHtml(text: string): string {
  let out = escapeHtml(text);
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/__([^_]+)__/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  out = out.replace(/_([^_]+)_/g, "<em>$1</em>");
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  return out;
}

/**
 * Converts legacy Markdown blog content to HTML when opening existing posts in TipTap.
 */
function ensureHtml(raw: string): string {
  if (!raw || !raw.trim()) return "";
  const trimmed = raw.trim();
  if (/^<(p|h[1-6]|ul|ol|table|blockquote|div|hr)\b/i.test(trimmed)) {
    return raw;
  }

  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  let i = 0;

  const sepRe = /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/;
  const bulletRe = /^(\s*)(?:[-*•])\s+(.*)$/;
  const orderedRe = /^(\s*)\d+[.)]\s+(.*)$/;

  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();
    if (!t) {
      i++;
      continue;
    }

    if (/^(?:---|\*\*\*|___)\s*$/.test(t)) {
      out.push("<hr />");
      i++;
      continue;
    }
    if (t.startsWith("# ")) {
      out.push(`<h2>${inlineMarkdownToHtml(t.slice(2))}</h2>`);
      i++;
      continue;
    }
    if (t.startsWith("## ")) {
      out.push(`<h3>${inlineMarkdownToHtml(t.slice(3))}</h3>`);
      i++;
      continue;
    }
    if (t.startsWith("### ")) {
      out.push(`<h4>${inlineMarkdownToHtml(t.slice(4))}</h4>`);
      i++;
      continue;
    }

    if (line.includes("|") && i + 1 < lines.length && sepRe.test(lines[i + 1])) {
      const splitRow = (r: string) => {
        let s = r.trim();
        if (s.startsWith("|")) s = s.slice(1);
        if (s.endsWith("|")) s = s.slice(0, -1);
        return s.split("|").map((c) => c.trim());
      };
      const headers = splitRow(line);
      let html = "<table><thead><tr>";
      for (const h of headers) {
        html += `<th><p>${inlineMarkdownToHtml(h)}</p></th>`;
      }
      html += "</tr></thead><tbody>";
      let r = i + 2;
      while (r < lines.length && lines[r].trim() && lines[r].includes("|")) {
        const cols = splitRow(lines[r]);
        html += "<tr>";
        for (let c = 0; c < headers.length; c++) {
          html += `<td><p>${inlineMarkdownToHtml(cols[c] ?? "")}</p></td>`;
        }
        html += "</tr>";
        r++;
      }
      html += "</tbody></table>";
      out.push(html);
      i = r;
      continue;
    }

    if (t.startsWith("> ")) {
      const qLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        qLines.push(inlineMarkdownToHtml(lines[i].trim().slice(2)));
        i++;
      }
      out.push(`<blockquote><p>${qLines.join(" ")}</p></blockquote>`);
      continue;
    }

    if (bulletRe.test(line)) {
      let html = "<ul>";
      while (i < lines.length && bulletRe.test(lines[i])) {
        const m = lines[i].match(bulletRe)!;
        html += `<li><p>${inlineMarkdownToHtml(m[2])}</p></li>`;
        i++;
      }
      html += "</ul>";
      out.push(html);
      continue;
    }

    if (orderedRe.test(line)) {
      let html = "<ol>";
      while (i < lines.length && orderedRe.test(lines[i])) {
        const m = lines[i].match(orderedRe)!;
        html += `<li><p>${inlineMarkdownToHtml(m[2])}</p></li>`;
        i++;
      }
      html += "</ol>";
      out.push(html);
      continue;
    }

    const pLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("> ") &&
      !bulletRe.test(lines[i]) &&
      !orderedRe.test(lines[i]) &&
      !(lines[i].includes("|") && i + 1 < lines.length && sepRe.test(lines[i + 1]))
    ) {
      pLines.push(inlineMarkdownToHtml(lines[i].trim()));
      i++;
    }
    if (pLines.length > 0) {
      out.push(`<p>${pLines.join("<br />")}</p>`);
    }
  }

  return out.join("");
}

export default function BlogRichTextEditor({
  value,
  onChange,
}: BlogRichTextEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [2, 3, 4],
        },
      }),
      LinkExtension.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-[#005AA9] underline font-bold",
        },
      }),
      Table.configure({
        resizable: false,
      }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: ensureHtml(value),
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          "min-h-[260px] max-h-[420px] overflow-y-auto px-4 py-3 text-sm text-slate-700 leading-relaxed focus:outline-none " +
          "[&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-slate-900 [&_h2]:mt-5 [&_h2]:mb-3 " +
          "[&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:mt-4 [&_h3]:mb-2 " +
          "[&_h4]:text-lg [&_h4]:font-bold [&_h4]:text-slate-900 [&_h4]:mt-3 [&_h4]:mb-1.5 " +
          "[&_p]:mb-3 [&_p]:font-medium " +
          "[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-3 [&_ul]:space-y-1 " +
          "[&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:my-3 [&_ol]:space-y-1 " +
          "[&_blockquote]:border-l-4 [&_blockquote]:border-[#005AA9] [&_blockquote]:bg-blue-50/40 [&_blockquote]:pl-4 [&_blockquote]:py-2 [&_blockquote]:my-4 [&_blockquote]:italic " +
          "[&_table]:w-full [&_table]:border-collapse [&_table]:my-4 [&_table]:border [&_table]:border-slate-300 " +
          "[&_th]:border [&_th]:border-slate-300 [&_th]:bg-slate-100 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-bold [&_th]:text-slate-900 " +
          "[&_td]:border [&_td]:border-slate-200 [&_td]:px-3 [&_td]:py-2 [&_td]:align-top " +
          "[&_a]:text-[#005AA9] [&_a]:underline [&_a]:font-bold",
      },
    },
  });

  useEffect(() => {
    if (!editor) return;
    const html = ensureHtml(value);
    if (editor.getHTML() !== html) {
      editor.commands.setContent(html, { emitUpdate: false });
    }
  }, [value, editor]);

  if (!editor) {
    return (
      <div className="min-h-[260px] rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-400">
        Loading editor...
      </div>
    );
  }

  const handleSetLink = () => {
    const previousUrl = editor.getAttributes("link").href || "";
    const url = window.prompt("Enter link URL (e.g. /shop/dog or https://...):", previousUrl);
    if (url === null) return;
    if (url.trim() === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
  };

  const btnClass = (active: boolean) =>
    `p-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
      active
        ? "bg-[#005AA9] text-white shadow-xs"
        : "text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
    }`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden focus-within:border-[#005AA9]/40 focus-within:ring-4 focus-within:ring-[#005AA9]/5 transition-all">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50/90 px-2.5 py-2">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={btnClass(editor.isActive("heading", { level: 2 }))}
          title="Heading 2"
        >
          <Heading2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={btnClass(editor.isActive("heading", { level: 3 }))}
          title="Heading 3"
        >
          <Heading3 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
          className={btnClass(editor.isActive("heading", { level: 4 }))}
          title="Heading 4"
        >
          <Heading4 className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-slate-200 mx-1" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={btnClass(editor.isActive("bold"))}
          title="Bold"
        >
          <Bold className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={btnClass(editor.isActive("italic"))}
          title="Italic"
        >
          <Italic className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleSetLink}
          className={btnClass(editor.isActive("link"))}
          title="Add or Edit Link"
        >
          <Link2 className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-slate-200 mx-1" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={btnClass(editor.isActive("bulletList"))}
          title="Bullet List"
        >
          <List className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={btnClass(editor.isActive("orderedList"))}
          title="Numbered List"
        >
          <ListOrdered className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={btnClass(editor.isActive("blockquote"))}
          title="Quote"
        >
          <Quote className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className={btnClass(false)}
          title="Horizontal Divider"
        >
          <Minus className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-slate-200 mx-1" />

        <button
          type="button"
          onClick={() =>
            editor
              .chain()
              .focus()
              .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
              .run()
          }
          className={btnClass(editor.isActive("table"))}
          title="Insert 3x3 Table"
        >
          <TableIcon className="w-4 h-4" />
        </button>

        {editor.isActive("table") && (
          <div className="flex items-center gap-1 ml-1 pl-2 border-l border-slate-200">
            <button
              type="button"
              onClick={() => editor.chain().focus().addRowAfter().run()}
              className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-700 hover:bg-slate-100 flex items-center gap-0.5 cursor-pointer"
              title="Add Row Below"
            >
              <Plus className="w-3 h-3" /> Row
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().addColumnAfter().run()}
              className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-700 hover:bg-slate-100 flex items-center gap-0.5 cursor-pointer"
              title="Add Column Right"
            >
              <Plus className="w-3 h-3" /> Col
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().deleteRow().run()}
              className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-rose-600 hover:bg-rose-50 cursor-pointer"
              title="Delete Row"
            >
              -Row
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().deleteColumn().run()}
              className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-rose-600 hover:bg-rose-50 cursor-pointer"
              title="Delete Column"
            >
              -Col
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().deleteTable().run()}
              className="p-1 rounded-lg bg-white border border-slate-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
              title="Delete Table"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 disabled:opacity-30 cursor-pointer"
            title="Undo"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 disabled:opacity-30 cursor-pointer"
            title="Redo"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Editor Surface */}
      <EditorContent editor={editor} />
    </div>
  );
}
