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
uniform float uPremul; // 1 = the picture multiplies what is behind it (lettering printed into the sky)
void main() {
  vec2 uv = vUv;
  if (uWave.x + uWave.y > 0.0) {
    float k = smoothstep(0.0, 0.25, uv.y) ; // the lower edge stays put
    uv.x += (sin(uv.y * uWave.z + uTime * uWave.w) + 0.5 * sin(uv.y * uWave.z * 2.3 - uTime * uWave.w * 1.3)) * uWave.x * k;
    uv.y += sin(uv.x * uWave.z * 0.8 + uTime * uWave.w * 0.8) * uWave.y * k;
  }
  vec4 c = texture2D(map, uv);
  float a = c.a * uOpacity;
  gl_FragColor = uPremul > 0.5 ? vec4(c.rgb * uShade * a, a) : vec4(c.rgb * uShade, a);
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

/** Lettering drawn into a picture, so it can sit inside the scene, behind a figure. */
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
  if (l.plaque) { g.fillStyle = l.plaque; g.fillRect(0, px * 0.07, w, px * 1.12); }
  g.fillStyle = l.color || cs.getPropertyValue('--word-ink').trim() || '#F7F7EE';
  g.textBaseline = 'alphabetic';
  g.fillText(text, px * 0.08, px * 1.0);
  return c;
}

