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
  if (m <= 0.0005) { gl_FragColor = vec4(a + (hash(uv * 1387.0 + uTime) - 0.5) * uGrain, 1.0); return; }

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

  col += (hash(uv * 1387.0 + uTime) - 0.5) * uGrain;
  gl_FragColor = vec4(col, 1.0);
}`;

class PaintedScene {
  constructor(def, loader, onReady) {
    this.def = def;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    this.layers = [];
    this.ready = false;
    let pending = def.layers.length;
    for (const l of def.layers) {
      const tex = loader.load(l.src, (t) => {
        t.colorSpace = THREE.NoColorSpace;
        t.minFilter = THREE.LinearMipmapLinearFilter;
        t.generateMipmaps = true;
        t.anisotropy = 4;
        mesh.userData.imgAspect = t.image.width / t.image.height;
        if (--pending === 0) { this.ready = true; onReady && onReady(this); }
      });
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: !!l.alpha, depthTest: false, depthWrite: false });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
      mesh.renderOrder = this.layers.length;
      mesh.userData = { def: l, defP: l.portrait ? { ...l, ...l.portrait } : l, imgAspect: 1.6 };
      this.scene.add(mesh);
      this.layers.push(mesh);
    }
  }

  /** p: progress of the scene's own scroll (may run a little below 0 and above 1). */
  update(p, aspect, pointer, time) {
    const d = this.def;
    const c = (aspect < 0.85 && d.cameraPortrait) || d.camera || {};
    const pc = Math.min(1, Math.max(0, p));
    const cam = this.camera;
    cam.aspect = aspect;
    cam.fov = track(c.fov ?? 40, pc);
    cam.position.set(
      track(c.x ?? 0, pc) + pointer.x * 0.05 + Math.sin(time * 0.21) * 0.012,
      track(c.y ?? 0, pc) + pointer.y * 0.03 + Math.cos(time * 0.17) * 0.010,
      track(c.z ?? 0, pc)
    );
    cam.rotation.set(-pointer.y * 0.012, pointer.x * 0.018, 0);
    cam.updateProjectionMatrix();

    const fovRest = (track(c.fov ?? 40, 0) * Math.PI) / 180;
    for (const mesh of this.layers) {
      const l = aspect < 0.85 ? mesh.userData.defP : mesh.userData.def; // phones held upright get their own placing
      const depth = l.depth;
      const viewH = 2 * depth * Math.tan(fovRest / 2);   // view size at this depth with the camera at rest
      const viewW = viewH * aspect;
      const ia = mesh.userData.imgAspect;
      let w, h;
      if (l.fit === 'sprite') {
        // sized as a share of the view height, so it holds on phones too
        h = viewH * (l.size ?? 0.5) * track(l.scale ?? 1, pc);
        w = h * ia;
      } else {
        const over = l.over ?? 1.16; // room for the camera to move without showing an edge
        if (viewW / viewH > ia) { w = viewW * over; h = w / ia; } else { h = viewH * over; w = h * ia; }
      }
      mesh.scale.set(w, h, 1);
      const bob = l.bob ? Math.sin(time * (l.bobSpeed ?? 0.6) + (l.bobPhase ?? 0)) * l.bob * viewH : 0;
      mesh.position.set(
        track(l.x ?? 0, pc) * viewW * 0.5,
        track(l.y ?? 0, pc) * viewH * 0.5 + bob,
        -depth
      );
      mesh.rotation.z = track(l.rot ?? 0, pc);
      if (l.opacity !== undefined) mesh.material.opacity = track(l.opacity, pc);
    }
  }

  dispose() {
    for (const m of this.layers) { m.material.map && m.material.map.dispose(); m.material.dispose(); m.geometry.dispose(); }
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
        uInk: { value: new THREE.Color(0x100d0e) }, uLine: { value: new THREE.Color(0xf4efec) },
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
