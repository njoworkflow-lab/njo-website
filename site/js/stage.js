// The stage: one fixed canvas behind the page. Each scene is a painting in
// layers at different depths. A full-screen pass melts one scene into the next:
// paint -> engraved lines (from a centre point outward) -> the next paint.
// Written for this site from the description in control-room/plans/reference-study.md.
import * as THREE from '../vendor/three.module.min.js';

THREE.ColorManagement.enabled = false; // paintings pass through unchanged (sRGB in, sRGB out)

const EASE = {
  linear: (u) => u,
  in: (u) => u * u,
  out: (u) => 1 - (1 - u) * (1 - u),
  inOut: (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2),
};

/** Value of a keyframed track at t. keys: [[t, value, ease?], ...] sorted by t. */
export function track(keys, t) {
  if (typeof keys === 'number') return keys;
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const [t0, v0] = keys[i - 1];
      const [t1, v1, e] = keys[i];
      const u = (EASE[e] || EASE.inOut)((t - t0) / (t1 - t0));
      return v0 + (v1 - v0) * u;
    }
  }
  return keys[keys.length - 1][1];
}

const VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tA;
uniform sampler2D tB;
uniform float uMelt;     // 0 = scene A as painted, 1 = scene B as painted
uniform float uTime;
uniform float uAspect;
uniform float uGrain;
uniform vec2 uCenter;    // where the melt starts, in screen UV
uniform vec2 uTexel;
uniform vec3 uInk;       // ground of the engraving
uniform vec3 uLine;      // colour of the engraved lines
uniform float uVig;      // strength of the darkened corners

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p *= 2.03; a *= 0.5; } return s; }
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

float edges(sampler2D t, vec2 uv) {
  vec2 e = uTexel * 1.4;
  float tl = luma(texture2D(t, uv + vec2(-e.x,  e.y)).rgb);
  float tc = luma(texture2D(t, uv + vec2( 0.0,  e.y)).rgb);
  float tr = luma(texture2D(t, uv + vec2( e.x,  e.y)).rgb);
  float ml = luma(texture2D(t, uv + vec2(-e.x,  0.0)).rgb);
  float mr = luma(texture2D(t, uv + vec2( e.x,  0.0)).rgb);
  float bl = luma(texture2D(t, uv + vec2(-e.x, -e.y)).rgb);
  float bc = luma(texture2D(t, uv + vec2( 0.0, -e.y)).rgb);
  float br = luma(texture2D(t, uv + vec2( e.x, -e.y)).rgb);
  float gx = -tl - 2.0 * ml - bl + tr + 2.0 * mr + br;
  float gy = -tl - 2.0 * tc - tr + bl + 2.0 * bc + br;
  return sqrt(gx * gx + gy * gy);
}

vec3 engraving(sampler2D t, vec2 uv) {
  float line = smoothstep(0.05, 0.30, edges(t, uv));
  float tone = luma(texture2D(t, uv).rgb);
  // fine hatching in the lighter areas, so forms read as engraved, not only outlined
  float hatch = smoothstep(0.55, 0.9, sin((uv.x * uAspect + uv.y) * 420.0) * 0.5 + 0.5) * smoothstep(0.35, 0.8, tone) * 0.16;
  return uInk + uLine * (line * (0.7 + 0.3 * tone) + hatch + tone * 0.05);
}

float sparkle(vec2 uv, float t, float cells) {
  vec2 g = uv * vec2(uAspect, 1.0) * cells;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float h = hash(id);
  float on = step(0.93, h);
  float tw = 0.5 + 0.5 * sin(t * 5.0 + h * 60.0);
  vec2 o = (vec2(hash(id + 1.7), hash(id + 9.2)) - 0.5) * 0.6;
  float d = length(f + o);
  float core = smoothstep(0.10, 0.0, d);
  float rays = smoothstep(0.35, 0.0, abs(f.x + o.x)) * smoothstep(0.02, 0.0, abs(f.y + o.y))
             + smoothstep(0.35, 0.0, abs(f.y + o.y)) * smoothstep(0.02, 0.0, abs(f.x + o.x));
  return on * tw * (core + rays * 0.35);
}

void main() {
  vec2 uv = vUv;
  float m = uMelt;
  vec3 a = texture2D(tA, uv).rgb;
  vec2 q = (uv - 0.5) * vec2(1.05, 1.0);
  float vig = mix(1.0, smoothstep(1.02, 0.28, length(q)), uVig);
  if (m <= 0.0005) { gl_FragColor = vec4(a * vig + (hash(uv * 1387.0 + uTime) - 0.5) * uGrain, 1.0); return; }

  vec2 p = (uv - uCenter) * vec2(uAspect, 1.0);
  float d = length(p);
  float n = fbm(uv * vec2(uAspect, 1.0) * 5.0 + uTime * 0.04);
  float maxR = length(vec2(uAspect, 1.0)) * 1.08;

  // front 1: the painting turns into engraved lines, from the centre outward
  float r1 = smoothstep(0.12, 0.62, m) * maxR;
  float in1 = smoothstep(r1, r1 - 0.20, d + (n - 0.5) * 0.24) * step(0.001, r1);
  // the lines of A become the lines of B
  float x = smoothstep(0.40, 0.70, m);
  // front 2: the next painting grows out of the lines
  float r2 = smoothstep(0.58, 1.0, m) * maxR;
  float in2 = smoothstep(r2, r2 - 0.24, d + (n - 0.5) * 0.24) * step(0.001, r2);

  vec3 b = texture2D(tB, uv).rgb;
  vec3 eng = mix(engraving(tA, uv), engraving(tB, uv), x);

  float front = (1.0 - abs(in1 * 2.0 - 1.0)) + (1.0 - abs(in2 * 2.0 - 1.0));
  float sp = sparkle(uv, uTime, 70.0) + sparkle(uv * 1.7 + 3.1, uTime * 1.3, 46.0) * 0.7;
  eng += uLine * sp * (0.55 + front * 1.6);

  vec3 col = mix(a, eng, in1);
  col = mix(col, b, in2);
  col += uLine * front * 0.16 * in1 * (1.0 - in2);

  // the burst of light that starts the melt
  float burst = exp(-pow((m - 0.13) / 0.085, 2.0));
  float glow = exp(-d * d / (0.002 + 0.05 * burst)) * burst * 1.7 + exp(-d * 7.0) * burst * 0.45;
  col += vec3(1.0, 0.97, 0.90) * glow;

  col = col * mix(vig, 1.0, glow) + (hash(uv * 1387.0 + uTime) - 0.5) * uGrain;
  gl_FragColor = vec4(col, 1.0);
}`;

// ---- what a layer is drawn with ----
const L_VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

// a painted picture: can ripple like water, darken or brighten as a whole
const L_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D map;
uniform float uOpacity;
uniform float uShade;
uniform float uTime;
uniform vec4 uWave;   // sideways amount, up-down amount, how many ripples, speed
uniform float uPremul; // 1 = the picture multiplies what is behind it
uniform float uCut;    // below this height of the picture nothing is drawn: there the floor takes over
uniform float uFade;   // a reflection: fades out away from the feet
uniform float uKey;    // 1: the picture was shot on black and is laid on by its brightness (steam, smoke)
uniform float uOld;    // 0-1: the picture is thrown by an old projector (a film on a painted screen)
uniform vec4 uWBox[2]; // a moving part of the picture: its box (left, top, right, bottom, from the top left)
uniform vec4 uWPar[2]; // kind (1 swing around a pivot, 2 wave), pivot u, pivot v, amount
uniform vec4 uWTim[2]; // speed, phase, ripples, soft edge
uniform float uAsp;    // the picture's width over its height
float oldRnd(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
void main() {
  vec2 uv = vUv;
  float oldT = floor(uTime * 18.0); // an old projector shows about eighteen pictures a second
  if (uOld > 0.0) {
    // the picture never sits quite still in the gate, and now and then it jumps
    uv.x += sin(uTime * 7.3) * 0.0012 * uOld;
    uv.y += (sin(uTime * 11.1) * 0.0022 + step(0.965, oldRnd(oldT * 0.71)) * 0.012) * uOld;
  }
  // moving parts: a held thing swings around the hand that holds it; arms undulate
  vec2 q = vec2(uv.x, 1.0 - uv.y);
  for (int i = 0; i < 2; i++) {
    vec4 bx = uWBox[i], pr = uWPar[i], tm = uWTim[i];
    if (pr.x < 0.5) continue;
    float w = smoothstep(bx.x, bx.x + tm.w, q.x) * smoothstep(bx.z, bx.z - tm.w, q.x) * smoothstep(bx.y, bx.y + tm.w, q.y) * smoothstep(bx.w, bx.w - tm.w, q.y);
    if (pr.x < 1.5) {
      float ang = pr.w * sin(uTime * tm.x + tm.y) * w;
      vec2 d = (q - pr.yz) * vec2(uAsp, 1.0);
      float cs = cos(ang), sn = sin(ang);
      q = pr.yz + vec2(cs * d.x - sn * d.y, sn * d.x + cs * d.y) / vec2(uAsp, 1.0);
    } else {
      q.x += pr.w * w * sin(q.y * tm.z + uTime * tm.x + tm.y);
      q.y += pr.w * 0.6 * w * sin(q.x * tm.z * 0.8 + uTime * tm.x * 0.9 + tm.y * 1.7);
    }
  }
  uv = vec2(q.x, 1.0 - q.y);
  if (uWave.x + uWave.y > 0.0) {
    float k = smoothstep(0.0, 0.25, uv.y) ; // the lower edge stays put
    uv.x += (sin(uv.y * uWave.z + uTime * uWave.w) + 0.5 * sin(uv.y * uWave.z * 2.3 - uTime * uWave.w * 1.3)) * uWave.x * k;
    uv.y += sin(uv.x * uWave.z * 0.8 + uTime * uWave.w * 0.8) * uWave.y * k;
  }
  vec4 c = texture2D(map, uv);
  if (uKey > 0.5) {
    // shot on black: its brightness is how much of it there is; its darks keep their own shading; and no edge of the film ever shows
    float k = max(c.r, max(c.g, c.b));
    float e = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x) * smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
    // dense steam is opaque and keeps the shading of its billows; thin wisps thin out to nothing
    c = vec4(mix(min(c.rgb * 1.3, vec3(1.0)), vec3(1.0), 0.06), smoothstep(0.05, 0.45, k) * e);
  }
  if (uOld > 0.0) {
    float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
    vec3 tone = mix(c.rgb, vec3(lum) * vec3(1.07, 0.97, 0.80), 0.68);               // colour faded towards warm grey
    tone = (tone - 0.5) * 1.12 + 0.52;                                               // the harder light of a carbon lamp
    float flick = 0.90 + 0.10 * oldRnd(oldT) + 0.025 * sin(uTime * 53.0);            // the lamp flickers
    vec2 q = vUv - 0.5;
    float vig = smoothstep(0.80, 0.22, length(q * vec2(1.0, 1.2)));                  // bright in the middle, dim in the corners
    float grain = fract(sin(dot(vUv * vec2(1104.0, 600.0) + oldT * 1.7, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    float s1 = oldRnd(oldT * 0.317), s2 = oldRnd(oldT * 0.571 + 2.0);                // scratches: thin lines that jump about
    float scratch = smoothstep(0.0016, 0.0, abs(vUv.x - s1)) * step(0.55, oldRnd(oldT * 0.17)) * 0.32
                  + smoothstep(0.0010, 0.0, abs(vUv.x - s2)) * step(0.75, oldRnd(oldT * 0.23)) * 0.22;
    vec2 dp = vec2(oldRnd(oldT * 0.71 + 5.0), oldRnd(oldT * 0.97 + 9.0));            // a speck of dust in the gate
    float dust = smoothstep(0.014, 0.0, length((vUv - dp) * vec2(1.84, 1.0))) * step(0.45, oldRnd(oldT * 0.43)) * 0.55;
    tone = tone * flick * mix(0.4, 1.0, vig) + grain * 0.14 + scratch - dust;
    c.rgb = mix(c.rgb, clamp(tone, 0.0, 1.0), uOld);
    // the thrown picture has soft edges on the screen
    float edge = smoothstep(0.0, 0.03, vUv.x) * smoothstep(0.0, 0.03, 1.0 - vUv.x) * smoothstep(0.0, 0.045, vUv.y) * smoothstep(0.0, 0.045, 1.0 - vUv.y);
    c.a *= mix(1.0, edge, uOld);
  }
  float a = c.a * uOpacity * smoothstep(uCut - 0.0015, uCut + 0.0015, vUv.y);
  if (uFade > 0.0) a *= 1.0 - smoothstep(0.0, uFade, vUv.y);
  gl_FragColor = uPremul > 0.5 ? vec4(c.rgb * uShade * a, a) : vec4(c.rgb * uShade, a);
}`;

