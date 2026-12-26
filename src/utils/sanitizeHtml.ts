// Safe browser-native HTML sanitizer using DOMParser + strict allowlists.
// Prevents XSS from untrusted HTML inside dangerouslySetInnerHTML previews.

const ALLOWED_TAGS = new Set([
  'A', 'ABBR', 'ARTICLE', 'ASIDE', 'B', 'BLOCKQUOTE', 'BR', 'CAPTION', 'CODE',
  'COL', 'COLGROUP', 'DD', 'DEL', 'DETAILS', 'DIV', 'DL', 'DT', 'EM',
  'FIGCAPTION', 'FIGURE', 'FOOTER', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6',
  'HEADER', 'HR', 'I', 'IMG', 'INS', 'KBD', 'LI', 'MAIN', 'MARK', 'NAV',
  'OL', 'P', 'PRE', 'Q', 'S', 'SECTION', 'SMALL', 'SPAN', 'STRONG', 'SUB',
  'SUMMARY', 'SUP', 'TABLE', 'TBODY', 'TD', 'TFOOT', 'TH', 'THEAD', 'TR',
  'U', 'UL',
]);

const DROP_WITH_CONTENT = new Set([
  'SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'APPLET', 'NOSCRIPT',
  'TEMPLATE', 'TEXTAREA', 'TITLE', 'SVG', 'MATH', 'FORM', 'INPUT',
  'BUTTON', 'SELECT', 'OPTION', 'LINK', 'META', 'BASE',
]);

const ALLOWED_ATTRS = new Set([
  'href', 'src', 'alt', 'title', 'class', 'id', 'dir', 'lang', 'style',
  'width', 'height', 'colspan', 'rowspan', 'target', 'rel', 'loading',
  'decoding',
]);

const SAFE_URL_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel:']);

function isSafeUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('#') || (trimmed.startsWith('/') && !trimmed.startsWith('//'))) {
    return true;
  }
  try {
    const parsed = new URL(trimmed, 'https://placeholder.invalid');
    return SAFE_URL_PROTOCOLS.has(parsed.protocol.toLowerCase());
  } catch {
    return false;
  }
}

function sanitizeInlineStyle(styleValue: string): string {
  const lowered = styleValue.toLowerCase();
  if (
    lowered.includes('expression(') ||
    lowered.includes('javascript:') ||
    lowered.includes('vbscript:') ||
    lowered.includes('url(') ||
    lowered.includes('@import') ||
    lowered.includes('behavior:')
  ) {
    return '';
  }
  return styleValue;
}

export function sanitizeHtml(dirtyHtml: string): string {
  if (!dirtyHtml || typeof dirtyHtml !== 'string') return '';
  if (typeof DOMParser === 'undefined') {
    // Non-browser fallback: strip tags
    return dirtyHtml
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(dirtyHtml, 'text/html');

  const sanitizeNode = (node: Node): void => {
    const children = Array.from(node.childNodes);
    for (const child of children) {
      if (child.nodeType === Node.COMMENT_NODE) {
        node.removeChild(child);
        continue;
      }
      if (child.nodeType === Node.ELEMENT_NODE) {
        const el = child as HTMLElement;
        const tag = el.tagName.toUpperCase();

        if (DROP_WITH_CONTENT.has(tag)) {
          node.removeChild(el);
          continue;
        }

        if (!ALLOWED_TAGS.has(tag)) {
          // Unwrap disallowed container tags while sanitizing safe children
          sanitizeNode(el);
          while (el.firstChild) {
            node.insertBefore(el.firstChild, el);
          }
          node.removeChild(el);
          continue;
        }

        // Clean attributes
        for (const attr of Array.from(el.attributes)) {
          const name = attr.name.toLowerCase();
          if (name.startsWith('on') || !ALLOWED_ATTRS.has(name)) {
            el.removeAttribute(attr.name);
            continue;
          }
          if (name === 'href' || name === 'src') {
            if (!isSafeUrl(attr.value)) {
              el.removeAttribute(attr.name);
              continue;
            }
          }
          if (name === 'style') {
            const safeStyle = sanitizeInlineStyle(attr.value);
            if (!safeStyle) {
              el.removeAttribute(attr.name);
            } else {
              el.setAttribute('style', safeStyle);
            }
          }
        }

        // Enforce safe link behavior on external target="_blank"
        if (tag === 'A' && el.getAttribute('target') === '_blank') {
          el.setAttribute('rel', 'noopener noreferrer');
        }

        sanitizeNode(el);
      }
    }
  };

  sanitizeNode(doc.body);
  return doc.body.innerHTML;
}

/** Escape a cell value for CSV/Google Sheets to prevent formula injection. */
export function escapeCsvCell(value: unknown): string {
  const str = String(value ?? '').replace(/\r?\n/g, ' ').trim();
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}
