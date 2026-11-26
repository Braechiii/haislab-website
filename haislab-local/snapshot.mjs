// Downloads the main haislab.com pages (logged-out, public HTML) into ./original (untouched)
// and ./site (edited + clean stylesheet), builds the new pages, and writes the WordPress block
// markup for all new content into ./wordpress. Run:  node snapshot.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LIVE, USER_AGENT, transformHtml } from './transform.mjs';
import { renderBlocks, eyebrow } from './blocks.mjs';
import { replaceContent, applyHomeEdits, HOME_EYEBROWS } from './edits.mjs';
import { nextTalkBlocks } from './talks.mjs';
import { teamPageBlocks } from './team.mjs';
import { researchBlocks, teachingBlocks, collaborationsBlocks } from './pages.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PAGES = ['/', '/publications-2/', '/teaching/', '/team/', '/about/'];
// The homepage keeps the official page and gets small edits (labels, "Coming up" band); the other pages are
// rebuilt from pages.mjs / team.mjs, using the downloaded page as the shell (header, footer, theme CSS).
const EDITS = {
  '/': (h) => applyHomeEdits(h, renderBlocks(nextTalkBlocks())),
  '/publications-2/': (h) => replaceContent(h, renderBlocks(researchBlocks())),
  '/teaching/': (h) => replaceContent(h, renderBlocks(teachingBlocks())),
  '/team/': (h) => replaceContent(h, renderBlocks(teamPageBlocks())),
  '/about/': (h) => replaceContent(h, renderBlocks(collaborationsBlocks())),
};

async function write(rel, content) {
  const file = path.join(ROOT, rel);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, content, 'utf8');
  return rel;
}
const pageFile = (dir, page) => path.join(dir, page, 'index.html');
const log = (label, rel, note = '') => console.log(`${label.padEnd(24)} -> ${rel}${note}`);

const originals = {};
for (const page of PAGES) {
  const res = await fetch(LIVE + page, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) throw new Error(`${page}: HTTP ${res.status}`);
  const html = await res.text();
  originals[page] = html;
  await write(pageFile('original', page), html);
  const edited = transformHtml(EDITS[page](html), page);
  log(page, await write(pageFile('site', page), edited), '  (edited)');
}

// Paste-ready WordPress block markup: one file per rebuilt page (Code editor: select all, paste), plus the
// homepage's "Coming up" band and section labels.
const pagesOut = {
  'page-research.html': researchBlocks(),
  'page-team.html': teamPageBlocks(),
  'page-teaching.html': teachingBlocks(),
  'page-collaborations.html': collaborationsBlocks(),
  'home-next-talk-section.html': nextTalkBlocks(),
};
for (const [name, markup] of Object.entries(pagesOut)) log('block markup', await write(`wordpress/${name}`, markup + '\n'));
const labels = HOME_EYEBROWS.map(
  ([text, label, opts]) => `Above the heading "${text}…":\n\n\`\`\`html\n${eyebrow(label, opts)}\n\`\`\`\n`,
).join('\n');
log('block markup', await write('wordpress/home-section-labels.md', `# Homepage section labels\n\nPaste each block in the Code editor directly above its heading.\n\n${labels}`));
