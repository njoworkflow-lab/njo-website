// Scene sheets: which painted layers each scene has, where each stands, and how
// the camera and the pieces move as the visitor scrolls through it (0 = start, 1 = end).
//
// Two ways of laying a scene out:
// 1. The opening is laid out in shares of the window (x / y: -1 left/bottom … 1 right/top; size: share of the
//    window's height), with "portrait" values for upright windows. Between the two shapes the values blend.
// 2. The rooms (frame: 'design') are laid out once, in the shape their picture was painted in (16:9 at rest):
//    x in shares of half that width, y and size in shares of its height. The room has a real floor
//    (room: where the floor meets the wall, where its lines vanish, how far the wall is), figures stand on it
//    by their feet ("foot"), throw a shadow and are given back by the polished floor. The camera travels
//    between named stops; each stop says what to frame and in which part of the screen, and the place of the
//    camera is worked out for the window at hand, so the same sheet serves a laptop, a tall window and a phone.
//
// kind: 'floor' = the lower part of a painting laid flat; 'type' = words of the page painted inside the scene;
// 'glow' = a soft flickering light; 'rays' = beams of a low sun; 'lid' = an eyelid that blinks; 'motes' = dust.
// "attach" fixes a detail to a point of another layer. drift = crosses the view on its own; leap = jumps now and then.
const A = 'art/';
const PINK = '#EF3067', BLUSH = '#FFE4E8';

// The page in screen heights (the same numbers as in css/site.css):
// opening 0–460, melt 460–630, chapter I 630–1260, melt 1260–1430, chapter II 1430–2130, melt 2130–2300,
// chapter III 2300–3000, melt 3000–3170, chapter IV 3170–3900, melt 3900–4070, chapter V 4070–4770,
// melt 4770–4940, chapter VI 4940–5850.
const O = (y) => y / 580;                 // the opening runs to the end of the first melt
const C = (y) => (y - 410) / 970;         // chapter I runs from the start of the first melt to the end of the second
const S = (y) => (y - 1210) / 1040;       // chapter II runs from the start of the second melt to the end of the third
const P = (y) => (y - 2080) / 1040;       // chapter III runs from the start of the third melt to the end of the fourth
const B = (y) => (y - 2950) / 1070;       // chapter IV runs from the start of the fourth melt to the end of the fifth
const F = (y) => (y - 3850) / 1040;       // chapter V runs from the start of the fifth melt to the end of the sixth
const G = (y) => (y - 4720) / 1220;       // chapter VI runs from the start of the sixth melt to the end of the seventh
const H = (y) => (y - 5720) / 1440;       // chapter VII runs from the start of the seventh melt to the end of the eighth
const J = (y) => (y - 6990) / 1165;       // chapter VIII runs from the start of the eighth melt
const T = Math.tan((20 * Math.PI) / 180);   // half the height of the view at distance 1 (the stage's resting lens)
// a slide that starts earlier, inside the still stretch before it (a share f of it), so that it is never a jump
const early = (list, f = 0.32) => list.map((k, i) => {
  const n = list[i + 1], p = list[i - 1];
  if (n && p && n[1] !== k[1] && p[1] === k[1]) return [k[0] - f * (k[0] - p[0]), ...k.slice(1)];
  return k;
});
const keys = (f, list) => list.map(([y, v, e]) => (e ? [f(y), v, e] : [f(y), v]));

// a figure that stands on the floor: placed by its feet
const stand = (id, file, x, foot, size, more) => ({ id, src: A + file, fit: 'sprite', alpha: true, x, foot, y: foot + size, size, ...more });
// the figure a text speaks about is lit; the others step back. visits: the scroll heights at which the three texts begin.
const spot = (f, visits, n, lit, dim, dark) => {
  const k = [[visits[0] - 70, dark ? dim : 1]];
  visits.forEach((b, i) => { k.push([b - 25, i === n ? lit : dim], [b + 55, i === n ? lit : dim]); });
  k.push([visits[2] + 105, 1]);
  return keys(f, k);
};
// chapter III's figures carry their own soft floor shadow in a strip under their feet (7% of the figure's height,
// see control-room/tools/build_ch3.py): the feet, not the strip, stand on the foot line
const SH = 0.07;
const standS = (id, file, x, foot, size, more) => stand(id, file, x, foot - 2 * SH * size, size * (1 + SH), more);
const HALL = [870, 1000, 1130], STUDY = [1670, 1800, 1930], PRODUCT = [2540, 2670, 2800];
// chapter III: the two groups already visited step back into the dark at the end, so the launch stands alone
const spotP = (n) => { const k = spot(P, PRODUCT, n, 1, 0.2, true); if (n !== 2) k[k.length - 1][1] = 0.2; return k; };
// the camera's road through a chapter: a slow opening on the title card, then stop after stop, pushing in a little at each
const road = (f, from, title, visits, names, last) => {
  const r = [[f(from), 'title', null, { zoom: 0.92 }], [f(title - 20), 'title', 'out'], [f(visits[0] - 75), 'title', 'linear', { zoom: 0.96 }]];
  visits.forEach((b, i) => { r.push([f(b - 25), names[i]], [f(b + 55), names[i], 'linear', { push: 0.1 }]); });
  return r.concat(last);
};

