// Ties the page to the stage: reads where the visitor has scrolled, works out which
// scene is on, how far through it, and how far a melt between two scenes has gone.
// One smoothed scroll value drives everything that is seen: the paintings, the camera and the texts.
import { SCENES } from './ref-scenes.js';

const root = document.documentElement;
const canvas = document.getElementById('stage');
const stillsBox = document.getElementById('stills');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = window.matchMedia('(pointer: coarse)').matches;
const forced = new URLSearchParams(location.search).get('mode'); // ?mode=stills for testing

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// the height of the screen that does not change when a phone's address bar slides away
const probe = document.createElement('div');
probe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100lvh;visibility:hidden;pointer-events:none';
document.body.appendChild(probe);
const viewH = () => probe.offsetHeight || window.innerHeight;
// narrow: a phone, or any window taller than it is wide (the same rule as in css/site.css)
const narrow = () => window.innerWidth <= 760 || window.innerWidth <= window.innerHeight;

// ---------- the sheets of paper ----------
// A sheet rises over the painting and is read like a page. While it passes, the story under it waits:
// the scroll that the scenes and their texts follow (the "story scroll") leaves the sheets out, so the
// numbers of js/scenes.js stay true whatever the length of a sheet.
let sheets = [];
const tail = (el, vh) => (el.closest('.hero-ch') ? vh * 0.28 : Math.min(el.offsetHeight * 0.5, vh * 0.9)); // the part of a sheet during which the story already moves on
const rawTop = (el) => el.getBoundingClientRect().top + window.scrollY;
// a place on the page -> its place in the story
const lay = (p) => { let q = p; for (const s of sheets) q -= clamp(p - s.top, 0, s.h); return q; };
// how far the page is scrolled -> how far the story is; a sheet takes over when its top edge reaches the middle of the screen
const story = (y) => { let q = y; for (const s of sheets) q -= clamp(y - s.hold, 0, s.h); return q; };
// the frame turns to ink over a sheet; true when a sheet hides the whole painting
function chrome(y) {
  const vh = viewH();
  let bar = false, name = false, list = false, covered = false;
  for (const s of sheets) {
    const a = s.top - y, b = a + s.full;
    if (a < 34 && b > 34) bar = true;
    if (a < 90 && b > 90) name = true;
    if (a < vh * 0.8 && b > vh * 0.8) list = true;
    if (narrow() && a <= 0 && b >= vh) covered = true; // on a wide screen the picture stays in sight beside the sheet
  }
  root.classList.toggle('bar-on-sheet', bar);
  root.classList.toggle('name-on-sheet', name);
  root.classList.toggle('list-on-sheet', list);
  return covered;
}

// ---------- the map of the page ----------
let map = { scenes: [], melts: [], says: [] };
function measure() {
  const vh = viewH();
  for (const m of document.querySelectorAll('.melt')) { const sec = m.previousElementSibling; const sh = sec && sec.querySelector ? [...sec.querySelectorAll('[data-sheet]')].pop() : null; m.style.marginTop = sh ? -tail(sh, vh) + 'px' : ''; }
  sheets = [...document.querySelectorAll('[data-sheet]')].map((el) => { const t = rawTop(el), full = el.offsetHeight; return { el, top: t, full, h: full - tail(el, vh), hold: t - vh * 0.5 }; });
  const top = (el) => lay(rawTop(el));
  const melts = [...document.querySelectorAll('.melt')].map((el) => {
    const t = top(el), h = el.offsetHeight;
    const c = (el.dataset.center || '0.5,0.5').split(',').map(Number);
    const an = el.dataset.anchor ? el.dataset.anchor.split(',') : null; // a painted layer by name, then the point inside that picture (0-1 from its top left)
    return { from: el.dataset.from, to: el.dataset.to, start: t - vh * 0.5, end: t + h - vh * 0.5, center: c, anchor: an ? { layer: an[0], u: +an[1], v: +an[2] } : null };
  });
  const scenes = [...document.querySelectorAll('[data-scene]')].map((el) => {
    const id = el.dataset.scene;
    const t = top(el), h = lay(rawTop(el) + el.offsetHeight) - t;
    const before = melts.find((m) => m.to === id);
    const after = melts.find((m) => m.from === id);
    return { id, start: before ? before.start : t, end: after ? after.end : t + h - vh * 0.15 };
  });
  // each text block: where in the scroll it appears and leaves
  const says = [...document.querySelectorAll('.beat .say')].map((el) => {
    const beat = el.parentElement, sceneEl = el.closest('[data-scene]');
    const stick = parseFloat(getComputedStyle(el).top) || 0;
    // the text just above a sheet leaves as the sheet rises, and does not come back when the sheet has passed
    const under = sheets.find((s) => s.el === beat.nextElementSibling) || null;
    return { el, scene: sceneEl ? sceneEl.dataset.scene : null, t0: top(beat) - stick, travel: Math.max(1, beat.offsetHeight - el.offsetHeight), last: beat.classList.contains('b-last'), under, o: -1 };
  });
  map = { scenes, melts, says };
}

