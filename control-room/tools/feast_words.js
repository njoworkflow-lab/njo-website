// Chapter VIII, no-motion version: each block of words must sit where the moving page paints it.
// This tool opens the moving page, goes to each still's place, asks the stage where the painted words are on the
// screen, measures the words in both languages, and writes the rules between the markers
// "feast-stills:begin/end" in site/css/site.css.
// Run with the local preview up:  node control-room/tools/feast_words.js
const { chromium } = require('playwright');
const fs = require('fs');
// still place (design vh), the say, the block inside it
const AT = [[7380, 's-word', '.page'], [7490, 's-one', '.page'], [7620, 's-two', '.page'], [7750, 's-three', '.page'],
  [7875, 's-four', '.page'], [8072, 's-menu', '.receipt'], [8150, 's-end', '.bill']];
// the projective map taking the unit square (s, t) to the corners q (top left, top right, bottom right, bottom left)
function homography(q) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / den, h = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, d = y1 - y0 + g * y1, e = y3 - y0 + h * y3;
  const f = (s, t) => { const w = g * s + h * t + 1; return [(a * s + b * t + x0) / w, (d * s + e * t + y0) / w]; };
  f.k = { a, b, d, e, g, h };
  return f;
}
// a CSS matrix3d that takes a w x h block, from its top left corner, onto the corners q (relative to q[0])
function matrix(w, h, q) {
  const r = q.map(([x, y]) => [x - q[0][0], y - q[0][1]]), { a, b, d, e, g, h: hh } = homography(r).k;
  const v = [a / w, d / w, 0, g / w, b / h, e / h, 0, hh / h, 0, 0, 1, 0, 0, 0, 0, 1].map((x) => +x.toFixed(6));
  return `matrix3d(${v.join(', ')})`;
}
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const css = { wide: [], narrow: [] };
  for (const [mode, W, H] of [['wide', 1600, 900], ['narrow', 390, 844]]) {
    const p = await b.newPage({ viewport: { width: W, height: H } });
    await p.goto('http://127.0.0.1:8765/');
    await p.waitForFunction(() => document.documentElement.classList.contains('is-whole'), null, { timeout: 400000 });
    const size = () => p.evaluate((AT) => AT.map(([, say, sel]) => { const r = document.querySelector(`#feast .${say} ${sel}`).getBoundingClientRect(); return [r.width, r.height]; }), AT);
    const ru = await size();
    await p.evaluate(() => document.querySelector('[data-lang="en"]').click()); await p.waitForTimeout(600);
    const en = await size();
    await p.evaluate(() => document.querySelector('[data-lang="ru"]').click()); await p.waitForTimeout(600);
    for (let i = 0; i < AT.length; i++) {
      const [vh, say, sel] = AT[i];
      await p.evaluate((y) => window.scrollTo(0, y * (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--pace')) || 1)), Math.round((vh / 100) * H));
      await p.waitForTimeout(2600);
      // the painted block: its plane, projected to the screen (the plane carries 30px of room around the words)
      const g = await p.evaluate((el) => {
        const sc = window.__stage.scenes.get('feast'), cam = sc.camera;
        const m = sc.layers.find((q) => q.userData.def && q.userData.def.el === el);
        const pt = (dx, dy) => { const q = m.position.clone(); q.x += dx * m.scale.x; q.y += dy * m.scale.y; q.applyMatrix4(cam.matrixWorldInverse).applyMatrix4(cam.projectionMatrix); return [(q.x + 1) / 2, (1 - q.y) / 2]; };
        const a = pt(-0.5, 0.5), c = pt(0.5, -0.5);
        // words laid on a page: the four corners of their bent sheet, on the screen
        const pa = m.geometry.attributes.position, n = Math.round(Math.sqrt(pa.count)) - 1;
        const corner = (k) => { const q = new m.position.constructor(pa.getX(k), pa.getY(k), 0).applyMatrix4(m.matrixWorld).applyMatrix4(cam.matrixWorldInverse).applyMatrix4(cam.projectionMatrix); return [(q.x + 1) / 2, (1 - q.y) / 2]; };
        const quad = n > 1 ? [corner(0), corner(n), corner((n + 1) * n + n), corner((n + 1) * n)] : null;
        return { box: [a[0], a[1], c[0], c[1]], quad };
      }, `#feast .${say} ${sel}`);
      const [x0, y0, x1, y1] = g.box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, pw = (x1 - x0) * W;
      const pct = (v) => +(v * 100).toFixed(2);
      if (g.quad) {
        // the words take the page's angle and perspective: the block is carried through the same projective map
        for (const [lang, sz] of [['', ru], [':lang(en)', en]]) {
          const [w, h] = sz[i], P = g.quad.map(([x, y]) => [x * W, y * H]);
          const Hm = homography(P), fs = (v, d) => (v + 30) / (d + 60);
          const q = [Hm(fs(0, w), fs(0, h)), Hm(fs(w, w), fs(0, h)), Hm(fs(w, w), fs(h, h)), Hm(fs(0, w), fs(h, h))];
          css[mode].push(`  .is-stills${lang} #feast .${say} ${sel} { left: 0; top: 0; transform-origin: 0 0; transform: translate(${pct(q[0][0] / W)}vw, ${pct(q[0][1] / H)}vh) ${matrix(w, h, q)}; }`);
        }
        continue;
      }
      for (const [lang, sz] of [['', ru], [':lang(en)', en]]) {
        // the plane is the words plus 30px each side, at the size the page gave them
        const k = +Math.min(pw / (ru[i][0] + 60), (W * 0.92) / sz[i][0]).toFixed(4);
        // the English words may be wider or narrower: they keep the Russian scale, but never run off the screen
        const half = (sz[i][0] * k) / 2 / W, x = Math.min(Math.max(cx, half + 0.03), 1 - half - 0.03);
        css[mode].push(`  .is-stills${lang} #feast .${say} ${sel} { left: ${pct(x)}vw; top: ${pct(cy)}vh; transform: translate(-50%, -50%) scale(${k}); }`);
      }
    }
    await p.close();
  }
  await b.close();
  const base = `  .is-stills #feast .say { --left: 0px; --top: 0px; --w: 100vw; height: 0; }\n  .is-stills #feast .page, .is-stills #feast .receipt, .is-stills #feast .bill { position: absolute; margin: 0; }\n`;
  const block = `/* feast-stills:begin (written by control-room/tools/feast_words.js; do not edit by hand) */\n@media (min-width: 761px) and (min-aspect-ratio: 1/1) {\n${base}${css.wide.join('\n')}\n}\n@media (max-width: 760px), (max-aspect-ratio: 1/1) {\n${base}${css.narrow.join('\n')}\n}\n/* feast-stills:end */\n`;
  let s = fs.readFileSync('site/css/site.css', 'utf8');
  s = /\/\* feast-stills:begin[\s\S]*feast-stills:end \*\/\n/.test(s) ? s.replace(/\/\* feast-stills:begin[\s\S]*feast-stills:end \*\/\n/, block) : s + block;
  fs.writeFileSync('site/css/site.css', s);
  console.log('rules', css.wide.length, css.narrow.length);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
