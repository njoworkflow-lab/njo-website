// Scene sheets: which painted layers each scene has, how deep each sits, and how
// the camera and the pieces move as the visitor scrolls through it (0 = start, 1 = end).
// x / y are in shares of the view (-1 left/bottom … 1 right/top); size is a share of view height.
// "portrait" overrides apply on phones held upright.
// kind: 'type' = a word of the page painted inside the scene; 'glow' = a soft flickering light;
// 'lid' = an eyelid that blinks; 'motes' = dust in the light. "attach" fixes a detail to a point of another layer.
const A = 'art/';

// The statue of chapter I is one painting cut along two cracks into three pieces.
// Each piece is placed in shares of the whole statue's height (S), so the three fit exactly when joined.
const S = 1.06, SP = 0.68;                // statue height as a share of the view: wide screens, upright phones
const SX = 0.33, SY = -0.03, PX = -0.07, PY = -0.4;   // where the statue stands: wide screens (x, y), phones (shift, y)
const JOIN = [0.2, 0.4];                  // the pieces come together between these two points of the scroll
const apart = (v) => [[JOIN[0], v], [JOIN[1], 0, 'inOut']];
const drift = (phase) => ({ x: 0.006, y: 0.009, rot: 0.012, speed: 0.55, phase, fade: [[JOIN[0], 1], [JOIN[1], 0]] });
// When each of the three short texts is on screen (o shifts everything a little later on phones, where the text sits higher)
const T = (o) => ({ b0: 0.47 + o, b1: 0.49 + o, b2: 0.575 + o, h0: 0.6 + o, h1: 0.62 + o, h2: 0.69 + o, a0: 0.715 + o, a1: 0.735 + o, a2: 0.81 + o, e0: 0.835 + o, e1: 0.875 + o });
const DIM = 0.4, LIT = 1.1;
const light = {   // the piece a text speaks about is lit, the other two step back
  body: (t) => [[t.b0, 1], [t.b1, LIT], [t.b2, LIT], [t.h0, DIM], [t.a2, DIM], [t.e1, 1]],
  head: (t) => [[t.b0, 1], [t.b1, DIM], [t.b2, DIM], [t.h1, LIT], [t.h2, LIT], [t.a0, DIM], [t.a2, DIM], [t.e1, 1]],
  arm: (t) => [[t.b0, 1], [t.b1, DIM], [t.h2, DIM], [t.a1, LIT], [t.a2, LIT], [t.e1, 1]],
};
const placed = (o, h) => ({ unit: S, x: SX, y: SY, ox: o[0], oy: o[1], size: S * h });
const placedP = (o, h) => ({ unit: SP, x: 0, y: PY, ox: o[0] + PX, size: SP * h });
const piece = (name, o, h, away, phase) => ({
  src: A + `approach-${name}.webp`, depth: 6, fit: 'sprite', alpha: true, ...placed(o, h),
  dx: apart(away[0]), dy: apart(away[1]), rot: apart(away[2]), float: drift(phase), shade: light[name](T(0)),
  poke: { rot: 0.012, y: 0.004, reach: 0.7 },
  portrait: { ...placedP(o, h), shade: light[name](T(0.037)) },
});
// the camera goes to each piece in turn: [x, y, z] for the body, the head, the arm
const visit = (t, start, v, end) => {
  const k = (i) => [[0, start[i]], [JOIN[1], 0, 'out'], [t.b0 - 0.02, 0], [t.b1, v[0][i]], [t.b2, v[0][i]], [t.h1, v[1][i]], [t.h2, v[1][i]], [t.a1, v[2][i]], [t.a2, v[2][i]], [t.e1, end[i]], [1, end[i]]];
  return { fov: 40, x: k(0), y: k(1), z: k(2) };
};