// a floor: the lower part of a painting laid flat, so that what stands on it stays on it when the camera moves.
// Each point of the floor takes the colour it had in the painting as seen from the camera's resting place.
const F_VERT = /* glsl */ `
varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const F_FRAG = /* glsl */ `
precision highp float;
varying vec3 vW;
uniform sampler2D map;
uniform float uShade;
uniform float uOpacity;
uniform vec4 uProj;   // design aspect * tan, tan, half width of the picture, half height of the picture (design units)
void main() {
  float z = -vW.z;
  vec2 d = vec2(vW.x / (uProj.x * z), vW.y / (uProj.y * z));
  vec2 uv = vec2(d.x / (2.0 * uProj.z) + 0.5, d.y / (2.0 * uProj.w) + 0.5);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;
  vec4 c = texture2D(map, uv);
  gl_FragColor = vec4(c.rgb * uShade, c.a * uOpacity);
}`;

// open ground that runs under the camera on a ride: a plain that tiles both ways, a railway laid along the way,
// and the haze of distance
const G_FRAG = /* glsl */ `
precision highp float;
varying vec3 vW;
uniform sampler2D map;
uniform sampler2D rail;
uniform vec4 uTile;    // size of one tile of the plain, width of the railway strip, length of its tile, 1 when there is a railway
uniform float uRide;   // how far the camera has come
uniform vec3 uHaze;
uniform vec2 uFog;
uniform float uShade;
uniform float uOpacity;
void main() {
  float z = -vW.z, s = z + uRide;
  vec3 a = texture2D(map, vec2(vW.x, s) / uTile.x).rgb;
  vec3 b = texture2D(map, vec2(vW.x + 3.7, s * 0.93 + 1.3) / (uTile.x * 3.3)).rgb;
  vec3 c = mix(a, b, 0.5);
  vec4 t = texture2D(rail, vec2(clamp(vW.x / uTile.y + 0.5, 0.0, 1.0), s / uTile.z));
  c = mix(c, t.rgb, t.a * uTile.w);
  c = mix(c * uShade, uHaze, smoothstep(uFog.x, uFog.y, z));
  gl_FragColor = vec4(c, uOpacity);
}`;

// the shadow a standing figure throws on the floor: its own outline, laid down and softened
const S_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D map;
uniform float uOpacity;
uniform float uSoft;
uniform vec3 uColor;
void main() {
  float a = texture2D(map, vUv, 1.0 + uSoft * (0.6 + vUv.y) * 3.0).a;
  a *= uOpacity * (1.0 - smoothstep(0.25, 1.0, vUv.y) * 0.8);
  gl_FragColor = vec4(uColor, a);
}`;

// rays of a low sun: soft beams turning slowly around a point
const RAYS_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uOpacity;
uniform float uTime;
uniform vec3 uColor;
void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  float a = atan(p.y, p.x);
  float beams = (0.5 + 0.5 * sin(a * 9.0 + uTime * 0.07)) * (0.55 + 0.45 * sin(a * 23.0 - uTime * 0.05 + 1.3));
  beams = smoothstep(0.25, 0.95, beams);
  float fall = exp(-r * 2.4) * smoothstep(1.0, 0.45, r);
  float al = (beams * 0.75 + 0.25) * fall * uOpacity * (0.9 + 0.1 * sin(uTime * 0.6));
  gl_FragColor = vec4(uColor * al, al);
}`;

// a soft light with a flicker: a flame, a glowing seam, a screen
const GLOW_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uOpacity;
uniform float uTime;
uniform float uFlicker;
uniform vec3 uColor;
float h(float n) { return fract(sin(n) * 43758.5453); }
void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float d = dot(p, p);
  float t = uTime * 9.0; float i = floor(t); float f = fract(t);
  float fl = 1.0 - uFlicker * mix(h(i), h(i + 1.0), f * f * (3.0 - 2.0 * f));
  float a = (exp(-d * 5.0) + 0.35 * exp(-d * 1.6)) * smoothstep(1.0, 0.6, d) * uOpacity * fl;
  gl_FragColor = vec4(uColor * a, a);
}`;