class PaintedScene {
  constructor(def, loader, onReady) {
    this.def = def;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    this.layers = [];
    this.ready = false;
    this.last = 0;
    let pending = 1;
    const done = () => { if (--pending === 0) { this.ready = true; onReady && onReady(this); } };
    for (const l of def.layers) {
      const kind = l.kind || 'image';
      let mesh;
      const base = { depthTest: false, depthWrite: false, transparent: true, vertexShader: L_VERT };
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
        mesh.frustumCulled = false;
      } else if (kind === 'glow') {
        mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
          ...base, fragmentShader: GLOW_FRAG, blending: THREE.AdditiveBlending,
          uniforms: { uOpacity: { value: 1 }, uTime: { value: 0 }, uFlicker: { value: l.flicker ?? 0.25 }, uColor: { value: new THREE.Color(l.color ?? 0xffc477) } },
        }));
      } else if (kind === 'rays') {
        mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
          ...base, fragmentShader: RAYS_FRAG, blending: THREE.AdditiveBlending,
          uniforms: { uOpacity: { value: 1 }, uTime: { value: 0 }, uColor: { value: new THREE.Color(l.color ?? 0xffc98a) } },
        }));
      } else if (kind === 'lid') {
        mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
          ...base, fragmentShader: LID_FRAG,
          uniforms: { uClose: { value: 0 }, uColor: { value: new THREE.Color(l.color ?? 0xb59a62) } },
        }));
      } else {
        const mat = new THREE.ShaderMaterial({
          ...base, transparent: kind === 'type' || !!l.alpha || !!l.add, fragmentShader: L_FRAG,
          // add: a picture of light, laid over what is behind it; multiply: ink that lets the paint show through
          blending: l.add ? THREE.AdditiveBlending : l.blend === 'multiply' ? THREE.MultiplyBlending : THREE.NormalBlending,
          premultipliedAlpha: l.blend === 'multiply',
          uniforms: { map: { value: null }, uOpacity: { value: 1 }, uShade: { value: 1 }, uTime: { value: 0 }, uPremul: { value: l.blend === 'multiply' ? 1 : 0 }, uWave: { value: new THREE.Vector4(...(l.wave ?? [0, 0, 0, 0])) } },
        });
        mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
        if (kind === 'image') {
          pending++;
          mat.uniforms.map.value = loader.load(l.src, (t) => {
            t.colorSpace = THREE.NoColorSpace;
            t.minFilter = THREE.LinearMipmapLinearFilter;
            t.generateMipmaps = true;
            t.anisotropy = 4;
            mesh.userData.imgAspect = t.image.width / t.image.height;
            done();
          });
        }
      }
      mesh.renderOrder = this.layers.length;
      mesh.userData = { kind, def: l, defP: l.portrait ? { ...l, ...l.portrait } : l, imgAspect: l.aspect ?? 1.6, poke: 0, pokeT: 0, w: 1, h: 1 };
      this.scene.add(mesh);
      this.layers.push(mesh);
    }
    this.letter();
    done();
  }

  /** (Re)draw the lettering layers from the words in the page: after fonts load, a language switch, a resize. */
  letter() {
    for (const mesh of this.layers) {
      if (mesh.userData.kind !== 'type') continue;
      const el = document.querySelector(mesh.userData.def.el);
      if (!el) continue;
      const c = letteringCanvas(el, window.innerWidth < 760 ? 220 : 360, mesh.userData.def);
      const u = mesh.material.uniforms.map;
      if (u.value) u.value.dispose();
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4;
      u.value = t;
      mesh.userData.imgAspect = c.width / c.height;
      // as tall on the stage as the same word set in the page
      const fs = parseFloat(getComputedStyle(el).fontSize);
      mesh.userData.typeSize = (1.3 * fs) / window.innerHeight;
      // where the same word sits in the page when its block has come to rest: the painted word takes that place
      const say = el.closest('.say');
      if (say) {
        const top = parseFloat(getComputedStyle(say).top) || 0;
        const sr = say.getBoundingClientRect(), er = el.getBoundingClientRect();
        const cx = er.left + er.width / 2, cy = top + (er.top - sr.top) + er.height / 2 + fs * 0.1;
        mesh.userData.dom = { x: (cx / window.innerWidth) * 2 - 1, y: 1 - (cy / window.innerHeight) * 2 };
      }
    }
  }

  /** p: progress of the scene's own scroll (may run a little below 0 and above 1). */
  update(p, aspect, pointer, time) {
    const d = this.def;
    const dt = Math.min(0.1, Math.max(0, time - this.last)); this.last = time;
    const portrait = aspect < 0.85;
    const c = (portrait && d.cameraPortrait) || d.camera || {};
    const pc = Math.min(1, Math.max(0, p));
    const cam = this.camera;
    cam.aspect = aspect;
    cam.fov = track(c.fov ?? 40, pc);
    cam.position.set(
      track(c.x ?? 0, pc) + pointer.x * 0.05 + Math.sin(time * 0.21) * 0.012,
      track(c.y ?? 0, pc) + pointer.y * 0.03 + Math.cos(time * 0.17) * 0.010,
      track(c.z ?? 0, pc)
    );
    cam.rotation.set(-pointer.y * 0.012, pointer.x * 0.018, track(c.roll ?? 0, pc));
    cam.updateProjectionMatrix();

    const fovRest = (track(c.fov ?? 40, 0) * Math.PI) / 180;
    for (const mesh of this.layers) {
      const ud = mesh.userData;
      const l = portrait ? ud.defP : ud.def; // phones held upright get their own placing
      const parent = l.attach ? this.layers[l.attach.to] : null;
      const depth = parent ? (portrait ? parent.userData.defP : parent.userData.def).depth : l.depth;
      const viewH = 2 * depth * Math.tan(fovRest / 2);   // view size at this depth with the camera at rest
      const viewW = viewH * aspect;
      const ia = ud.imgAspect;
      const u = mesh.material.uniforms;
      let w, h, x, y, rot = track(l.rot ?? 0, pc);

      if (ud.kind === 'motes') {
        u.uBox.value.set(viewW * 1.2, viewH * 1.2, 3);
        mesh.scale.set(viewW * 1.2, viewH * 1.2, 3);
        mesh.position.set(0, 0, -depth);
        u.uTime.value = time; u.uSize.value = (l.dot ?? 1) * 0.05 * window.innerHeight;
        u.uOpacity.value = track(l.opacity ?? 1, pc);
        continue;
      }
      if (parent) {
        // a detail fixed to a point of another picture: a flame on a lantern, an eyelid on an eye
        const pw = parent.userData.w, ph = parent.userData.h, pr = parent.rotation.z;
        const ox = (l.attach.u - 0.5) * pw, oy = (0.5 - l.attach.v) * ph;
        x = parent.position.x + ox * Math.cos(pr) - oy * Math.sin(pr);
        y = parent.position.y + ox * Math.sin(pr) + oy * Math.cos(pr);
        h = ph * (l.size ?? 0.1) * track(l.scale ?? 1, pc); w = h * (l.aspect ?? 1);
        rot += pr;
      } else {
        if (l.fit === 'sprite' || ud.kind === 'type' || ud.kind === 'glow' || ud.kind === 'rays') {
          // sized as a share of the view height, so it holds on phones too
          h = viewH * ((ud.kind === 'type' && ud.typeSize) || l.size || 0.5) * track(l.scale ?? 1, pc);
          w = h * (ud.kind === 'glow' || ud.kind === 'rays' ? (l.aspect ?? 1) : ia);
        } else {
          const over = l.over ?? 1.16; // room for the camera to move without showing an edge
          if (viewW / viewH > ia) { w = viewW * over; h = w / ia; } else { h = viewH * over; w = h * ia; }
        }
        const unit = (l.unit ?? 1) * viewH;   // pieces of one figure are placed in shares of that figure's height
        const bob = l.bob ? Math.sin(time * (l.bobSpeed ?? 0.6) + (l.bobPhase ?? 0)) * l.bob * viewH : 0;
        x = track(l.x ?? 0, pc) * viewW * 0.5 + ((l.ox ?? 0) + track(l.dx ?? 0, pc)) * unit;
        y = track(l.y ?? 0, pc) * viewH * 0.5 + ((l.oy ?? 0) + track(l.dy ?? 0, pc)) * unit + bob;
        if (l.anchor === 'left') x += w * 0.5;
        if (ud.kind === 'type' && ud.dom) {
          // ref: the camera position at which the painted word matches the word in the page
          const ref = l.ref ?? [0, 0, 0], dist = depth + ref[2], th = Math.tan(fovRest / 2);
          const k = dist / depth; w *= k; h *= k;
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
        }
      }
      ud.w = w; ud.h = h;
      mesh.scale.set(w, h, 1);
      mesh.position.set(x, y, -depth);
      mesh.rotation.z = rot;

      const op = track(l.opacity ?? 1, pc) * (ud.timeOp ?? 1);
      if (ud.kind === 'lid') {
        // blinks now and then, and when its owner is touched
        const b = l.blink ?? { every: 4.6, dur: 0.16 };
        const tt = (time + (l.phase ?? 0)) % b.every;
        let close = tt < b.dur ? Math.sin((tt / b.dur) * Math.PI) : 0;
        const second = tt - b.dur * 1.6;
        if (l.double && second > 0 && second < b.dur) close = Math.sin((second / b.dur) * Math.PI);
        if (parent && parent.userData.poke > 0.25) close = Math.max(close, Math.abs(Math.sin(parent.userData.pokeT * 9)));
        u.uClose.value = close;
      } else if (ud.kind === 'glow' || ud.kind === 'rays') {
        u.uTime.value = time + (l.phase ?? 0); u.uOpacity.value = op;
      } else {
        u.uTime.value = time; u.uOpacity.value = op; u.uShade.value = track(l.shade ?? 1, pc);
      }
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
      if (Math.abs(nx - cx) < hw && Math.abs(ny - cy) < hh) { m.userData.poke = 1; m.userData.pokeT = 0; return l.poke.name || true; }
    }
    return false;
  }

  dispose() {
    for (const m of this.layers) {
      const map = m.material.uniforms && m.material.uniforms.map; map && map.value && map.value.dispose();
      m.material.dispose(); m.geometry.dispose();
    }
  }
}

