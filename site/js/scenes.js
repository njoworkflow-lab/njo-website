// Scene sheets: which painted layers each scene has, how deep each sits, and how
// the camera and the props move as the visitor scrolls through it (0 = start, 1 = end).
// x / y are in shares of the view (-1 left/bottom … 1 right/top); size is a share of view height.
// "portrait" overrides apply on phones held upright.
const A = 'art/';

export const SCENES = [
  {
    // The fish captain rows across a painted sea.
    id: 'opening',
    still: A + 'opening-still.webp',
    camera: { z: [[0, 0], [1, -1.0, 'inOut']], y: [[0, 0], [1, 0.03]], fov: 40 },
    cameraPortrait: { z: [[0, 0], [1, -0.7, 'inOut']], y: [[0, 0], [1, 0.02]], fov: 40 },
    layers: [
      { src: A + 'opening-sky.webp', depth: 12, fit: 'cover', over: 1.2 },
      { src: A + 'opening-far.webp', depth: 9.5, fit: 'cover', over: 1.22, alpha: true, x: [[0, 0.05], [1, -0.05]], y: 0.44, opacity: 0.85 },
      {
        src: A + 'opening-prop.webp', depth: 7.6, fit: 'sprite', alpha: true, size: 0.36,
        x: [[0, 0.62], [1, 0.52]], y: [[0, 0.36], [1, 0.5]], rot: [[0, 0.04], [1, -0.05]],
        bob: 0.008, bobSpeed: 0.45, bobPhase: 1.3,
        portrait: { size: 0.2, x: [[0, 0.52], [1, 0.4]], y: [[0, 0.52], [1, 0.62]] },
      },
      {
        src: A + 'opening-hero.webp', depth: 6, fit: 'sprite', alpha: true, size: 0.62,
        x: [[0, -0.04], [1, 0.02]], y: [[0, 0.04], [1, 0.0]], rot: [[0, -0.018], [1, 0.022]],
        bob: 0.007, bobSpeed: 0.8,
        portrait: { size: 0.47, x: 0, y: [[0, -0.1], [1, -0.06]] },
      },
      { src: A + 'opening-near.webp', depth: 4.4, fit: 'cover', over: 1.34, alpha: true, x: [[0, -0.04], [1, 0.04]], y: [[0, -0.12], [1, -0.16]], bob: 0.004, bobSpeed: 0.9, bobPhase: 0.6,
        portrait: { y: [[0, 0.06], [1, 0.02]] } },
    ],
  },
  {
    // Three figures meet: business, technology, creative.
    id: 'approach',
    still: A + 'approach-still.webp',
    camera: { z: [[0, 0.6], [1, -0.9, 'out']], x: [[0, -0.1], [1, 0.08]], fov: 40 },
    cameraPortrait: { z: [[0, 0.4], [1, -0.5, 'out']], x: [[0, -0.04], [1, 0.04]], fov: 40 },
    layers: [
      { src: A + 'approach-sky.webp', depth: 12, fit: 'cover', over: 1.2 },
      {
        src: A + 'approach-mid.webp', depth: 8.4, fit: 'sprite', alpha: true, size: 0.6,
        x: 0.04, y: -0.2,
        portrait: { size: 0.36, x: 0, y: -0.3 },
      },
      {
        src: A + 'approach-left.webp', depth: 6.4, fit: 'sprite', alpha: true, size: 0.84,
        x: [[0, -0.6], [1, -0.5]], y: -0.14,
        portrait: { size: 0.46, x: [[0, -0.5], [1, -0.44]], y: -0.38 },
      },
      {
        src: A + 'approach-right.webp', depth: 5.8, fit: 'sprite', alpha: true, size: 0.84,
        x: [[0, 0.62], [1, 0.5]], y: -0.14,
        portrait: { size: 0.46, x: [[0, 0.52], [1, 0.44]], y: -0.38 },
      },
      {
        src: A + 'approach-prop.webp', depth: 4.6, fit: 'sprite', alpha: true, size: 0.25,
        x: [[0, 0.1], [1, -0.02]], y: [[0, 0.74], [1, 0.62]], rot: [[0, -0.25], [1, 0.15]],
        bob: 0.012, bobSpeed: 0.55,
        portrait: { size: 0.2, x: [[0, 0.1], [1, -0.05]], y: [[0, 0.5], [1, 0.4]] },
      },
    ],
  },
];
