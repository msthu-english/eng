/** Chữ trong giáo án: **đậm**, ~gạch chân~, "\n" xuống dòng. */
export interface TextRunPart {
  text: string;
  bold: boolean;
  underline: boolean;
}

export function parseMarkup(text: string): TextRunPart[] {
  const out: TextRunPart[] = [];
  let bold = false;
  let underline = false;
  for (const part of text.split(/(\*\*|~)/)) {
    if (part === "**") bold = !bold;
    else if (part === "~") underline = !underline;
    else if (part) out.push({ text: part, bold, underline });
  }
  return out;
}

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function markupToHtml(text: string): string {
  return parseMarkup(text)
    .map((r) => {
      let html = escapeHtml(r.text).replace(/\n/g, "<br>");
      if (r.underline) html = `<u>${html}</u>`;
      return r.bold ? `<b>${html}</b>` : html;
    })
    .join("");
}

/** Đọc ô vừa sửa trên trang về lại dạng chữ có đánh dấu. */
export function elementToMarkup(root: HTMLElement): string {
  const walk = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return (node.textContent ?? "").replace(/\u00a0/g, " ").replace(/\n/g, " ");
    if (!(node instanceof HTMLElement)) return "";
    if (node.tagName === "BR") return "\n";
    const inner = [...node.childNodes].map(walk).join("");
    if (/^(B|STRONG)$/.test(node.tagName) && inner.trim()) return `**${inner}**`;
    if (node.tagName === "U" && inner.trim()) return `~${inner}~`;
    // Trình duyệt bọc dòng mới trong <div>
    if (/^(DIV|P)$/.test(node.tagName)) return `\n${inner.replace(/\n$/, "")}`;
    return inner;
  };
  return [...root.childNodes].map(walk).join("").replace(/\*\*\*\*/g, "").replace(/^\n+|\s+$/g, "");
}
