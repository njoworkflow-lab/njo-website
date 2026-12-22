// The scroll test: scrolls the page the way people do (slow wheel turns, a hard flick, a trackpad swipe, the arrow
// key) with the visitor's scroll switched on (?real=1), and reports for each gesture: where the page came to rest and
// whether that is a resting point, how fast the picture moved at most (screens a second), and how long it took.
// Run with the local preview up:  node control-room/tools/scrolltest.js <width> <height>
const { chromium } = require('playwright');
(async () => {
  const [W = 1440, H = 810] = process.argv.slice(2).map(Number);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: W, height: H } });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('http://localhost:8765/index.html?real=1');
  await p.waitForFunction(() => document.documentElement.classList.contains('is-whole'), null, { timeout: 400000 });
  await p.mouse.move(W / 2, H / 2);
  const state = () => p.evaluate(() => ({ s: window.scrollY, v: window.__view, rest: (window.__restPoints || []) }));
  const watch = async (ms) => {
    const t0 = Date.now(); let last = await p.evaluate(() => [performance.now(), window.__view]); let vmax = 0;
    while (Date.now() - t0 < ms) {
      await p.waitForTimeout(100);
      const cur = await p.evaluate(() => [performance.now(), window.__view]);
      const sp = Math.abs(cur[1] - last[1]) / H / ((cur[0] - last[0]) / 1000); vmax = Math.max(vmax, sp); last = cur;
    }
    return vmax;
  };
  const report = async (name, run) => {
    const a = await state(); await run(); const vmax = await watch(4500); const z = await state();
    const rest = await p.evaluate(() => window.__rest());
    const near = rest.reduce((m, r) => Math.min(m, Math.abs(r - z.s)), 1e9);
    console.log(`${name.padEnd(12)} from ${(a.s / H).toFixed(2)} to ${(z.s / H).toFixed(2)} screens | at a resting point: ${near < 2 ? 'yes' : 'NO (' + (near / H).toFixed(2) + ' off)'} | picture at most ${vmax.toFixed(2)} screens/s | picture caught up: ${Math.abs(z.v - z.s) < 2 ? 'yes' : 'no'}`);
  };
  await report('slow wheel', async () => { for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, 100); await p.waitForTimeout(140); } });
  await report('small nudge', async () => { await p.mouse.wheel(0, 60); });
  await report('hard flick', async () => { for (let i = 0; i < 25; i++) { await p.mouse.wheel(0, 400); await p.waitForTimeout(16); } });
  await report('trackpad', async () => { for (let i = 0; i < 70; i++) { await p.mouse.wheel(0, 14); await p.waitForTimeout(16); } });
  await report('arrow key', async () => { await p.keyboard.press('ArrowDown'); });
  await report('back up', async () => { for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, -120); await p.waitForTimeout(140); } });
  console.log('errors', JSON.stringify(errs));
  await b.close();
})().catch((e) => { console.error('ERR', e); process.exit(1); });
