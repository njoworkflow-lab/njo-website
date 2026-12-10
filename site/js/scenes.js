// Scene sheets: which painted layers each scene has, how deep each sits, and how
// the camera and the pieces move as the visitor scrolls through it (0 = start, 1 = end).
// x / y are in shares of the view (-1 left/bottom … 1 right/top); size is a share of view height.
// "portrait" overrides apply on phones held upright.
// kind: 'type' = a word of the page painted inside the scene (it takes its place and size from the page);
// 'glow' = a soft flickering light; 'rays' = beams of a low sun; 'lid' = an eyelid that blinks; 'motes' = dust.
// "attach" fixes a detail to a point of another layer. drift = crosses the view on its own; leap = jumps now and then.
const A = 'art/';
const INK = '#14110f', PINK = '#EF3067', PAPER = '#F7F7EE';

// The page in screen heights (the same numbers as in css/site.css):
// opening 0–460, melt 460–630, chapter I 630–1470.
const O = (y) => y / 580;                 // the opening runs to the end of the melt
const C = (y) => (y - 410) / 1045;        // chapter I runs from the start of the melt
const keys = (f, list) => list.map(([y, v, e]) => (e ? [f(y), v, e] : [f(y), v]));

// ---- chapter I: where the camera stands ([x, y, z]) ----
const SKY = [0, 1.82, -5.0];       // under the arch, looking up at the sky: the chapter's title card
const LEFT = [-3.16, 0.44, -3.4];  // the business statue, the dark wall beside it for the text
const MID = [-0.78, 0.55, -5.1];    // the creative statue against the sky
const RIGHT = [3.14, 0.44, -3.4];  // the technology statue
const WIDE = [0, 0.02, 0.5];       // all three, the whole hall
const path = (i) => keys(C, [
  [410, SKY[i] + (i === 2 ? 0.5 : 0)], [625, SKY[i], 'out'], [800, SKY[i] + (i === 2 ? -0.06 : 0), 'linear'],
  [885, LEFT[i]], [962, LEFT[i] + (i === 2 ? -0.18 : 0), 'linear'],
  [1012, MID[i]], [1092, MID[i] + (i === 2 ? -0.16 : 0), 'linear'],
  [1142, RIGHT[i]], [1222, RIGHT[i] + (i === 2 ? -0.18 : 0), 'linear'],
  [1292, WIDE[i]], [1455, WIDE[i] + (i === 2 ? -0.5 : 0), 'linear'],
]);
// upright phones: the three figures stand closer together and smaller, and the camera goes nearer to each
const SKY_P = [0, 0.51, -4.2], LEFT_P = [-0.92, 0.23, -3.8], MID_P = [0, -0.08, -5.6], RIGHT_P = [0.92, 0.21, -3.8], WIDE_P = [0, -0.25, 0.3];
const pathP = (i) => keys(C, [
  [410, SKY_P[i] + (i === 2 ? 0.4 : 0)], [625, SKY_P[i], 'out'], [800, SKY_P[i] + (i === 2 ? -0.05 : 0), 'linear'],
  [885, LEFT_P[i]], [962, LEFT_P[i] + (i === 2 ? -0.12 : 0), 'linear'],
  [1012, MID_P[i]], [1092, MID_P[i] + (i === 2 ? -0.1 : 0), 'linear'],
  [1142, RIGHT_P[i]], [1222, RIGHT_P[i] + (i === 2 ? -0.12 : 0), 'linear'],
  [1292, WIDE_P[i]], [1455, WIDE_P[i] + (i === 2 ? -0.3 : 0), 'linear'],
]);
// the figure a text speaks about is lit; the other two step back
const LIT = 1.06, DIM = 0.62;
const lit = (n) => keys(C, [
  [840, 1], [885, n === 0 ? LIT : DIM], [962, n === 0 ? LIT : DIM],
  [1012, n === 1 ? LIT : DIM], [1092, n === 1 ? LIT : DIM],
  [1142, n === 2 ? LIT : DIM], [1222, n === 2 ? LIT : DIM], [1292, 1],
]);
const statue = (name, n, depth, size, x, y, portrait) => ({
  src: A + `approach-${name}.webp`, depth, fit: 'sprite', alpha: true, size, x, y, shade: lit(n),
  float: { rot: 0.0016, y: 0.0012, speed: 0.33, phase: n * 2.1 }, poke: { rot: 0.012, y: 0.003, reach: 0.8 }, portrait,
});

