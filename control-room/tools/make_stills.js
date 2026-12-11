// The no-motion pictures of a chapter are taken from the moving scene itself, without lettering.
// Run with the local preview up (cd site && python3 -m http.server 8765):
//   node control-room/tools/make_stills.js <out dir> name:vh name:vh ...
// then convert the PNGs to site/art/still-<name>.webp and still-<name>-p.webp.
const { chromium } = require('playwright');
(async () => {
  const [out, ...list] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [tag, W, H, dsf] of [['', 1600, 900, 1], ['-p', 390, 844, 2]]) {
    const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: dsf });
    await p.goto('http://127.0.0.1:8765/');
    await p.waitForFunction(() => document.documentElement.classList.contains('is-whole'), null, { timeout: 400000 });
    await p.addStyleTag({ content: '.bar,main,.veil{visibility:hidden!important}' });
    await p.waitForTimeout(2000);
    await p.evaluate(() => { for (const s of window.__stage.scenes.values()) { s.layers.forEach((m) => { if (m.userData.kind === 'type') { m.visible = false; m.userData.on = false; } }); s.hud.visible = false; } });
    for (const item of list) {
      const [name, vh] = item.split(':');
      await p.evaluate((y) => window.scrollTo(0, y * (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--pace')) || 1)), Math.round((+vh / 100) * H));
      await p.waitForTimeout(2400);
      await p.screenshot({ path: `${out}/still-${name}${tag}.png` });
    }
    await p.close();
  }
  await b.close();
})().catch((e) => { console.error('ERR', e); process.exit(1); });
