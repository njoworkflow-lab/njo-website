// Interface shared by every page: ticket buttons, the square cursor, header and menu, clocks, film overlay, page switching.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const seg = (p, a, b) => clamp((p - a) / (b - a)), ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, eo = t => 1 - Math.pow(1 - t, 3);
const APP = { lenis: null, mx: innerWidth / 2, my: innerHeight / 2, view: 'home', filter: null };
APP.fine = matchMedia('(hover:hover) and (pointer:fine)').matches; APP.px = -9999; APP.py = -9999;
if (!APP.fine) { const on = e => { APP.px = e.clientX; APP.py = e.clientY; }, off = () => { APP.px = APP.py = -9999; };
  addEventListener('pointerdown', on, { passive: true }); addEventListener('pointermove', on, { passive: true }); addEventListener('pointerup', off, { passive: true }); addEventListener('pointercancel', off, { passive: true }); }

/* ---------- ticket buttons: two notches, a perforation, a stub with an arrow ---------- */
function buildTickets(root = document) {
  $$('.tk:not(.tk-ok)', root).forEach(el => {
    const label = el.textContent.trim();
    el.classList.add('tk-ok'); el.setAttribute('data-cur', 'link');
    const stub = el.getAttribute('data-stub');
    el.innerHTML = `<span class="tk-b"><svg aria-hidden="true"><path/><line/></svg><span class="tk-l">${label}</span></span><span class="tk-s${stub ? ' w' : ''}"><svg aria-hidden="true"><path/></svg>${stub ? `<b>${stub}</b>` : ''}<i class="tk-a"></i></span>`;
    drawTicket(el);
  });
}
function drawTicket(el) {
  const b = $('.tk-b', el), s = $('.tk-s', el), r = 5;
  const w = b.offsetWidth, h = b.offsetHeight, sw = s.offsetWidth;
  if (!w) return;
  $('path', b).setAttribute('d', `M.5 .5H${w - r}A${r} ${r} 0 0 0 ${w} ${r}V${h - r}A${r} ${r} 0 0 0 ${w - r} ${h - .5}H.5Z`);
  const ln = $('line', b); ln.setAttribute('x1', w - .5); ln.setAttribute('x2', w - .5); ln.setAttribute('y1', r + 2); ln.setAttribute('y2', h - r - 2);
  $('path', s).setAttribute('d', `M${r} .5H${sw - .5}V${h - .5}H${r}A${r} ${r} 0 0 0 0 ${h - r}V${r}A${r} ${r} 0 0 0 ${r} .5Z`);
}
addEventListener('resize', () => $$('.tk-ok').forEach(drawTicket));

/* ---------- the pink square cursor ---------- */
function initCursor() {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const c = $('#cur'), t = $('span', c); document.body.classList.add('has-cur');
  const dot = document.createElement('i'); dot.id = 'curDot'; document.body.appendChild(dot);   // the exact point, shown while the label hangs beside it
  let x = APP.mx, y = APP.my;
  addEventListener('pointermove', e => { APP.mx = e.clientX; APP.my = e.clientY; }, { passive: true });
  addEventListener('pointerdown', () => c.classList.add('is-down')); addEventListener('pointerup', () => c.classList.remove('is-down'));
  const set = kind => { c.className = kind ? 'is-' + kind : ''; dot.className = kind === 'link' || kind === 'drag' ? 'on' : ''; t.textContent = kind === 'link' ? '→' : kind === 'film' ? 'PLAY' : kind === 'drag' ? '← DRAG →' : ''; };
  addEventListener('pointerover', e => { const k = e.target.closest && e.target.closest('[data-cur]'); set(k ? k.getAttribute('data-cur') : (e.target.closest && e.target.closest('a,button') ? 'link' : '')); });
  (function loop() { x = lerp(x, APP.mx, .28); y = lerp(y, APP.my, .28); c.style.transform = `translate(${x}px,${y}px)`; dot.style.transform = `translate(${APP.mx}px,${APP.my}px)`; requestAnimationFrame(loop); })();
}

/* ---------- clocks for the seven offices ---------- */
function clockHTML() {
  return NJO.offices.map(([n, tz]) => { let t = ''; try { t = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(new Date()); } catch (e) {} return `<span>[ ${n.toUpperCase()} ${t} ]</span>`; }).join('');
}
function tickClocks() {
  const h = clockHTML(); ['#ftClocks', '#menuClocks'].forEach(s => { const el = $(s); if (el) el.innerHTML = h; });
  const hc = $('#hudClock'); if (hc) { try { hc.textContent = `[ ${new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo' }).format(new Date())} CAIRO ]`; } catch (e) {} }
}

