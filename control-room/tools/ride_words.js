// Chapter VII, no-motion version: the words must sit on the painted name boards of the still pictures.
// This tool opens the moving page, goes to each still's place, asks the stage where the board and the platform
// edge of that halt are on the screen, measures the words in both languages, and writes the rules between the
// markers "ride-stills:begin/end" in site/css/site.css.
// Run with the local preview up:  node control-room/tools/ride_words.js
const { chromium } = require('playwright');
const fs = require('fs');
const HALTS = eval(fs.readFileSync('site/js/scenes.js', 'utf8').match(/const HALTS = (\[[\s\S]*?\n    \]);/)[1]);
const AT = [6060, 6307, 6437, 6567, 6697, 6827, 6990];
const SAY = ['s-word', 's-one', 's-two', 's-three', 's-four', 's-five', 's-end'];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const css = { wide: [], narrow: [] };
  for (const [mode, W, H] of [['wide', 1600, 900], ['narrow', 390, 844]]) {
    const p = await b.newPage({ viewport: { width: W, height: H } });
    await p.goto('http://127.0.0.1:8765/');
    await p.waitForFunction(() => document.documentElement.classList.contains('is-whole'), null, { timeout: 400000 });
    const size = async () => p.evaluate((SAY) => { const q = (s) => { const e = document.querySelector('#ride ' + s); const r = e.getBoundingClientRect(); return [r.width, r.height]; }; const a = SAY.map((c, i) => {
      const q = (s) => { const e = document.querySelector('#ride .' + c + ' ' + s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.width, r.height]; };
      return { main: q(i === 0 ? '.plate' : i === 6 ? '.fin' : '.head'), note: q('.note') };
    }); return { list: a, routes: q('.s-routes .plate'), rnote: q('.s-routes .note') }; }, SAY).then((o) => Object.assign(o.list, { routes: o.routes, rnote: o.rnote }));
    const ru = await size();
    await p.evaluate(() => document.querySelector('[data-lang="en"]').click()); await p.waitForTimeout(600);
    const en = await size();
    await p.evaluate(() => document.querySelector('[data-lang="ru"]').click());
    for (let i = 0; i < 7; i++) {
      await p.evaluate((y) => window.scrollTo(0, y * (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--pace')) || 1)), Math.round((AT[i] / 100) * H));
      await p.waitForTimeout(2600);
      const g = await p.evaluate(([i, h]) => {
        const sc = window.__stage.scenes.get('ride'), m = sc.byId['st' + i], cam = sc.camera;
        const at = (u, v) => { const q = m.position.clone(); q.x += (u - 0.5) * m.scale.x; q.y += (0.5 - v) * m.scale.y; q.applyMatrix4(cam.matrixWorldInverse).applyMatrix4(cam.projectionMatrix); return [(q.x + 1) / 2, (1 - q.y) / 2]; };
        const [bu, bv, bw, bh] = h.board, [ev, eh] = h.edge;
        const a = at(bu - bw / 2, bv - bh / 2), c = at(bu + bw / 2, bv + bh / 2), e0 = at(0.04, ev - eh * 0.3), e1 = at(0.96, ev + eh * 0.3);
        return { board: [a[0], a[1], c[0], c[1]], edge: [e0[0], e0[1], e1[0], e1[1]] };
      }, [i, HALTS[i]]);
      const [x0, y0, x1, y1] = g.board, bw = (x1 - x0) * W, bh = (y1 - y0) * H, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      const [f0, g0, f1, g1] = g.edge, ex = (Math.max(0.03, f0) + Math.min(0.97, f1)) / 2, ew = (Math.min(0.97, f1) - Math.max(0.03, f0)) * W, ey = (g0 + g1) / 2, eh = (g1 - g0) * H;
      const main = i === 0 ? '.plate' : i === 6 ? '.fin' : '.head';
      const fit = (s, w, h, kw, kh) => +Math.min((w * kw) / s[0], (h * kh) / s[1]).toFixed(4);
      const pct = (v) => +(v * 100).toFixed(2);
      // a line never runs past the screen's edge: its middle is moved in as far as needed
      const inside = (x, wpx) => Math.min(Math.max(x, (wpx / 2 + 0.04 * W) / W), 1 - (wpx / 2 + 0.04 * W) / W);
      const rule = (lang, sel, x, y, k, extra = '') => `  .is-stills${lang} #ride .${SAY[i]} ${sel} { left: ${pct(x)}vw; top: ${pct(y)}vh; transform: translate(-50%, -50%) scale(${k});${extra} }`;
      const out = css[mode];
      const [kw, kh] = i === 0 ? [mode === 'narrow' ? Math.min(0.9, (W * 0.84) / bw) : 0.9, 0.86] : [mode === 'narrow' && bw > W ? (W / bw) * 0.9 : 0.9, 0.62];
      if (i === 0) {
        // the departures board in the no-motion version: first its name and line, then (next beat) the six routes
        // with the platform's line as the board's last line
        const vw = Math.min(bw, W * (mode === 'narrow' ? 0.9 : 2)), ny = y1 - (bh * 0.11) / H, py = cy - (bh * 0.07) / H;
        for (const [lang, sz] of [['', ru], [':lang(en)', en]]) {
          out.push(rule(lang, main, cx, cy - 0.2, fit(sz[0].main, vw, bh, 0.86, 0.6)));  // the say itself stands 20vh lower (see base)
          out.push(`  .is-stills${lang} #ride .s-routes .plate { left: ${pct(cx)}vw; top: ${pct(py)}vh; transform: translate(-50%, -50%) scale(${fit(sz.routes, vw, bh, 0.86, 0.66)}); }`);
          out.push(`  .is-stills${lang} #ride .s-routes .note { left: ${pct(cx)}vw; top: ${pct(ny)}vh; transform: translate(-50%, -50%) scale(${fit(sz.rnote, vw, bh, 0.8, 0.075)}); --c: #f3ead9; }`);
        }
        continue;
      }
      for (const [lang, sz] of [['', ru], [':lang(en)', en]]) {
        const k = Math.min(fit(sz[i].main, bw, bh, kw, kh), +((W * 0.9) / sz[i].main[0]).toFixed(4));
        out.push(rule(lang, main, inside(cx, sz[i].main[0] * k), cy, k));
      }
      if (ru[i].note) { out.push(rule('', '.note', ex, ey, fit(ru[i].note, ew, eh, 0.92, 1.05))); out.push(rule(':lang(en)', '.note', ex, ey, fit(en[i].note, ew, eh, 0.92, 1.05))); }
    }
    await p.close();
  }
  await b.close();
  // the board's first face leaves 20vh earlier than it would (a say leaves earlier the lower it stands), so that the two faces never show together
  const base = '  .is-stills #ride .say { --left: 0px; --top: 0px; --w: 100vw; height: 0; }\n  .is-stills #ride .s-word { --top: 20vh; }\n  .is-stills #ride .head, .is-stills #ride .note, .is-stills #ride .fin, .is-stills #ride .plate { position: absolute; }\n';
  const block = `/* ride-stills:begin (written by control-room/tools/ride_words.js; do not edit by hand) */\n@media (min-width: 761px) and (min-aspect-ratio: 1/1) {\n${base}${css.wide.join('\n')}\n}\n@media (max-width: 760px), (max-aspect-ratio: 1/1) {\n${base}${css.narrow.join('\n')}\n}\n/* ride-stills:end */\n`;
  let s = fs.readFileSync('site/css/site.css', 'utf8');
  s = /\/\* ride-stills:begin[\s\S]*ride-stills:end \*\/\n/.test(s) ? s.replace(/\/\* ride-stills:begin[\s\S]*ride-stills:end \*\/\n/, block) : s + block;
  fs.writeFileSync('site/css/site.css', s);
  console.log('rules', css.wide.length, css.narrow.length);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
