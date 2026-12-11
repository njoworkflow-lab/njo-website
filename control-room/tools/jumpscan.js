// The scroll checker: scrolls the whole page in small steps, the way a visitor would, takes a small picture at each
// step and measures how much the picture changed since the step before. A sudden change where none is designed
// (a flash, a scene that comes back, a layer that pops) shows as a spike. Writes jumps.json and the frames around each spike.
// Run with the local preview up:  node control-room/tools/jumpscan.js <width> <height> <step in designed screens/100> [from] [to]
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [W, H, step, from = 0, to = 7040] = process.argv.slice(2).map(Number);
  const out = '/home/user/njo-inputs/jumps/';
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.goto('http://localhost:8765/index.html');
  await p.waitForFunction(() => document.documentElement.classList.contains('is-whole'), null, { timeout: 400000 });
  const pace = await p.evaluate(() => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--pace')) || 1);
  await p.addStyleTag({ content: '.bar{visibility:hidden!important}' });
  const rows = []; let prev = null;
  for (let y = from; y <= to; y += step) {
    await p.evaluate((v) => window.scrollTo(0, v), Math.round((y / 100) * H * pace));
    await p.waitForTimeout(650);
    const buf = await p.screenshot({ type: 'png' });
    const px = await p.evaluate(async (b64) => {
      const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode();
      const c = document.createElement('canvas'); c.width = 96; c.height = 54; const g = c.getContext('2d'); g.drawImage(im, 0, 0, 96, 54);
      return Array.from(g.getImageData(0, 0, 96, 54).data);
    }, buf.toString('base64'));
    if (prev) { let d = 0; for (let i = 0; i < px.length; i += 4) d += Math.abs(px[i] - prev[i]) + Math.abs(px[i + 1] - prev[i + 1]) + Math.abs(px[i + 2] - prev[i + 2]); rows.push({ y, d: +(d / (96 * 54 * 3)).toFixed(2) }); }
    prev = px;
    fs.writeFileSync(`${out}f-${W}-${String(y).padStart(4, '0')}.jpg`, await p.screenshot({ type: 'jpeg', quality: 55 }));
  }
  fs.writeFileSync(`${out}jumps-${W}.json`, JSON.stringify(rows));
  console.log('steps', rows.length);
  await b.close();
})().catch((e) => { console.error('ERR', e); process.exit(1); });