function stateAt(y) {
  const { scenes, melts } = map;
  const prog = (id) => { const s = scenes.find((q) => q.id === id); return s ? (y - s.start) / (s.end - s.start) : 0; };
  for (const m of melts) {
    if (y >= m.start && y <= m.end) {
      return { a: m.from, pa: prog(m.from), b: m.to, pb: prog(m.to), melt: (y - m.start) / (m.end - m.start), center: m.center, anchor: m.anchor };
    }
  }
  // not in a melt: the last scene whose start we have passed
  let cur = scenes[0];
  for (const s of scenes) { const before = melts.find((m) => m.to === s.id); if (y >= (before ? before.end : s.start)) cur = s; }
  return { a: cur.id, pa: prog(cur.id), b: null, pb: 0, melt: 0, center: [0.5, 0.5], anchor: null };
}

// ---------- the texts: each holds one place on the screen, appears and leaves with the scroll ----------
let stage = null;
function texts(y, page) {
  const vh = viewH();
  const count = {};
  for (const q of map.says) {
    const t = (y - q.t0) / q.travel;
    const enter = smooth(-0.1, 0.08, t);
    let o = reduce ? (t > -0.1 && (q.last || t < 0.97) ? 1 : 0) : enter * (q.last ? 1 : 1 - smooth(0.8, 0.97, t));
    if (q.under) { const k = (page - (q.under.top - vh)) / (vh * 0.5); o = reduce ? (k > 0.5 ? 0 : o) : o * (1 - smooth(0.25, 0.95, k)); }
    const dy = reduce ? 0 : (1 - enter) * 0.03 * vh;
    const i = (count[q.scene] = (count[q.scene] ?? -1) + 1);
    if (stage && q.scene) { const s = stage.scenes.get(q.scene); s && s.textState(i, o, dy); }
    const r = Math.round(o * 200) / 200;
    if (r === q.o) continue;
    q.o = r;
    q.el.style.opacity = r;
    q.el.style.transform = dy > 0.2 ? `translateY(${dy.toFixed(1)}px)` : '';
  }
}

// ---------- language ----------
function setLang(lang) {
  root.lang = lang;
  for (const el of document.querySelectorAll('[data-en]')) {
    if (!el.dataset.ru) el.dataset.ru = el.innerHTML;
    el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.ru;
  }
  for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  if (marker) { const cur = marker.dataset.cur; marker.dataset.cur = ''; cur && mark(cur); }
  reletter();
}