/* ---------- header, menu ---------- */
function setLabel(s) { s = window.TR(s); const el = $('#hdLabel'); if (el && el.textContent !== s) el.textContent = s; }
function initHeader() {
  $('#hdBar').addEventListener('click', () => toggleMenu());
  $$('#menu a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') { toggleMenu(false); closeFilm(); } });
  document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href="#home"]'); if (!a || APP.view !== 'home' || (location.hash && location.hash !== '#home')) return;
    e.preventDefault(); toggleMenu(false); if (APP.lenis) APP.lenis.scrollTo(0, { duration: 1.1 }); else scrollTo({ top: 0, behavior: 'smooth' }); });
  // Back closes an open film instead of leaving the page
  addEventListener('popstate', () => { const f = $('#film'); if (f && !f.hidden) closeFilm(true); });
}
function toggleMenu(on) {
  const b = document.body; on = on === undefined ? !b.classList.contains('menu-open') : on;
  b.classList.toggle('menu-open', on); $('#menu').setAttribute('aria-hidden', String(!on));
  const hb = $('#hdBar'); if (hb) { hb.setAttribute('aria-expanded', String(on)); hb.setAttribute('aria-label', on ? 'Close the menu' : 'Open the menu'); }
  if (APP.lenis) on ? APP.lenis.stop() : APP.lenis.start();
}

/* ---------- film overlay ---------- */
function openFilm(k) { const f = $('#film'), v = $('video', f); v.src = k.startsWith('wall/') ? `media/${k}.mp4` : `media/film-${k}.mp4`; f.hidden = false; v.play().catch(() => {}); if (APP.lenis) APP.lenis.stop(); try { history.pushState({ i: NAV.i, film: 1 }, ''); } catch (e) {} }
function closeFilm(fromBack) { const f = $('#film'); if (f.hidden) return; const v = $('video', f); v.pause(); v.removeAttribute('src'); v.load(); f.hidden = true; if (APP.lenis) APP.lenis.start();
  let hs = null; try { hs = history.state; } catch (e) {} if (!fromBack && hs && hs.film) history.back(); }

/* ---------- a film shown as a field of dots; the cursor turns the dots pink ---------- */
class DotVideo {
  constructor(canvas, video, opt = {}) {
    this.c = canvas; this.v = video; this.x = canvas.getContext('2d'); this.cell = opt.cell || 9; this.fade = 0; this.on = false; this.t = 0;
    this.s = document.createElement('canvas'); this.sx = this.s.getContext('2d', { willReadFrequently: true });
    new IntersectionObserver(es => { this.on = es[0].isIntersecting; if (this.on) { this.v.play().catch(() => {}); this.loop(); } else this.v.pause(); }).observe(canvas);
    addEventListener('resize', () => this.size()); this.size();
  }
  size() {
    const r = this.c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5);
    this.W = Math.max(2, r.width); this.H = Math.max(2, r.height); this.c.width = this.W * d; this.c.height = this.H * d; this.x.setTransform(d, 0, 0, d, 0, 0);
    this.cell = this.W < 700 ? 7 : 9; this.nx = Math.ceil(this.W / this.cell); this.ny = Math.ceil(this.H / this.cell); this.s.width = this.nx; this.s.height = this.ny;
  }
  loop() {
    if (!this.on || this.raf) return;
    const step = ts => { this.raf = 0; if (!this.on) return; if (ts - this.t > 33) { this.t = ts; this.draw(); } this.raf = requestAnimationFrame(step); };
    this.raf = requestAnimationFrame(step);
  }
  draw() {
    if (this.hide) return;
    const { x, sx, nx, ny, cell, W, H, v } = this; x.clearRect(0, 0, W, H);
    if (v.readyState < 2 || !v.videoWidth) return;
    const va = v.videoWidth / v.videoHeight, ca = nx / ny; let dw = nx, dh = ny, ox = 0, oy = 0;
    if (va > ca) { dw = ny * va; ox = (nx - dw) / 2; } else { dh = nx / va; oy = (ny - dh) / 2; }
    sx.drawImage(v, ox, oy, dw, dh);
    let d; try { d = sx.getImageData(0, 0, nx, ny).data; } catch (e) { return; }
    const r = this.c.getBoundingClientRect(), mx = (APP.fine ? APP.mx : APP.px) - r.left, my = (APP.fine ? APP.my : APP.py) - r.top, R = 150, k = 1 - this.fade, max = cell * .52;
    const TAU = Math.PI * 2; let white = new Path2D(), pink = new Path2D();
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const o = (j * nx + i) * 4, l = (d[o] * .3 + d[o + 1] * .59 + d[o + 2] * .11) / 255;
      const cx = i * cell + cell / 2, cy = j * cell + cell / 2, dd = Math.hypot(cx - mx, cy - my);
      let rad = (.12 + l * .88) * max * k; if (rad < .35) continue;
      if (dd < R) { const g = 1 - dd / R; rad = Math.min(max * 1.25, rad * (1 + g * .7) + g * 1.2); pink.moveTo(cx + rad, cy); pink.arc(cx, cy, rad, 0, TAU); }
      else { white.moveTo(cx + rad, cy); white.arc(cx, cy, rad, 0, TAU); }
    }
    x.globalAlpha = .9 * k + .1; x.fillStyle = '#e9e6e4'; x.fill(white); x.fillStyle = '#ef3067'; x.fill(pink); x.globalAlpha = 1;
  }
}