// an eyelid: a disc that closes from the top
const LID_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uClose;
uniform vec3 uColor;
void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float disc = smoothstep(1.0, 0.9, length(p));
  float edge = 1.0 - uClose * 2.0;            // 1 at the top, -1 when fully shut
  float lid = smoothstep(edge - 0.04, edge + 0.04, p.y) * step(0.001, uClose);
  float crease = smoothstep(0.16, 0.0, abs(p.y - edge)) * 0.45;
  vec3 col = uColor * (0.82 + 0.3 * p.y) * (1.0 - crease);
  gl_FragColor = vec4(col, disc * lid);
}`;

// dust in the light
const MOTE_VERT = /* glsl */ `
attribute vec4 seed;
uniform float uTime;
uniform vec3 uBox;
uniform float uSize;
varying float vTw;
void main() {
  vec3 p = position;
  p.y = mod(p.y + uTime * (0.012 + seed.x * 0.03) * uBox.y + uBox.y * 0.5, uBox.y) - uBox.y * 0.5;
  p.x += sin(uTime * (0.2 + seed.y * 0.5) + seed.z * 6.28) * 0.04 * uBox.x;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (0.4 + seed.w) / -mv.z;
  vTw = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * (0.6 + seed.y * 2.0) + seed.x * 40.0));
}`;
const MOTE_FRAG = /* glsl */ `
precision highp float;
uniform float uOpacity;
uniform vec3 uColor;
varying float vTw;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d); a *= a * uOpacity * vTw;
  gl_FragColor = vec4(uColor * a, a);
}`;

const T0 = Math.tan((20 * Math.PI) / 180); // half the height of the view at distance 1, with the camera's resting lens (40°)
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, n) => a + (b - a) * n;

// ---- pictures: decoded away from the main thread where the browser can, and shared between layers ----
let flipTest = null;
/** Can this browser hand over a picture already turned the right way up for the graphics card? */
function canFlip() {
  if (flipTest) return flipTest;
  flipTest = (async () => {
    try {
      const c = document.createElement('canvas'); c.width = 1; c.height = 2;
      const g = c.getContext('2d'); g.fillStyle = '#f00'; g.fillRect(0, 0, 1, 1); g.fillStyle = '#00f'; g.fillRect(0, 1, 1, 1);
      const bm = await createImageBitmap(c, { imageOrientation: 'flipY' });
      g.clearRect(0, 0, 1, 2); g.drawImage(bm, 0, 0);
      return g.getImageData(0, 0, 1, 1).data[2] > 200;
    } catch (e) { return false; }
  })();
  return flipTest;
}
const texCache = new Map();
function loadTexture(src, max) {
  if (texCache.has(src)) return texCache.get(src);
  const finish = (t) => { t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; };
  const viaImage = () => new Promise((res, rej) => new THREE.TextureLoader().load(src, (t) => res(finish(t)), undefined, rej));
  const p = (async () => {
    if (typeof createImageBitmap !== 'function' || !(await canFlip())) return viaImage();
    try {
      const r = await fetch(src); if (!r.ok) throw new Error(src);
      const blob = await r.blob();
      const opts = { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' };
      let bm = await createImageBitmap(blob, opts);
      const big = Math.max(bm.width, bm.height);
      if (max && big > max) {
        const k = max / big;
        const small = await createImageBitmap(blob, { ...opts, resizeWidth: Math.round(bm.width * k), resizeHeight: Math.round(bm.height * k), resizeQuality: 'high' });
        bm.close(); bm = small;
      }
      const t = new THREE.Texture(bm); t.flipY = false;
      return finish(t);
    } catch (e) { return viaImage(); }
  })();
  texCache.set(src, p);
  return p;
}

/** One word of the page drawn into a picture, so it can stand inside the scene, behind a figure. */
function letteringCanvas(el, px, l = {}) {
  const cs = getComputedStyle(el);
  let text = el.textContent.trim();
  if (cs.textTransform === 'uppercase') text = text.toUpperCase();
  const c = document.createElement('canvas');
  const g = c.getContext('2d');
  const font = `${cs.fontStyle} ${cs.fontWeight} ${px}px ${cs.fontFamily}`;
  const ls = (parseFloat(cs.letterSpacing) || 0) / (parseFloat(cs.fontSize) || 1);
  g.font = font;
  if ('letterSpacing' in g) g.letterSpacing = `${ls * px}px`;
  const w = Math.ceil(g.measureText(text).width + px * 0.16);
  c.width = Math.min(4096, w); c.height = Math.ceil(px * 1.3);
  const k = c.width / w;
  g.setTransform(k, 0, 0, 1, 0, 0);
  g.font = font;
  if ('letterSpacing' in g) g.letterSpacing = `${ls * px}px`;
  g.fillStyle = l.color || cs.getPropertyValue('--c').trim() || '#F7F7EE';
  g.textBaseline = 'alphabetic';
  g.fillText(text, px * 0.08, px * 1.0);
  return c;
}

/** A whole text block of the page drawn into a picture, word by word, exactly where the page has laid each word out. */
/** The projective map that takes the unit square (s across, t down) to the four corners q (top left, top right,
 *  bottom right, bottom left), as a function. */
function homography(q) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / den, h = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, d = y1 - y0 + g * y1, e = y3 - y0 + h * y3;
  return (s, t) => { const w = g * s + h * t + 1; return [(a * s + b * t + x0) / w, (d * s + e * t + y0) / w]; };
}

/** A block of words laid on a page of its picture. page: { quad: the page's corners in the picture (0-1, top left,
 *  top right, bottom right, bottom left), ratio: the page's true length over its width, across: the share of the
 *  width the words may take, at: the words' middle down the page (0-1) }. The sheet's corners are worked out in the
 *  page's own flat measure, then carried through the page's perspective. */
function pageSheet(mesh, page, ia) {
  const H = homography(page.quad), R = page.ratio ?? 1.45;
  let sw = page.across ?? 0.78, th = sw / (ia * R);
  const tmax = page.tall ?? 0.7; if (th > tmax) { sw *= tmax / th; th = tmax; }
  const s0 = (page.s ?? 0.5) - sw / 2, t0 = (page.at ?? 0.42) - th / 2, n = 16;
  const geo = new THREE.PlaneGeometry(1, 1, n, n), pa = geo.attributes.position;
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
    const [u, v] = H(s0 + (sw * i) / n, t0 + (th * j) / n);
    pa.setXYZ(j * (n + 1) + i, u - 0.5, 0.5 - v, 0);
  }
  pa.needsUpdate = true;
  mesh.geometry.dispose(); mesh.geometry = geo;
}

function blockCanvas(say, dpr) {
  const own = say.getBoundingClientRect();
  // a line may be placed away from its block (a caption at the foot of the screen): the picture covers all of it
  let L = own.left, T = own.top, R = own.right, B = own.bottom;
  for (const e of say.querySelectorAll('*')) { const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue; L = Math.min(L, r.left); T = Math.min(T, r.top); R = Math.max(R, r.right); B = Math.max(B, r.bottom); }
  // and the words themselves, which may run past the box of their own line
  {
    const rg = document.createRange(), tw = document.createTreeWalker(say, NodeFilter.SHOW_TEXT);
    for (let n; (n = tw.nextNode());) {
      if (!n.data.trim()) continue;
      rg.selectNodeContents(n);
      for (const r of rg.getClientRects()) { if (!r.width || !r.height) continue; L = Math.min(L, r.left); T = Math.min(T, r.top); R = Math.max(R, r.right); B = Math.max(B, r.bottom); }
    }
  }
  const sr = { left: L, top: T, width: R - L, height: B - T, rise: T - own.top };
  const pad = 30;
  const c = document.createElement('canvas');
  c.width = Math.max(2, Math.ceil((sr.width + pad * 2) * dpr)); c.height = Math.max(2, Math.ceil((sr.height + pad * 2) * dpr));
  const g = c.getContext('2d');
  g.scale(dpr, dpr); g.translate(pad - sr.left, pad - sr.top);
  g.textBaseline = 'alphabetic';
  const range = document.createRange();
  const walker = document.createTreeWalker(say, NodeFilter.SHOW_TEXT);
  let any = false;
  for (let node; (node = walker.nextNode());) {
    const el = node.parentElement;
    if (!el || el.closest('[data-world], [data-dom]')) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const fs = parseFloat(cs.fontSize), ls = parseFloat(cs.letterSpacing) || 0;
    const upper = cs.textTransform === 'uppercase';
    g.font = `${cs.fontStyle} ${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
    g.fillStyle = cs.getPropertyValue('--c').trim() || '#F7F7EE';
    const spaced = 'letterSpacing' in g;
    if (spaced) g.letterSpacing = `${ls}px`;
    const m0 = g.measureText('Hg');
    const asc = m0.fontBoundingBoxAscent ?? fs * 0.92;
    const re = spaced || !ls ? /\S+/g : /\S/g;
    for (let m; (m = re.exec(node.data));) {
      range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
      const r = range.getClientRects()[0];
      if (!r || !r.width) continue;
      const word = upper ? m[0].toUpperCase() : m[0];
      // the canvas may space letters differently from the page: each word is fitted to the width the page gave it
      const mw = g.measureText(word).width, k = spaced && mw > 0 ? r.width / mw : 1;
      if (Math.abs(k - 1) > 0.01) { g.save(); g.translate(r.left, r.top + asc); g.scale(k, 1); g.fillText(word, 0, 0); g.restore(); }
      else g.fillText(word, r.left, r.top + asc);
      any = true;
    }
  }
  // the small square that opens an eyebrow line
  for (const e of say.querySelectorAll('.eyebrow')) {
    if (e.closest('[data-world], [data-dom]')) continue;
    const cs = getComputedStyle(e), fs = parseFloat(cs.fontSize), er = e.getBoundingClientRect();
    if (!er.width) continue;
    g.fillStyle = cs.getPropertyValue('--mark').trim() || '#EF3067';
    // a centred line: the square stands just before its words, not at the edge of the line's box
    let x = er.left;
    if (cs.justifyContent === 'center') {
      const tn = [...e.childNodes].find((n) => n.nodeType === 3 && n.data.trim());
      if (tn) { const rg = document.createRange(); rg.selectNodeContents(tn); const rr = rg.getClientRects()[0]; if (rr) x = rr.left - (parseFloat(cs.columnGap) || fs * 0.9) - fs * 0.8; }
    }
    g.fillRect(x, er.top + (er.height - fs * 0.8) / 2, fs * 0.8, fs * 0.8);
    any = true;
  }
  return { canvas: c, pad, rect: sr, any };
}

const layerMat = (extra = {}) => ({ depthTest: false, depthWrite: false, transparent: true, vertexShader: L_VERT, ...extra });