export const SCENES = [
  {
    // A sunset sea. The fish captain rows under a pink balloon; the title stands in the sky behind him.
    id: 'opening',
    // still pictures for visitors without motion: one for each moment of the scene, from which point of the scroll
    stills: [[0, 'opening-1'], [O(180), 'opening-2']],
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
      { kind: 'type', el: '.title .t1', depth: 9, color: INK, blend: 'multiply', opacity: keys(O, [[118, 0.92], [158, 0]]), y: keys(O, [[0, 0], [160, 0.1]]) },
      { kind: 'type', el: '.title .t2', depth: 9, color: PINK, opacity: keys(O, [[118, 1], [158, 0]]), y: keys(O, [[0, 0], [160, 0.1]]) },
      { src: A + 'opening-gulls.webp', depth: 8.8, fit: 'sprite', alpha: true, size: 0.15, y: 0.46, drift: { speed: 0.045, phase: 0.05, span: 3.2 },
        float: { y: 0.012, rot: 0.02, speed: 0.7 }, portrait: { size: 0.08, y: 0.3 } },
      {
        src: A + 'opening-prop.webp', depth: 7.6, fit: 'sprite', alpha: true, size: 0.36,
        x: keys(O, [[0, 0.8], [205, 0.98]]), y: keys(O, [[0, 0.3], [205, 0.62]]), rot: keys(O, [[0, 0.04], [205, -0.05]]),
        float: { x: 0.005, y: 0.008, rot: 0.04, speed: 0.4, phase: 1.3 }, poke: { rot: 0.3, y: 0.03, reach: 1 },
        portrait: { size: 0.17, x: keys(O, [[0, 0.56], [205, 0.75]]), y: keys(O, [[0, 0.2], [205, 0.5]]) },
      },
      {
        src: A + 'opening-hero.webp', depth: 6, fit: 'sprite', alpha: true, size: 0.64,
        x: 0, y: -0.4, rot: keys(O, [[0, -0.018], [580, 0.022]]),
        bob: 0.006, bobSpeed: 0.8, poke: { rot: 0.07, y: 0.012, reach: 0.75 },
        portrait: { size: 0.4, x: 0, y: -0.3 },
      },
      { kind: 'lid', attach: { to: 7, u: 0.2405, v: 0.122 }, size: 0.046, color: 0x93693a, blink: { every: 4.6, dur: 0.17 }, double: true },
      { kind: 'glow', attach: { to: 7, u: 0.868, v: 0.414 }, size: 0.42, color: 0xffb25a, flicker: 0.4, opacity: 0.8 },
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
    // A hall at sunset. Three statues: business, creative, technology. The camera visits each, then sees them as one.
    id: 'approach',
    stills: [[-1, 'approach-1'], [C(850), 'approach-2'], [C(985), 'approach-3'], [C(1115), 'approach-4'], [C(1250), 'approach-5']],
    camera: { fov: 40, x: path(0), y: path(1), z: path(2) },
    cameraPortrait: { fov: 40, x: pathP(0), y: pathP(1), z: pathP(2) },
    layers: [
      { src: A + 'approach-sky.webp', depth: 14, fit: 'cover', over: 1.3 },
      { kind: 'rays', depth: 13.6, size: 1.7, x: -0.321, y: -0.218, color: 0xffb26a, opacity: 0.5 },
      { kind: 'glow', depth: 13.6, size: 0.5, x: -0.321, y: -0.218, color: 0xffd9a0, flicker: 0.06, opacity: 0.5 },
      // the balloon of the opening has followed you here
      { src: A + 'opening-prop.webp', depth: 13.2, fit: 'sprite', alpha: true, size: 0.05, shade: 0.8, x: keys(C, [[410, 0.34], [1455, 0.2]]), y: 0.1,
        float: { y: 0.004, rot: 0.03, speed: 0.4 }, portrait: { opacity: 0 } },
      { src: A + 'opening-gulls.webp', depth: 13, fit: 'sprite', alpha: true, size: 0.06, shade: 0.75, y: 0.42, drift: { speed: 0.03, phase: 0.4, span: 2.4 },
        float: { y: 0.006, speed: 0.6 } },
      // the chapter word stands in the sky under the arch; the hall and the figures are in front of it
      { kind: 'type', el: '#approach .word', depth: 12.5, color: PAPER, ref: SKY, opacity: keys(C, [[810, 1], [860, 0]]), portrait: { ref: SKY_P } },
      { kind: 'type', el: '#approach .f1', depth: 12.5, color: PAPER, ref: WIDE, opacity: keys(C, [[1255, 0], [1295, 1]]), portrait: { ref: WIDE_P } },
      { kind: 'type', el: '#approach .f2', depth: 12.5, color: PINK, ref: WIDE, opacity: keys(C, [[1270, 0], [1310, 1]]), portrait: { ref: WIDE_P } },
      { src: A + 'approach-hall.webp', depth: 10, fit: 'cover', over: 1.16, alpha: true },
      statue('mid', 1, 9.2, 0.541, 0.006, -0.08, { size: 0.357, x: 0, y: -0.264 }),
      // the wet tip of the brush catches the light
      { kind: 'glow', attach: { to: 9, u: 0.217, v: 0.034 }, size: 0.085, color: 0xff5c8f, flicker: 0.5, opacity: 0.55 },
      statue('left', 0, 7.6, 0.767, -0.625, -0.011, { size: 0.506, x: -0.72, y: -0.272, opacity: keys(C, [[800, 0], [850, 1], [962, 1], [1000, 0], [1240, 0], [1290, 1]]) }),
      statue('right', 2, 7.6, 0.767, 0.6025, -0.018, { size: 0.506, x: 0.72, y: -0.279, opacity: keys(C, [[1100, 0], [1140, 1]]) }),
      // the laptop lights her hands
      { kind: 'glow', attach: { to: 12, u: 0.77, v: 0.25 }, size: 0.3, color: 0xff3f7a, flicker: 0.12, opacity: 0.3 },
      { src: A + 'approach-curtains.webp', depth: 6.4, fit: 'cover', over: 1.3, alpha: true, y: 0.62, wave: [0.0012, 0.0006, 9, 0.5],
        opacity: keys(C, [[1215, 0], [1262, 1]]), portrait: { opacity: 0 } },
      { kind: 'motes', depth: 5, count: 120, color: 0xffd9a0, opacity: 0.8, dot: 0.9 },
    ],
  },
];