/* ---------- page switching (hash names only) ---------- */
const VIEWS = { home: 'ARRIVAL', cases: 'CASES', services: 'SERVICES & TOOLS', work: 'HOW WE WORK', team: 'TEAM', contact: 'CONTACT' };
const TITLES = { cases: 'Cases', services: 'Services and tools', work: 'How we work', team: 'Team', contact: 'Contact' }, BASE_TITLE = document.title;
/* Remembering the visitor's place: every history entry gets a number and keeps its own scroll position.
   A new page starts at the top; Back, Forward and Reload return to where the visitor was. */
const NAV = { i: 0, max: 0, pos: {}, restoring: false };
try { history.scrollRestoration = 'manual'; } catch (e) {}
try { const sv = JSON.parse(sessionStorage.getItem('njo-nav') || '{}'); NAV.pos = sv.pos || {}; NAV.max = sv.max || 0; } catch (e) {}
function navSave() { try { sessionStorage.setItem('njo-nav', JSON.stringify({ pos: NAV.pos, max: NAV.max })); } catch (e) {} }
function navRemember() { if (!NAV.restoring) NAV.pos[NAV.i] = Math.round(scrollY); }
addEventListener('scroll', (() => { let t = 0; return () => { navRemember(); clearTimeout(t); t = setTimeout(navSave, 250); }; })(), { passive: true });
addEventListener('pagehide', () => { navRemember(); navSave(); });
function navGo(y) { if (APP.lenis) { try { APP.lenis.resize(); } catch (e) {} APP.lenis.scrollTo(y, { immediate: true, force: true }); } else scrollTo(0, y); }
function route(first) {
  let h = (location.hash || '#home').slice(1), name = h, arg = null;
  if (h.startsWith('case-')) { name = 'case'; arg = h.slice(5); }
  if (h.startsWith('cases-')) { name = 'cases'; arg = h.slice(6); }
  if (!VIEWS[name] && name !== 'case') name = 'home';
  let hs = null; try { hs = history.state; } catch (e) {}
  const known = hs && typeof hs.i === 'number';
  if (known) NAV.i = hs.i; else { NAV.max += 1; NAV.i = NAV.max; try { history.replaceState({ i: NAV.i }, ''); } catch (e) {} navSave(); }
  const back = known ? (NAV.pos[NAV.i] || 0) : 0; NAV.restoring = true;
  APP.view = name;
  $$('.view').forEach(v => v.hidden = v.id !== 'v-' + name);
  document.body.classList.toggle('inner', name !== 'home'); document.body.classList.remove('light');
  if (name !== 'home') { renderPage(name, arg); setLabel(name === 'case' ? window.TR('CASES /') + ' ' + ((NJO.cases.find(c => c.id === arg) || {}).name || '').toUpperCase() : VIEWS[name]); }
  buildTickets(); toggleMenu(false);
  const cs = name === 'case' ? (NJO.cases.find(c => c.id === arg) || {}).name : '';
  document.title = name === 'home' ? BASE_TITLE : (name === 'case' && cs ? cs : window.TR(TITLES[name] || 'Cases')) + ' · ' + BASE_TITLE;
  navGo(0);
  if (window.ScrollTrigger) { ScrollTrigger.getAll().forEach(t => name === 'home' ? t.enable(false) : t.disable(false)); requestAnimationFrame(() => ScrollTrigger.refresh()); }
  if (name === 'home' && !first) setLabel('ARRIVAL');
  if (name === 'home') requestAnimationFrame(() => { dispatchEvent(new Event('resize')); if (window.ScrollTrigger) ScrollTrigger.refresh(); });
  // back to where the visitor was, once the page has its full height (it can grow for a moment while it lays itself out)
  if (back > 0) { const again = n => { const top = document.documentElement.scrollHeight - innerHeight; navGo(Math.max(0, Math.min(back, top))); if (top < back - 4 && n > 0) setTimeout(() => again(n - 1), 140); else setTimeout(() => { NAV.restoring = false; }, 60); }; requestAnimationFrame(() => requestAnimationFrame(() => again(10))); }
  else NAV.restoring = false;
}