class PaintedScene {
  constructor(def, env, onReady) {
    this.def = def;
    this.env = env;
    this.DA = def.design ?? 16 / 9;
    this.design = def.frame === 'design';
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.05, 200);
    this.camera.rotation.order = 'YXZ';
    this.hud = new THREE.Scene();
    this.hudCam = new THREE.OrthographicCamera(0, 1, 0, -1, -1, 1);
    this.texts = [];
    this.layers = [];
    this.byId = {};
    this.textures = [];
    this.solved = {};
    this.ready = false;
    this.last = 0;
    this._probe = new THREE.Object3D(); this._probe.rotation.order = 'YXZ';
    let pending = 1;
    const done = () => { if (--pending === 0) { this.ready = true; onReady && onReady(this); } };
    for (const l of def.layers) {
      const kind = l.kind || 'image';
      let mesh;
      if (kind === 'motes') {
        const n = l.count ?? 90;
        const pos = new Float32Array(n * 3), seed = new Float32Array(n * 4);
        for (let i = 0; i < n; i++) {
          pos[i * 3] = Math.random() - 0.5; pos[i * 3 + 1] = Math.random() - 0.5; pos[i * 3 + 2] = (Math.random() - 0.5);
          seed[i * 4] = Math.random(); seed[i * 4 + 1] = Math.random(); seed[i * 4 + 2] = Math.random(); seed[i * 4 + 3] = Math.random();
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geo.setAttribute('seed', new THREE.BufferAttribute(seed, 4));
        mesh = new THREE.Points(geo, new THREE.ShaderMaterial({
          depthTest: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending,
          vertexShader: MOTE_VERT, fragmentShader: MOTE_FRAG,
          uniforms: { uTime: { value: 0 }, uBox: { value: new THREE.Vector3(1, 1, 1) }, uSize: { value: 60 }, uOpacity: { value: 1 }, uColor: { value: new THREE.Color(l.color ?? 0xffe2b0) } },
        }));
      } else if (kind === 'glow') {
        mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial(layerMat({
          fragmentShader: GLOW_FRAG, blending: THREE.AdditiveBlending,
          uniforms: { uOpacity: { value: 1 }, uTime: { value: 0 }, uFlicker: { value: l.flicker ?? 0.25 }, uColor: { value: new THREE.Color(l.color ?? 0xffc477) } },
        })));
      } else if (kind === 'rays') {
        mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial(layerMat({
          fragmentShader: RAYS_FRAG, blending: THREE.AdditiveBlending,
          uniforms: { uOpacity: { value: 1 }, uTime: { value: 0 }, uColor: { value: new THREE.Color(l.color ?? 0xffc98a) } },
        })));
      } else if (kind === 'lid') {
        mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial(layerMat({
          fragmentShader: LID_FRAG,
          uniforms: { uClose: { value: 0 }, uColor: { value: new THREE.Color(l.color ?? 0xb59a62) } },
        })));
      } else if (kind === 'ground') {
        const hz = new THREE.Color(l.haze ?? 0xd9d2c4);
        mesh = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
          depthTest: false, depthWrite: false, transparent: true, vertexShader: F_VERT, fragmentShader: G_FRAG, side: THREE.DoubleSide,
          uniforms: { map: { value: null }, rail: { value: null }, uTile: { value: new THREE.Vector4(l.tile ?? 12, l.railWide ?? 6, l.railLong ?? 4, 0) }, uRide: { value: 0 },
            uHaze: { value: new THREE.Vector3(hz.r, hz.g, hz.b) }, uFog: { value: new THREE.Vector2(...(l.fog ?? [20, 160])) }, uShade: { value: 1 }, uOpacity: { value: 1 } },
        }));
        {
          const r = this.def.room, Y = (z) => T0 * (r.horizon * z - (r.horizon - r.base) * r.depth), zn = 0.15, zf = l.far ?? 900, X = l.wide ?? 500;
          mesh.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-X, Y(zn), -zn, X, Y(zn), -zn, X, Y(zf), -zf, -X, Y(zf), -zf]), 3));
          mesh.geometry.setIndex([0, 1, 2, 0, 2, 3]);
        }
      } else if (kind === 'floor') {
        mesh = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
          depthTest: false, depthWrite: false, transparent: true, vertexShader: F_VERT, fragmentShader: F_FRAG, side: THREE.DoubleSide,
          uniforms: { map: { value: null }, uShade: { value: 1 }, uOpacity: { value: 1 }, uProj: { value: new THREE.Vector4(1, 1, 1, 1) } },
        }));
        mesh.visible = false;
      } else {
        const mat = new THREE.ShaderMaterial(layerMat({
          transparent: kind === 'type' || !!l.alpha || !!l.add || l.cut != null, fragmentShader: L_FRAG,
          // add: a picture of light, laid over what is behind it
          blending: l.add ? THREE.AdditiveBlending : l.blend === 'multiply' ? THREE.MultiplyBlending : THREE.NormalBlending,
          premultipliedAlpha: l.blend === 'multiply',
          uniforms: { map: { value: null }, uOpacity: { value: 1 }, uShade: { value: 1 }, uTime: { value: 0 }, uCut: { value: -1 }, uFade: { value: 0 }, uOld: { value: l.old ?? 0 }, uKey: { value: l.key ? 1 : 0 }, uAsp: { value: 1 },
            uWBox: { value: [0, 1].map((i) => new THREE.Vector4(...((l.warp && l.warp[i] && l.warp[i].box) || [0, 0, 0, 0]))) },
            uWPar: { value: [0, 1].map((i) => { const w = l.warp && l.warp[i]; return w ? new THREE.Vector4(w.swing ? 1 : 2, ...(w.swing || [0, 0]), w.swing ? w.angle : w.amp) : new THREE.Vector4(0, 0, 0, 0); }) },
            uWTim: { value: [0, 1].map((i) => { const w = l.warp && l.warp[i]; return new THREE.Vector4(w ? w.speed ?? 1 : 0, w ? w.phase ?? 0 : 0, w ? w.freq ?? 0 : 0, w ? w.feather ?? 0.03 : 0.03); }) }, uPremul: { value: l.blend === 'multiply' ? 1 : 0 }, uWave: { value: new THREE.Vector4(...(l.wave ?? [0, 0, 0, 0])) } },
        }));
        mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
      }
      mesh.frustumCulled = false;
      mesh.renderOrder = this.layers.length;
      if (l.run) { this.runBase ??= this.layers.length; mesh.userData.order0 = this.runBase; }
      mesh.userData = { kind, def: l, over: l.portrait || null, imgAspect: l.aspect ?? 1.6, poke: 0, pokeT: 0, w: 1, h: 1 };
      if (kind === 'image' && l.shadow) {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3));
        geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2));
        geo.setIndex([0, 1, 2, 0, 2, 3]);
        const sh = new THREE.Mesh(geo, new THREE.ShaderMaterial(layerMat({
          fragmentShader: S_FRAG, side: THREE.DoubleSide,
          uniforms: { map: { value: null }, uOpacity: { value: 0 }, uSoft: { value: l.shadow.soft ?? 0.5 }, uColor: { value: new THREE.Color(l.shadow.color ?? 0x120a08) } },
        })));
        sh.frustumCulled = false; sh.renderOrder = this.layers.length - 0.6;
        this.scene.add(sh); mesh.userData.shadow = sh;
      }
      if (kind === 'image' && l.mirror) {
        const mr = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial(layerMat({
          fragmentShader: L_FRAG, side: THREE.DoubleSide,
          uniforms: { map: { value: null }, uOpacity: { value: 0 }, uShade: { value: 1 }, uTime: { value: 0 }, uCut: { value: -1 }, uFade: { value: l.mirror.fade ?? 0.6 }, uPremul: { value: 0 }, uWave: { value: new THREE.Vector4(0.0012, 0, 60, 0.7) } },
        })));
        mr.frustumCulled = false; mr.renderOrder = this.layers.length - 0.4;
        this.scene.add(mr); mesh.userData.mirror = mr;
      }
      if (kind === 'ground') {
        const put = (src, name, both) => { pending++; loadTexture(src, env.maxTex).then((t) => {
          t.wrapT = THREE.RepeatWrapping; t.wrapS = both ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.anisotropy = 16; t.needsUpdate = true;
          mesh.material.uniforms[name].value = t; if (name === 'rail') mesh.material.uniforms.uTile.value.w = 1;
          if (!this.textures.includes(t)) this.textures.push(t); done();
        }, done); };
        put(l.src, 'map', true); if (l.rail) put(l.rail, 'rail', false);
      }
      if (kind === 'image' || kind === 'floor') {
        pending++;
        loadTexture(l.src, env.maxTex).then((t) => {
          if (kind === 'floor') t.anisotropy = 8;
          mesh.material.uniforms.map.value = t;
          if (mesh.userData.shadow) mesh.userData.shadow.material.uniforms.map.value = t;
          if (mesh.userData.mirror) mesh.userData.mirror.material.uniforms.map.value = t;
          mesh.userData.imgAspect = t.image.width / t.image.height;
          if (!this.textures.includes(t)) this.textures.push(t);
          if (kind === 'floor') this.buildFloor(mesh);
          done();
        }, done);
      }
      if (kind === 'image' && l.video) {
        // a film that plays on a painted screen (silent, looping). Its still picture stands in until the film runs,
        // and stays if the browser will not play it. The film runs only while its layer is seen.
        const v = document.createElement('video');
        v.muted = true; v.loop = true; v.playsInline = true; v.preload = l.preload ? 'auto' : 'none'; v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
        for (const src of [].concat(l.video)) { const so = document.createElement('source'); so.src = src; so.type = src.endsWith('.webm') ? 'video/webm' : 'video/mp4'; v.appendChild(so); }
        const vt = new THREE.VideoTexture(v);
        vt.colorSpace = THREE.NoColorSpace; vt.minFilter = THREE.LinearFilter; vt.magFilter = THREE.LinearFilter; vt.generateMipmaps = false;
        v.addEventListener('playing', () => { mesh.material.uniforms.map.value = vt; });
        mesh.userData.film = { v, vt, seen: -1, on: false };
      }
      if (l.id) this.byId[l.id] = mesh;
      this.scene.add(mesh);
      this.layers.push(mesh);
    }
    this.layout(env.aspect, env.mode);
    this.letter();
    done();
  }

  find(ref) { return typeof ref === 'number' ? this.layers[ref] : this.byId[ref]; }

  /** How far away a point of the floor is, from where it shows in the painting (its height in the picture). */
  floorDepth(y) { const r = this.def.room; return ((r.horizon - r.base) * r.depth) / (r.horizon - y); }

  /** The height of the floor at a given distance. */
  floorY(z) { const r = this.def.room; return T0 * (r.horizon * z - (r.horizon - r.base) * r.depth); }

  buildFloor(mesh) {
    const r = this.def.room, DA = this.DA, ov = mesh.userData.def.over ?? 1;
    const hh = (ov * DA) / mesh.userData.imgAspect;      // half the height of the picture, in design units
    const zn = this.floorDepth(-hh), zf = r.depth;
    const Y = (z) => T0 * (r.horizon * z - (r.horizon - r.base) * r.depth);
    const X = (z) => ov * DA * T0 * z;
    const p = new Float32Array([-X(zn), Y(zn), -zn, X(zn), Y(zn), -zn, X(zf), Y(zf), -zf, -X(zf), Y(zf), -zf]);
    const geo = mesh.geometry;
    geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    mesh.material.uniforms.uProj.value.set(DA * T0, T0, ov, hh);
    mesh.visible = true;
  }

  /** Where the camera stands for one named stop: the subject is fitted into its part of the screen, whatever the shape of the window. */
  solveStop(def, aspect, mode) {
    const s = mode === 'narrow' && def.narrow ? { ...def, ...def.narrow } : def;
    const d = this.def, DA = this.DA, ext = d.ext ?? { side: 1, top: 1, bottom: 1 };
    const z = s.depth ?? this.floorDepth(s.foot);
    const S = [s.at[0] * DA * T0 * z, s.at[1] * T0 * z, -z];
    const k = s.dolly ?? 0;
    const P = [S[0] * (s.slide ?? k * 0.55), S[1] * (s.rise ?? k * 0.35), -z * k];
    const dx = S[0] - P[0], dy = S[1] - P[1], dz = P[2] - S[2];
    const dist = Math.hypot(dx, dy, dz);
    const [l, t, r, b] = s.rect ?? [0, 0, 1, 1];
    const shw = r - l, shh = b - t, sx = l + r - 1, sy = 1 - (t + b);
    const bw = s.box[0] * T0 * z, bh = s.box[1] * T0 * z;
    const fitH = bh / (dist * shh), fitW = bw / (dist * shw * aspect);
    let tan = s.cover ? Math.min(fitH, fitW) : Math.max(fitH, fitW);
    // never look past the edges of the painting, from wherever the camera now stands. Looking up or down, the
    // corners of the screen reach further sideways; looking sideways, the top and bottom edges of the painting sink.
    const m = 0.035, D = d.room?.depth ?? 10, zc = D + P[2];
    const E = ext.side * DA * T0 * D, yL = Math.atan2(-E - P[0], zc) + m, yR = Math.atan2(E - P[0], zc) - m;
    const wantYaw = Math.atan2(dx, dz), wantPitch = Math.atan2(dy, Math.hypot(dx, dz));
    let yaw = 0, pitch = 0;
    for (let i = 0; i < 5; i++) {
      const bt = Math.atan(tan), th = Math.abs(pitch);
      const a = Math.atan((tan * aspect) / Math.max(0.2, Math.cos(th) - tan * Math.sin(th)));
      if (yR - yL < 2 * a) { tan *= (Math.tan((yR - yL) / 2) / Math.tan(a)) * 0.995; continue; }
      yaw = clamp(wantYaw - Math.atan(sx * tan * aspect), yL + a, yR - a);
      const far = Math.cos(Math.max(Math.abs(yaw - a), Math.abs(yaw + a)));
      const pT = Math.atan2((ext.top * T0 * D - P[1]) * far, zc) - m, pB = Math.atan2((-ext.bottom * T0 * D - P[1]) * far, zc) + m;
      if (pT - pB < 2 * bt) { tan = Math.tan((pT - pB) / 2) * 0.995; continue; }
      pitch = clamp(wantPitch - Math.atan(sy * tan), pB + bt, pT - bt);
    }
    return { p: P, yaw, pitch, tan };
  }

  /** Work out every stop for this window. */
  layout(aspect, mode) {
    this.aspect = aspect; this.mode = mode;
    if (!this.design || !this.def.stops) return;
    for (const [name, def] of Object.entries(this.def.stops)) this.solved[name] = this.solveStop(def, aspect, mode);
    this.placeType();
  }

  /** The route as it is played: every crossing from one stop to the next borrows from the still holds around it
   *  (flow, default 0.38 of each hold), so that the camera keeps moving and never jumps between two still views. */
  flowRoute() {
    if (this._flow) return this._flow;
    const r = this.def.route, f = this.def.flow ?? 0.38, t = r.map((k) => k[0]);
    const same = (a, b) => r[a] && r[b] && r[a][1] === r[b][1];   // a hold: the same stop (a slow push-in included)
    for (let i = 1; i < r.length; i++) {
      if (same(i - 1, i)) continue;                                          // not a crossing
      if (i >= 2 && same(i - 2, i - 1)) t[i - 1] = r[i - 1][0] - f * (r[i - 1][0] - r[i - 2][0]);   // start earlier, inside the hold before
      if (i + 1 < r.length && same(i, i + 1)) t[i] = r[i][0] + f * (r[i + 1][0] - r[i][0]);        // arrive later, inside the hold after
    }
    this._flow = r.map((k, i) => [t[i], k[1], k[2], k[3]]);
    return this._flow;
  }

  /** The camera at progress p along the route: from stop to stop. */
  routeAt(p) {
    const route = this.flowRoute(), S = this.solved;
    const pose = (key) => {
      const s = S[key[1]], x = key[3];
      if (!x) return s;
      const f = [Math.sin(s.yaw) * Math.cos(s.pitch), Math.sin(s.pitch), -Math.cos(s.yaw) * Math.cos(s.pitch)], g = x.push ?? 0;
      return { p: [s.p[0] + f[0] * g, s.p[1] + f[1] * g, s.p[2] + f[2] * g], yaw: s.yaw + (x.yaw ?? 0), pitch: s.pitch + (x.pitch ?? 0), tan: s.tan * (x.zoom ?? 1) };
    };
    if (p <= route[0][0]) return pose(route[0]);
    for (let i = 1; i < route.length; i++) {
      if (p <= route[i][0]) {
        const a = pose(route[i - 1]), b = pose(route[i]);
        const u = (EASE[route[i][2]] || EASE.inOut)((p - route[i - 1][0]) / (route[i][0] - route[i - 1][0]));
        return { p: [mix(a.p[0], b.p[0], u), mix(a.p[1], b.p[1], u), mix(a.p[2], b.p[2], u)], yaw: mix(a.yaw, b.yaw, u), pitch: mix(a.pitch, b.pitch, u), tan: mix(a.tan, b.tan, u) };
      }
    }
    return pose(route[route.length - 1]);
  }

  /** (Re)draw the lettering layers from the words in the page: after fonts load, a language switch, a resize. */
  letter() {
    for (const mesh of this.layers) {
      const ud = mesh.userData, l = ud.def;
      if (ud.kind !== 'type') continue;
      const el = document.querySelector(l.el);
      if (!el) continue;
      // some words are painted into the room only on wide screens; on narrow ones they stay with the other texts
      const on = !l.only || l.only === this.mode;
      mesh.visible = on; ud.on = on;
      delete el.dataset.world;
      if (!on) continue;
      // block: a whole group of lines, laid out as the page lays it out; otherwise one word
      const c = l.block ? blockCanvas(el, 3).canvas : letteringCanvas(el, window.innerWidth < 760 ? 220 : 360, l);
      el.dataset.world = '';
      const u = mesh.material.uniforms.map;
      if (u.value) u.value.dispose();
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4;
      u.value = t;
      ud.imgAspect = c.width / c.height;
      if (l.at) continue;
      // as tall on the stage as the same word set in the page
      const fs = parseFloat(getComputedStyle(el).fontSize);
      const vh = this.env.viewH();
      ud.typeSize = (1.3 * fs) / vh;
      // where the same word sits in the page: the painted word takes that place
      const er = el.getBoundingClientRect(), say = el.closest('.say'), sr = say ? say.getBoundingClientRect() : er;
      const top = say ? (parseFloat(getComputedStyle(say).top) || 0) + (er.top - sr.top) : er.top;
      const cx = er.left + er.width / 2, cy = top + er.height / 2 + fs * 0.1;
      ud.dom = { x: (cx / window.innerWidth) * 2 - 1, y: 1 - (cy / vh) * 2 };
    }
    this.placeType();
    this.drawTexts();
  }

  /** In a room, painted words hang at a place of the room itself ("at", "wide"), or match the page from one named stop ("ref"). */
  placeType() {
    if (!this.design) return;
    for (const mesh of this.layers) {
      const ud = mesh.userData, l = ud.def;
      if (ud.kind !== 'type') continue;
      const d = l.depth;
      if (l.at) {
        const w = l.wide * 2 * this.DA * T0 * d;
        // face: the stop from which the words are seen square on
        const q = new THREE.Quaternion(), f = l.face && this.solved[l.face];
        if (f) { const o = this._probe; o.rotation.set(f.pitch, -f.yaw, 0); q.copy(o.quaternion); }
        // tilt: the words lean, as on a poster set on the diagonal (an angle, anticlockwise)
        if (l.tilt) q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), l.tilt));
        ud.hung = { pos: new THREE.Vector3(l.at[0] * this.DA * T0 * d, l.at[1] * T0 * d, -d), quat: q, h: w / ud.imgAspect };
        continue;
      }
      if (!ud.dom || !ud.typeSize) continue;
      const s = this.solved[l.ref];
      if (!s) continue;
      const o = this._probe;
      o.position.set(s.p[0], s.p[1], s.p[2]); o.rotation.set(s.pitch, -s.yaw, 0); o.updateMatrixWorld(true);
      const v = new THREE.Vector3(ud.dom.x * s.tan * this.aspect * d, ud.dom.y * s.tan * d, -d).applyMatrix4(o.matrixWorld);
      ud.hung = { pos: v, quat: o.quaternion.clone(), h: ud.typeSize * 2 * s.tan * d };
    }
  }

  /** The text blocks of the page that belong to this scene: painted on top of it, so they take its grain and melt with it. */
  setTexts(els) {
    for (const t of this.texts) { this.hud.remove(t.mesh); t.mesh.material.uniforms.map.value?.dispose(); t.mesh.material.dispose(); }
    this.texts = els.map((el) => {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial(layerMat({
        fragmentShader: L_FRAG,
        uniforms: { map: { value: null }, uOpacity: { value: 0 }, uShade: { value: 1 }, uTime: { value: 0 }, uCut: { value: -1 }, uFade: { value: 0 }, uPremul: { value: 0 }, uWave: { value: new THREE.Vector4(0, 0, 0, 0) } },
      })));
      mesh.frustumCulled = false; mesh.visible = false;
      this.hud.add(mesh);
      return { el, mesh, o: 0, dy: 0, x: 0, y: 0, w: 1, h: 1 };
    });
    this.drawTexts();
  }

  drawTexts() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    for (const t of this.texts) {
      const b = blockCanvas(t.el, dpr);
      const u = t.mesh.material.uniforms.map;
      if (u.value) u.value.dispose();
      const tex = new THREE.CanvasTexture(b.canvas);
      tex.colorSpace = THREE.NoColorSpace; tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter;
      u.value = tex;
      t.any = b.any;
      t.w = b.canvas.width / dpr; t.h = b.canvas.height / dpr;
      // the block's own place on the screen, without the little rise it makes as it appears
      const top = parseFloat(getComputedStyle(t.el).top);
      t.x = b.rect.left - b.pad; t.y = (Number.isFinite(top) ? top + b.rect.rise : b.rect.top) - b.pad;
    }
  }

  /** How visible block i is (0-1), and how far below its place it still is, in pixels. */
  textState(i, o, dy) { const t = this.texts[i]; if (t) { t.o = o; t.dy = dy; } }

  /** p: progress of the scene's own scroll (may run a little below 0 and above 1). */
  update(p, aspect, pointer, time) {
    const d = this.def, DA = this.DA, design = this.design;
    const dt = Math.min(0.1, Math.max(0, time - this.last)); this.last = time;
    // upright windows get their own placing; between the two shapes the placing changes gradually, never in a jump
    const n = design ? 0 : clamp((1.3 - aspect) / 0.7, 0, 1);
    const pc = clamp(p, 0, 1);
    const rideNow = d.ride ? track(d.ride, pc) : 0;
    const cam = this.camera;
    cam.aspect = aspect;
    let fovRest = (40 * Math.PI) / 180, lens = null;
    if (design && d.walk) {
      // a walk in depth: the camera stands at the eye, looks along the way, and only leans (by sliding its lens) toward
      // what it passes; it never turns and never cuts
      const c = d.walk(rideNow, this.mode, pc);
      cam.fov = (2 * Math.atan(c.tan) * 180) / Math.PI; fovRest = (cam.fov * Math.PI) / 180;
      cam.position.set(pointer.x * 0.04 + Math.sin(time * 0.21) * 0.01, pointer.y * 0.02 + Math.cos(time * 0.17) * 0.008 + Math.sin(rideNow * 1.9) * 0.012, c.z ?? 0);
      cam.rotation.set(0, 0, 0);
      lens = [c.tx / (c.tan * aspect), c.ty / c.tan];
    } else if (design && d.route) {
      const c = this.routeAt(pc);
      cam.fov = (2 * Math.atan(c.tan) * 180) / Math.PI;
      const sway = c.tan / T0;   // the closer the lens, the smaller the breathing
      cam.position.set(c.p[0] + (pointer.x * 0.05 + Math.sin(time * 0.21) * 0.012) * sway, c.p[1] + (pointer.y * 0.03 + Math.cos(time * 0.17) * 0.01) * sway, c.p[2]);
      cam.rotation.set(c.pitch - pointer.y * 0.008 * sway, -c.yaw + pointer.x * 0.012 * sway, 0);
      // shift: the camera looks aside as a view camera does, by sliding its lens, not by turning: upright things
      // stay upright and a board seen from the side stays a rectangle, as in a painting
      if (d.shift) { cam.rotation.set(-pointer.y * 0.008 * sway, pointer.x * 0.012 * sway, 0); lens = [Math.tan(c.yaw) / (c.tan * aspect), Math.tan(c.pitch) / c.tan]; }
    } else {
      const c = d.camera || {}, cp = d.cameraPortrait || c;
      const cv = (k) => mix(track(c[k] ?? 0, pc), track(cp[k] ?? c[k] ?? 0, pc), n);
      cam.fov = track(c.fov ?? 40, pc);
      fovRest = (track(c.fov ?? 40, 0) * Math.PI) / 180;
      cam.position.set(cv('x') + pointer.x * 0.05 + Math.sin(time * 0.21) * 0.012, cv('y') + pointer.y * 0.03 + Math.cos(time * 0.17) * 0.010, cv('z'));
      cam.rotation.set(-pointer.y * 0.012, pointer.x * 0.018, 0);
    }
    cam.updateProjectionMatrix();
    if (lens) { const e = cam.projectionMatrix.elements; e[8] = lens[0]; e[9] = lens[1]; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); }
    const th = Math.tan(fovRest / 2);

    for (const mesh of this.layers) {
      const ud = mesh.userData, l = ud.def, lp = ud.over;
      // a value of the layer at this moment; in an upright window it moves towards the layer's upright value
      const tv = (key, dflt) => {
        // a chapter framed by design has no gradual upright placing; a layer may still name its own values for phones
        if (design && l.phone && this.mode === 'narrow' && l.phone[key] != null) return track(l.phone[key], pc);
        const v = track(l[key] ?? dflt, pc);
        return n > 0 && lp && lp[key] != null ? mix(v, track(lp[key], pc), n) : v;
      };
      const parent = l.attach ? this.find(l.attach.to) : null;
      const u = mesh.material.uniforms;
      // a picture may belong to wide screens or to narrow ones only (a printed bar whose words stand elsewhere on a phone)
      if (ud.kind !== 'type' && l.only) { mesh.visible = l.only === this.mode; if (!mesh.visible) continue; }
      if (ud.kind === 'floor') { u.uShade.value = track(l.shade ?? 1, pc); u.uOpacity.value = track(l.opacity ?? 1, pc); continue; }
      if (ud.kind === 'ground') { u.uRide.value = rideNow; u.uShade.value = track(l.shade ?? 1, pc); u.uOpacity.value = track(l.opacity ?? 1, pc); continue; }
      let depth = parent ? parent.userData.depth : (l.foot != null && d.room ? this.floorDepth(l.foot) : l.depth);
      ud.fog = 1;
      if (l.run) {
        // a thing that stands beside the way of a ride: it comes nearer as the camera travels, passes, and is gone
        depth = l.run.s - rideNow;
        if (l.run.loop) depth = ((depth % l.run.loop) + l.run.loop) % l.run.loop;
        const seen = depth > (l.run.near ?? 0.7);
        mesh.visible = seen; if (ud.shadow) { ud.shadow.visible = seen; ud.shadow.renderOrder = ud.order0 + 0.1; }
        if (!seen) continue;
        const fg = d.fog ?? [40, 170];
        ud.fog = 1 - clamp((depth - fg[0]) / (fg[1] - fg[0]), 0, 1);
        mesh.renderOrder = ud.order0 + 0.5 - depth / 4000;
      } else if (parent && parent.userData.def.run) {
        mesh.visible = parent.visible && ud.on !== false;
        if (!mesh.visible) continue;
        ud.fog = parent.userData.fog; mesh.renderOrder = parent.renderOrder + 0.00001;
        // words on a thing we are passing close by fade before the screen's edge can cut them
        if (ud.kind === 'type') ud.fog *= clamp((parent.userData.depth - 6.8) / 1.2, 0, 1);
      }
      ud.depth = depth;
      const viewH = 2 * depth * th;                 // the size of the view at this depth, with the camera at rest
      const viewW = viewH * (design ? DA : aspect); // a scene with stops is laid out once, for the shape it was painted in
      const ia = ud.imgAspect;
      let w, h, x, y, rot = tv('rot', 0);

      if (ud.kind === 'motes') {
        const bw = viewW * (design ? 1.6 : 1.2), bh = viewH * (design ? 1.6 : 1.2);
        u.uBox.value.set(bw, bh, 3);
        mesh.scale.set(bw, bh, 3);
        mesh.position.set(0, 0, -depth);
        u.uTime.value = time; u.uSize.value = (l.dot ?? 1) * 0.05 * this.env.viewH() * (T0 / Math.tan((cam.fov * Math.PI) / 360));
        u.uOpacity.value = tv('opacity', 1);
        continue;
      }
      if (ud.kind === 'type' && ud.hung) {
        mesh.position.copy(ud.hung.pos); mesh.quaternion.copy(ud.hung.quat);
        mesh.scale.set(ud.hung.h * ia, ud.hung.h, 1);
        ud.w = ud.hung.h * ia; ud.h = ud.hung.h;
        u.uTime.value = time; u.uOpacity.value = tv('opacity', 1); u.uShade.value = tv('shade', 1);
        continue;
      }
      if (parent) {
        // a detail fixed to a point of another picture: a flame on a lantern, an eyelid on an eye
        const pw = parent.userData.w, ph = parent.userData.h, pr = parent.rotation.z;
        const ox = (l.attach.u - 0.5) * pw, oy = (0.5 - l.attach.v) * ph;
        if (l.attach.page) ud.pageAt = { pw, ph, pr, px: parent.position.x, py: parent.position.y };
        x = parent.position.x + ox * Math.cos(pr) - oy * Math.sin(pr);
        y = parent.position.y + ox * Math.sin(pr) + oy * Math.cos(pr);
        h = ph * ((this.mode === 'narrow' && l.narrowSize) || (l.size ?? 0.1)) * tv('scale', 1);
        const ar = ud.kind === 'type' ? ia : (l.aspect ?? 1);
        if (l.rise) {
          // it rises from its point and is gone, then comes again
          const r = l.rise, f = (((time * r.speed + (r.phase ?? 0)) % 1) + 1) % 1;
          y += f * r.h * ph; x += Math.sin(time * 2.3 + (r.phase ?? 0) * 7) * (r.wobble ?? 0.004) * ph;
          ud.riseOp = Math.sin(Math.PI * f); h *= 0.7 + 0.6 * f;
        }
        if (l.bob) { const sp = l.bobSpeed ?? 0.6; y += Math.sin(time * sp) * l.bob * ph; x += Math.cos(time * sp * 0.63) * l.bob * 0.7 * ph; rot += Math.sin(time * sp * 0.8) * (l.sway ?? 0); }
        const aw = this.mode === 'narrow' && l.attach.narrowWide ? l.attach.narrowWide : l.attach.wide;
        if (aw) h = Math.min(h, (pw * aw) / ar); // never wider than this share of the parent
        w = h * ar;
        rot += pr;
      } else {
        if (l.fit === 'sprite' || ud.kind === 'type' || ud.kind === 'glow' || ud.kind === 'rays') {
          // sized as a share of the view height
          h = viewH * ((ud.kind === 'type' && ud.typeSize) || tv('size', 0.5)) * tv('scale', 1);
          w = h * (ud.kind === 'glow' || ud.kind === 'rays' ? (l.aspect ?? 1) : ia);
        } else {
          const over = l.over ?? 1.16; // room for the camera to move without showing an edge
          if (design || viewW / viewH > ia) { w = viewW * over; h = w / ia; } else { h = viewH * over; w = h * ia; }
          if (l.cut != null) u.uCut.value = (l.cut * viewH * 0.5) / h + 0.5;
        }
        const bob = l.bob ? Math.sin(time * (l.bobSpeed ?? 0.6) + (l.bobPhase ?? 0)) * l.bob * viewH : 0;
        x = tv('x', 0) * viewW * 0.5;
        y = tv('y', 0) * viewH * 0.5 + bob;
        if (l.run) { h = l.run.h * tv('scale', 1); w = h * ia; x = l.run.x; y = this.floorY(depth) + h * (0.5 - (l.run.sink ?? 0)) + (l.run.up ?? 0) + bob; }
        if (ud.kind === 'type' && ud.dom) {
          // ref: the camera position at which the painted word matches the word in the page
          const r0 = l.ref ?? [0, 0, 0], r1 = (lp && lp.ref) || r0;
          const ref = [mix(r0[0], r1[0], n), mix(r0[1], r1[1], n), mix(r0[2], r1[2], n)];
          const dist = depth + ref[2], k = dist / depth; w *= k; h *= k;
          x += ref[0] + ud.dom.x * dist * th * aspect; y += ref[1] + ud.dom.y * dist * th;
        }
        if (l.float) {
          const f = l.float, k = track(f.fade ?? 1, pc), ph = f.phase ?? 0, sp = f.speed ?? 0.5;
          x += Math.sin(time * sp + ph) * (f.x ?? 0) * viewH * k;
          y += Math.cos(time * sp * 0.83 + ph * 1.7) * (f.y ?? 0) * viewH * k;
          rot += Math.sin(time * sp * 0.61 + ph * 2.3) * (f.rot ?? 0) * k;
        }
        ud.timeOp = 1;
        if (l.drift) {
          // crosses the view at its own pace and comes round again
          const span = l.drift.span ?? 3, u2 = ((((time * l.drift.speed + (l.drift.phase ?? 0)) % span) + span) % span) - span / 2;
          x += u2 * viewW * 0.5;
        }
        if (l.leap) {
          // now and then it jumps in an arc and is gone
          const b = l.leap, tt = (time + (b.phase ?? 0)) % b.every;
          if (tt < b.dur) {
            const u2 = tt / b.dur;
            x += (u2 - 0.5) * b.dx * viewH; y += 4 * u2 * (1 - u2) * b.h * viewH; rot += (0.5 - u2) * (b.rot ?? 1.6);
            ud.timeOp = Math.min(1, u2 * 8, (1 - u2) * 8);
          } else ud.timeOp = 0;
        }
        if (l.poke && ud.poke > 0.001) {
          // touched: it rocks and settles
          ud.poke *= Math.exp(-dt * 1.9); ud.pokeT += dt;
          const sw = Math.sin(ud.pokeT * 7.5) * ud.poke;
          rot += sw * (l.poke.rot ?? 0.05); y += Math.abs(sw) * (l.poke.y ?? 0) * viewH;
          if (l.poke.squash) { h *= 1 - Math.abs(sw) * l.poke.squash; }
        }
        if (l.breath) h *= 1 + Math.sin(time * (l.breath.speed ?? 1.2)) * l.breath.y;
      }
      ud.w = w; ud.h = h;
      mesh.scale.set(w, h, 1);
      // a thing that stands on the floor keeps its feet where they are when it rocks or breathes
      const lift = l.foot != null ? (h - (viewH * tv('size', 0.5))) * 0.5 : 0;
      mesh.position.set(x, y + lift, -depth);
      mesh.rotation.z = rot;
      if (ud.pageAt) {
        // words printed on a page of the picture: the sheet is bent through the page's own perspective
        const g = ud.pageAt;
        if (ud.pageIa !== ia) { ud.pageIa = ia; pageSheet(mesh, l.attach.page, ia); }
        mesh.scale.set(g.pw, g.ph, 1); mesh.position.set(g.px, g.py, -depth); mesh.rotation.z = g.pr;
      }

      const op = tv('opacity', 1) * (ud.timeOp ?? 1) * (ud.fog ?? 1) * (ud.riseOp ?? 1);
      if (ud.shadow) {
        // the outline of the figure laid on the floor, away from the light
        const s = l.shadow, len = h * (s.len ?? 1.2), hw = w * 0.5 * (s.width ?? 1), z1 = Math.max(0.4, depth - s.dir[1] * len);
        const y0 = this.floorY(depth) + 0.002, y1 = this.floorY(z1) + 0.002, sx = s.dir[0] * len, bx = x + (s.dx ?? 0) * w;
        const pa = ud.shadow.geometry.attributes.position;
        pa.setXYZ(0, bx - hw, y0, -depth); pa.setXYZ(1, bx + hw, y0, -depth); pa.setXYZ(2, bx + hw + sx, y1, -z1); pa.setXYZ(3, bx - hw + sx, y1, -z1);
        pa.needsUpdate = true;
        ud.shadow.material.uniforms.uOpacity.value = op * (s.strength ?? 0.5) * track(s.fade ?? 1, pc);
      }
      if (ud.mirror) {
        // the polished floor gives the figure back, upside down and faint
        const m = l.mirror, foot = this.floorY(depth) - (m.sink ?? 0) * h;
        ud.mirror.scale.set(w, -h, 1);
        ud.mirror.position.set(x, foot - ((y + lift) - foot) , -depth);
        const mu = ud.mirror.material.uniforms;
        mu.uOpacity.value = op * (m.opacity ?? 0.16); mu.uShade.value = tv('shade', 1) * 0.9; mu.uTime.value = time;
      }
      if (ud.kind === 'lid') {
        // blinks now and then, and when its owner is touched
        const b = l.blink ?? { every: 4.6, dur: 0.16 };
        const tt = (time + (l.phase ?? 0)) % b.every;
        let close = tt < b.dur ? Math.sin((tt / b.dur) * Math.PI) : 0;
        const second = tt - b.dur * 1.6;
        if (l.double && second > 0 && second < b.dur) close = Math.sin((second / b.dur) * Math.PI);
        if (parent && parent.userData.poke > 0.25) close = Math.max(close, Math.abs(Math.sin(parent.userData.pokeT * 9)));
        if (l.shut) close = Math.max(close, track(l.shut, pc));
        u.uClose.value = close;
      } else if (ud.kind === 'glow' || ud.kind === 'rays') {
        u.uTime.value = time + (l.phase ?? 0); u.uOpacity.value = op;
      } else {
        u.uTime.value = time; u.uOpacity.value = op; u.uShade.value = tv('shade', 1);
        if (u.uAsp) u.uAsp.value = ia || 1;
        if (ud.film) { ud.film.seen = time; ud.film.on = op > 0.02; }
      }
    }

    // the text blocks, in screen pixels
    const W = window.innerWidth, H = this.env.viewH(), dpr = this.env.dpr();
    const hc = this.hudCam;
    if (hc.right !== W || hc.bottom !== -H) { hc.left = 0; hc.right = W; hc.top = 0; hc.bottom = -H; hc.updateProjectionMatrix(); }
    const snap = (v) => Math.round(v * dpr) / dpr;
    for (const t of this.texts) {
      const on = t.o > 0.003 && t.any;
      t.mesh.visible = on;
      if (!on) continue;
      t.mesh.scale.set(t.w, t.h, 1);
      t.mesh.position.set(snap(t.x) + t.w / 2, -(snap(t.y + t.dy) + t.h / 2), 0);
      t.mesh.material.uniforms.uOpacity.value = t.o * (d.textAlpha ?? 0.9);
    }
  }

  /** A touch or click at a point of the screen (-1..1): the topmost picture that reacts to touch answers. */
  pokeAt(nx, ny) {
    const v = new THREE.Vector3();
    for (let i = this.layers.length - 1; i >= 0; i--) {
      const m = this.layers[i], l = m.userData.def;
      if (!l.poke) continue;
      m.updateMatrixWorld(); this.camera.updateMatrixWorld();
      const c = v.set(0, 0, 0).applyMatrix4(m.matrixWorld).project(this.camera);
      const cx = c.x, cy = c.y;
      const e = v.set(0.5, 0.5, 0).applyMatrix4(m.matrixWorld).project(this.camera);
      const hw = Math.abs(e.x - cx) * (l.poke.reach ?? 0.8), hh = Math.abs(e.y - cy) * (l.poke.reach ?? 0.8);
      if (Math.abs(nx - cx) < hw && Math.abs(ny - cy) < hh) { m.userData.poke = 1; m.userData.pokeT = 0; return l.id || true; }
    }
    return false;
  }

  /** Films run only while their scene is being drawn and their layer is seen. */
  films(time) {
    for (const m of this.layers) {
      const f = m.userData.film;
      if (!f) continue;
      const want = f.seen === time && f.on;
      if (want && f.v.paused) {
        // restart: the film begins again from this second each time it comes on (a burst of steam)
        if (m.userData.def.restart != null) { try { f.v.currentTime = m.userData.def.restart; } catch (e) { /* not ready yet */ } }
        const p = f.v.play(); if (p && p.catch) p.catch(() => {});
      }
      else if (!want && !f.v.paused) f.v.pause();
    }
  }

  dispose() {
    for (const m of this.layers) {
      if (m.userData.kind === 'type') { const map = m.material.uniforms.map; map && map.value && map.value.dispose(); }
      m.material.dispose(); m.geometry.dispose();
    }
    for (const t of this.texts) { t.mesh.material.uniforms.map.value?.dispose(); t.mesh.material.dispose(); }
  }
}

