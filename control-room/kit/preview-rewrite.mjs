// preview-rewrite.mjs: turn a built static site into a folder ready to publish
// as one private claude.ai Artifact. Node 22, no npm packages.
// Usage: node preview-rewrite.mjs <built-site-dir> <out-dir> [root-lang]
//   root-lang = language served at "/" (default: ru). Its home becomes home-<root-lang>.html.
import { readdirSync, statSync, mkdirSync, readFileSync, writeFileSync, copyFileSync, existsSync, rmSync } from 'node:fs';
import { join, relative, dirname, extname, resolve } from 'node:path';

const [src, out, rootLang = 'ru'] = process.argv.slice(2);
if (!src || !out) { console.error('Usage: node preview-rewrite.mjs <built-site-dir> <out-dir> [root-lang]'); process.exit(1); }
const ROOT_HOME = `home-${rootLang}.html`;
const SKIP_EXT = new Set(['.m4a']);            // not an accepted artifact media type
const SKIP_DIRS = new Set(['.git', 'qa', 'node_modules', '.github']);

// "/" -> "/home-ru.html"; "/how/" -> "/how/index.html"; "/how" -> "/how/index.html" when the built site
// has how/index.html; keeps ?query and #hash; leaves "//cdn" alone.
function fixUrl(u) {
  if (!u.startsWith('/') || u.startsWith('//')) return u;
  const m = u.match(/^([^?#]*)(.*)$/);
  let path = m[1];
  if (path === '/' || path === '') path = '/' + ROOT_HOME;
  else if (path.endsWith('/')) path += 'index.html';
  else if (!extname(path) && existsSync(join(src, path, 'index.html'))) path += '/index.html';
  return path + m[2];
}
const rewriteHtml = (s) => s
  .replace(/\b(href|src|action|poster|content)=(["'])(\/[^"']*)\2/g, (_, a, q, u) => `${a}=${q}${fixUrl(u)}${q}`)
  .replace(/\bsrcset=(["'])([^"']*)\1/g, (_, q, v) => `srcset=${q}${v.split(',').map(p => { const t = p.trim().split(/\s+/); t[0] = fixUrl(t[0]); return t.join(' '); }).join(', ')}${q}`);
const rewriteCss = (s) => s.replace(/url\((["']?)(\/[^)"']*)\1\)/g, (_, q, u) => `url(${q}${fixUrl(u)}${q})`);

if (existsSync(out)) rmSync(out, { recursive: true });
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) { if (!SKIP_DIRS.has(name)) walk(p); continue; }
    if (SKIP_EXT.has(extname(name).toLowerCase())) continue;
    let rel = relative(src, p);
    if (rel === 'index.html') rel = ROOT_HOME;   // root home renamed so it doesn't collide with the entry page
    const dest = join(out, rel);
    mkdirSync(dirname(dest), { recursive: true });
    const ext = extname(name).toLowerCase();
    if (ext === '.html') writeFileSync(dest, rewriteHtml(readFileSync(p, 'utf8')));
    else if (ext === '.css') writeFileSync(dest, rewriteCss(readFileSync(p, 'utf8')));
    else copyFileSync(p, dest);
    files.push(rel);
  }
})(src);

// Entry page with language buttons.
const langs = [[rootLang.toUpperCase(), ROOT_HOME]];
for (const d of readdirSync(src)) if (/^[a-z]{2}$/.test(d) && existsSync(join(src, d, 'index.html'))) langs.push([d.toUpperCase(), `${d}/index.html`]);
writeFileSync(join(out, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Site preview</title>
<style>:root{--bg:#fff;--fg:#111}@media (prefers-color-scheme:dark){:root{--bg:#111;--fg:#f5f5f5}}body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--bg);color:var(--fg);font:16px/1.5 system-ui,sans-serif;padding:0 16px}main{text-align:center}a{display:inline-block;margin:8px;padding:14px 28px;min-width:44px;border:1px solid currentColor;border-radius:999px;color:inherit;text-decoration:none;font-weight:600}</style></head>
<body><main><h1>Private preview</h1><p>Choose a language. Audio is silent in this preview.</p>${langs.map(([l, h]) => `<a href="${h}">${l}</a>`).join('')}</main></body></html>`);

// Files map for the Artifact publish call (the entry page itself is file_path, not in files).
const map = Object.fromEntries(files.map(f => [f, resolve(out, f)]));
writeFileSync(join(out, '..', 'preview-files.json'), JSON.stringify(map, null, 2));
console.log(`Wrote ${files.length} files + index.html to ${out}; files map: ${join(out, '..', 'preview-files.json')}`);
if (files.length > 255) console.log('More than 255 files: publish in several calls to the same url.');