export const SCENES = [
  {
    // The fish captain rows past a giant marble head that listens to the sea.
    id: 'opening',
    still: A + 'opening-still.webp', stillPortrait: A + 'opening-still-p.webp',
    camera: { z: [[0, 0], [1, -1.3, 'inOut']], x: [[0, 0], [1, 0.5, 'inOut']], y: [[0, 0], [1, 0.03]], fov: 40 },
    cameraPortrait: { z: [[0, 0], [1, -0.8, 'inOut']], x: [[0, 0], [1, 0.12]], y: [[0, 0], [1, 0.02]], fov: 40 },
    layers: [
      { src: A + 'opening-sky.webp', depth: 12, fit: 'cover', over: 1.2 },
      { src: A + 'opening-far.webp', depth: 9.5, fit: 'cover', over: 1.22, alpha: true, x: [[0, 0.05], [1, -0.05]], y: 0.44, opacity: 0.85,
        float: { x: 0.012, y: 0.003, speed: 0.12 } },
      {
        src: A + 'opening-prop.webp', depth: 8.6, fit: 'sprite', alpha: true, size: 0.26,
        x: [[0, -0.06], [1, -0.16]], y: [[0, 0.7], [1, 0.84]], rot: [[0, 0.04], [1, -0.05]],
        float: { x: 0.006, y: 0.008, rot: 0.05, speed: 0.4, phase: 1.3 }, poke: { rot: 0.3, y: 0.03, reach: 1 },
        portrait: { size: 0.15, x: [[0, 0.56], [1, 0.4]], y: [[0, 0.74], [1, 0.8]] },
      },
      {
        src: A + 'opening-head.webp', depth: 8, fit: 'sprite', alpha: true, size: 0.8,
        x: [[0, -0.64], [1, -0.56]], y: [[0, -0.2], [1, -0.24]], rot: [[0, -0.02], [1, 0.01]],
        float: { y: 0.004, rot: 0.004, speed: 0.5, phase: 0.4 }, poke: { rot: 0.02, y: 0.004, reach: 0.7 },
        portrait: { size: 0.4, x: [[0, -0.8], [1, -0.68]], y: [[0, 0.02], [1, -0.02]] },
      },
      {
        src: A + 'opening-hero.webp', depth: 6, fit: 'sprite', alpha: true, size: 0.8,
        x: [[0, 0.42], [1, 0.36]], y: [[0, -0.07], [1, -0.11]], rot: [[0, -0.018], [1, 0.022]],
        bob: 0.007, bobSpeed: 0.8, poke: { rot: 0.07, y: 0.012, reach: 0.75 },
        portrait: { size: 0.5, x: 0.2, y: [[0, -0.24], [1, -0.2]] },
      },
      { kind: 'lid', attach: { to: 4, u: 0.2405, v: 0.122 }, size: 0.046, color: 0x93693a, blink: { every: 4.6, dur: 0.17 }, double: true },
      { kind: 'glow', attach: { to: 4, u: 0.868, v: 0.414 }, size: 0.42, color: 0xffb25a, flicker: 0.4, opacity: 0.8 },
      { src: A + 'opening-near.webp', depth: 4.4, fit: 'cover', over: 1.34, alpha: true, wave: [0.0035, 0.006, 17, 1.05],
        x: [[0, -0.04], [1, 0.04]], y: [[0, -0.12], [1, -0.16]], bob: 0.004, bobSpeed: 0.9, bobPhase: 0.6,
        portrait: { y: [[0, -0.1], [1, -0.14]] } },
      { kind: 'motes', depth: 3.6, count: 70, color: 0xffd9a0, opacity: 0.75, dot: 0.8 },
    ],
  },
  {
    // One colossal figure in three broken pieces: business, technology, creative. The scroll joins them.
    id: 'approach',
    still: A + 'approach-still.webp', stillPortrait: A + 'approach-still-p.webp',
    camera: visit(T(0), [0, 0, 0.7], [[-0.3, -0.35, -1.0], [-0.1, 0.5, -1.3], [-0.9, 0.35, -1.1]], [0, 0, 0.25]),
    cameraPortrait: visit(T(0.037), [0, 0, 0.3], [[0.05, -0.3, -0.5], [0.1, 0.05, -0.9], [-1.0, 0.1, -0.7]], [0, 0, 0.2]),
    layers: [
      { src: A + 'approach-sky.webp', depth: 12, fit: 'cover', over: 1.2 },
      // far away, the captain of the opening is still rowing
      { src: A + 'opening-hero.webp', depth: 11, fit: 'sprite', alpha: true, size: 0.07, shade: 0.5,
        x: [[0, -0.84], [1, -0.6]], y: -0.66, float: { y: 0.004, rot: 0.03, speed: 0.8 },
        portrait: { size: 0.04, x: [[0, -0.85], [1, -0.45]], y: 0.2 } },
      { kind: 'type', el: '#approach .word', depth: 7.6, anchor: 'left', x: -0.86, y: [[0, 0.46], [0.4, 0.52], [0.52, 0.64]],
        opacity: [[0.45, 1], [0.5, 0]], portrait: { x: -0.9, y: [[0, 0.6], [0.3, 0.62], [0.4, 0.72]], opacity: [[0.31, 1], [0.37, 0]] } },
      piece('body', [0.003, -0.1863], 0.6274, [0.03, -0.1, 0.03], 0.2),
      piece('arm', [-0.3766, 0.0746], 0.6032, [-0.17, 0.07, -0.15], 2.1),
      piece('head', [0.1403, 0.2329], 0.5262, [0.09, 0.055, 0.1], 4.0),
      // the seams light up in the brand's pink at the moment the pieces meet, and stay as fine veins
      { src: A + 'approach-seam.webp', add: true, aspect: 1155 / 510, depth: 6, fit: 'sprite', ...placed([-0.0851, -0.0629], 0.4113),
        opacity: [[0.33, 0], [0.4, 0.85], [0.5, 0.28], [1, 0.28]], portrait: placedP([-0.0851, -0.0629], 0.4113) },
      { kind: 'motes', depth: 4, count: 110, color: 0xffd9a0, opacity: 0.8, dot: 0.9 },
    ],
  },
];