export class Stage {
  constructor(canvas, sceneDefs, opts = {}) {
    this.canvas = canvas;
    this.defs = sceneDefs;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.setClearColor(0x1c1719, 1);
    this.maxDpr = opts.maxDpr ?? 1.5;
    this.maxTex = opts.maxTex ?? 0;
    this.mode = opts.mode ?? 'wide';
    this.scenes = new Map();
    this.pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    this.rtA = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: false });
    this.rtB = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: false });
    this.postScene = new THREE.Scene();
    this.postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.post = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, depthTest: false, depthWrite: false,
      uniforms: {
        tA: { value: this.rtA.texture }, tB: { value: this.rtB.texture },
        uMelt: { value: 0 }, uTime: { value: 0 }, uAspect: { value: 1 }, uGrain: { value: 0.035 },
        uCenter: { value: new THREE.Vector2(0.5, 0.5) }, uTexel: { value: new THREE.Vector2(1, 1) },
        uInk: { value: new THREE.Color(0x100d0e) }, uLine: { value: new THREE.Color(0xf4efec) }, uVig: { value: opts.vignette ?? 0.42 },
      },
    });
    this.postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.post));
    this.state = { a: null, pa: 0, b: null, pb: 0, melt: 0, center: [0.5, 0.5] };
    this.frames = 0;
    this._v = new THREE.Vector3();
    this.resize();
  }

  viewH() { return this.canvas.clientHeight || window.innerHeight; }

  /** Load a scene (and keep it); returns a promise that resolves when its pictures are decoded and handed to the graphics card. */
  load(id) {
    if (this.scenes.has(id)) return this.scenes.get(id).promise;
    const def = this.defs.find((d) => d.id === id);
    let resolve; const promise = new Promise((r) => (resolve = r));
    const env = { maxTex: this.maxTex, aspect: this.aspect, mode: this.mode, viewH: () => this.viewH(), dpr: () => this.dpr };
    const s = new PaintedScene(def, env, async () => { await this.warm(s); resolve(s); });
    s.promise = promise;
    this.scenes.set(id, s);
    return promise;
  }

  /** Hand a scene's pictures to the graphics card one at a time, between frames, so nothing stalls when the scene first shows. */
  async warm(s) {
    const rest = () => new Promise((r) => setTimeout(r, 30));
    // only the first chapters go to the graphics card now; the others follow as the visitor comes near them
    if (this.defs.findIndex((d) => d.id === s.def.id) <= 1) for (const t of s.textures) { try { this.renderer.initTexture(t); t.__onCard = true; } catch (e) { /* drawn on first use instead */ } await rest(); }
    try { this.renderer.compile(s.scene, s.camera); } catch (e) { /* compiled on first use instead */ }
  }

  resize(dpr) {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.viewH();
    // never more than about 2.4 million pixels a frame, however large and sharp the screen
    this.dpr = dpr ?? Math.max(0.75, Math.min(window.devicePixelRatio || 1, this.maxDpr, this.dprCap ?? 9, Math.sqrt(2.4e6 / (w * h))));
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(w, h, false);
    const pw = Math.round(w * this.dpr), ph = Math.round(h * this.dpr);
    this.rtA.setSize(pw, ph); this.rtB.setSize(pw, ph);
    this.post.uniforms.uAspect.value = w / h;
    this.post.uniforms.uTexel.value.set(1 / pw, 1 / ph);
    this.aspect = w / h;
    for (const s of this.scenes.values()) s.layout(this.aspect, this.mode);
  }

  /** Draw fewer pixels when the device cannot keep up: a softer picture that moves well beats a sharp one that stutters. */
  ease() {
    if (this.dpr <= 1) return false;
    this.dprCap = Math.max(1, this.dpr - 0.25);
    this.resize();
    return true;
  }

  setMode(mode) { this.mode = mode; }
  setPointer(nx, ny) { this.pointer.tx = nx; this.pointer.ty = ny; }

  /** Redraw the lettering that lives inside the scenes. */
  letter() { for (const s of this.scenes.values()) { s.layout(this.aspect, this.mode); s.letter(); } }

  /** A touch or click: the scene on screen answers. */
  poke(nx, ny) { const A = this.state.a && this.scenes.get(this.state.a); return A && A.ready ? A.pokeAt(nx, ny) : false; }

  /** state: { a, pa, b, pb, melt, center } where a/b are scene ids. */
  set(state) { Object.assign(this.state, state); this.keepNear(state.a, state.b); }

  /** The graphics card holds only the pictures of the chapter on screen and its neighbours. The others are let go;
   *  a chapter coming near is loaded back ahead of time, one picture a frame, so that nothing stalls. */
  keepNear(a, b) {
    const ids = [...this.scenes.keys()], order = this.defs.map((d) => d.id);
    const ia = order.indexOf(a), ib = b ? order.indexOf(b) : ia;
    const want = new Set();
    for (const i of [ia, ib]) for (const k of [i - 1, i, i + 1]) if (order[k]) want.add(order[k]);
    const nearTex = new Set();
    for (const id of want) { const sc = this.scenes.get(id); if (sc) for (const t of sc.textures) nearTex.add(t); }
    let budget = 1;
    for (const id of ids) {
      for (const t of this.scenes.get(id).textures) {
        if (t.isVideoTexture) continue;
        const near = nearTex.has(t);   // a picture shared with a near chapter stays
        if (near && !t.__onCard && budget > 0) { try { this.renderer.initTexture(t); } catch (e) { /* on first use */ } t.__onCard = true; budget--; }
        else if (!near && t.__onCard) { t.dispose(); t.__onCard = false; }
      }
    }
  }

  draw(S, target) {
    const r = this.renderer;
    r.setRenderTarget(target);
    r.render(S.scene, S.camera);
    if (S.texts.length) { r.autoClear = false; r.render(S.hud, S.hudCam); r.autoClear = true; }
  }

  render(time) {
    const st = this.state;
    const A = st.a && this.scenes.get(st.a);
    if (!A || !A.ready) return false;
    const B = st.melt > 0.0005 && st.b ? this.scenes.get(st.b) : null;
    const ptr = this.pointer;
    ptr.x += (ptr.tx - ptr.x) * 0.06; ptr.y += (ptr.ty - ptr.y) * 0.06;

    A.update(st.pa, this.aspect, ptr, time);
    this.draw(A, this.rtA);
    let melt = 0;
    if (B && B.ready) {
      B.update(st.pb, this.aspect, ptr, time);
      this.draw(B, this.rtB);
      melt = st.melt;
    }
    for (const sc of this.scenes.values()) sc.films(time);
    if (st.anchor) {
      // the melt starts from a point on a painted layer (the lantern, say), wherever that layer is on screen
      const m = A.find(st.anchor.layer);
      if (m) {
        m.updateMatrixWorld(); A.camera.updateMatrixWorld();
        const v = this._v.set(st.anchor.u - 0.5, 0.5 - st.anchor.v, 0).applyMatrix4(m.matrixWorld).project(A.camera);
        st.center = [clamp(v.x * 0.5 + 0.5, 0.05, 0.95), clamp(v.y * 0.5 + 0.5, 0.05, 0.95)];
      }
    }
    const u = this.post.uniforms;
    u.uMelt.value = melt; u.uTime.value = time; u.uCenter.value.set(st.center[0], st.center[1]);
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.postScene, this.postCam);
    this.frames++;
    return true;
  }

  dispose() {
    for (const s of this.scenes.values()) s.dispose();
    this.rtA.dispose(); this.rtB.dispose(); this.post.dispose(); this.renderer.dispose();
  }
}