export const SCENES = [
  {
    // A sunset sea. The fish captain rows under a pink balloon; the title stands in the sky behind him.
    id: 'opening',
    // still pictures for visitors without motion: one for each moment of the scene, from which point of the scroll
    stills: [[0, 'opening-1'], [O(180), 'opening-2']],
    textAlpha: 0.92,
    camera: {
      fov: 40,
      x: keys(O, [[0, 0], [140, 0.1], [205, 0.75], [365, 0.9, 'linear'], [470, 0.82]]),
      y: keys(O, [[0, 0], [140, -0.06], [205, -0.25], [365, -0.3, 'linear'], [470, -0.4]]),
      z: keys(O, [[0, 0], [140, -0.9, 'in'], [205, -3.1], [365, -3.4, 'linear'], [580, -3.75]]),
    },
    cameraPortrait: {
      fov: 40,
      x: keys(O, [[0, 0], [205, 0.02], [470, 0.3]]),
      y: keys(O, [[0, 0], [140, -0.05], [205, -0.25], [365, -0.28, 'linear'], [470, -0.4]]),
      z: keys(O, [[0, 0], [140, -0.4, 'in'], [205, -1.4], [365, -1.6, 'linear'], [580, -2.1]]),
    },
    layers: [
      { src: A + 'opening-sky.webp', depth: 12, fit: 'cover', over: 1.25 },
      // far off, a ship under full sail keeps its own course
      { src: A + 'opening-ship.webp', depth: 11, fit: 'sprite', alpha: true, size: 0.075, shade: 0.85,
        x: keys(O, [[0, -0.72], [580, -0.5]]), y: -0.17, float: { y: 0.002, rot: 0.02, speed: 0.5 },
        portrait: { size: 0.05, x: keys(O, [[0, -0.6], [580, -0.2]]), y: -0.05 } },
      { src: A + 'opening-far.webp', depth: 9.5, fit: 'cover', over: 1.22, alpha: true, x: keys(O, [[0, 0.05], [580, -0.05]]), y: 0.44, opacity: 0.85,
        float: { x: 0.012, y: 0.003, speed: 0.12 } },
      // the title, printed into the sky: the captain and the balloon pass in front of it
      { kind: 'type', el: '.title .t1', depth: 9, color: BLUSH, opacity: keys(O, [[118, 0.9], [158, 0]]), y: keys(O, [[0, 0], [160, 0.1]]) },
      { kind: 'type', el: '.title .t2', depth: 9, color: PINK, opacity: keys(O, [[118, 0.94], [158, 0]]), y: keys(O, [[0, 0], [160, 0.1]]) },
      { src: A + 'opening-gulls.webp', depth: 8.8, fit: 'sprite', alpha: true, size: 0.15, y: 0.46, drift: { speed: 0.045, phase: 0.05, span: 3.2 },
        float: { y: 0.012, rot: 0.02, speed: 0.7 }, portrait: { size: 0.08, y: 0.3 } },
      {
        id: 'balloon', src: A + 'opening-prop.webp', depth: 7.6, fit: 'sprite', alpha: true, size: 0.36,
        x: keys(O, [[0, 0.8], [205, 0.98]]), y: keys(O, [[0, 0.3], [205, 0.62]]), rot: keys(O, [[0, 0.04], [205, -0.05]]),
        float: { x: 0.005, y: 0.008, rot: 0.04, speed: 0.4, phase: 1.3 }, poke: { rot: 0.3, y: 0.03, reach: 1 },
        portrait: { size: 0.17, x: keys(O, [[0, 0.56], [205, 0.75]]), y: keys(O, [[0, 0.2], [205, 0.5]]) },
      },
      {
        id: 'captain', src: A + 'opening-hero.webp', depth: 6, fit: 'sprite', alpha: true, size: 0.64,
        x: 0, y: -0.4, rot: keys(O, [[0, -0.018], [580, 0.022]]),
        bob: 0.006, bobSpeed: 0.8, poke: { rot: 0.07, y: 0.012, reach: 0.75 },
        portrait: { size: 0.4, x: 0, y: -0.3 },
      },
      { kind: 'lid', attach: { to: 'captain', u: 0.2405, v: 0.122 }, size: 0.046, color: 0x93693a, blink: { every: 4.6, dur: 0.17 }, double: true },
      { id: 'lantern', kind: 'glow', attach: { to: 'captain', u: 0.868, v: 0.414 }, size: 0.42, color: 0xffb25a, flicker: 0.4, opacity: 0.8 },
      // now and then a fish jumps out of the water on the left
      { src: A + 'opening-fish.webp', depth: 5.4, fit: 'sprite', alpha: true, size: 0.1, x: -0.62, y: -0.52,
        leap: { every: 7.5, dur: 1.15, dx: 0.2, h: 0.17, rot: 1.5, phase: 3 }, portrait: { size: 0.07, x: -0.5, y: -0.5 } },
      { src: A + 'opening-near.webp', depth: 4.4, fit: 'cover', over: 1.34, alpha: true, wave: [0.0035, 0.006, 17, 1.05],
        x: keys(O, [[0, -0.04], [580, 0.04]]), y: keys(O, [[0, -0.12], [580, -0.16]]), bob: 0.004, bobSpeed: 0.9, bobPhase: 0.6,
        portrait: { y: keys(O, [[0, -0.1], [580, -0.14]]) } },
      { kind: 'motes', depth: 3.6, count: 70, color: 0xffd9a0, opacity: 0.75, dot: 0.8 },
      // the camera dives through a cloud on its way down to the boat
      { src: A + 'opening-far.webp', depth: 2.7, fit: 'cover', over: 1.5, alpha: true, y: 0.1,
        opacity: keys(O, [[138, 0], [168, 0.6], [196, 0]]) },
    ],
  },
  {
    // A hall at sunset. Three statues: business, creative, technology. The camera sees them together once,
    // then walks from the first to the last and ends on the pink laptop, where the next chapter begins.
    id: 'approach',
    frame: 'design',
    stills: [[-1, 'approach-1'], [C(830), 'approach-2'], [C(960), 'approach-3'], [C(1090), 'approach-4']],
    textAlpha: 0.92,
    room: { horizon: -0.293, base: -0.567, depth: 10 },
    ext: { side: 1, top: 1.33, bottom: 1.33 },
    stops: {
      // all three under the arch; on a narrow screen, the first of them under the curtain, which holds the title
      title: { at: [0, -0.1], depth: 10, box: [1.72, 0.85], narrow: { at: [-0.66, 0.5], depth: 5, box: [0.2, 0.7] } },
      left: { at: [-0.66, 0.17], foot: -0.84, box: [0.37, 0.52], rect: [0, 0.04, 0.42, 0.98], dolly: 0.1,
        narrow: { at: [-0.66, 0.2], box: [0.38, 0.47], rect: [0, 0.4, 1, 1.02], dolly: 0.1 } },
      mid: { at: [0, -0.02], foot: -0.7, box: [0.27, 0.36], rect: [0.5, 0.05, 0.9, 0.98], dolly: 0.3,
        narrow: { at: [0, 0], box: [0.28, 0.33], rect: [0, 0.4, 1, 1.02], dolly: 0.22 } },
      right: { at: [0.66, 0.17], foot: -0.84, box: [0.37, 0.52], rect: [0.58, 0.04, 1, 0.98], dolly: 0.1,
        narrow: { at: [0.66, 0.2], box: [0.38, 0.47], rect: [0, 0.4, 1, 1.02], dolly: 0.1 } },
      laptop: { at: [0.775, 0.255], foot: -0.84, box: [0.2, 0.16], dolly: 0.2 },
    },
    route: road(C, 410, 630, HALL, ['left', 'mid', 'right'], [[C(1380), 'laptop', 'in']]),
    layers: [
      { id: 'sky', src: A + 'approach-sky.webp', depth: 14, fit: 'cover', over: 1.3 },
      // the light belongs to the painted sun: pinned to its place in the sky, so there is one sun from every stop
      { kind: 'rays', attach: { to: 'sky', u: 0.3055, v: 0.6142 }, size: 1.3, color: 0xffb26a, opacity: 0.5 },
      { kind: 'glow', attach: { to: 'sky', u: 0.3055, v: 0.6142 }, size: 0.385, color: 0xffd9a0, flicker: 0.06, opacity: 0.5 },
      // the balloon of the opening has followed you here
      { src: A + 'opening-prop.webp', depth: 13.2, fit: 'sprite', alpha: true, size: 0.05, shade: 0.8, x: keys(C, [[410, 0.16], [1380, 0.04]]), y: 0.74,
        float: { y: 0.004, rot: 0.03, speed: 0.4 } },
      { src: A + 'opening-gulls.webp', depth: 13, fit: 'sprite', alpha: true, size: 0.06, shade: 0.75, y: 0.5, drift: { speed: 0.03, phase: 0.4, span: 2.4 },
        float: { y: 0.006, speed: 0.6 } },
      // the chapter word stands in the sky under the arch; the hall and the figures are in front of it
      { kind: 'type', block: true, only: 'wide', el: '#approach .card', depth: 12.5, at: [0, 0.42], wide: 0.36, opacity: keys(C, [[772, 0.92], [812, 0]]) },
      { kind: 'floor', src: A + 'approach-hall.webp', over: 1 },
      { id: 'hall', src: A + 'approach-hall.webp', depth: 10, fit: 'cover', over: 1, alpha: true, cut: -0.567 },
      stand('mid', 'approach-mid.webp', 0, -0.7, 0.5, { shade: spot(C, HALL, 1, 1.06, 0.66),
        shadow: { dir: [0.2, 1], len: 0.8, strength: 0.85, soft: 0.5, color: 0x1c0d06 }, mirror: { opacity: 0.42, fade: 0.5 },
        float: { rot: 0.0012, speed: 0.33, phase: 2.1 }, poke: { rot: 0.012, reach: 0.8 } }),
      // the wet tip of the brush catches the light
      { kind: 'glow', attach: { to: 'mid', u: 0.217, v: 0.034 }, size: 0.085, color: 0xff5c8f, flicker: 0.5, opacity: 0.55 },
      stand('left', 'approach-left.webp', -0.66, -0.84, 0.74, { shade: spot(C, HALL, 0, 1.06, 0.66),
        shadow: { dir: [0.2, 1], len: 0.8, strength: 0.85, soft: 0.5, color: 0x1c0d06 }, mirror: { opacity: 0.42, fade: 0.5 },
        float: { rot: 0.0012, speed: 0.33, phase: 0 }, poke: { rot: 0.012, reach: 0.8 } }),
      stand('right', 'approach-right.webp', 0.66, -0.84, 0.74, { shade: spot(C, HALL, 2, 1.06, 0.66),
        shadow: { dir: [0.2, 1], len: 0.8, strength: 0.85, soft: 0.5, color: 0x1c0d06 }, mirror: { opacity: 0.42, fade: 0.5 },
        float: { rot: 0.0012, speed: 0.33, phase: 4.2 }, poke: { rot: 0.012, reach: 0.8 } }),
      // the laptop lights her hands; the next chapter begins in its light
      { id: 'laptop', kind: 'glow', attach: { to: 'right', u: 0.77, v: 0.25 }, size: 0.3, color: 0xff3f7a, flicker: 0.12,
        opacity: keys(C, [[1130, 0.3], [1260, 0.55]]) },
      { kind: 'motes', depth: 4, count: 120, color: 0xffd9a0, opacity: 0.8, dot: 0.9 },
    ],
  },
  {
    // A study at night, by candle and moon. Three groups at work in old dress with today's tools:
    // research (a woman with pink headphones over a map), strategy (two merchants at chess on a sea chart),
    // analytics (an old astronomer in pink trainers at his telescope). An owl and a cat keep watch.
    id: 'strategy',
    frame: 'design',
    stills: [[-1, 'strategy-1'], [S(1630), 'strategy-2'], [S(1760), 'strategy-3'], [S(1890), 'strategy-4'], [S(2020), 'strategy-5']],
    textAlpha: 0.92,
    room: { horizon: -0.08, base: -0.466, depth: 10 },
    ext: { side: 1, top: 1.33, bottom: 1.33 },
    stops: {
      // the dark wall above the shelves, the owl at its edge; on a narrow screen, the owl alone
      title: { at: [-0.54, 0.74], depth: 10, box: [0.75, 0.43], narrow: { at: [-0.86, 0.8], box: [0.2, 0.42] } },
      research: { at: [-0.74, -0.29], foot: -0.78, box: [0.48, 0.52], rect: [0, 0.03, 0.52, 1],
        narrow: { rect: [0, 0.38, 1, 1] } },
      strategy: { at: [0.02, -0.15], foot: -0.72, box: [0.72, 0.6], rect: [0.36, 0.05, 1, 1], dolly: 0.2,
        narrow: { rect: [0, 0.4, 1, 1], dolly: 0.1 } },
      analytics: { at: [0.7, -0.11], foot: -0.7, box: [0.5, 0.62], rect: [0.5, 0.03, 1, 1],
        narrow: { rect: [0, 0.38, 1, 1] } },
      // the moon in the window, the telescope pointing at it
      end: { at: [0.5, 0.6], depth: 10, box: [0.95, 0.62], narrow: { at: [0.86, 0.75], box: [0.2, 0.5] } },
      // the moon alone: the next chapter opens out of it
      moon: { at: [0.93, 0.871], depth: 10, box: [0.42, 0.42], narrow: { box: [0.2, 0.36] } },
    },
    route: road(S, 1210, 1430, STUDY, ['research', 'strategy', 'analytics'], [[S(2040), 'end'], [S(2120), 'end', 'linear', { zoom: 0.97 }], [S(2250), 'moon', 'in']]),
    layers: [
      { kind: 'floor', src: A + 'study-room.webp', over: 1 },
      { id: 'room', src: A + 'study-room.webp', depth: 10, fit: 'cover', over: 1, cut: -0.466 },
      { kind: 'glow', depth: 9.95, size: 0.42, x: 0.93, y: 0.871, color: 0xbcd2ff, flicker: 0.03, opacity: 0.4 },
      // the chapter's title is written on the wall
      { kind: 'type', block: true, only: 'wide', el: '#strategy .s-word', depth: 9.9, at: [-0.42, 0.79], wide: 0.27, face: 'title', opacity: keys(S, [[1572, 0.92], [1612, 0]]) },
      stand('analytics', 'study-analytics.webp', 0.7, -0.7, 0.59, { shade: spot(S, STUDY, 2, 1.05, 0.3, true),
        shadow: { dir: [-0.35, 0.5], len: 0.5, strength: 0.8, soft: 0.8 }, mirror: { opacity: 0.22, fade: 0.3 },
        poke: { rot: 0.006, reach: 0.8 } }),
      stand('strategy', 'study-strategy.webp', 0.02, -0.72, 0.57, { shade: spot(S, STUDY, 1, 1.05, 0.3, true),
        shadow: { dir: [0, 0.4], len: 0.3, strength: 0.8, soft: 0.8 }, mirror: { opacity: 0.22, fade: 0.3 },
        poke: { rot: 0.006, reach: 0.8 } }),
      { kind: 'glow', attach: { to: 'strategy', u: 0.405, v: 0.225 }, size: 0.42, color: 0xffb45a, flicker: 0.35, opacity: keys(S, [[1740, 0.25], [1775, 0.7], [1855, 0.7], [1900, 0.25]]) },
      { kind: 'glow', attach: { to: 'strategy', u: 0.535, v: 0.35 }, size: 0.12, color: 0xff3f7a, flicker: 0.15, opacity: keys(S, [[1740, 0], [1775, 0.4], [1855, 0.4], [1900, 0]]) },
      stand('research', 'study-research.webp', -0.74, -0.78, 0.49, { shade: spot(S, STUDY, 0, 1.05, 0.3, true),
        shadow: { dir: [0, 0.4], len: 0.3, strength: 0.8, soft: 0.8 }, mirror: { opacity: 0.22, fade: 0.3 },
        poke: { rot: 0.006, reach: 0.8 } }),
      { kind: 'glow', attach: { to: 'research', u: 0.145, v: 0.13 }, size: 0.5, color: 0xffb45a, flicker: 0.35, opacity: keys(S, [[1610, 0.3], [1645, 0.75], [1725, 0.75], [1770, 0.25]]) },
      { kind: 'glow', attach: { to: 'research', u: 0.28, v: 0.3 }, size: 0.3, color: 0xcfe6ff, flicker: 0.06, opacity: 0.22 },
      // the cat sleeps through all of it; touch it and it stirs
      stand('cat', 'study-cat.webp', -0.39, -0.78, 0.07, { shade: keys(S, [[1740, 1], [1775, 0.45], [1985, 0.45], [2035, 1]]),
        shadow: { dir: [0, 0.4], len: 0.4, strength: 0.45, soft: 0.6 }, breath: { y: 0.035, speed: 1.3 }, poke: { rot: 0.02, squash: 0.18, reach: 1.2 } }),
      { kind: 'motes', depth: 4, count: 60, color: 0xffd9a0, opacity: 0.45, dot: 0.7 },
    ],
  },
  {
    // The night before the first launch, 1783. A paper-makers' barn; through its open doors the balloon glows where the
    // study's moon stood. Three groups: the model is tested, the range is chosen, the launch is one button away.
    id: 'product',
    frame: 'design',
    stills: [[-1, 'product-1'], [P(2500), 'product-2'], [P(2630), 'product-3'], [P(2760), 'product-4'], [P(2890), 'product-5']],
    textAlpha: 0.92,
    room: { horizon: -0.237, base: -0.447, depth: 10 },
    ext: { side: 1, top: 1.33, bottom: 1.33 },
    stops: {
      // the balloon in the doorway, in the part of the screen where the moon was
      open: { at: [0.388, 0.27], depth: 11.5, box: [0.26, 0.34], rect: [0.5, 0.04, 0.96, 0.56], narrow: { at: [0.388, 0.2], box: [0.46, 0.5], rect: [0, 0.45, 1, 1.09] } },
      // the dark wall above the shelves holds the title; on a narrow screen, the balloon in its doorway
      title: { at: [0, -0.02], depth: 10, box: [1.6, 0.97], narrow: { at: [0.388, 0.2], box: [0.46, 0.5], rect: [0, 0.45, 1, 1.09] } },
      make: { at: [-0.664, -0.33], foot: -0.905, box: [0.52, 0.69], rect: [0, 0.03, 0.55, 1],
        narrow: { rect: [0, 0.38, 1, 1] } },
      range: { at: [-0.06, -0.31], foot: -0.829, box: [0.5, 0.63], rect: [0.4, 0.05, 1, 1], dolly: 0.12,
        narrow: { rect: [0, 0.4, 1, 1], dolly: 0.06 } },
      // the launch master, his passengers and, behind them, what they are about to send up
      launch: { at: [0.56, -0.13], foot: -0.82, box: [0.66, 0.87], rect: [0.4, 0.01, 1, 1],
        narrow: { at: [0.7, -0.3], box: [0.46, 0.6], rect: [0, 0.38, 1, 1] } },
      // the button alone: the next chapter opens out of it
      button: { at: [0.54, -0.19], foot: -0.802, box: [0.34, 0.34], narrow: { box: [0.2, 0.3] } },
      // the chapter closes on the whole barn again: everything waits in the dark, only the button glows
      end: { at: [0, -0.02], depth: 10, box: [1.6, 0.97], narrow: { at: [0.8, -0.45], box: [0.42, 0.62], rect: [0, 0.36, 1, 1] } },
    },
    route: [[P(2080), 'open', null, { zoom: 0.9 }], [P(2250), 'open', 'linear'], [P(2365), 'title'], [P(2465), 'title', 'linear', { zoom: 0.97 }],
      [P(2515), 'make'], [P(2595), 'make', 'linear', { push: 0.1 }], [P(2645), 'range'], [P(2725), 'range', 'linear', { push: 0.1 }],
      [P(2775), 'launch'], [P(2855), 'launch', 'linear', { push: 0.1 }], [P(2915), 'end'], [P(2990), 'end', 'linear', { zoom: 0.97 }], [P(3120), 'button', 'in']],
    layers: [
      // outside: the night yard, and the balloon riding its ropes
      { id: 'yard', src: A + 'product-yard.webp', depth: 12.5, fit: 'sprite', size: 0.8, x: 0.388, y: 0.194 },
      { id: 'balloon', src: A + 'product-balloon.webp', depth: 11.5, fit: 'sprite', alpha: true, size: 0.487, x: 0.388, y: 0.22,
        float: { y: 0.004, x: 0.002, rot: 0.006, speed: 0.35 } },
      { kind: 'glow', attach: { to: 'balloon', u: 0.498, v: 0.833 }, size: 0.5, color: 0xffb45a, flicker: 0.4, opacity: 0.7 },
      { kind: 'glow', attach: { to: 'balloon', u: 0.5, v: 0.36 }, size: 0.9, color: 0xffd9a0, flicker: 0.08, opacity: 0.22 },
      { kind: 'floor', src: A + 'product-room.webp', over: 1, shade: 0.64 },
      { id: 'barn', src: A + 'product-room.webp', depth: 10, fit: 'cover', over: 1, alpha: true, cut: -0.447, shade: 0.64 },
      // the balloon's light spills in through the doorway, over the door leaves and the boards
      { kind: 'glow', depth: 9.8, x: 0.388, y: -0.12, size: 1.25, color: 0xffa64d, flicker: 0.1, opacity: 0.2 },
      // the chapter's title is written on the wall
      { kind: 'type', block: true, only: 'wide', el: '#product .s-word', depth: 9.9, at: [-0.5, 0.52], wide: 0.3, face: 'title', opacity: keys(P, [[2322, 0], [2368, 0.92], [2440, 0.92], [2470, 0]]) },
      standS('launch', 'product-launch.webp', 0.68, -0.802, 0.536, { shade: spotP(2),
        shadow: { dir: [0.35, 0.5], len: 0.3, strength: 0.34, soft: 1 }, mirror: { opacity: 0.12, fade: 0.3 },
        poke: { rot: 0.006, reach: 0.8 } }),
      // the button waits; at the end of the chapter it is all that glows
      { kind: 'glow', attach: { to: 'launch', u: 0.127, v: 0.4 }, size: 0.17, color: 0xff3f7a, flicker: 0.2, opacity: keys(P, [[2745, 0.12], [2780, 0.5], [2915, 0.5], [3040, 0.95]]) },
      standS('range', 'product-range.webp', -0.06, -0.829, 0.508, { shade: spotP(1),
        shadow: { dir: [-0.2, 0.5], len: 0.3, strength: 0.34, soft: 1 }, mirror: { opacity: 0.12, fade: 0.3 },
        poke: { rot: 0.006, reach: 0.8 } }),
      { kind: 'glow', attach: { to: 'range', u: 0.704, v: 0.296 }, size: 0.46, color: 0xffb45a, flicker: 0.35, opacity: keys(P, [[2610, 0.2], [2645, 0.7], [2725, 0.7], [2770, 0.12]]) },
      { kind: 'glow', attach: { to: 'range', u: 0.23, v: 0.479 }, size: 0.16, color: 0xff3f7a, flicker: 0.12, opacity: keys(P, [[2610, 0], [2645, 0.32], [2725, 0.32], [2770, 0]]) },
      // the first passengers: touch them and they shift in their basket
      standS('crew', 'product-crew.webp', 0.81, -0.86, 0.19, { shade: spotP(2),
        shadow: { dir: [0.3, 0.4], len: 0.3, strength: 0.34, soft: 1 }, mirror: { opacity: 0.1, fade: 0.3 },
        breath: { y: 0.012, speed: 1.1 }, poke: { rot: 0.02, squash: 0.08, reach: 1.1 } }),
      standS('make', 'product-make.webp', -0.664, -0.905, 0.567, { shade: spotP(0),
        shadow: { dir: [-0.4, 0.5], len: 0.3, strength: 0.34, soft: 1 }, mirror: { opacity: 0.12, fade: 0.3 },
        poke: { rot: 0.006, reach: 0.8 } }),
      { kind: 'glow', attach: { to: 'make', u: 0.205, v: 0.32 }, size: 0.46, color: 0xffb45a, flicker: 0.35, opacity: keys(P, [[2480, 0.2], [2515, 0.75], [2595, 0.75], [2640, 0.12]]) },
      { kind: 'glow', attach: { to: 'make', u: 0.663, v: 0.184 }, size: 0.14, color: 0xff3f7a, flicker: 0.12, opacity: keys(P, [[2480, 0], [2515, 0.32], [2595, 0.32], [2640, 0]]) },
      { kind: 'motes', depth: 4, count: 60, color: 0xffd9a0, opacity: 0.45, dot: 0.7 },
    ],
  },
  {
    // Paris, the 1890s: the age of the poster, the label and the trademark. One tall night poster; the camera rides down it
    // and back up, never turning. The words are printed on the poster itself: the chapter word behind the muse's head,
    // the lines in the poster's own gold plaques. Naming: a blank name badge. Identity: a fan of colour swatches.
    // Packaging: a peacock, gift-wrapped ("we will pack anything, even this").
    id: 'brand',
    frame: 'design',
    stills: [[-1, 'brand-1'], [B(3370), 'brand-2'], [B(3500), 'brand-3'], [B(3630), 'brand-4'], [B(3760), 'brand-5']],
    textAlpha: 0.92,
    // the picture ends at 2.22; the allowance is wider because this camera slides instead of turning
    ext: { side: 1, top: 3.8, bottom: 3.8 },
    stops: {
      // on a narrow screen the poster hangs on a dark wall: the top stops share one height, so the wall above the
      // poster always holds the words; the peacock's stop keeps the wall below it
      // the halo, where the barn's button was
      open: { at: [0, 1.24], depth: 10, box: [0.8, 0.8], slide: 1, rise: 1, narrow: { at: [0.08, 1.88], box: [0.66, 0.5] } },
      // the head of the poster
      title: { at: [0, 1.25], depth: 10, box: [1.6, 0.97], slide: 1, rise: 1, narrow: { at: [0.08, 1.88], box: [0.66, 0.5] } },
      name: { at: [0.33, 1.06], depth: 10, box: [1.05, 0.62], slide: 1, rise: 1, narrow: { at: [0.08, 1.88], box: [0.66, 0.5] } },
      identity: { at: [-0.27, 0.85], depth: 10, box: [0.8, 0.73], slide: 1, rise: 1, narrow: { at: [-0.42, 1.88], box: [0.66, 0.5] } },
      pack: { at: [0.06, -1.27], depth: 10, box: [1.4, 0.93], slide: 1, rise: 1, narrow: { at: [0.63, -1.77], box: [0.66, 0.5] } },
      // the halo alone: the next chapter opens out of it
      halo: { at: [0, 1.22], depth: 10, box: [0.8, 0.8], slide: 1, rise: 1, narrow: { at: [0.08, 1.88], box: [0.66, 0.5] } },
      end: { at: [0.33, 1.06], depth: 10, box: [1.05, 0.62], slide: 1, rise: 1, narrow: { at: [0.08, 1.88], box: [0.66, 0.5] } },
    },
    route: [[B(2950), 'open', null, { zoom: 0.9 }], [B(3120), 'open', 'linear'], [B(3235), 'title'], [B(3335), 'title', 'linear', { zoom: 0.97 }],
      [B(3385), 'name'], [B(3465), 'name', 'linear', { zoom: 0.95 }], [B(3515), 'identity'], [B(3610), 'identity', 'linear', { zoom: 0.95 }],
      [B(3655), 'pack'], [B(3745), 'pack', 'linear', { zoom: 0.95 }], [B(3795), 'end'], [B(3890), 'end', 'linear', { zoom: 0.97 }], [B(4020), 'halo', 'in']],
    layers: [
      { id: 'ground', src: A + 'brand-ground.webp', depth: 10, fit: 'cover', over: 1 },
      // the chapter word is set in the poster's title band; the lines stand in its plaques, one after another
      { kind: 'type', block: true, only: 'wide', el: '#brand .word', depth: 10, at: [0.03, 2.072], wide: 0.36, opacity: keys(B, [[3225, 0], [3265, 0.92]]) },
      { kind: 'type', block: true, only: 'wide', el: '#brand .lead', depth: 10, at: [0.685, 1.35], wide: 0.2, opacity: keys(B, [[3240, 0], [3275, 0.95], [3345, 0.95], [3380, 0]]) },
      { kind: 'type', block: true, only: 'wide', el: '#brand .s-one', depth: 10, at: [0.685, 1.35], wide: 0.2, opacity: keys(B, [[3385, 0], [3420, 0.95], [3485, 0.95], [3515, 0]]) },
      { kind: 'type', block: true, only: 'wide', el: '#brand .s-two', depth: 10, at: [-0.7, 0.3], wide: 0.18, opacity: keys(B, [[3470, 0], [3525, 0.95]]) },
      { kind: 'type', block: true, only: 'wide', el: '#brand .s-three', depth: 10, at: [-0.675, -1.95], wide: 0.19, opacity: keys(B, [[3615, 0], [3662, 0.95]]) },
      { kind: 'type', block: true, only: 'wide', el: '#brand .s-more', depth: 10, at: [0.685, 1.35], wide: 0.2, opacity: keys(B, [[3795, 0], [3835, 0.95]]) },
      // the halo turns as you scroll
      { id: 'halo', src: A + 'brand-halo.webp', depth: 10.7, fit: 'sprite', alpha: true, size: 0.7, x: -0.002, y: 1.16, rot: keys(B, [[2950, -0.5], [3935, 0.9]]) },
      { kind: 'glow', attach: { to: 'halo', u: 0.5, v: 0.5 }, size: 1.45, color: 0xff9e8a, flicker: 0.05, opacity: 0.2 },
      { id: 'muse', src: A + 'brand-muse.webp', depth: 10, fit: 'sprite', alpha: true, size: 1.8948, x: -0.0292, y: -0.0608, float: { rot: 0.0012, speed: 0.3 }, poke: { rot: 0.004, reach: 0.6 } },
      { kind: 'glow', attach: { to: 'muse', u: 0.575, v: 0.272 }, size: 0.09, color: 0xff3f7a, flicker: 0.1, opacity: keys(B, [[3340, 0], [3395, 0.3], [3470, 0.3], [3510, 0]]) },
      { kind: 'glow', attach: { to: 'muse', u: 0.2, v: 0.1 }, size: 0.14, color: 0xff3f7a, flicker: 0.1, opacity: keys(B, [[3470, 0], [3525, 0.3], [3600, 0.3], [3640, 0]]) },
      // the peacock shifts its weight; touch it and it flinches
      { id: 'peacock', src: A + 'brand-peacock.webp', depth: 10, fit: 'sprite', alpha: true, size: 0.8755, x: 0.6574, y: -1.2227, float: { rot: 0.004, y: 0.002, speed: 0.5 }, poke: { rot: 0.03, squash: 0.05, reach: 1 } },
      { kind: 'glow', attach: { to: 'peacock', u: 0.6, v: 0.55 }, size: 0.3, color: 0xff3f7a, flicker: 0.1, opacity: keys(B, [[3600, 0], [3655, 0.28], [3760, 0.28], [3800, 0.1]]) },
      { kind: 'motes', depth: 6, count: 70, color: 0xffe2a8, opacity: 0.5, dot: 0.7 },
    ],
  },
  {
    // About 1905: one of the first cinemas, seen from the back of the hall. The camera goes INTO the picture, over the
    // heads, to the screen. Every word is a silent-film title card on that screen, and between the cards the films
    // themselves play (NJO's own productions; test clips, see site/film/README.md). The projector's reels are pink
    // (the poster's halo opens into one); a lady's enormous hat blocks a gentleman's view; a man holds pink popcorn.
    id: 'film',
    frame: 'design',
    stills: [[-1, 'film-1'], [F(4270), 'film-2'], [F(4400), 'film-3'], [F(4530), 'film-4']],
    textAlpha: 0.95,
    // the picture has a dark quarter added above and below for narrow screens; wide screens never go there
    ext: { side: 1, top: 1.5, bottom: 1.5 },
    stops: {
      // the projector's pink reel, where the halo was
      open: { at: [0.66, 0.5], depth: 3.2, box: [0.5, 0.5], slide: 1, rise: 1, narrow: { at: [0.62, 0.55], box: [0.26, 0.4] } },
      // the whole hall from the back; on a narrow screen, the stage and the first heads
      hall: { at: [0.06, 0.1], depth: 10, box: [1.3, 0.78], slide: 1, rise: 1, narrow: { at: [-0.156, 0.02], box: [0.56, 0.5] } },
      // forward, row by row: the projector, then the near row, then the far row pass behind
      one: { at: [-0.156, 0.27], depth: 10, box: [1.0, 0.62], dolly: 0.25, slide: 1, rise: 1, narrow: { at: [-0.156, 0.04], box: [0.56, 0.5], dolly: 0.2 } },
      two: { at: [-0.156, 0.26], depth: 10, box: [0.8, 0.56], dolly: 0.45, slide: 1, rise: 1, narrow: { at: [-0.156, 0.06], box: [0.56, 0.5], dolly: 0.4 } },
      three: { at: [-0.156, 0.33], depth: 10, box: [0.64, 0.43], dolly: 0.62, slide: 1, rise: 1, narrow: { at: [-0.156, 0.08], box: [0.56, 0.5], dolly: 0.55 } },
      end: { at: [-0.156, 0.37], depth: 10, box: [0.58, 0.36], dolly: 0.68, slide: 1, rise: 1, narrow: { at: [-0.156, 0.08], box: [0.56, 0.5], dolly: 0.6 } },
    },
    route: [[F(3850), 'open', null, { zoom: 0.9 }], [F(4020), 'open', 'linear'], [F(4135), 'hall'], [F(4255), 'hall', 'linear', { zoom: 0.97 }],
      [F(4305), 'one'], [F(4425), 'one', 'linear', { push: 0.25 }], [F(4460), 'two'], [F(4555), 'two', 'linear', { push: 0.2 }],
      [F(4590), 'three'], [F(4690), 'three', 'linear', { push: 0.15 }], [F(4740), 'end'], [F(4890), 'end', 'linear', { zoom: 0.94 }]],
    layers: [
      { id: 'hall', src: A + 'film-hall.webp', depth: 10, fit: 'cover', over: 1 },
      // the films: each runs only while it is on the screen
      { id: 'reel1', src: 'film/poster-cheese.webp', video: ['film/film-cheese.mp4', 'film/film-cheese.webm'], depth: 9.99, fit: 'sprite', alpha: true, old: 1, size: 0.2645, x: -0.1557, y: 0.3898, shade: 1,
        opacity: keys(F, [[4355, 0], [4362, 1], [4448, 1], [4455, 0]]) },
      { id: 'reel2', src: 'film/poster-betagran.webp', video: ['film/film-betagran.mp4', 'film/film-betagran.webm'], depth: 9.99, fit: 'sprite', alpha: true, old: 1, size: 0.2645, x: -0.1557, y: 0.3898, shade: 1,
        opacity: keys(F, [[4485, 0], [4492, 1], [4578, 1], [4585, 0]]) },
      { id: 'reel3', src: 'film/poster-rabbit.webp', video: ['film/film-rabbit.mp4', 'film/film-rabbit.webm'], depth: 9.99, fit: 'sprite', alpha: true, old: 1, size: 0.2645, x: -0.1557, y: 0.3898, shade: 1,
        opacity: keys(F, [[4615, 0], [4622, 1]]) },
      // the title card: on the screen whenever a line is to be read, lifted when a film runs
      { id: 'card', src: A + 'film-card.webp', depth: 9.98, fit: 'sprite', alpha: true, old: 0.55, size: 0.2645, x: -0.1557, y: 0.3898,
        opacity: keys(F, [[4368, 1], [4388, 0], [4428, 0], [4442, 1], [4498, 1], [4515, 0], [4558, 0], [4572, 1], [4628, 1], [4645, 0]]) },
      { kind: 'type', block: true, el: '#film .s-word', depth: 9.97, at: [-0.1557, 0.39], wide: 0.2, opacity: keys(F, [[4095, 0], [4135, 0.95], [4262, 0.95], [4292, 0]]) },
      { kind: 'type', block: true, el: '#film .s-one', depth: 9.97, at: [-0.1557, 0.39], wide: 0.2, opacity: keys(F, [[4298, 0], [4316, 0.95], [4356, 0.95], [4372, 0]]) },
      { kind: 'type', block: true, el: '#film .s-two', depth: 9.97, at: [-0.1557, 0.39], wide: 0.2, opacity: keys(F, [[4438, 0], [4452, 0.95], [4486, 0.95], [4500, 0]]) },
      { kind: 'type', block: true, el: '#film .s-three', depth: 9.97, at: [-0.1557, 0.39], wide: 0.2, opacity: keys(F, [[4568, 0], [4582, 0.95], [4616, 0.95], [4630, 0]]) },
      // the light of the projection: it flickers on the screen, and its cone crosses the hall
      { kind: 'glow', depth: 9.9, x: -0.1557, y: 0.39, size: 0.75, color: 0xfff0d6, flicker: 0.6, opacity: 0.1 },
      { src: A + 'film-beam.webp', depth: 9.9, fit: 'cover', over: 1, alpha: true, add: true, opacity: keys(F, [[4255, 0.5], [4330, 0.2], [4460, 0]]) },
      { id: 'far', src: A + 'film-far.webp', depth: 7.5, fit: 'sprite', alpha: true, size: 0.4585, x: 0, y: -0.398, shade: 0.9 },
      // the man with the popcorn sits a row further back, so the bucket and the hand that holds it are seen
      { id: 'fan', src: A + 'film-fan.webp', depth: 6.5, fit: 'sprite', alpha: true, size: 0.373, x: -0.4, y: -0.5, portrait: { x: -0.3 }, poke: { rot: 0.01, reach: 0.8 } },
      { id: 'near', src: A + 'film-near.webp', depth: 5.5, fit: 'sprite', alpha: true, size: 0.62, x: 0.5135, y: -0.45, float: { rot: 0.0015, speed: 0.4 }, poke: { rot: 0.006, reach: 0.5 } },
      { id: 'proj', src: A + 'film-proj.webp', depth: 3.2, fit: 'sprite', alpha: true, size: 0.944, x: 0.747, y: 0.088, poke: { rot: 0.004, reach: 0.6 } },
      { kind: 'glow', attach: { to: 'proj', u: 0.46, v: 0.36 }, size: 0.16, color: 0xffc46a, flicker: 0.6, opacity: 0.5 },
      { kind: 'motes', depth: 5, count: 80, color: 0xfff1d0, opacity: 0.5, dot: 0.7 },
    ],
  },
  {
    // The mid 1920s: the first great age of advertising design. A constructivist photomontage in black, cream and
    // NJO Pink (where such posters used red). It does not hold still: the poster ASSEMBLES itself as you scroll, and
    // for each tool it is composed anew: the cut-out that speaks comes forward, the others slide off, and a printed
    // bar brings the words. The announcer films it all with a pink phone; the clicks fly out of it as pink cursors.
    id: 'promo',
    frame: 'design',
    stills: [[-1, 'promo-1'], [G(5140), 'promo-2'], [G(5270), 'promo-3'], [G(5400), 'promo-4'], [G(5530), 'promo-5'], [G(5660), 'promo-6']],
    textAlpha: 0.97,
    // the sheet of paper goes on above and below the poster, for narrow screens
    ext: { side: 1, top: 1.9, bottom: 1.9 },
    stops: {
      // the pink circle, where the cinema's screen was
      open: { at: [-0.69, 0.06], depth: 10, box: [0.62, 0.62], slide: 1, rise: 1 },
      // on a wide screen the camera never moves: the poster itself is composed anew for each tool.
      // On a narrow screen it looks at the part that matters, with the bare paper above for the words.
      poster: { at: [0, 0], depth: 10, box: [1.6, 0.97], slide: 1, rise: 1, narrow: { at: [-0.37, 0.4], box: [0.69, 0.5] } },
      tool: { at: [0, 0], depth: 10, box: [1.6, 0.97], slide: 1, rise: 1, narrow: { at: [0.5, 0.4], box: [0.69, 0.5] } },
    },
    route: [[G(4720), 'open', null, { zoom: 0.9 }], [G(4890), 'open', 'linear'], [G(4965), 'poster'], [G(5150), 'poster', 'linear'], [G(5195), 'tool'], [G(5700), 'tool', 'linear'], [G(5745), 'poster'], [G(5940), 'poster', 'linear', { zoom: 0.96 }]],
    layers: [
      { id: 'sheet', src: A + 'promo-ground.webp', depth: 10, fit: 'cover', over: 1 },
      // clicks: a stream of pink cursors flies out along the shout
      { src: A + 'promo-cursors.webp', depth: 10, fit: 'sprite', alpha: true, size: 0.1, x: 0.3, y: 0.3, rot: 0.1, drift: { speed: 0.07, span: 2.8 }, opacity: keys(G, [[5000, 0], [5030, 1]]) },
      // the four cut-outs: together on the title, then each in its turn. They come and go sideways only,
      // so that on a narrow screen nothing crosses the bare paper above and below the poster
      { id: 'crowd', src: A + 'promo-crowd.webp', depth: 10, fit: 'sprite', alpha: true, size: 0.27,
        x: keys(G, early([[5035, 2.1], [5075, 0.1, 'out'], [5150, 0.1], [5185, 2.3, 'in'], [5555, 2.6], [5592, 0.4, 'out'], [5680, 0.4], [5712, 2.6, 'in']])),
        y: keys(G, [[5185, -0.66], [5555, -0.5]]), scale: keys(G, [[5185, 1], [5555, 1.556]]), poke: { rot: 0.006, reach: 0.6 } },
      { id: 'stand', src: A + 'promo-stand.webp', depth: 10, fit: 'sprite', alpha: true, size: 0.4,
        x: keys(G, early([[5015, 1.9], [5055, 0.64, 'out'], [5150, 0.64], [5185, 1.9, 'in'], [5425, 2.1], [5462, 0.5, 'out'], [5550, 0.5], [5582, 2.1, 'in']])),
        y: keys(G, [[5185, -0.54], [5425, -0.25]]), scale: keys(G, [[5185, 1], [5425, 1.65]]), rot: keys(G, [[5015, 0.1], [5055, 0, 'out']]), poke: { rot: 0.006, reach: 0.6 } },
      { id: 'player', src: A + 'promo-player.webp', depth: 10, fit: 'sprite', alpha: true, size: 0.46,
        x: keys(G, early([[4995, 1.8], [5035, 0.42, 'out'], [5150, 0.42], [5185, 1.9, 'in'], [5295, 2.1], [5332, 0.52, 'out'], [5420, 0.52], [5452, 2.1, 'in']])),
        y: keys(G, [[5185, 0.04], [5295, 0.14]]), scale: keys(G, [[5185, 1], [5295, 1.435]]),
        rot: keys(G, [[4995, -0.15], [5035, 0, 'out'], [5295, -0.12], [5332, 0, 'out']]),
        float: { y: 0.004, rot: 0.006, speed: 0.6 }, poke: { rot: 0.02, reach: 0.8 } },
      { id: 'traffic', src: A + 'promo-traffic.webp', depth: 10, fit: 'sprite', alpha: true, size: 0.32,
        x: keys(G, early([[4975, 1.8], [5015, 0.38, 'out'], [5150, 0.38], [5192, 0.5], [5290, 0.5], [5322, 2.1, 'in']])),
        y: keys(G, [[5150, 0.66], [5192, -0.33]]), scale: keys(G, [[5150, 1], [5192, 1.875]]), rot: keys(G, [[4975, 0.12], [5015, 0, 'out']]), poke: { rot: 0.01, reach: 0.7 } },
      // she films everything
      { id: 'voice', src: A + 'promo-voice.webp', depth: 10, fit: 'sprite', alpha: true, size: 0.7, y: -0.22,
        x: keys(G, [[4890, -2], [4962, -0.483, 'out']]), float: { rot: 0.002, speed: 0.5 }, poke: { rot: 0.006, reach: 0.5 } },
      // the heading: one black bar with the word and the lead. A bar is stamped onto the poster together with its
      // words and lifted off together with them: it is never seen empty
      { src: A + 'promo-bar-head.webp', depth: 10, fit: 'sprite', alpha: true, size: 0.2, x: -0.52, y: 0.62, only: 'wide',
        scale: keys(G, [[4985, 0.6], [5003, 1, 'out']]), opacity: keys(G, [[4985, 0], [5001, 1], [5140, 1], [5154, 0]]) },
      { kind: 'type', block: true, only: 'wide', el: '#promo .word', depth: 10, at: [-0.52, 0.655], wide: 0.34, opacity: keys(G, [[4987, 0], [5003, 0.97], [5140, 0.97], [5154, 0]]) },
      { kind: 'type', block: true, only: 'wide', el: '#promo .lead', depth: 10, at: [-0.52, 0.555], wide: 0.34, opacity: keys(G, [[4987, 0], [5003, 0.97], [5140, 0.97], [5154, 0]]) },
      // one printed bar for each tool
      { src: A + 'promo-bar-k.webp', depth: 10, fit: 'sprite', alpha: true, size: 0.34, x: 0.42, y: 0.5, rot: 0.06, only: 'wide',
        scale: keys(G, [[5198, 0.6], [5214, 1, 'out']]), opacity: keys(G, [[5198, 0], [5212, 1], [5276, 1], [5290, 0]]) },
      { kind: 'type', block: true, only: 'wide', el: '#promo .s-one', depth: 10, at: [0.42, 0.5], wide: 0.24, tilt: 0.06, opacity: keys(G, [[5200, 0], [5214, 0.97], [5276, 0.97], [5290, 0]]) },
      { src: A + 'promo-bar-k.webp', depth: 10, fit: 'sprite', alpha: true, size: 0.24, x: 0.42, y: -0.68, rot: -0.05, only: 'wide',
        scale: keys(G, [[5330, 0.6], [5346, 1, 'out']]), opacity: keys(G, [[5330, 0], [5344, 1], [5406, 1], [5420, 0]]) },
      { kind: 'type', block: true, only: 'wide', el: '#promo .s-two', depth: 10, at: [0.42, -0.68], wide: 0.19, tilt: -0.05, opacity: keys(G, [[5332, 0], [5346, 0.97], [5406, 0.97], [5420, 0]]) },
      { src: A + 'promo-bar-k.webp', depth: 10, fit: 'sprite', alpha: true, size: 0.26, x: 0.5, y: 0.56, rot: -0.05, only: 'wide',
        scale: keys(G, [[5460, 0.6], [5476, 1, 'out']]), opacity: keys(G, [[5460, 0], [5474, 1], [5536, 1], [5550, 0]]) },
      { kind: 'type', block: true, only: 'wide', el: '#promo .s-three', depth: 10, at: [0.5, 0.56], wide: 0.21, tilt: -0.05, opacity: keys(G, [[5462, 0], [5476, 0.97], [5536, 0.97], [5550, 0]]) },
      { src: A + 'promo-bar-p.webp', depth: 10, fit: 'sprite', alpha: true, size: 0.26, x: 0.45, y: 0.46, rot: 0.06, only: 'wide',
        scale: keys(G, [[5590, 0.6], [5606, 1, 'out']]), opacity: keys(G, [[5590, 0], [5604, 1], [5666, 1], [5680, 0]]) },
      { kind: 'type', block: true, only: 'wide', el: '#promo .s-four', depth: 10, at: [0.45, 0.46], wide: 0.21, tilt: 0.06, opacity: keys(G, [[5592, 0], [5606, 0.97], [5666, 0.97], [5680, 0]]) },
      // the closing words on a last bar
    ],
  },
  // CHAPTER VII · HOW WE WORK: a walk along a railway laid across an empty plain, about 1936. One continuous walk in
  // depth (the owner's word): the plain runs under the camera (ride), the halts come out of the distance and pass,
  // the camera only leans toward the halt beside it. Everything stands in the world from the first frame, small and far.
  (() => {
    const Z0 = 8.5, LEG = 30, X = 4.3, EYE = 1.7;         // a halt is beside us when it is this far ahead; the halts are this far apart; this far from the middle of the way
    // measured by control-room/tools/build_ch7.py: height in metres, how deep the foot sinks, the name board (u, v, w, h), the platform edge (v, h)
    const HALTS = [
      { h: 4.951, sink: 0.0069, board: [0.5, 0.3325, 0.5245, 0.2406], edge: [0.9398, 0.1388] },
      { h: 5.064, sink: 0.0069, board: [0.4995, 0.1468, 0.5865, 0.1207], edge: [0.9409, 0.1347] },
      { h: 5.005, sink: 0.007, board: [0.5014, 0.1408, 0.5859, 0.1108], edge: [0.9332, 0.1571] },
      { h: 4.984, sink: 0.007, board: [0.5009, 0.1406, 0.6515, 0.1139], edge: [0.9322, 0.163] },
      { h: 4.986, sink: 0.0071, board: [0.4991, 0.1473, 0.6519, 0.1098], edge: [0.9455, 0.1234] },
      { h: 5.136, sink: 0.007, board: [0.5002, 0.1482, 0.6037, 0.1173], edge: [0.9469, 0.1197] },
      { h: 4.871, sink: 0.007, board: [0.4998, 0.16, 0.6769, 0.1375], edge: [0.9223, 0.1895] },
    ];
    const LEAVE = [6200, 6330, 6460, 6590, 6720, 6850], ARRIVE = [6295, 6425, 6555, 6685, 6815, 6945];   // the walk between halts is longer than the stroll beside them
    // the walk never stops: beside each halt it slows to a stroll, between halts it walks on
    const ride = [[H(5720), -1.5]];
    LEAVE.forEach((y, i) => { ride.push([H(y), LEG * i + 0.5, 'linear'], [H(ARRIVE[i]), LEG * (i + 1) - 1, 'inOut']); });
    ride.push([H(7040), LEG * 6 + 0.5, 'linear']);
    const side = (i) => (i % 2 ? 1 : -1);
    const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    // the camera looks along the way and leans toward the halt beside it: fully while the halt is 6 to 15 m ahead,
    // not at all while the next one is still far. On a narrow screen it stands a little further on and leans further.
    const walk = (r, mode) => {
      // on a narrow screen it keeps the halt beside it in the middle of the screen
      const n = mode === 'narrow', off = n ? 1.5 : 0;
      let tx = 0;
      for (let i = 0; i < 7; i++) { const d = Z0 + LEG * i - r - off; tx += side(i) * (n ? X / Math.max(d, 4) : 0.3) * sm(24, 13, d) * sm(1.2, 6, d); }
      return { tan: n ? 0.5 : T, tx, ty: n ? 0.12 : 0.05, z: -off };
    };
    // what moves inside a halt's own picture: the diver's suitcase and the gentleman's detector swing from their hands; the octopus's arms undulate
    const MOVES = {
      1: [{ swing: [0.4, 0.583], box: [0.31, 0.575, 0.45, 0.745], angle: 0.035, speed: 0.95, feather: 0.015 }],
      2: [{ swing: [0.478, 0.544], box: [0.23, 0.53, 0.5, 0.875], angle: 0.03, speed: 1.15, feather: 0.025 }],
      4: [{ wave: true, box: [0.2, 0.24, 0.8, 0.7], amp: 0.0026, freq: 19, speed: 1.4, feather: 0.06 }],
    };
    const halt = (i) => ({ id: 'st' + i, src: A + 'ride-st' + i + '.webp', depth: 10, fit: 'sprite', alpha: true, warp: MOVES[i],
      run: { s: Z0 + LEG * i, x: side(i) * X, h: HALTS[i].h, sink: HALTS[i].sink }, shadow: { dir: [0.42, -0.1], len: 0.3, strength: 0.3 } });
    // the words: the name on the enamel board, the line under it painted on the edge of the platform
    const name = (i, el, k = 1, nw) => ({ kind: 'type', block: true, el, attach: { to: 'st' + i, u: HALTS[i].board[0], v: HALTS[i].board[1], wide: HALTS[i].board[2] * 0.97, narrowWide: nw }, size: HALTS[i].board[3] * 1.3 * k, opacity: 0.94 });
    const edge = (i, el, nw = 0.62) => ({ kind: 'type', block: true, el, attach: { to: 'st' + i, u: 0.5, v: HALTS[i].edge[0], wide: 0.92, narrowWide: nw }, size: HALTS[i].edge[1] * 1.25, narrowSize: HALTS[i].edge[1] * 1.6, opacity: 0.96 });
    const poles = [], bits = [];
    // telegraph poles: along each leg they stand on the side of the halt that is coming, so none stands behind the halt we have stopped at
    for (let i = 0; i < 9; i++) for (const d of [8, 16, 24]) poles.push({ src: A + 'ride-pole.webp', depth: 10, fit: 'sprite', alpha: true,
      run: { s: Z0 + LEG * i + d, x: side(i + 1) * 10.5, h: 7.6 }, shadow: { dir: [0.42, -0.1], len: 0.3, strength: 0.25 } });
    // our own engine is never seen: only its steam, pink, rolling up past us each time we move off (a film shot on black)
    const sy = [[H(5720), -1]], so = [[H(5720), 0]];
    LEAVE.forEach((y, i) => {
      const n = ARRIVE[i] - y;
      sy.push([H(y - 4), -1.05, 'linear'], [H(y + n * 0.75), -0.05, 'out']);
      so.push([H(y - 4), 0, 'linear'], [H(y + 5), 0.5], [H(y + n * 0.3), 0.5, 'linear'], [H(y + n * 0.6), 0]);
    });
    const steam = { id: 'steam', src: A + 'ride-steam.webp', video: ['film/steam.mp4', 'film/steam.webm'], preload: true, restart: 1.1, key: true, alpha: true, depth: 2.6, fit: 'sprite', size: 1.0, x: 0, y: sy, opacity: so };
    const BIT = [[0, 0.5], [1, 0.75], [2, 0.42], [3, 0.8]];
    for (let k = 0; k < 16; k++) {
      const [n, hh] = BIT[(k * 7) % 4], r = ((k * 37) % 17) / 17;
      bits.push({ src: A + 'ride-bit' + n + '.webp', depth: 10, fit: 'sprite', alpha: true, run: { s: 11 + k * 13.7, x: (k % 2 ? 1 : -1) * (8 + r * 13), h: hh * (0.8 + r * 0.5), sink: 0.06, loop: 219.2 } });
    }
    return {
      id: 'ride',
      frame: 'design',
      stills: [[-1, 'ride-1'], [H(6240), 'ride-2'], [H(6370), 'ride-3'], [H(6500), 'ride-4'], [H(6630), 'ride-5'], [H(6760), 'ride-6'], [H(6890), 'ride-7']],
      textAlpha: 0.97,
      room: { horizon: 0, base: -EYE / (T * 10), depth: 10 },
      ext: { side: 1.66, top: 2.4, bottom: 3 },
      fog: [50, 190],
      ride,
      walk,
      layers: [
        { id: 'sky', src: A + 'ride-sky.webp', depth: 10, fit: 'sprite', size: 1.3, x: 0, y: 1.186 },
        { id: 'plain', kind: 'ground', src: A + 'ride-plain.webp', rail: A + 'ride-rail.webp', tile: 12, railWide: 6, railLong: 4, haze: 0xb9a892, fog: [25, 300] },
        ...bits, ...poles,
        halt(6), halt(5), halt(4), halt(3), halt(2), halt(1), halt(0),
        // the departures board flips: first the chapter's name, then the six routes
        { ...name(0, '#ride .s-word .plate', 0.8, HALTS[0].board[2] * 0.9), opacity: keys(H, [[6040, 0.94], [6052, 0]]) },
        { ...name(0, '#ride .s-routes .plate', 0.8, HALTS[0].board[2] * 0.9), opacity: keys(H, [[6046, 0], [6058, 0.94]]) },
        edge(0, '#ride .s-routes .note', 0.56),
        name(1, '#ride .s-one .head'), edge(1, '#ride .s-one .note'),
        name(2, '#ride .s-two .head'), edge(2, '#ride .s-two .note'),
        name(3, '#ride .s-three .head'), edge(3, '#ride .s-three .note'),
        name(4, '#ride .s-four .head'), edge(4, '#ride .s-four .note'),
        name(5, '#ride .s-five .head'), edge(5, '#ride .s-five .note'),
        name(6, '#ride .s-end .fin', 1, 0.56),
        // they blink: the stationmaster octopus, now and then; the pointswoman, both eyes
        { kind: 'lid', attach: { to: 'st4', u: 0.506, v: 0.383 }, size: 0.026, aspect: 1.3, color: 0xb8623f, blink: { every: 5.3, dur: 0.22 } },
        { kind: 'lid', attach: { to: 'st5', u: 0.478, v: 0.298 }, size: 0.011, aspect: 1.3, color: 0xc99a85, blink: { every: 3.9, dur: 0.15 }, phase: 1.1 },
        { kind: 'lid', attach: { to: 'st5', u: 0.506, v: 0.298 }, size: 0.011, aspect: 1.3, color: 0xc99a85, blink: { every: 3.9, dur: 0.15 }, phase: 1.1 },
        // the drone hovers beside the pointswoman
        { src: A + 'ride-drone.webp', fit: 'sprite', alpha: true, attach: { to: 'st5', u: 0.6825, v: 0.3414 }, size: 0.1034, aspect: 2.065, bob: 0.012, bobSpeed: 1.5, sway: 0.035 },
        // the stationmaster's lantern burns
        { kind: 'glow', attach: { to: 'st4', u: 0.7643, v: 0.5115 }, size: 0.09, color: 0xffb25a, flicker: 0.4, opacity: 0.5 },
        steam,
      ],
    };
  })(),

  // CHAPTER VIII · FORMATS AND THE FREE DEMONSTRATION (the owner's idea): a sea of jelly with whipped-cream waves under
  // a Romantic sunset, painted as a marine oil of about 1855. We sail it past the formats, ships made of food (a canapé,
  // a melon yacht, a cake liner) and the tasting, a pink spoon gondola, each with its words on a dessert pick; then the
  // world is pulled back and turns out to be a dessert on a silver tray at a Victorian table: the tasting menu, the bill: 0.
  (() => {
    const Z0 = 8.5, LEG = 28, EYE = 1.7, FX = 3.4;
    const STOPS = [
      { side: 1, flag: 6.2 },
      { side: -1, flag: 5.4, ship: { src: 'sail', x: -7.6, ahead: 4, h: 5 } },
      { side: 1, flag: 5.4, ship: { src: 'yacht', x: 9.5, ahead: 6, h: 6.5 } },
      { side: -1, flag: 5.6, ship: { src: 'liner', x: -19, ahead: 13, h: 15 } },
      { side: 1, flag: 5.4, ship: { src: 'spoon', x: 8, ahead: 5, h: 3.6 } },
    ];
    const LEAVE = [7400, 7520, 7650, 7780, 7900], ARRIVE = [7460, 7590, 7720, 7850, 7960];
    const ride = [[J(7000), -1.5]];
    LEAVE.forEach((y, i) => { ride.push([J(y), LEG * i + 0.5, 'linear'], [J(ARRIVE[i]), i < 4 ? LEG * (i + 1) - 1 : LEG * 4 + 10, 'inOut']); });
    ride.push([J(8170), LEG * 4 + 11, 'linear']);
    const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const walk = (r, mode) => {
      const n = mode === 'narrow', off = n ? 1.5 : 0;
      let tx = 0;
      // on a phone the view leans onto the words of the flag beside it: the cloth hangs to the right of its pole,
      // so the aim is the pole plus a little, on either side of the course
      STOPS.forEach((st, i) => { const d = Z0 + LEG * i - r - off; tx += (n ? (st.side * FX + 0.3) / Math.max(d, 4) : st.side * 0.3) * sm(22, 12, d) * sm(1.2, 6, d); });
      const end = sm(LEG * 4 + 2, LEG * 4 + 8, r);         // after the last pick the view settles straight ahead, ready for the tray
      return { tan: n ? 0.5 : T, tx, ty: n ? 0.12 + (0.0687 - 0.12) * end : 0.05, z: -off * (1 - end) };
    };
    const layers = [];
    STOPS.forEach((st, i) => {
      const s = Z0 + LEG * i;
      // each flag is pushed before its ship: the list is reversed below, so the flag is drawn over the ship behind it
      layers.push({ id: 'flag' + i, src: A + 'feast-flag.webp', depth: 10, fit: 'sprite', alpha: true, run: { s, x: st.side * FX, h: st.flag, sink: 0.12 },
        warp: [{ wave: true, box: [0.29, 0.08, 1.0, 0.41], amp: 0.005, freq: 10, speed: 2.1, feather: 0.04 }] });
      if (st.ship) { const sh = st.ship; layers.push({ id: 'ship' + i, src: A + 'feast-' + sh.src + '.webp', depth: 10, fit: 'sprite', alpha: true, run: { s: s + sh.ahead, x: sh.x, h: sh.h, sink: 0.1 }, bob: 0.006, bobSpeed: 0.8 + i * 0.17, float: { rot: 0.012, speed: 0.6 + i * 0.1 } }); }
    });
    const flagText = (i, el) => ({ kind: 'type', block: true, el, attach: { to: 'flag' + i, u: 0.565, v: 0.245, wide: 0.5, narrowWide: 0.62 }, size: 0.2, narrowSize: 0.26, opacity: 0.94 });
    // the reveal: pulled back from the tray to the whole table; then the menu, then the bill
    const R0 = 7930, R1 = 8000, C = 0.137;                // C: the view's own slight upward aim, made good
    const S = (v) => keys(J, v);
    const reveal = { id: 'reveal', src: A + 'feast-reveal.webp', depth: 1.2, fit: 'sprite', alpha: true,
      // the picture always covers the whole view: it is never moved further than its own edge allows
      size: S([[R0, 3.4], [R1, 1, 'inOut'], [8020, 1], [8055, 2.6], [8090, 2.6], [8125, 2.7], [8170, 2.75, 'linear']]),
      x: S([[R0, -0.07], [R1, 0, 'inOut'], [8020, 0], [8055, 1.56], [8090, 1.56], [8125, -1.66], [8170, -1.71, 'linear']]),
      y: S([[R0, -0.1 + C], [R1, C, 'inOut'], [8020, C], [8055, 1.25], [8090, 1.25], [8125, 1.05], [8170, 1.07, 'linear']]),
      // on a phone the view is the middle of the wide view: the menu, then the bill, are each brought to its middle
      phone: {
        size: S([[R0, 3.4], [R1, 1, 'inOut'], [8020, 1], [8055, 1.3], [8090, 1.3], [8125, 1.3], [8170, 1.34, 'linear']]),
        x: S([[R0, -0.07], [R1, 0, 'inOut'], [8020, 0], [8055, 0.86], [8090, 0.86], [8125, -0.84], [8170, -0.868, 'linear']]),
        y: S([[R0, -0.1 + C], [R1, C, 'inOut'], [8020, C], [8055, 0.3], [8090, 0.3], [8125, 0.3], [8170, 0.34, 'linear']]),
      },
      opacity: S([[R0, 0], [R0 + 10, 1]]),
      // the jelly sea on the tray ripples (and rocks the boats on it); the rose nods in its vase
      warp: [{ wave: true, box: [0.27, 0.32, 0.75, 0.66], amp: 0.0028, freq: 12, speed: 1.3, feather: 0.06 },
        { swing: [0.875, 0.29], box: [0.81, 0.11, 0.935, 0.295], angle: 0.025, speed: 0.7, feather: 0.02 }] };
    // the candles flicker, the sun outside the window glows; each light comes in with the table
    const lit = (u, v, size, color, flicker, o) => ({ kind: 'glow', attach: { to: 'reveal', u, v }, size, color, flicker, opacity: S([[R0, 0], [R0 + 10, o]]) });
    const lights = [lit(0.12, 0.072, 0.045, 0xffc06a, 0.45, 0.85), lit(0.152, 0.048, 0.045, 0xffc06a, 0.5, 0.85), lit(0.205, 0.028, 0.045, 0xffc06a, 0.4, 0.85),
      lit(0.254, 0.048, 0.045, 0xffc06a, 0.55, 0.85), lit(0.19, 0.1, 0.3, 0xffb45a, 0.25, 0.35), lit(0.705, 0.115, 0.16, 0xffd9a0, 0.06, 0.5)];
    return {
      id: 'feast',
      frame: 'design',
      // the no-motion version: the title, the four boats, the whole table, the menu, the bill
      stills: [[-1, 'feast-1'], [J(7430), 'feast-2'], [J(7560), 'feast-3'], [J(7690), 'feast-4'], [J(7815), 'feast-5'], [J(7945), 'feast-6'], [J(8030), 'feast-7'], [J(8110), 'feast-8']],
      textAlpha: 0.95,
      room: { horizon: 0, base: -EYE / (T * 10), depth: 10 },
      ext: { side: 1.66, top: 2.4, bottom: 3 },
      fog: [60, 220],
      ride,
      walk,
      layers: [
        { id: 'world', src: A + 'feast-world.webp', depth: 10, fit: 'sprite', size: 1.3, x: 0, y: 2 * (0.745 - 0.5) * 1.3, scale: S([[7000, 1], [7930, 1.1, 'linear']]) },
        { id: 'sea', kind: 'ground', src: A + 'feast-sea.webp', tile: 8, haze: 0x6fbfae, fog: [20, 220] },
        // the low sun breathes its rays over the sea; gulls cross the sky now and then
        { kind: 'rays', attach: { to: 'world', u: 0.135, v: 0.66 }, size: 1.4, color: 0xffb26a, opacity: 0.45 },
        { kind: 'glow', attach: { to: 'world', u: 0.135, v: 0.66 }, size: 0.42, color: 0xffd9a0, flicker: 0.06, opacity: 0.55 },
        { src: A + 'opening-gulls.webp', depth: 8.8, fit: 'sprite', alpha: true, size: 0.11, y: 0.62, shade: 0.9, drift: { speed: 0.04, phase: 0.3, span: 3.2 },
          float: { y: 0.012, rot: 0.02, speed: 0.7 } },
        { src: A + 'opening-gulls.webp', depth: 13, fit: 'sprite', alpha: true, size: 0.05, shade: 0.75, y: 0.7, drift: { speed: -0.026, phase: 1.7, span: 2.6 },
          float: { y: 0.006, speed: 0.6 } },
        ...layers.reverse(),
        flagText(0, '#feast .s-word .page'), flagText(1, '#feast .s-one .page'), flagText(2, '#feast .s-two .page'),
        flagText(3, '#feast .s-three .page'), flagText(4, '#feast .s-four .page'),
        reveal,
        ...lights,
        { kind: 'type', block: true, el: '#feast .s-menu .receipt', attach: { to: 'reveal', u: 0.19, v: 0.69, wide: 0.075, narrowWide: 0.16,
          // printed on the menu's right page: its corners in the picture (spine top, outer top, outer foot, spine foot)
          page: { quad: [[0.109, 0.5984], [0.1953, 0.5666], [0.2946, 0.8241], [0.1888, 0.8617]], ratio: 1.45, across: 0.76, at: 0.45 } }, size: 0.19, narrowSize: 0.36, opacity: S([[8040, 0], [8058, 0.95], [8095, 0.95], [8110, 0]]) },
        { kind: 'type', block: true, el: '#feast .s-end .bill', attach: { to: 'reveal', u: 0.845, v: 0.665, wide: 0.105,
          // printed on the front face of the tent card, above the pink card that leans on it
          page: { quad: [[0.7936, 0.5897], [0.9059, 0.6302], [0.8864, 0.7731], [0.7718, 0.7141]], ratio: 0.62, across: 0.8, at: 0.36, tall: 0.56 } }, size: 0.14, opacity: S([[8115, 0], [8132, 0.95]]) },
      ],
    };
  })(),
];