export class Stage {
  constructor(canvas, sceneDefs, opts = {}) {
    this.canvas = canvas;
    this.defs = sceneDefs;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.setClearColor(0x1c1719, 1);
    this.maxDpr = opts.maxDpr ?? 1.75;
    this.loader = new THREE.TextureLoader();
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

  /** Load a scene (and keep it); returns a promise that resolves when its layers are decoded. */
  load(id) {
    if (this.scenes.has(id)) return this.scenes.get(id).promise;
    const def = this.defs.find((d) => d.id === id);
    let resolve; const promise = new Promise((r) => (resolve = r));
    const s = new PaintedScene(def, this.loader, () => resolve(s));
    s.promise = promise;
    this.scenes.set(id, s);
    return promise;
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, this.maxDpr);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
    this.rtA.setSize(pw, ph); this.rtB.setSize(pw, ph);
    this.post.uniforms.uAspect.value = w / h;
    this.post.uniforms.uTexel.value.set(1 / pw, 1 / ph);
    this.aspect = w / h;
  }

  setPointer(nx, ny) { this.pointer.tx = nx; this.pointer.ty = ny; }

  /** Redraw the lettering that lives inside the scenes. */
  letter() { for (const s of this.scenes.values()) s.letter(); }

  /** A touch or click: the scene on screen answers. */
  poke(nx, ny) { const A = this.state.a && this.scenes.get(this.state.a); return A && A.ready ? A.pokeAt(nx, ny) : false; }

  /** state: { a, pa, b, pb, melt, center } where a/b are scene ids. */
  set(state) { Object.assign(this.state, state); }

  render(time) {
    const st = this.state;
    const A = st.a && this.scenes.get(st.a);
    if (!A || !A.ready) return false;
    const B = st.melt > 0.0005 && st.b ? this.scenes.get(st.b) : null;
    const ptr = this.pointer;
    ptr.x += (ptr.tx - ptr.x) * 0.06; ptr.y += (ptr.ty - ptr.y) * 0.06;

    A.update(st.pa, this.aspect, ptr, time);
    this.renderer.setRenderTarget(this.rtA);
    this.renderer.render(A.scene, A.camera);
    let melt = 0;
    if (B && B.ready) {
      B.update(st.pb, this.aspect, ptr, time);
      this.renderer.setRenderTarget(this.rtB);
      this.renderer.render(B.scene, B.camera);
      melt = st.melt;
    }
    if (st.anchor) {
      // the melt starts from a point on a painted layer (the lantern, say), wherever that layer is on screen
      const m = A.layers[st.anchor.layer];
      if (m) {
        m.updateMatrixWorld(); A.camera.updateMatrixWorld();
        const v = this._v.set(st.anchor.u - 0.5, 0.5 - st.anchor.v, 0).applyMatrix4(m.matrixWorld).project(A.camera);
        st.center = [v.x * 0.5 + 0.5, v.y * 0.5 + 0.5];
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
