// Local preview server for the haislab.com copy.
//   node serve.mjs            -> http://localhost:8080
// Serves ./site first. Anything not in the copy (theme CSS/JS, news posts, contact page, ...)
// is fetched read-only from the live site; HTML fetched that way gets the same clean stylesheet.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LIVE, USER_AGENT, transformHtml } from './transform.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.join(ROOT, 'site');
const PORT = Number(process.env.PORT) || 8080;
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function localFile(rawUrl) {
  let p;
  try {
    p = decodeURIComponent(rawUrl.split('?')[0]);
  } catch {
    return null;
  }
  const full = path.normalize(path.join(SITE, p));
  if (!full.startsWith(SITE)) return null;
  for (const candidate of [full, path.join(full, 'index.html')]) {
    try {
      if (fs.statSync(candidate).isFile()) return candidate;
    } catch {}
  }
  return null;
}

async function proxy(req, res) {
  const upstream = await fetch(LIVE + req.url, {
    headers: { 'User-Agent': USER_AGENT, Accept: req.headers.accept || '*/*' },
  });
  const type = upstream.headers.get('content-type') || 'application/octet-stream';
  const isHtml = type.includes('text/html');
  const body = isHtml
    ? transformHtml(await upstream.text(), new URL(req.url, LIVE).pathname)
    : Buffer.from(await upstream.arrayBuffer());
  res.writeHead(upstream.status, {
    'Content-Type': type,
    'Cache-Control': isHtml ? 'no-cache' : 'public, max-age=3600',
  });
  res.end(req.method === 'HEAD' ? undefined : body);
}

http
  .createServer(async (req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405).end();
      return;
    }
    const file = localFile(req.url);
    if (file) {
      res.writeHead(200, {
        'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
        'Cache-Control': 'no-cache',
      });
      res.end(req.method === 'HEAD' ? undefined : fs.readFileSync(file));
      return;
    }
    try {
      await proxy(req, res);
    } catch (err) {
      res.writeHead(502, { 'Content-Type': 'text/plain' }).end(`Live site unreachable: ${err.message}`);
    }
  })
  .listen(PORT, '127.0.0.1', () => console.log(`HAIS Lab local copy: http://localhost:${PORT}`));
