// Internal links in the canonical form. Every page's canonical tag, og:url and sitemap entry ends in a slash,
// while links in the source are written without one ("/shop", "/places/zodys"); both forms answer 200, so each
// link pointed at a second address for the same page. After the build, rewrite <a href> values that are
// site-relative paths with no file extension so they end in a slash. Query strings and fragments are kept.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const A_HREF = /(<a\b[^>]*?\shref=")(\/[^"]*)(")/g;
export const slashHref = (href) => {
  if (href.startsWith('//')) return href;
  const cut = href.search(/[?#]/);
  const p = cut < 0 ? href : href.slice(0, cut), rest = cut < 0 ? '' : href.slice(cut);
  if (p.endsWith('/') || /\.[a-z0-9]+$/i.test(p)) return href;
  return p + '/' + rest;
};
const walk = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f, out); else if (e.name.endsWith('.html')) out.push(f);
  }
  return out;
};
// Called from the build-done hook in astro.config.mjs with the output directory.
export const slashLinks = (dir) => {
  let n = 0;
  for (const f of walk(fileURLToPath(dir))) {
    const html = fs.readFileSync(f, 'utf8');
    const next = html.replace(A_HREF, (m, a, href, z) => { const h = slashHref(href); if (h !== href) n++; return a + h + z; });
    if (next !== html) fs.writeFileSync(f, next);
  }
  console.log(`slash-links: ${n} internal links put in the trailing-slash form`);
};
