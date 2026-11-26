// Shared HTML transform for the local copy of haislab.com.
// Applied to snapshotted pages and to any page the local server proxies from the live site.

export const LIVE = 'https://haislab.com';
export const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';

// WordPress.com analytics, remote-login and telemetry scripts: not needed (and not wanted) on a local copy.
const DROP_SCRIPT_SRC = /(stats\.wp\.com|bilmur|rlt-proxy)/;
const DROP_SCRIPT_BODY = /(_stq\s*=|_tkq\s*=|rltInitialize|wpcom_remote_login)/;

export const CLEAN_CSS_TAG =
  '<link rel="stylesheet" id="haislab-clean-css" href="/haislab-clean.css" media="all" />';

export function transformHtml(html, path = '/') {
  let out = html;

  // 1. Strip tracking / remote-login scripts and the noscript tracking pixel.
  out = out.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/g, (tag, attrs, body) =>
    DROP_SCRIPT_SRC.test(attrs) || DROP_SCRIPT_BODY.test(body) ? '' : tag,
  );
  out = out.replace(/<noscript>\s*<img[^>]*pixel\.wp\.com[^>]*>\s*<\/noscript>/g, '');

  // 2. Keep navigation local: absolute links to haislab.com pages become root-relative.
  //    (Images with absolute URLs keep loading from the live CDN.)
  out = out.replace(
    /(<a\b[^>]*?\shref=)(["'])https?:\/\/haislab\.com(\/[^"']*)?\2/g,
    (_m, pre, q, p) => `${pre}${q}${p || '/'}${q}`,
  );

  // 3. Add the clean stylesheet last in <head> (once).
  if (!out.includes('id="haislab-clean-css"')) {
    out = out.replace('</head>', `${CLEAN_CSS_TAG}\n</head>`);
  }
  return out;
}