// lines set to an exact width: the font size is worked out from the width of the block
function fit() {
  for (const el of document.querySelectorAll('.fit')) {
    const box = el.closest('.say'); if (!box) continue;
    el.style.fontSize = '100px';
    const w = el.getBoundingClientRect().width;
    if (w > 0) el.style.fontSize = ((100 * box.clientWidth) / w).toFixed(2) + 'px';
  }
}
// the words painted inside the scenes follow the page: its language, its sizes, its places
let onRelaid = null;
function relay() {
  for (const q of map.says) q.el.style.transform = '';
  fit(); measure();
  if (stage) { stage.setMode(narrow() ? 'narrow' : 'wide'); stage.letter(); }
  onRelaid && onRelaid();
}
function reletter() {
  const text = [...document.querySelectorAll('.say')].map((e) => e.textContent).join('');
  const faces = ['700 100px "Inter Tight"', '500 100px "Inter Tight"', '400 100px "Playfair Display"', '700 100px Oswald', '500 100px Oswald', '600 100px Oswald', '500 100px Manrope'];
  if (document.fonts && document.fonts.load) Promise.all(faces.map((f) => document.fonts.load(f, text + text.toUpperCase()))).then(relay, relay); else relay();
}
for (const b of document.querySelectorAll('[data-lang]')) b.addEventListener('click', () => setLang(b.dataset.lang));

// ---------- chapter marker in the bar ----------
const marker = document.querySelector('[data-marker]');
function mark(id) {
  if (!marker || marker.dataset.cur === id) return;
  marker.dataset.cur = id;
  const el = document.querySelector(`[data-scene="${id}"]`);
  marker.textContent = (el && ((root.lang === 'en' && el.dataset.labelEn) || el.dataset.label)) || '';
  root.dataset.tone = (el && el.dataset.tone) || 'dark';
  for (const a of document.querySelectorAll('[data-ch]')) a.setAttribute('aria-current', String(a.dataset.ch === id));
}

// ---------- the list of chapters ----------
// On a phone it opens from the small button in the bar. A jump to a chapter is a cut, not a flight through the scenes between.
let jump = 0;
const menu = document.querySelector('.menu');
const openMenu = (on) => { root.classList.toggle('menu-open', on); menu && menu.setAttribute('aria-expanded', String(on)); };
menu && menu.addEventListener('click', () => openMenu(!root.classList.contains('menu-open')));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') openMenu(false); });
for (const a of document.querySelectorAll('a[href^="#"]')) a.addEventListener('click', () => { jump = 3; openMenu(false); });
// a sheet that changes its height (a font arrives, the language changes) moves everything after it
if ('ResizeObserver' in window) {
  let due = 0;
  const ro = new ResizeObserver(() => { cancelAnimationFrame(due); due = requestAnimationFrame(() => { measure(); onRelaid && onRelaid(); }); });
  for (const el of document.querySelectorAll('[data-sheet]')) ro.observe(el);
}

// a window that only grew or shrank by a phone's address bar is the same window
let lastW = window.innerWidth, lastH = window.innerHeight;
function resized() {
  const w = window.innerWidth, h = window.innerHeight;
  const same = w === lastW && Math.abs(h - lastH) < 160 && coarse;
  lastW = w; lastH = h;
  return !same;
}

// ---------- still pictures: reduced motion, or no graphics support ----------
function runStills() {
  root.classList.add('is-stills');
  const upright = narrow();
  const imgs = new Map(); // scene id -> [{ from, im }]: a scene has a still for each of its moments
  for (const s of SCENES) {
    imgs.set(s.id, s.stills.map(([from, name]) => {
      const im = new Image();
      im.src = `art/still-${name}${upright ? '-p' : ''}.webp`; im.alt = ''; im.decoding = 'async';
      stillsBox.appendChild(im);
      return { from, im };
    }));
  }
  const flash = document.createElement('i');
  stillsBox.appendChild(flash);
  const draw = () => {
    chrome(window.scrollY);
    const y = story(window.scrollY), st = stateAt(y);
    for (const [id, list] of imgs) {
      const p = id === st.a ? st.pa : st.pb;
      let cur = 0;
      list.forEach((q, i) => { if (p >= q.from) cur = i; });
      list.forEach((q, i) => {
        let o = 0;
        if (i === cur && id === st.a) o = 1;
        if (i === cur && st.b && id === st.b) o = smooth(0.35, 0.75, st.melt);
        q.im.style.opacity = o; q.im.style.zIndex = id === st.b ? 2 : 1;
      });
    }
    flash.style.opacity = st.b && !reduce ? Math.exp(-Math.pow((st.melt - 0.3) / 0.12, 2)) * 0.5 : 0;
    { let cur = null; for (const e of document.querySelectorAll('[data-scene]')) { if (e.getBoundingClientRect().top <= 2) cur = e.dataset.scene; } mark(cur || st.a); }
    texts(y, window.scrollY);
  };
  onRelaid = draw;
  relay();
  reletter();
  window.addEventListener('scroll', draw, { passive: true });
  window.addEventListener('resize', () => { if (resized()) relay(); });
  root.classList.add('is-ready');
}

