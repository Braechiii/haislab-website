import { eyebrow, renderBlocks } from './blocks.mjs';

// Helpers that put the rebuilt pages (pages.mjs) and the homepage edits into the downloaded WordPress
// shells for the local preview. Each target must match exactly once, or the snapshot fails loudly (so a change on the live
// site can't silently produce a wrong copy).

// Range [start, end) of the <div> whose opening tag passes `isWanted` and that encloses position `at`.
function enclosingDiv(html, at, isWanted) {
  let i = at;
  while ((i = html.lastIndexOf('<div', i - 1)) >= 0) {
    const openTag = html.slice(i, html.indexOf('>', i) + 1);
    if (!isWanted(openTag)) continue;
    const re = /<div\b|<\/div>/g;
    re.lastIndex = i;
    let depth = 0;
    let m;
    while ((m = re.exec(html))) {
      depth += m[0] === '</div>' ? -1 : 1;
      if (depth === 0) {
        const end = m.index + '</div>'.length;
        if (end > at) return [i, end];
        break;
      }
    }
  }
  throw new Error(`No enclosing <div> found at ${at}`);
}

function indexOnce(html, needle) {
  const first = html.indexOf(needle);
  if (first < 0) throw new Error(`Edit target not found: ${needle}`);
  if (html.indexOf(needle, first + 1) >= 0) throw new Error(`Edit target not unique: ${needle}`);
  return first;
}

function replaceOnce(html, re, replacement) {
  const matches = html.match(new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'));
  if (!matches || matches.length !== 1) throw new Error(`Expected exactly one match for ${re}`);
  return html.replace(re, () => replacement);
}

// Insert `html` right before the heading (h1–h4) whose text starts with `text`.
function beforeHeading(page, text, html) {
  const at = indexOnce(page, text);
  const start = page.lastIndexOf('<h', at);
  if (!/^<h[1-4]\b/.test(page.slice(start, start + 3))) throw new Error(`No heading before "${text}"`);
  return page.slice(0, start) + html + page.slice(start);
}

// ---------------------------------------------------------------- Homepage
// The homepage keeps the official layout and content; it only gains section labels, the
// "Coming up" talk card after the news, and a class on the two lead portraits.
export const HOME_EYEBROWS = [
  // [start of the heading text, label, options]
  ['Our research is funded by', 'Funding', { align: 'center' }],
  ['News and Updates', 'Latest news', { wide: true }],
  ['Meet our team and associates', 'Who we are', { align: 'center' }],
  ['Level up your academic skills', 'Prototypes', {}],
  ['Leverage your Research or Learning', 'Teaching', {}],
];

export function applyHomeEdits(html, nextTalkHtml) {
  let out = html;
  for (const [text, label, opts] of HOME_EYEBROWS) out = beforeHeading(out, text, renderBlocks(eyebrow(label, opts)));
  {
    const at = indexOnce(out, '>News and Updates</h2>');
    const [, e] = enclosingDiv(out, at, (t) => t.includes('wp-block-group alignfull'));
    out = out.slice(0, e) + '\n' + nextTalkHtml + out.slice(e);
  }
  {
    const at = indexOnce(out, 'Meet our team and associates');
    const i = out.indexOf('class="wp-block-columns alignwide', at);
    if (i < 0) throw new Error('Team columns not found');
    out = out.slice(0, i) + 'class="wp-block-columns hais-home-team alignwide' + out.slice(i + 'class="wp-block-columns alignwide'.length);
  }
  return out;
}

// Swap the homepage's main content (the Blog Home template between header and footer).
export function replaceMain(html, contentHtml) {
  // The Blog Home template nests a <main> inside the skip-link <main>: replace everything in the outer one.
  const open = html.match(/<main\b[^>]*>/);
  if (!open) throw new Error('No <main> on the page');
  const end = html.lastIndexOf('</main>');
  // As in the template file: one constrained <main> with global padding (wide and full blocks align).
  const main = '<main id="wp--skip-link--target" class="wp-block-group has-global-padding is-layout-constrained wp-block-group-is-layout-constrained">';
  return html.slice(0, open.index) + main + '\n' + contentHtml + '\n' + html.slice(end);
}

// The news list as WordPress renders the Query Loop in pages.mjs (NEWS_QUERY): date, then title.
// Built from the posts listed on the downloaded homepage, so the preview shows the live news.
const fmtNewsDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
export function newsFromHome(html) {
  const posts = [...html.matchAll(/<li class="wp-block-post [\s\S]*?<\/li>/g)].map(([li]) => {
    const [, href, title] = li.match(/class="wp-block-post-title"><a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
    const [, datetime] = li.match(/<time datetime="([^"]+)"/);
    return { href, title, datetime };
  });
  if (!posts.length) throw new Error('No news posts found on the homepage');
  const items = posts
    .map(
      (p) =>
        `<li class="wp-block-post"><div class="wp-block-group hais-news-item is-layout-flow wp-block-group-is-layout-flow">` +
        `<div class="wp-block-post-date"><time datetime="${p.datetime}"><a href="${p.href}">${fmtNewsDate.format(new Date(p.datetime))}</a></time></div>` +
        `<h3 class="wp-block-post-title"><a href="${p.href}" target="_self">${p.title}</a></h3></div></li>`,
    )
    .join('');
  const numbers = (html.match(/<div class="wp-block-query-pagination-numbers">[\s\S]*?<\/div>/) || [''])[0];
  const next = html.match(/<a href="([^"]+)" class="wp-block-query-pagination-next"/);
  const nextLink = next ? `<a href="${next[1]}" class="wp-block-query-pagination-next">Next Page</a>` : '';
  return (
    `<div class="wp-block-query alignwide hais-news"><ul class="wp-block-post-template">${items}</ul>` +
    `<nav class="wp-block-query-pagination" aria-label="Pagination">${numbers}${nextLink}</nav></div>`
  );
}

// ---------------------------------------------------------------- New / rebuilt pages
// Uses an existing page as the shell (same header, footer, styles) and swaps title + content.
export function buildPage(shellHtml, { title, contentHtml }) {
  let out = shellHtml;
  out = replaceOnce(out, /<title>[^<]*<\/title>/, `<title>${title} &#8211; HAIS LAB</title>`);
  const h1Open = out.match(/<h1\b[^>]*wp-block-post-title[^>]*>/)[0];
  out = replaceOnce(out, /<h1\b[^>]*wp-block-post-title[^>]*>[^<]*<\/h1>/, `${h1Open}${title}</h1>`);
  // The shell's "current page" marker belongs to the shell page, not to this one.
  out = out.replace(/ current-menu-item/g, '').replace(/ aria-current="page"/g, '');
  return replaceContent(out, contentHtml);
}

// Swap the page content (everything inside .entry-content), keeping the rest of the page.
export function replaceContent(html, contentHtml) {
  const at = indexOnce(html, 'entry-content wp-block-post-content');
  const [s, e] = enclosingDiv(html, at, (t) => t.includes('entry-content'));
  const openEnd = html.indexOf('>', s) + 1;
  const closeStart = e - '</div>'.length;
  return html.slice(0, openEnd) + '\n' + contentHtml + '\n' + html.slice(closeStart);
}