/* ---------- the aquarium: a hidden film behind the dotted background; the cursor lets a little of it through ---------- */
class Aqua {
  constructor(canvas, video) {
    this.c = canvas; this.v = video; this.x = canvas.getContext('2d'); this.t = 0; this.s = document.createElement('canvas'); this.sx = this.s.getContext('2d', { willReadFrequently: true });
    this.rings = []; this.boost = 0; this.ly = scrollY;
    addEventListener('resize', () => this.size()); this.size();
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.v.pause(); else this.v.play().catch(() => {}); });
    this.v.play().catch(() => {}); addEventListener('pointerdown', () => this.v.play().catch(() => {}), { once: true });
    // a press sends a ring through the water
    addEventListener('pointerdown', e => { this.rings.push({ x: e.clientX, y: e.clientY, age: 0 }); if (this.rings.length > 4) this.rings.shift(); });
    const step = ts => { if (ts - this.t > 40 && !document.hidden) { this.t = ts; this.draw(); } requestAnimationFrame(step); }; requestAnimationFrame(step);
  }
  size() { const d = Math.min(devicePixelRatio || 1, 1.5); this.W = innerWidth; this.H = innerHeight; this.c.width = this.W * d; this.c.height = this.H * d; this.x.setTransform(d, 0, 0, d, 0, 0); this.cell = 9; this.nx = Math.ceil(this.W / this.cell); this.ny = Math.ceil(this.H / this.cell); this.s.width = this.nx; this.s.height = this.ny; this.buf = new Float32Array(this.nx * this.ny); }
  draw() {
    const { x, sx, nx, ny, cell, W, H, v, buf } = this; x.clearRect(0, 0, W, H);
    if (v.readyState < 2 || !v.videoWidth) return;
    const va = v.videoWidth / v.videoHeight, ca = nx / ny; let dw = nx, dh = ny, ox = 0, oy = 0;
    if (va > ca) { dw = ny * va; ox = (nx - dw) / 2; } else { dh = nx / va; oy = (ny - dh) / 2; }
    sx.drawImage(v, ox, oy, dw, dh); let d; try { d = sx.getImageData(0, 0, nx, ny).data; } catch (e) { return; }
    // where the cursor has been stays lit for a moment and fades: a wake
    for (let k = 0; k < buf.length; k++) buf[k] *= .945;
    const mx = APP.fine ? APP.mx : APP.px, my = APP.fine ? APP.my : APP.py, R = 250, cr = Math.ceil(R / cell), ci = Math.floor(mx / cell), cj = Math.floor(my / cell);
    for (let j = Math.max(0, cj - cr); j <= Math.min(ny - 1, cj + cr); j++) for (let i = Math.max(0, ci - cr); i <= Math.min(nx - 1, ci + cr); i++) { const g = 1 - Math.hypot(i * cell + cell / 2 - mx, j * cell + cell / 2 - my) / R, k = j * nx + i; if (g > buf[k]) buf[k] = g; }
    const sy = scrollY; this.boost = lerp(this.boost, Math.min(1, Math.abs(sy - this.ly) / 50), .12); this.ly = sy;
    this.rings = this.rings.filter(r => (r.age += 1) < 70); const rings = this.rings;
    const max = cell * .5, TAU = Math.PI * 2, far = new Path2D(), mid = new Path2D(), near = new Path2D(), pink = new Path2D();
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i, o = k * 4, l = (d[o] * .3 + d[o + 1] * .59 + d[o + 2] * .11) / 255; if (l < .085) continue;
      const cx = i * cell + cell / 2, cy = j * cell + cell / 2; let g = buf[k];
      for (const r of rings) { const dr = Math.abs(Math.hypot(cx - r.x, cy - r.y) - r.age * 15); if (dr < 60) { const gg = (1 - dr / 60) * (1 - r.age / 70) * .9; if (gg > g) g = gg; } }
      const rad = Math.min(max * 1.12, (.18 + l * .82) * max * (.7 + g * .62)), p = g > .74 ? pink : g > .4 ? near : g > .04 ? mid : far; p.moveTo(cx + rad, cy); p.arc(cx, cy, rad, 0, TAU);
    }
    x.fillStyle = '#e9e6e4'; x.globalAlpha = .1 + this.boost * .14; x.fill(far); x.globalAlpha = .27; x.fill(mid); x.globalAlpha = .52; x.fill(near); x.fillStyle = '#ef3067'; x.globalAlpha = .7; x.fill(pink); x.globalAlpha = 1;
  }
}