// ---------- the live stage ----------
async function runStage() {
  let Stage;
  try { ({ Stage } = await import('./stage.js')); } catch (e) { return runStills(); }
  try {
    stage = new Stage(canvas, SCENES, { maxDpr: 1.5, maxTex: coarse ? 2560 : 0, mode: narrow() ? 'narrow' : 'wide' });
  } catch (e) { stage = null; return runStills(); }
  window.__stage = stage; // for the automated checks
  root.classList.add('is-live');

  fit(); measure();
  let y = window.scrollY;
  let last = performance.now();
  let visible = true;
  let slow = 0, settle = 0;
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); location.search.includes('mode=') || location.replace(location.pathname + '?mode=stills'); });
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; last = performance.now(); slow = 0; });
  window.addEventListener('resize', () => { if (resized()) { stage.setMode(narrow() ? 'narrow' : 'wide'); stage.resize(); relay(); } });
  // a click or a tap on a figure: it answers (the boat rocks, the captain blinks, the cat stirs)
  window.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button')) return;
    stage.poke((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / viewH()) * 2 - 1));
  }, { passive: true });
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    stage.setPointer((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / viewH()) * 2 - 1));
  }, { passive: true });

  // every scene knows which text blocks of the page are its own
  const bind = (s) => s.setTexts(map.says.filter((q) => q.scene === s.def.id).map((q) => q.el));
  await stage.load(SCENES[0].id).then(bind);
  reletter();
  root.classList.add('is-ready');
  // the rest arrive behind the first scene, one after another
  (async () => { for (const s of SCENES.slice(1)) { await stage.load(s.id).then(bind); relay(); } root.classList.add('is-whole'); })();

  const t0 = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const raw = (now - last) / 1000; last = now;
    const dt = Math.min(0.1, raw);
    const target = window.scrollY;
    y += (target - y) * (1 - Math.exp(-dt * 7.5)); // the painting follows the scroll with a little weight
    if (Math.abs(target - y) < 0.05 || jump) y = target;
    if (jump) jump--;
    const covered = chrome(target);
    const ys = story(y);
    const st = stateAt(ys);
    texts(ys, y);
    { let cur = null; for (const e of document.querySelectorAll('[data-scene]')) { if (e.getBoundingClientRect().top <= 2) cur = e.dataset.scene; } mark(cur || st.a); }
    if (covered) return; // a sheet hides the whole painting: nothing to draw
    stage.set(st);
    stage.render((now - t0) / 1000);
    // a device that cannot keep up draws fewer pixels rather than stutter
    if (++settle > 90) {
      slow = raw > 1 / 42 ? slow + 1 : Math.max(0, slow - 2);
      if (slow > 45) { slow = 0; settle = 0; stage.ease(); }
    }
  }
  requestAnimationFrame(frame);
}

window.addEventListener('load', () => { if (!stage) return; measure(); });

const gl = (() => { try { const c = document.createElement('canvas'); return c.getContext('webgl2') || c.getContext('webgl'); } catch (e) { return null; } })();
if (forced === 'stills' || reduce || !gl) runStills(); else runStage();
