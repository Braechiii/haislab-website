// Helpers that write WordPress core-block markup (what the Code Editor shows and accepts)
// and turn it into the HTML WordPress renders, for the local preview.

export const LIVE = 'https://haislab.com';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attrs = (o) => (Object.keys(o).length ? ` ${JSON.stringify(o)}` : '');
const cls = (...c) => c.flat().filter(Boolean).join(' ');

export function heading(level, html, { textAlign, align, className, anchor } = {}) {
  const a = {};
  if (anchor) a.anchor = anchor;
  if (textAlign) a.textAlign = textAlign;
  if (level !== 2) a.level = level;
  if (align) a.align = align;
  if (className) a.className = className;
  const c = cls('wp-block-heading', textAlign && `has-text-align-${textAlign}`, align && `align${align}`, className);
  const id = anchor ? ` id="${anchor}"` : '';
  return `<!-- wp:heading${attrs(a)} -->\n<h${level}${id} class="${c}">${html}</h${level}>\n<!-- /wp:heading -->`;
}

export function para(html, { align, small, muted, className } = {}) {
  const a = {};
  if (align) a.align = align;
  if (className) a.className = className;
  if (muted) a.textColor = 'contrast-2';
  if (small) a.fontSize = 'small';
  const c = cls(
    align && `has-text-align-${align}`,
    className,
    muted && 'has-contrast-2-color',
    muted && 'has-text-color',
    small && 'has-small-font-size',
  );
  return `<!-- wp:paragraph${attrs(a)} -->\n<p${c ? ` class="${c}"` : ''}>${html}</p>\n<!-- /wp:paragraph -->`;
}

/** Small uppercase label above a heading (afclab-style "WHAT WE DO"). */
export const eyebrow = (text, { align, wide } = {}) =>
  para(esc(text), { align, className: cls('hais-eyebrow', wide && 'alignwide') });

export function column(inner, { width, className } = {}) {
  const a = {};
  if (width) a.width = width;
  if (className) a.className = className;
  const style = width ? ` style="flex-basis:${width}"` : '';
  return `<!-- wp:column${attrs(a)} -->\n<div class="${cls('wp-block-column', className)}"${style}>${inner}</div>\n<!-- /wp:column -->`;
}

export function columns(cols, { className, align = 'wide' } = {}) {
  const a = {};
  if (align) a.align = align;
  if (className) a.className = className;
  return `<!-- wp:columns${attrs(a)} -->\n<div class="${cls('wp-block-columns', align && `align${align}`, className)}">${cols.join('\n\n')}</div>\n<!-- /wp:columns -->`;
}

/** layout: 'constrained' | 'default' | { type: 'grid', minimumColumnWidth } */
export function group(inner, { className, anchor, align, layout = 'constrained' } = {}) {
  const a = {};
  if (anchor) a.anchor = anchor;
  if (align) a.align = align;
  if (className) a.className = className;
  a.layout = typeof layout === 'string' ? { type: layout } : layout;
  const id = anchor ? ` id="${anchor}"` : '';
  return `<!-- wp:group${attrs(a)} -->\n<div${id} class="${cls('wp-block-group', align && `align${align}`, className)}">${inner}</div>\n<!-- /wp:group -->`;
}

export const separator = () =>
  `<!-- wp:separator {"align":"wide","className":"is-style-wide"} -->\n<hr class="wp-block-separator has-alpha-channel-opacity alignwide is-style-wide"/>\n<!-- /wp:separator -->`;

export function buttons(list, { justify, className } = {}) {
  const a = {};
  if (className) a.className = className;
  if (justify) a.layout = { type: 'flex', justifyContent: justify };
  const inner = list
    .map((b) => {
      const ba = b.className ? { className: b.className } : {};
      return `<!-- wp:button${attrs(ba)} -->\n<div class="${cls('wp-block-button', b.className)}"><a class="wp-block-button__link wp-element-button" href="${b.href}">${esc(b.label)}</a></div>\n<!-- /wp:button -->`;
    })
    .join('\n\n');
  const c = cls('wp-block-buttons', className, justify && `is-content-justification-${justify}`);
  return `<!-- wp:buttons${attrs(a)} -->\n<div class="${c}">${inner}</div>\n<!-- /wp:buttons -->`;
}

export function image(src, alt, { className, sizeSlug = 'large', align, caption } = {}) {
  const a = { sizeSlug };
  if (align) a.align = align;
  if (className) a.className = className;
  const cap = caption ? `<figcaption class="wp-element-caption">${caption}</figcaption>` : '';
  return `<!-- wp:image${attrs(a)} -->\n<figure class="${cls('wp-block-image', align && `align${align}`, `size-${sizeSlug}`, className)}"><img src="${src}" alt="${esc(alt)}"/>${cap}</figure>\n<!-- /wp:image -->`;
}

/** Core Table block. `head` and each row are arrays of cell HTML. */
export function table({ head, rows, caption, className, align }) {
  const a = {};
  if (align) a.align = align;
  if (className) a.className = className;
  const tr = (cells, tag) => `<tr>${cells.map((c) => `<${tag}>${c}</${tag}>`).join('')}</tr>`;
  const thead = head ? `<thead>${tr(head, 'th')}</thead>` : '';
  const cap = caption ? `<figcaption class="wp-element-caption">${caption}</figcaption>` : '';
  return `<!-- wp:table${attrs(a)} -->\n<figure class="${cls('wp-block-table', align && `align${align}`, className)}"><table>${thead}<tbody>${rows.map((r) => tr(r, 'td')).join('')}</tbody></table>${cap}</figure>\n<!-- /wp:table -->`;
}

export function list(itemsHtml) {
  const inner = itemsHtml.map((h) => `<!-- wp:list-item -->\n<li>${h}</li>\n<!-- /wp:list-item -->`).join('\n\n');
  return `<!-- wp:list -->\n<ul class="wp-block-list">${inner}</ul>\n<!-- /wp:list -->`;
}

const LAYOUT_CLASSES = {
  constrained: 'is-layout-constrained wp-block-group-is-layout-constrained has-global-padding',
  default: 'is-layout-flow wp-block-group-is-layout-flow',
  flex: 'is-layout-flex wp-block-group-is-layout-flex',
  grid: 'is-layout-grid wp-block-group-is-layout-grid',
};

/** Turn saved block markup into what WordPress renders (layout classes in, block comments out). */
export function renderBlocks(markup) {
  return markup
    .replace(/<!-- wp:group(?: (\{.*?\}))? -->\s*<div([^>]*?) class="wp-block-group/g, (_m, json, pre) => {
      const type = (json ? JSON.parse(json).layout?.type : null) || 'default';
      return `<div${pre} class="wp-block-group ${LAYOUT_CLASSES[type] || LAYOUT_CLASSES.default}`;
    })
    .replace(/<!--\s*\/?wp:[\s\S]*?-->\n?/g, '')
    .replace(/class="wp-block-columns\b/g, 'class="wp-block-columns is-layout-flex wp-block-columns-is-layout-flex')
    .replace(/class="wp-block-column\b(?!s)/g, 'class="wp-block-column is-layout-flow wp-block-column-is-layout-flow')
    .replace(/class="wp-block-buttons\b/g, 'class="wp-block-buttons is-layout-flex wp-block-buttons-is-layout-flex')
    .replace(/<p>/g, '<p class="wp-block-paragraph">')
    .replace(/<p class="(?!wp-block-paragraph)/g, '<p class="wp-block-paragraph ');
}
