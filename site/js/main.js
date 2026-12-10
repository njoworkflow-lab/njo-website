// Ties the page to the stage: reads where the visitor has scrolled, works out which
// scene is on, how far through it, and how far a melt between two scenes has gone.
import { SCENES } from './scenes.js';

const root = document.documentElement;
const canvas = document.getElementById('stage');
const stillsBox = document.getElementById('stills');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const forced = new URLSearchParams(location.search).get('mode'); // ?mode=stills for testing

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

// ---------- the map of the page ----------
let map = { scenes: [], melts: [], covers: [] };
function measure() {
  const vh = window.innerHeight;
  const top = (el) => el.getBoundingClientRect().top + window.scrollY;
  const sceneEls = [...document.querySelectorAll('[data-scene]')];
  const meltEls = [...document.querySelectorAll('.melt')];
  const melts = meltEls.map((el) => {
    const t = top(el), h = el.offsetHeight;
    const c = (el.dataset.center || '0.5,0.5').split(',').map(Number);
    const cp = (el.dataset.centerPortrait || el.dataset.center || '0.5,0.5').split(',').map(Number);
    const an = el.dataset.anchor ? el.dataset.anchor.split(',').map(Number) : null; // layer index, then the point inside that picture (0-1 from its top left)
    return { from: el.dataset.from, to: el.dataset.to, start: t - vh * 0.5, end: t + h - vh * 0.5, center: c, centerPortrait: cp, anchor: an ? { layer: an[0], u: an[1], v: an[2] } : null };
  });
  const scenes = sceneEls.map((el) => {
    const id = el.dataset.scene;
    const t = top(el), h = el.offsetHeight;
    const before = melts.find((m) => m.to === id);
    const after = melts.find((m) => m.from === id);
    return { id, start: before ? before.start : t, end: after ? after.end : t + h - vh * 0.15 };
  });
  const covers = [];
  map = { scenes, melts, covers };
}

function stateAt(y) {
  const { scenes, melts } = map;
  const portrait = window.innerWidth / window.innerHeight < 0.85;
  const prog = (id) => { const s = scenes.find((q) => q.id === id); return s ? (y - s.start) / (s.end - s.start) : 0; };
  for (const m of melts) {
    if (y >= m.start && y <= m.end) {
      return { a: m.from, pa: prog(m.from), b: m.to, pb: prog(m.to), melt: (y - m.start) / (m.end - m.start), center: portrait ? m.centerPortrait : m.center, anchor: m.anchor };
    }
  }
  // not in a melt: the last scene whose start we have passed
  let cur = scenes[0];
  for (const s of scenes) { const before = melts.find((m) => m.to === s.id); if (y >= (before ? before.end : s.start)) cur = s; }
  return { a: cur.id, pa: prog(cur.id), b: null, pb: 0, melt: 0, center: [0.5, 0.5], anchor: null };
}
const covered = (y) => map.covers.some((c) => y >= c.start && y <= c.end);

// ---------- language ----------
function setLang(lang) {
  root.lang = lang;
  for (const el of document.querySelectorAll('[data-en]')) {
    if (!el.dataset.ru) el.dataset.ru = el.innerHTML;
    el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.ru;
  }
  for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  if (marker) marker.dataset.cur = '';
  measure();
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
function reletter() {
  const done = () => { fit(); measure(); beats(); window.__stage && window.__stage.letter(); };
  const text = [...document.querySelectorAll('.fit')].map((e) => e.textContent).join('').toUpperCase();
  if (document.fonts && document.fonts.load) document.fonts.load('700 100px Oswald', text).then(done, done); else done();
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

// ---------- the short texts of a chapter ----------
const says = [...document.querySelectorAll('.beat .say')];
function beats() {
  const vh = window.innerHeight;
  for (const el of says) {
    const wrap = el.parentElement.getBoundingClientRect();
    const stick = parseFloat(getComputedStyle(el).top) || 0;
    const travel = Math.max(1, wrap.height - el.offsetHeight);
    const t = (stick - wrap.top) / travel;
    const last = el.parentElement.classList.contains('b-end');
    const o = reduce ? 1 : smooth(-0.1, 0.08, t) * (last ? 1 : 1 - smooth(0.8, 0.97, t));
    el.style.opacity = o.toFixed(3);
    el.style.transform = reduce ? '' : `translateY(${((1 - smooth(-0.1, 0.08, t)) * 0.03 * vh).toFixed(1)}px)`;
    el.style.pointerEvents = o < 0.5 ? 'none' : '';
  }
}
window.addEventListener('scroll', beats, { passive: true });
window.addEventListener('resize', beats);

// ---------- still pictures: reduced motion, or no graphics support ----------
function runStills() {
  root.classList.add('is-stills');
  const upright = window.innerWidth / window.innerHeight < 0.85;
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
    const st = stateAt(window.scrollY);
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
  };
  fit(); measure(); draw(); beats();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fit(); measure(); draw(); });
  window.addEventListener('scroll', draw, { passive: true });
  window.addEventListener('resize', () => { fit(); measure(); draw(); });
  root.classList.add('is-ready');
}

// ---------- the live stage ----------
async function runStage() {
  let Stage;
  try { ({ Stage } = await import('./stage.js')); } catch (e) { return runStills(); }
  let stage;
  try {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    stage = new Stage(canvas, SCENES, { maxDpr: coarse ? 1.5 : 1.75 });
  } catch (e) { return runStills(); }
  window.__stage = stage; // for the automated checks
  root.classList.add('is-live');

  measure();
  let y = window.scrollY;
  let last = performance.now();
  let visible = true;
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); location.search.includes('mode=') || location.replace(location.pathname + '?mode=stills'); });
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; last = performance.now(); });
  window.addEventListener('resize', () => { stage.resize(); fit(); measure(); stage.letter(); });
  // a click or a tap on a figure: it answers (the boat rocks, the captain blinks, the balloon swings)
  window.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button')) return;
    stage.poke((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
  }, { passive: true });
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    stage.setPointer((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
  }, { passive: true });

  await stage.load(SCENES[0].id);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(reletter);
  beats();
  root.classList.add('is-ready');
  for (const s of SCENES.slice(1)) stage.load(s.id); // the rest arrive behind the first scene

  const t0 = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    const target = window.scrollY;
    y += (target - y) * (1 - Math.exp(-dt * 9)); // the painting follows the scroll with a little weight
    if (Math.abs(target - y) < 0.05) y = target;
    if (covered(y) && covered(target)) return;   // a reading sheet hides the stage: rest
    const st = stateAt(y);
    stage.set(st);
    stage.render((now - t0) / 1000);
    mark(st.b && st.melt > 0.5 ? st.b : st.a);
  }
  requestAnimationFrame(frame);
}

if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
window.addEventListener('load', measure);

const gl = (() => { try { const c = document.createElement('canvas'); return c.getContext('webgl2') || c.getContext('webgl'); } catch (e) { return null; } })();
if (forced === 'stills' || reduce || !gl) runStills(); else runStage();
