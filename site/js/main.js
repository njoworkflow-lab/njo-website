// Ties the page to the stage: reads where the visitor has scrolled, works out which
// scene is on, how far through it, and how far a melt between two scenes has gone.
// One smoothed scroll value drives everything that is seen: the paintings, the camera and the texts.
import { SCENES } from './scenes.js?v=22';
import Lenis from '../vendor/lenis.mjs';

const root = document.documentElement;
const canvas = document.getElementById('stage');
const stillsBox = document.getElementById('stills');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = window.matchMedia('(pointer: coarse)').matches;
const params = new URLSearchParams(location.search);
const forced = params.get('mode'); // ?mode=stills for testing
// automated checks jump straight to a place and look; a visitor scrolls. ?real=1 gives a check the visitor's scroll.
const real = !navigator.webdriver || params.get('real') === '1';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// the height of the screen that does not change when a phone's address bar slides away
const probe = document.createElement('div');
probe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100lvh;visibility:hidden;pointer-events:none';
document.body.appendChild(probe);
const viewH = () => probe.offsetHeight || window.innerHeight;
// narrow: a phone, or any window taller than it is wide (the same rule as in css/site.css)
const narrow = () => window.innerWidth <= 760 || window.innerWidth <= window.innerHeight;

// ---------- the map of the page ----------
let map = { scenes: [], melts: [], says: [], rest: [] };
// the page's pace (css --pace): every height of the page is this share of its design; offsets measured in screens follow it
const pace = () => parseFloat(getComputedStyle(root).getPropertyValue('--pace')) || 1;
function measure() {
  const vh = viewH(), k = pace();
  const top = (el) => el.getBoundingClientRect().top + window.scrollY;
  const melts = [...document.querySelectorAll('.melt')].map((el) => {
    const t = top(el), h = el.offsetHeight;
    const c = (el.dataset.center || '0.5,0.5').split(',').map(Number);
    const an = el.dataset.anchor ? el.dataset.anchor.split(',') : null; // a painted layer by name, then the point inside that picture (0-1 from its top left)
    return { from: el.dataset.from, to: el.dataset.to, start: t - vh * 0.5 * k, end: t + h - vh * 0.5 * k, center: c, anchor: an ? { layer: an[0], u: +an[1], v: +an[2] } : null };
  });
  const scenes = [...document.querySelectorAll('[data-scene]')].map((el) => {
    const id = el.dataset.scene;
    const t = top(el), h = el.offsetHeight;
    const before = melts.find((m) => m.to === id);
    const after = melts.find((m) => m.from === id);
    return { id, start: before ? before.start : t, end: after ? after.end : t + h - vh * 0.15 * k };
  });
  // each text block: where in the scroll it appears and leaves
  const says = [...document.querySelectorAll('.beat .say')].map((el) => {
    const beat = el.parentElement, sceneEl = el.closest('[data-scene]');
    const stick = parseFloat(getComputedStyle(el).top) || 0;
    // a beat may name its own resting place, in the page's designed screens (when the picture, not the words, decides it)
    const own = beat.dataset.rest ? (+beat.dataset.rest / 100) * vh * k : null;
    return { el, scene: sceneEl ? sceneEl.dataset.scene : null, t0: top(beat) - stick, travel: Math.max(1, beat.offsetHeight - el.offsetHeight), last: beat.classList.contains('b-last'), own, o: -1 };
  });
  // resting points: where each text block is fully in (and the start and the very end of the page). When the visitor
  // stops scrolling, the page settles on one of them, never halfway through a crossing or a passage.
  const end = document.documentElement.scrollHeight - vh;
  const rest = [0, ...says.map((q) => q.own ?? q.t0 + q.travel * (q.last ? 0.55 : 0.42)), end]
    .filter((v) => v >= 0 && v <= end).sort((a, b) => a - b)
    .filter((v, i, a) => i === 0 || v - a[i - 1] > vh * 0.12);
  map = { scenes, melts, says, rest };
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
function texts(y) {
  const vh = viewH();
  const count = {};
  for (const q of map.says) {
    const t = (y - q.t0) / q.travel;
    const enter = smooth(-0.1, 0.08, t);
    const o = reduce ? (t > -0.1 && (q.last || t < 0.97) ? 1 : 0) : enter * (q.last ? 1 : 1 - smooth(0.8, 0.97, t));
    const dy = reduce ? 0 : (1 - enter) * 0.03 * vh;
    const i = (count[q.scene] = (count[q.scene] ?? -1) + 1);
    if (stage && q.scene) { const s = stage.scenes.get(q.scene); s && s.textState(i, o, dy); }
    // without the stage (the still pictures), a chapter's last words leave as the passage to the next chapter begins
    const ol = !stage && q.last ? o * (1 - smooth(1, 1.5, t)) : o;
    const r = Math.round(ol * 200) / 200;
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
  if (marker) marker.dataset.cur = '';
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
  const faces = ['700 100px Oswald', '500 100px Oswald', '600 100px Oswald', '500 100px Manrope'];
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
    const y = window.scrollY, st = stateAt(y);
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
    mark(st.b && st.melt > 0.5 ? st.b : st.a);
    texts(y);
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
  try { ({ Stage } = await import('./stage.js?v=22')); } catch (e) { return runStills(); }
  try {
    stage = new Stage(canvas, SCENES, { maxDpr: 1.5, maxTex: coarse ? 1600 : 2048, mode: narrow() ? 'narrow' : 'wide' });
  } catch (e) { stage = null; return runStills(); }
  window.__stage = stage; // for the automated checks
  root.classList.add('is-live');

  fit(); measure();
  // the scroll: Lenis makes the wheel, the trackpad and the keys move the page alike (a phone keeps its own touch)
  const lenis = new Lenis({ autoRaf: false, lerp: 0.075, wheelMultiplier: 0.7, touchMultiplier: 1, smoothWheel: true, syncTouch: false });
  window.__lenis = lenis;
  window.__rest = () => map.rest; // for the scroll checks
  root.classList.add('lenis');
  let dir = 1, lastY = window.scrollY, lastInput = performance.now(), settled = true;
  const input = () => { lastInput = performance.now(); settled = false; };
  for (const ev of ['wheel', 'touchstart', 'touchmove', 'touchend', 'pointerdown', 'keydown']) window.addEventListener(ev, input, { passive: true });
  const glide = (to) => {
    const vh = viewH(), d = Math.abs(to - window.scrollY) / vh;
    lenis.scrollTo(to, { duration: Math.min(1.8, Math.max(0.6, 0.55 + d * 0.9)), easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) });
  };
  // where to settle: the resting point ahead, once the visitor has gone a quarter of the way to it; otherwise the one behind
  const settleOnRest = () => {
    const r = map.rest, cur = window.scrollY;
    if (!r.length) return;
    let i = r.findIndex((v) => v > cur + 1);
    if (i < 0) i = r.length;
    const prev = r[i - 1], next = r[i];
    let to;
    if (prev === undefined) to = next; else if (next === undefined) to = prev;
    else { const f = (cur - prev) / (next - prev); to = dir > 0 ? (f > 0.25 ? next : prev) : (f < 0.75 ? prev : next); }
    if (Math.abs(to - cur) > 1.5) glide(to);
  };
  // the keys step from one resting point to the next
  window.addEventListener('keydown', (e) => {
    const down = ['ArrowDown', 'PageDown', ' '].includes(e.key), up = ['ArrowUp', 'PageUp'].includes(e.key);
    if (!real || (!down && !up) || e.target.closest('input, textarea, select')) return;
    e.preventDefault();
    const r = map.rest, cur = lenis.targetScroll ?? window.scrollY;
    const to = down ? r.find((v) => v > cur + 4) : [...r].reverse().find((v) => v < cur - 4);
    if (to !== undefined) { dir = down ? 1 : -1; glide(to); }
  });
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
    lenis.raf(now);
    const target = window.scrollY;
    if (Math.abs(target - lastY) > 0.5) dir = target > lastY ? 1 : -1;
    lastY = target;
    if (real) {
      // the picture follows the scroll, never faster than a few screens a second: a hard flick still shows every movement
      const vh = viewH(), dist = target - y, lim = Math.min(5, 1.3 + 0.9 * Math.abs(dist) / vh) * vh * dt;
      y += Math.sign(dist) * Math.min(Math.abs(dist) * (1 - Math.exp(-dt * 9)), lim);
      if (Math.abs(target - y) < 0.3) y = target;
      // the visitor has let go and the page has come to rest: settle on a resting point
      if (!settled && now - lastInput > 240 && !lenis.isScrolling) { settled = true; settleOnRest(); }
    } else {
      y += (target - y) * (1 - Math.exp(-dt * 7.5));
      if (Math.abs(target - y) < 0.05) y = target;
    }
    window.__view = y; // for the scroll checks: where the picture is
    const st = stateAt(y);
    texts(y);
    stage.set(st);
    stage.render((now - t0) / 1000);
    mark(st.b && st.melt > 0.5 ? st.b : st.a);
    // a device that cannot keep up draws fewer pixels rather than stutter
    if (++settle > 40) {
      slow = raw > 1 / 42 ? slow + 1 : Math.max(0, slow - 2);
      if (slow > 20) { slow = 0; settle = 0; stage.ease(); }
    }
  }
  requestAnimationFrame(frame);
}

window.addEventListener('load', () => { if (!stage) return; measure(); });

const gl = (() => { try { const c = document.createElement('canvas'); return c.getContext('webgl2') || c.getContext('webgl'); } catch (e) { return null; } })();
if (forced === 'stills' || reduce || !gl) runStills(); else runStage();
