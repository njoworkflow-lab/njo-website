// Scene sheets: which painted layers each scene has, how deep each sits, and how
// the camera and the props move as the visitor scrolls through it (0 = start, 1 = end).
// x / y are in shares of the view (-1 left/bottom … 1 right/top); size is a share of view height.
// "portrait" overrides apply on phones held upright.
// The pictures in art/ today are stand-ins made from brand-kit cut-outs, for testing the engine.
// They are replaced by the painted layers before anyone reviews the scene.
const A = 'art/';

export const SCENES = [
  {
    id: 'opening',
    still: A + 'opening-still.webp',
    camera: { z: [[0, 0], [1, -1.1, 'inOut']], y: [[0, 0], [1, 0.1]], fov: 40 },
    cameraPortrait: { z: [[0, 0], [1, -0.8, 'inOut']], y: [[0, 0], [1, 0.06]], fov: 40 },
    layers: [
      { src: A + 'opening-sky.webp', depth: 12, fit: 'cover', over: 1.22 },
      { src: A + 'opening-far.webp', depth: 9, fit: 'cover', over: 1.16, alpha: true, y: [[0, 0], [1, -0.03]] },
      {
        src: A + 'opening-hero.webp', depth: 6, fit: 'sprite', alpha: true, size: 0.74,
        x: [[0, 0.02], [1, -0.04]], y: [[0, -0.12], [1, -0.08]], rot: [[0, -0.012], [1, 0.02]],
        bob: 0.006, bobSpeed: 0.7,
        portrait: { size: 0.52, y: [[0, -0.2], [1, -0.16]] },
      },
      {
        src: A + 'opening-prop.webp', depth: 4.2, fit: 'sprite', alpha: true, size: 0.3,
        x: [[0, 0.56], [1, 0.4]], y: [[0, 0.42], [1, 0.3]], rot: [[0, 0.05], [1, -0.08]],
        bob: 0.01, bobSpeed: 0.5, bobPhase: 1.3,
        portrait: { size: 0.2, x: [[0, 0.5], [1, 0.3]], y: [[0, 0.5], [1, 0.42]] },
      },
      { src: A + 'opening-near.webp', depth: 3.2, fit: 'cover', over: 1.3, alpha: true, y: [[0, -0.02], [1, -0.16]] },
    ],
  },
  {
    id: 'approach',
    still: A + 'approach-still.webp',
    camera: { z: [[0, 0.5], [1, -0.7, 'out']], x: [[0, -0.12], [1, 0.1]], fov: 40 },
    cameraPortrait: { z: [[0, 0.4], [1, -0.5, 'out']], x: [[0, -0.05], [1, 0.05]], fov: 40 },
    layers: [
      { src: A + 'approach-sky.webp', depth: 12, fit: 'cover', over: 1.22 },
      { src: A + 'approach-far.webp', depth: 9, fit: 'cover', over: 1.16, alpha: true },
      {
        src: A + 'approach-left.webp', depth: 6.4, fit: 'sprite', alpha: true, size: 0.8,
        x: [[0, -0.5], [1, -0.42]], y: -0.12, bob: 0.003,
        portrait: { size: 0.44, x: [[0, -0.42], [1, -0.36]], y: -0.3 },
      },
      {
        src: A + 'approach-right.webp', depth: 5.6, fit: 'sprite', alpha: true, size: 0.78,
        x: [[0, 0.52], [1, 0.42]], y: -0.14, bob: 0.003, bobPhase: 2.1,
        portrait: { size: 0.44, x: [[0, 0.44], [1, 0.36]], y: -0.32 },
      },
      {
        src: A + 'approach-prop.webp', depth: 4.4, fit: 'sprite', alpha: true, size: 0.26,
        x: [[0, 0.04], [1, -0.02]], y: [[0, 0.52], [1, 0.3]], rot: [[0, -0.2], [1, 0.12]],
        bob: 0.012, bobSpeed: 0.55,
        portrait: { size: 0.17, y: [[0, 0.6], [1, 0.46]] },
      },
    ],
  },
];
