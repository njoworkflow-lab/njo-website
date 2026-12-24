// Home, second pass. Order follows the team's document; the tunnel of pains is the intro.
// Two things hold the page together: one dotted "aquarium" background behind everything, and the pink square,
// which is the full stop of every headline, the window at the end of the tunnel, and the opening of each big scene.
const HOME = { dots: [] };

/* ---------- fixed scenes: the stage stays on screen while an empty spacer scrolls past ---------- */
const FX = [];
function fxScene(spacerSel, stageSel, opt = {}) {
  const s = { spacer: $(spacerSel), stage: $(stageSel), opt, state: 'off' };
  if (opt.iris) { s.veil = document.createElement('i'); s.veil.className = 'veil'; s.stage.appendChild(s.veil); }
  s.vids = $$('video', s.stage); FX.push(s); return s;
}
function fxTick() {
  if (APP.view === 'home') {
    const H = innerHeight, W = innerWidth; let cover = false;
    for (const s of FX) {
      const r = s.spacer.getBoundingClientRect(), st = s.stage.style;
      if (r.top >= H || r.bottom <= 0) { if (s.state !== 'off') { st.visibility = 'hidden'; s.state = 'off'; s.vids.forEach(v => v.pause()); s.opt.onOff && s.opt.onOff(); } continue; }
      if (s.state === 'off') { st.visibility = 'visible'; s.vids.forEach(v => v.play().catch(() => {})); s.opt.onOn && s.opt.onOn(); }
      let q = 1, ty = 0, p = 0;
      if (r.top > 0) { q = 1 - r.top / H; s.state = 'open'; } else if (r.bottom < H) { ty = r.bottom - H; p = 1; s.state = 'leave'; } else { p = (-r.top) / Math.max(1, r.height - H); s.state = 'on'; }
      if (s.opt.iris) {
        if (q < 1) {
          // The square rule: the opening of a scene is the full stop of the line before it. It waits until that line has been read
          // (the stop has risen past 62% of the screen), then grows from the stop itself, never from nowhere and never over the line.
          const SW = s.stage.clientWidth || W, SH = s.stage.clientHeight || H; let cx = SW / 2, cy = SH / 2, u = q;
          const dot = s.opt.from ? (s.dot || (s.dot = $(s.opt.from))) : null;
          if (dot) { const d = dot.getBoundingClientRect(), dy = d.top + d.height / 2; if (d.width && dy < H + 40) { cx = d.left + d.width / 2; cy = clamp(dy, 0, SH); const gap = Math.max(0, r.top - dy), q0 = clamp(1 - (H * .62 + gap) / H, 0, .8); u = clamp((q - q0) / (1 - q0)); } }
          const reach = 2 * Math.max(cx, SW - cx, cy, SH - cy) * 1.04, side = Math.max(dot && u > 0 ? 10 : 0, ease(u) * reach), hs = side / 2;
          st.clipPath = u <= 0 && dot ? 'inset(50%)' : `inset(${Math.max(0, cy - hs)}px ${Math.max(0, SW - cx - hs)}px ${Math.max(0, SH - cy - hs)}px ${Math.max(0, cx - hs)}px)`; s.veil.style.opacity = clamp(1 - u * 1.5);
        }
        else if (s.state !== s.last) { st.clipPath = 'none'; s.veil.style.opacity = 0; }
      } else if (r.top > 0) ty = r.top;
      st.transform = ty ? `translate3d(0,${ty}px,0)` : 'none';
      if (s.state === 'on') cover = true;
      st.pointerEvents = s.state === 'on' ? 'auto' : 'none'; s.last = s.state;
      s.opt.onProgress && s.opt.onProgress(clamp(p), q, s.state);
    }
    if (cover !== fxTick.cover) { fxTick.cover = cover; document.body.classList.toggle('hd-shade', !cover); }
  }
  requestAnimationFrame(fxTick);
}
function mq(el, html, dur) { el.innerHTML = `<div class="mq-t" style="animation-duration:${dur}s"><span>${html}</span><span aria-hidden="true">${html}</span></div>`; }
function dragRow(row) {
  let down = false, sx = 0, sl = 0, moved = 0;
  row.addEventListener('pointerdown', e => { down = true; moved = 0; sx = e.clientX; sl = row.scrollLeft; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; moved = Math.abs(dx); row.scrollLeft = sl - dx; });
  addEventListener('pointerup', () => down = false);
  row.addEventListener('click', e => { if (moved > 8) { e.preventDefault(); e.stopPropagation(); } }, true);
}

function initHome() {
  gsap.registerPlugin(ScrollTrigger);
  sceneIntro(); sceneServices(); sceneNumbers(); sceneClients(); scenePassports(); sceneIndustries(); sceneWall(); sceneTools(); sceneHow(); sceneEngage(); scenePrinciples(); sceneTeam();
  const secs = $$('#v-home section[data-label]'); let tick = 0;
  const label = () => { tick = 0; if (APP.view !== 'home') return; let cur = secs[0]; for (const s of secs) { if (s.getBoundingClientRect().top <= innerHeight * .5) cur = s; } setLabel(cur.dataset.label); };
  addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(label); }, { passive: true });
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { rootMargin: '10%' });
  $$('#v-home video[data-auto], #ft video[data-auto]').forEach(v => { if (!v.closest('.fx')) io.observe(v); });
  requestAnimationFrame(fxTick);
}

/* 01 · intro: all 36 pains in their seven groups on the tunnel walls; the light at the end is the film */
function sceneIntro() {
  const cam = $('#tnCam'), stage = $('#tnStage'), win = $('#inWin'), vid = $('#heroVid'), cv = $('#heroDots'), txt = $('#heroTxt'), shade = $('#inShade'), cap = $('#tnCap'), sp = $('#intro');
  const dv = new DotVideo(cv, vid); dv.hide = true; HOME.dots.push(dv);
  const D = 5200, P = 520, rows = []; let W, H;
  NJO.painGroups.forEach(g => { rows.push([g[0], 1]); g[1].forEach(p => rows.push([p, 0])); });
  // measuring text so that every phrase on the floor and ceiling is whole: one phrase per row, fitted to the wall's width
  const mc = document.createElement('canvas').getContext('2d'), tw = t => { mc.font = '700 100px Oswald, "Inter Tight", sans-serif'; return mc.measureText(t).width; };
  const cls = r => r[1] ? ' class="p"' : '';
  function build() {
    W = innerWidth; H = innerHeight; let k = 0; const next = () => rows[k++ % rows.length];
    // one rhythm for floor and ceiling: every line is fitted to the same width, and the space between lines is the same everywhere,
    // measured from the capitals themselves and not from the line box. A dash inside a phrase becomes a line break, never a stretched bar.
    mc.font = '700 100px Oswald, "Inter Tight", sans-serif'; const mH = mc.measureText('H'), CAP = (mH.actualBoundingBoxAscent || 81) / 100, ASC = (mH.fontBoundingBoxAscent || 119) / 100, DSC = (mH.fontBoundingBoxDescent || 29) / 100, GAP = Math.max(10, Math.round(W * .013));
    const split2 = t => { const ws = t.split(' '); if (!(t.length > 24 && ws.length > 2)) return [t]; let best = 1, bd = 1e9, acc = 0; for (let i = 1; i < ws.length; i++) { acc += ws[i - 1].length + 1; const d = Math.abs(acc - t.length / 2); if (d < bd) { bd = d; best = i; } } return [ws.slice(0, best).join(' '), ws.slice(best).join(' ')]; };
    const fitted = r => { const lines = []; r[0].toUpperCase().split(/\s+[\u2014\u2013]\s+|\s+-\s+|\.\s+/).forEach(part => split2(part.trim().replace(/\.$/, '')).forEach(l => l && lines.push(l)));
      return lines.map(l => { const fs = Math.min(300, 100 * W * .93 / Math.max(1, tw(l))), h = CAP * fs + GAP, up = ((ASC - DSC) / 2 - CAP / 2) * fs; return { h, html: `<div${cls(r)} style="font-size:${fs.toFixed(1)}px;line-height:${h.toFixed(1)}px;height:${h.toFixed(1)}px"><span style="position:relative;top:${(-up).toFixed(1)}px">${l}</span></div>` }; }); };
    const flat = () => { let h = '', tot = 0; while (tot < D) for (const x of fitted(next())) { h += x.html; tot += x.h; } return { h, fs: 100, c: ' tn-f' }; };
    const side = () => { const n = 4, fs = H / n; let h = ''; for (let i = 0; i < n; i++) { const r = next(), t = r[0].toUpperCase().replace(/\s+[\u2014\u2013]\s+|\s+-\s+|\.\s+/g, ' · ') + ' · ', rep = Math.ceil(D / Math.max(40, tw(t) * fs / 100)) + 1; h += `<div${cls(r)}>${t.repeat(rep)}</div>`; } return { h, fs, c: '' }; };
    const F = flat(), C = flat(), L = side(), R = side();
    const wall = (o, w, h, tf) => `<div class="tn-w${o.c}" style="width:${w}px;height:${h}px;font-size:${o.fs}px;backface-visibility:visible;transform:translate(-50%,-50%) ${tf}">${o.h}</div>`;
    cam.innerHTML = wall(L, D, H, `translate3d(${-W / 2}px,0,${-D / 2}px) rotateY(90deg)`) + wall(R, D, H, `translate3d(${W / 2}px,0,${-D / 2}px) rotateY(-90deg)`) +
      wall(F, W, D, `translate3d(0,${H / 2}px,${-D / 2}px) rotateX(90deg)`) + wall(C, W, D, `translate3d(0,${-H / 2}px,${-D / 2}px) rotateX(-90deg)`);
  }
  build(); addEventListener('resize', build); if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
  // words inside the banner: the client's own pains are typed one by one, selected like text in an editor and deleted. The headline under them is the answer.
  const ht = $('#heroType span'); let hi = 0, hT = 0, hOn = false;
  function typeLoop() { if (!hOn || !ht) return; const list = NJO.pains || [], t = list[hi++ % Math.max(1, list.length)] || '', box = ht.parentNode; let n = 0; box.className = 'hero-type';
    const step = () => { if (!hOn) return; ht.textContent = t.slice(0, ++n); if (n < t.length) { hT = setTimeout(step, 30 + Math.random() * 34); return; }
      hT = setTimeout(() => { box.classList.add('sel'); hT = setTimeout(() => { box.classList.add('del'); hT = setTimeout(() => { ht.textContent = ''; typeLoop(); }, 460); }, 720); }, 950); };
    step(); }
  fxScene('#intro', '#fxIntro', { onProgress: p => {
    const fly = seg(p, 0, .5), z = Math.pow(fly, 1.12) * D, k = P / (P + (D - z));
    const inTunnel = p < .505; stage.style.display = inTunnel ? 'block' : 'none'; if (inTunnel) cam.style.transform = `translateZ(${z}px)`;
    win.style.transform = `scale(${Math.min(1, k)})`; cap.style.opacity = 1 - seg(p, .36, .46);
    const tin = seg(p, .5, .58), tout = seg(p, .74, .82), o = tin * (1 - tout);
    txt.style.opacity = o; txt.style.transform = `translateY(${(1 - eo(tin)) * 34 - tout * 40}px)`; txt.style.pointerEvents = o > .6 ? 'auto' : 'none'; shade.style.opacity = o;
    if ((o > .55) !== hOn) { hOn = o > .55; clearTimeout(hT); if (hOn) typeLoop(); }
    dv.hide = p < .72; cv.style.opacity = seg(p, .74, .82); win.style.opacity = 1 - seg(p, .78, .88); dv.fade = eo(seg(p, .86, 1));
    const lb = TR(p < .5 ? 'SOUNDS FAMILIAR?' : 'SALES GROWTH'); if (sp.dataset.label !== lb) sp.dataset.label = lb;
  } });
}

/* 02 · services: the word is a wedge with a flat top; the film card below is cut to lock under its slanted foot */
function sceneServices() {
  const R = $('#svRight'), S = NJO.services, COL = ['#ef3067', '#ffd02b', '#b06bff', '#2fe07a', '#ff7a1a'], DEG = 25, TH = DEG * Math.PI / 180;
  // every service line is two sentences: how the old masters did it, then how we do it. The second one is the point, and is marked like selected text.
  const two = t => { const k = t.indexOf('. '); return k < 0 ? `<mark class="sx-b">${t}</mark>` : `<span class="sx-a">${t.slice(0, k + 1)}</span> <mark class="sx-b">${t.slice(k + 2)}</mark>`; };
  // on a phone each service is its own tall poster and carries its own words: title, thought, proof, and the four steps behind one tap
  const mob = (s, i) => `<div class="sx-m" style="--c:${COL[i]}"><h3>${s.title}</h3><p class="sx-ml">${two(s.line)}</p><p class="sx-mp"><b>${TR("A result we're proud of")}</b>${s.proof}</p><button class="sx-mb" type="button" aria-expanded="false"><i></i><span>${TR('What we do')}</span></button><ol class="sx-mo">${s.points.map(p => `<li>${p}</li>`).join('')}</ol></div>`;
  R.innerHTML = S.map((s, i) => `<article class="sx-item" data-i="${i}"><div class="sx-w"><div class="sx-word" style="color:${COL[i]}">${s.word}</div></div><div class="sx-card"><img src="media/svc-${i + 1}.webp" alt="" loading="lazy"><video data-auto muted loop playsinline preload="none" src="media/svc-${i + 1}.mp4"></video>${mob(s, i)}</div></article>`).join('');
  R.addEventListener('click', e => { const b = e.target.closest('.sx-mb'); if (!b) return; const m = b.parentNode, on = !m.classList.contains('open'); m.classList.toggle('open', on); b.setAttribute('aria-expanded', String(on)); });
  const fit = () => $$('.sx-item', R).forEach(it => {
    const wrap = $('.sx-w', it), w = $('.sx-word', it), card = $('.sx-card', it), C = R.clientWidth; w.style.fontSize = '200px';
    if (innerWidth < 860) {   // the phone poster: the word runs up the left edge for the full height, the film fills the rest
      it.classList.add('m'); const Hc = Math.round(Math.min(innerHeight * .8, 660)); it.style.height = Hc + 'px'; wrap.style.perspective = 'none'; wrap.style.height = ''; w.style.transform = '';
      w.style.fontSize = '100px'; const fs = Math.min(140, 100 * Hc / Math.max(1, w.offsetHeight)); w.style.fontSize = fs.toFixed(1) + 'px'; it.style.setProperty('--sw', Math.round(fs * .8) + 'px');
      card.style.marginTop = ''; card.style.clipPath = ''; card.style.height = ''; return; }
    it.classList.remove('m'); it.style.height = '';
    const Wt = 2 * C / Math.cos(TH); w.style.fontSize = 200 * Wt / w.scrollWidth + 'px';
    const h = w.offsetHeight, d = h * .5; wrap.style.perspective = Wt * Math.sin(TH) + 'px'; wrap.style.height = h + 'px'; w.style.transform = `rotateY(${DEG}deg)`;
    card.style.marginTop = (14 - d) + 'px'; card.style.clipPath = `polygon(0 ${d}px,100% 0,100% 100%,0 100%)`; card.style.height = `calc(${d}px + 42vh)`;
  });
  fit(); addEventListener('resize', fit); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fit(); ScrollTrigger.refresh(); });
  const N = $('#svN'), T = $('#svT'), L = $('#svL'), B = $('#svB'), Pp = $('#svP'), all = [N, T, L, B, Pp]; let cur = -1;
  // last guard for short windows: if the block is still taller than the room between the header and the buttons, its four parts shrink together and nothing slides under the header
  const room = () => { const box = T.parentNode, parts = [T, L, B, Pp]; parts.forEach(e => e.style.zoom = ''); if (innerWidth < 860) return; const over = box.scrollHeight - box.clientHeight; if (over <= 1) return;
    const used = parts.reduce((a, e) => a + e.offsetHeight, 0), z = Math.max(.7, (used - over - 4) / used); parts.forEach(e => e.style.zoom = z.toFixed(3)); };
  addEventListener('resize', () => room());
  const fill = i => { const s = S[i]; N.textContent = `[ ${s.n} / 05 ]`; N.style.color = COL[i]; T.textContent = s.title; L.classList.remove('on'); L.innerHTML = two(s.line); T.parentNode.style.setProperty('--c', COL[i]); clearTimeout(fill.t); fill.t = setTimeout(() => L.classList.add('on'), 260); B.innerHTML = s.points.map(p => `<li>${p}</li>`).join(''); Pp.innerHTML = `<b>A result we're proud of</b>${s.proof}`; Pp.style.setProperty('--c', COL[i]); room(); };
  const show = i => { if (i === cur) return; cur = i; gsap.killTweensOf(all); gsap.to(all, { opacity: 0, y: 10, duration: .16, onComplete: () => { fill(i); gsap.to(all, { opacity: 1, y: 0, duration: .4, stagger: .04, ease: 'power3.out' }); } }); };
  fill(0); cur = 0;
  $$('.sx-item', R).forEach((it, i) => {
    ScrollTrigger.create({ trigger: it, start: 'top 60%', end: 'bottom 60%', onToggle: st => st.isActive && show(i) });
    if (innerWidth < 860) { gsap.fromTo($('.sx-w', it), { y: 54 }, { y: -26, ease: 'none', scrollTrigger: { trigger: it, start: 'top 100%', end: 'bottom 0%', scrub: true } }); return; }   // on a phone the word only slides along its edge; nothing enters from the side, so nothing is ever cut
    gsap.fromTo($('.sx-w', it), { xPercent: 14, opacity: 0 }, { xPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: it, start: 'top 96%', end: 'top 52%', scrub: true } });
    gsap.fromTo($('.sx-card', it), { y: 70 }, { y: 0, ease: 'none', scrollTrigger: { trigger: it, start: 'top 96%', end: 'top 40%', scrub: true } });
  });
}

/* 03 · key figures: one packed wall of numbers, all the same height, each in its own colour, read from inside a curve */
function sceneNumbers() {
  /* Numbers, rebuilt as one system on the same ring and the same scroll:
     every figure is drawn on a canvas to one exact ink height (measured from the font), the small "$" and "+" sit top-aligned inside the same drawing,
     film plays inside the glyphs themselves (no box behind them), the label is fitted to its block, and every size comes from the free height of the screen. */
  const capEl = $('#nwCap'), botEl = capEl.parentNode, stage = $('#fxNum'), cyl = $('#nwCyl'), F = NJO.wall, N = F.length, pad2 = n => String(n).padStart(2, '0');
  const SET = [['nt-leaf', '#39e27c'], ['nt-fire', '#ff7a1f'], ['nt-ink', '#ff3d86'], ['nt-sea', '#3ec5ff'], ['nt-paper', '#f4f2f1'], ['nt-silk', '#b06bff'], ['nt-gold', '#ffc531']];
  const vbox = document.createElement('div'); vbox.className = 'nw-vids'; vbox.innerHTML = SET.map(s => `<video muted loop playsinline preload="none" src="media/${s[0]}.mp4"></video>`).join(''); stage.appendChild(vbox);
  const vids = $$('video', vbox);
  cyl.innerHTML = F.map((f, i) => `<div class="nw-b" style="--c:${SET[i][1]}"><canvas aria-label="${(f.pre || '') + f.v + (f.plus ? '+' : '')}" role="img"></canvas><span>${f.l[0]}</span><em>${f.l[1] || ''}</em></div>`).join('');
  const rail = $('#nwRail'); if (rail) rail.innerHTML = `<i class="ln"></i>${F.map((f, i) => `<span style="left:${(i + .5) / N * 100}%"><b></b></span>`).join('')}<i class="sq"></i>`;
  const bl = $$('.nw-b', cyl), ticks = rail ? $$('span', rail) : [], sq = rail ? $('.sq', rail) : null, G = bl.map(b => ({ cv: $('canvas', b), ctx: $('canvas', b).getContext('2d') }));
  const m = document.createElement('canvas').getContext('2d'), FONT = z => `700 ${z}px Oswald, "Arial Narrow", sans-serif`;
  let R = 1, ang = [], cur = -1, curA = 0, on = false, d = 1, fs = 100, fsS = 40;
  function lay() {
    const W = innerWidth, H = innerHeight, top = 96, bot = Math.max(110, botEl.offsetHeight + 26), avail = H - top - bot;   /* the foot of the scene is measured, not guessed: the stamps take the room they need in each language */
    d = Math.min(devicePixelRatio || 1, W < 860 ? 1.25 : 1.5);
    let Hn = Math.max(110, Math.min((avail - 78) / 1.25, W * (W < 760 ? .6 : .4)));
    m.font = FONT(200); const dm = m.measureText('0123456789'), A = dm.actualBoundingBoxAscent, D = dm.actualBoundingBoxDescent;
    // no figure may be wider than the screen: all figures keep one height, chosen so the widest one fits
    let widest = 0; F.forEach(f => { m.font = FONT(80); const small = (f.pre ? m.measureText(f.pre).width : 0) + (f.plus ? m.measureText('+').width : 0); m.font = FONT(200); widest = Math.max(widest, m.measureText(f.v).width + small); });
    Hn = Math.max(80, Math.min(Hn, (W - 2 * Math.max(18, W * .05)) / widest * (A + D)));
    const LS = Math.max(Hn * .22, W < 760 ? W * .085 : 0), k = Hn / (A + D);
    fs = 200 * k; fsS = fs * .4; const pad = Math.ceil(fs * .04), T = 22 + Hn + Hn * .05 + LS * .9 + 56;
    cyl.style.top = (top + avail / 2) + 'px'; R = Math.max(W, 700) * 1.6; let a = 0; ang = [];
    bl.forEach((b, i) => { const f = F[i], g = G[i], lab = $('span', b), det = $('em', b);
      m.font = FONT(fsS); const wPre = f.pre ? m.measureText(f.pre).width + fs * .012 : 0, wPlus = f.plus ? m.measureText('+').width + fs * .02 : 0;
      m.font = FONT(fs); const wMain = m.measureText(f.v).width, ink = wPre + wMain + wPlus, long = (f.l[1] || '').length > 34; m.font = FONT(100); const wl = m.measureText(f.l[0].toUpperCase()).width; const bw = Math.ceil(Math.max(ink, wl / 100 * LS, long ? Hn * .98 : 0)), ox = (bw - ink) / 2;
      Object.assign(g, { bw, ch: Math.ceil(Hn + pad * 2), xPre: ox, xMain: ox + wPre, xPlus: ox + wPre + wMain + fs * .02, base: pad + A * k, baseS: pad + A * k * .4, pre: f.pre || '', main: f.v, plus: !!f.plus, col: SET[i][1] });
      g.cv.width = Math.round(bw * d); g.cv.height = Math.round(g.ch * d); if (!g.sc) { g.sc = document.createElement('canvas'); g.sx = g.sc.getContext('2d'); } g.sc.width = g.cv.width; g.sc.height = g.cv.height; g.cv.style.cssText = `width:${bw}px;height:${g.ch}px;margin:${-pad}px 0`;
      const ls = LS;
      lab.style.cssText = `font-size:${ls.toFixed(1)}px;margin-top:${(Hn * .05).toFixed(1)}px`; det.style.width = bw + 'px'; b.style.width = bw + 'px';
      const da = 2 * Math.atan(bw / 2 / R) * 180 / Math.PI, gap = Math.max(Hn * .17, W < 760 ? W * .42 : 0) / R * 180 / Math.PI; /* on a phone one figure at a time: its neighbours wait off screen */ a += da / 2; ang.push(a);
      b.style.transform = `translate(-50%,${(-T / 2).toFixed(1)}px) rotateY(${-a}deg) translateZ(${-R}px)`; a += da / 2 + gap; paint(i); });
    const mg = Math.max(24, W * .04), sp = x => Math.asin(clamp(x / (.94 * R), 0, 1)) * 180 / Math.PI; a0 = ang[0] + sp(W / 2 - mg - G[0].bw / 2); a1 = ang[N - 1] - sp(W / 2 - mg - G[N - 1].bw / 2); if (a1 < a0) { a0 = ang[0]; a1 = ang[N - 1]; }
    turn(lastP);
  }
  function paint(i) {
    const g = G[i], c = g.ctx, v = vids[i]; if (!g.bw) return;
    c.setTransform(d, 0, 0, d, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, g.bw, g.ch); c.fillStyle = '#fff'; c.textBaseline = 'alphabetic';
    if (g.pre) { c.font = FONT(fsS); c.fillText(g.pre, g.xPre, g.baseS); }
    c.font = FONT(fs); c.fillText(g.main, g.xMain, g.base);
    if (g.plus) { c.font = FONT(fsS); c.fillText('+', g.xPlus, g.baseS); }
    c.globalCompositeOperation = 'source-in';
    if (v && v.readyState >= 2 && v.videoWidth) { const z = Math.max(g.bw / v.videoWidth, g.ch / v.videoHeight), w = v.videoWidth * z, h = v.videoHeight * z; let okf = true; try { g.sx.drawImage(v, (g.bw - w) / 2 * d, (g.ch - h) / 2 * d, w * d, h * d); } catch (e) { okf = false; }
      if (okf) { c.drawImage(g.sc, 0, 0, g.bw, g.ch); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = .14; } }
    c.fillStyle = g.col; c.fillRect(0, 0, g.bw, g.ch); c.globalAlpha = 1;
  }
  let lastP = 0, a0 = 0, a1 = 0;
  function turn(p) { lastP = p; if (!ang.length) return; const a = curA = lerp(a0, a1, clamp((p - .03) / .94)); cyl.style.transform = `translateZ(${R - 70}px) rotateY(${a}deg)`;
    if (sq) { let k = 0, best = 1e9, pos = 0; ang.forEach((x, i) => { const dd = Math.abs(x - a); if (dd < best) { best = dd; k = i; } });
      for (let i = 0; i < N - 1; i++) if (a >= ang[i] && a <= ang[i + 1]) pos = i + (a - ang[i]) / (ang[i + 1] - ang[i]); if (a >= ang[N - 1]) pos = N - 1;
      sq.style.left = (pos + .5) / N * 100 + '%'; if (k !== cur) { cur = k; ticks.forEach((t, i) => t.classList.toggle('on', i === k)); capEl.dataset.m = k === iOff ? 'of' : k === i22 ? 'all' : k === i5 ? 'five' : ''; } } }
  function frame() { if (!on) return; for (let i = 0; i < N; i++) if (Math.abs(ang[i] - curA) < 42) paint(i); requestAnimationFrame(frame); }
  /* The 22 countries are a passport page of entry stamps that never leaves the screen.
     They wait pale under every figure. At "7 offices" the seven office countries are inked, at "22 countries" all of them, at "5 continents" the five regions take five colours. */
  const iOff = F.findIndex(f => (f.l[1] || '').split('·').length > 3), i22 = F.findIndex(f => f.v === '22'), i5 = F.findIndex(f => f.v === '5');
  const offices = new Set(iOff < 0 ? [] : F[iOff].l[1].split('·').map(x => x.trim())); let si = 0;
  capEl.innerHTML = NJO.countries.map((c, g) => c[1].split('·').map((n, j) => { n = n.trim(); const r = (((si * 37) % 11) - 5) * .85, y = ((si * 53) % 7) - 3;
    const h = `<div class="st g${g}${offices.has(n) ? ' of' : ''}${j || !g ? '' : ' gs'}" style="--r:${r.toFixed(1)}deg;--y:${y}px;--i:${si}"><small>${c[0]}</small><b>${n}</b></div>`; si++; return h; }).join('')).join('');
  lay(); addEventListener('resize', lay); if (document.fonts && document.fonts.load) document.fonts.load('700 100px Oswald').then(lay).catch(() => {}); if (document.fonts && document.fonts.ready) document.fonts.ready.then(lay);
  fxScene('#numbers', '#fxNum', { iris: true, onOn: () => { on = true; requestAnimationFrame(frame); }, onOff: () => { on = false; }, onProgress: p => turn(p) });
}

/* 04 · clients: the names, the logos, the 34 industries, as three moving lines */
function sceneClients() {
  const g = NJO.names, line = a => a.map(x => `<b>${x[0]}</b> ${x[1]}`).join(' <i></i> ') + ' <i></i> ';
  mq($('#mqNames1'), line(g.slice(0, 3)), 90); mq($('#mqNames2'), line(g.slice(3)), 70);
  const R = window.NJO_CLIENTS || [];
  $('#clRows').innerHTML = R.map((r, i) => `<div class="mq cl${i % 2 ? ' rev' : ''}" id="clR${i}"></div>`).join('');
  R.forEach((r, i) => mq($('#clR' + i), r.map(l => `<img src="${l.f.startsWith('data:') ? l.f : 'media/cl/' + l.f}" width="${l.w}" height="${l.h}" alt="${l.n}" title="${l.n}" decoding="async" fetchpriority="low">`).join(''), 60 + r.length * 2.2));
  $('#clInd').innerHTML = NJO.industries34.map(c => `<div><b>${c[0]}</b><span>${c[1].split(' · ').join('<br>')}</span></div>`).join('');   // a still list, not a moving line
}

/* 05 · passports: the sentence's own full stop grows into a bar, pushes the word out and carries the new one in; then the passport is stamped */
function scenePassports() {
  const Pd = NJO.passport, B = $('#psB'), sq = $('#psSq'), L2 = $('#psL2'), nw = $('#psNew');
  B.innerHTML = TR('TESTIMONIALS').split('').map(c => `<span>${c}</span>`).join('');
  $('#psP').textContent = Pd.p;
  $('#psVal').innerHTML = Pd.validity.map(v => `<div class="ps-v"><b>${v[0]}</b><span>${v[1]}</span></div>`).join('');
  $('#psStamps').innerHTML = Pd.stamps.map((s, i) => `<div class="ps-st s${i}"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');
  // the two machine-readable lines at the foot of a real passport page, carrying the facts (always in Latin letters, as on any passport)
  { const E = (window.NJO_EN || NJO).passport, mz = t => t.toUpperCase().replace(/[^A-Z0-9]+/g, '<').replace(/^<+|<+$/g, ''), pad = t => (t + '<'.repeat(110)).slice(0, 110), box = $('#psMrz');
    if (box) [pad('P<NJO<<' + E.validity.map(v => mz(v[0] + ' ' + v[1])).join('<<')), pad(E.stamps.map(v => mz(v[0] + ' ' + v[1])).join('<<'))].forEach(t => { const el = document.createElement('span'); el.textContent = t; box.appendChild(el); }); }
  const letters = $$('span', B).reverse(), n = letters.length, ROT = [-9, 6, -4]; let tl = null, lastP = 0;
  const rnd = (i, a, b) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return a + (x - Math.floor(x)) * (b - a); };
  function build() {
    if (tl) tl.kill(); gsap.set([sq, nw, '#psA', '#psA2', '#psP', '.ps-v', '.ps-st', '.ps-col .mono', '#psMrz span', ...letters], { clearProps: 'all' });
    const fs = parseFloat(getComputedStyle(L2).fontSize), d = fs * .17, ww = B.offsetWidth, lh = L2.offsetHeight, gap = fs * .05, nwW = nw.scrollWidth + fs * .22;
    gsap.set(sq, { left: ww + gap, top: lh - d - fs * .12, width: d, height: d });
    tl = gsap.timeline({ paused: true });
    tl.to(sq, { scale: 1.7, duration: .03, ease: 'power2.out' }, .08).to(sq, { scale: 1, duration: .04, ease: 'power2.in' }, .11)
      .to(sq, { left: 0, top: lh * .03, width: ww + gap + d, height: lh * .92, duration: .26, ease: 'power2.inOut' }, .16);
    letters.forEach((l, i) => tl.to(l, { x: rnd(i, -34, 6) + 'vw', y: rnd(i + 9, -52, 48) + 'vh', rotation: rnd(i + 3, -260, 200), opacity: 0, duration: .17, ease: 'power2.out' }, .17 + .24 * ((i + .4) / n)));
    tl.to(sq, { width: nwW, duration: .09, ease: 'power3.inOut' }, .44)
      .to('#psA', { yPercent: -105, duration: .1, ease: 'power3.inOut' }, .43).fromTo('#psA2', { yPercent: 140 }, { yPercent: 0, duration: .1, ease: 'power3.inOut' }, .43)
      .fromTo(nw, { yPercent: 115 }, { yPercent: 0, duration: .09, ease: 'power3.out' }, .5)
      // the reason for the headline (the paragraph) is on screen from the first moment; the facts arrive one per small scroll, spread over the scene
      .fromTo('.ps-col .mono', { opacity: 0 }, { opacity: 1, duration: .04 }, .24)
      .fromTo('.ps-v', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .06, stagger: .075 }, .26)
      .fromTo('.ps-st', { opacity: 0, scale: 2.6, rotation: i => ROT[i] - 22 }, { opacity: 1, scale: 1, rotation: i => ROT[i], duration: .045, stagger: .08, ease: 'power4.in' }, .56)
      .fromTo('#psMrz span', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .1, stagger: .05, ease: 'none' }, .8)
      .to({}, { duration: .08 });
    tl.time(lastP * tl.duration());
  }
  build(); addEventListener('resize', build); if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
  fxScene('#trust', '#fxTrust', { iris: true, from: '.cl-foot h3 .dot', onProgress: p => { lastP = p; if (tl) tl.time(p * tl.duration()); } });
}

/* 06 · case studies by industry: no names or results here; Open goes to the Cases page */
/* a dragged row of cards with a rail under it: two steps, a counter, a position bar, and a short glide after release */
function rowRail(row, cards, opt = {}) {
  const N = cards.length, rail = document.createElement('div'); rail.className = 'in-rail mono ' + (opt.cls || '');
  rail.innerHTML = `<button class="in-step" data-d="-1" data-cur="link" aria-label="Previous">←</button><span class="in-no"><b>01</b> / ${String(N).padStart(2, '0')}</span><span class="in-bar"><i></i></span><button class="in-step" data-d="1" data-cur="link" aria-label="Next">→</button>`;
  row.after(rail);
  const bar = $('.in-bar i', rail), no = $('.in-no b', rail);
  let raf = 0, vel = 0, glide = 0, lastX = 0, lastT = 0, down = false, sx = 0, sl = 0, moved = 0;
  const sync = () => { raf = 0;
    const max = Math.max(1, row.scrollWidth - row.clientWidth), f = clamp(row.scrollLeft / max), vis = row.clientWidth / row.scrollWidth;
    bar.style.width = (vis * 100) + '%'; bar.style.left = (f * (1 - vis) * 100) + '%';
    const mid = row.getBoundingClientRect().left + row.clientWidth / 2; let best = 0, bd = 1e9;
    cards.forEach((c, i) => { const r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = i; } });
    cards.forEach((c, i) => c.classList.toggle('is-mid', i === best)); no.textContent = String(best + 1).padStart(2, '0');
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(sync); };
  row.addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); ask();
  const stop = () => { cancelAnimationFrame(glide); glide = 0; };
  row.addEventListener('pointerdown', e => { stop(); down = true; moved = 0; vel = 0; sx = lastX = e.clientX; sl = row.scrollLeft; lastT = performance.now(); });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx, t = performance.now(); moved = Math.abs(dx); row.scrollLeft = sl - dx;
    if (t > lastT) vel = lerp(vel, (lastX - e.clientX) / (t - lastT), .5); lastX = e.clientX; lastT = t; });
  addEventListener('pointerup', () => { if (!down) return; down = false; if (performance.now() - lastT > 90) vel = 0; let v = Math.max(-3, Math.min(3, vel)) * 16;
    const step = () => { if (Math.abs(v) < .4) { glide = 0; return; } row.scrollLeft += v; v *= .93; glide = requestAnimationFrame(step); }; if (Math.abs(v) > 1) glide = requestAnimationFrame(step); });
  row.addEventListener('click', e => { if (moved > 8) { e.preventDefault(); e.stopPropagation(); } }, true);
  rail.addEventListener('click', e => { const b = e.target.closest('.in-step'); if (!b) return; stop(); const w = cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap || 0); row.scrollBy({ left: +b.dataset.d * w, behavior: 'smooth' }); });
  if (opt.lowCursor) { row.addEventListener('pointerenter', () => document.body.classList.add('cur-low')); row.addEventListener('pointerleave', () => document.body.classList.remove('cur-low')); }
}

function sceneIndustries() {
  const row = $('#inRow');
  row.innerHTML = NJO.industries.map((x, i) => { const n = NJO.cases.filter(c => c.ind === x.k).length; return `<article class="in-card"><video class="in-bg" data-auto muted loop playsinline preload="none" poster="media/ind-${i}.webp" src="media/ind-${i}.mp4"></video><div class="in-tx"><h3>${x.t}</h3><p>${x.s}</p></div><a class="tk" data-tk="line" data-stub="Open" href="#cases-${x.k}">Cases</a></article>`; }).join('');
  rowRail(row, $$('.in-card', row), { lowCursor: true });
}

/* 07 · portfolio wall: the live site's own idea, kept: one flat grid of 36 real NJO frames seen through a fisheye lens.
   Closer than before, and it glides: the wall follows the hand with a soft lag and leans a little toward the cursor. */
function sceneWall() {
  const cv = $('#gw'), now = $('#gwNow'), FILMS = NJO.wallFilms || [], MOB = () => innerWidth < 860, fx = $('#fxWall');
  const used = () => fx.classList.add('used');
  const S = { ox: .4, oy: .5, tx: .4, ty: .5, vx: 0, vy: 0, drag: false, on: false, intro: 0, speed: 0, scroll: 0, lx: 0, ly: 0, moved: 0, idx: -1, hx: -99, hy: -99 };
  let gl = null, U = {}, ok = false;
  const Z = () => lerp(.46, MOB() ? .92 : 1.06, S.intro), K = () => (.2 + Math.min(.32, S.speed * 5)) * (.35 + .65 * S.intro);
  try {
    gl = cv.getContext('webgl', { antialias: false, alpha: false });
    const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const fs = `precision mediump float;uniform sampler2D T;uniform vec2 R,O,H,M;uniform float K,Z,tm;
    void main(){vec2 fc=gl_FragCoord.xy;vec2 q=(fc/R*2.-1.)*vec2(R.x/R.y,-1.);float r2=dot(q,q);
    vec2 w=q*(1.+K*r2)/Z+O;vec2 g=w/vec2(.8,1.);vec2 t=floor(g);vec2 f=fract(g);
    vec3 bg=vec3(.022,.022,.026)*(1.-r2*.2);
    vec2 a=abs(f-.5)*vec2(.8,1.);float rr=.03;vec2 b=vec2(.4,.5)-vec2(.022)-rr;float dist=length(max(a-b,0.))-rr;
    if(dist>0.){gl_FragColor=vec4(bg,1.);return;}
    vec2 ff=clamp((f-vec2(.0275,.022))/vec2(.945,.956),0.,1.);
    vec2 cell=mod(t,vec2(10.,6.));vec2 uv=(cell+ff)/vec2(10.,6.);vec3 c=texture2D(T,uv).rgb;
    float hov=1.-step(.5,length(t-H));
    float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l)*vec3(1.,.97,.95),c,.3+hov*.7);
    vec2 m=(M/R*2.-1.)*vec2(R.x/R.y,-1.);float sp=exp(-dot(q-m,q-m)*1.6);
    c*=.34+.4*sp+hov*.5;c*=1.-r2*.3;c*=smoothstep(0.,-.012,dist)*.25+.75;
    float n=fract(sin(dot(fc+tm,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.04;
    gl_FragColor=vec4(c,1.);}`;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['T', 'R', 'O', 'H', 'M', 'K', 'Z', 'tm'].forEach(n => U[n] = gl.getUniformLocation(pr, n));
    const tex = gl.createTexture(), im = new Image();
    im.onload = () => { gl.bindTexture(gl.TEXTURE_2D, tex); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); ok = true; };
    im.src = (MOB() || gl.getParameter(gl.MAX_TEXTURE_SIZE) < 4000) ? 'media/wall_films_s.jpg' : 'media/wall_films.jpg';
  } catch (e) { console.warn('wall', e); gl = null; }
  const img2 = new Image(); if (!gl) img2.src = 'media/wall_films_s.jpg';
  function pick(cx, cy, ox, oy) {
    const r = cv.getBoundingClientRect(), W = r.width, H = r.height, qx = ((cx - r.left) / W * 2 - 1) * W / H, qy = (cy - r.top) / H * 2 - 1, k = 1 + K() * (qx * qx + qy * qy);
    const tx = Math.floor((qx * k / Z() + ox) / .8), ty = Math.floor(qy * k / Z() + oy); return { tx, ty, idx: ((ty % 6) + 6) % 6 * 10 + ((tx % 10) + 10) % 10 };
  }
  function draw(t) {
    if (!S.on) return;
    if (!S.drag) { S.tx += S.vx; S.ty += S.vy; S.vx *= .95; S.vy *= .95; S.tx += .0005; }
    S.speed = lerp(S.speed, Math.hypot(S.vx, S.vy), .08);
    const lean = S.drag ? 0 : 1, gx = S.tx + (APP.mx / innerWidth - .5) * .22 * lean, gy = S.ty + S.scroll + (APP.my / innerHeight - .5) * .16 * lean;
    S.ox = lerp(S.ox, gx, .075); S.oy = lerp(S.oy, gy, .075);
    const d = Math.min(devicePixelRatio || 1, MOB() ? 1.25 : 1.6), W = Math.round(cv.clientWidth * d), H = Math.round(cv.clientHeight * d);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const pk = pick(APP.mx, APP.my, S.ox, S.oy);
    if (pk.idx !== S.idx) { S.idx = pk.idx; const m = FILMS[pk.idx]; if (m) now.innerHTML = `<b>${m.n}</b>`; }
    if (gl && ok) {
      gl.viewport(0, 0, W, H); gl.uniform1i(U.T, 0); gl.uniform2f(U.R, W, H); gl.uniform2f(U.O, S.ox, S.oy); gl.uniform2f(U.H, pk.tx, pk.ty);
      const r = cv.getBoundingClientRect(); gl.uniform2f(U.M, (APP.mx - r.left) * d, (APP.my - r.top) * d); gl.uniform1f(U.K, K()); gl.uniform1f(U.Z, Z()); gl.uniform1f(U.tm, (t || 0) % 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    } else if (!gl && img2.complete) {
      const c = cv.getContext('2d'), th = H / 2 * Z(), tw = th * .8, ox = S.ox / .8; c.fillStyle = '#060607'; c.fillRect(0, 0, W, H);
      for (let j = -2; j < 3; j++) for (let i = -4; i < 5; i++) { const tx = Math.floor(ox) + i, ty = Math.floor(S.oy) + j, idx = ((ty % 6) + 6) % 6 * 10 + ((tx % 10) + 10) % 10; c.drawImage(img2, (idx % 10) * 200, Math.floor(idx / 10) * 250, 200, 250, W / 2 + (tx - ox) * tw + 5, H / 2 + (ty - S.oy) * th + 5, tw - 10, th - 10); }
    }
    requestAnimationFrame(draw);
  }
  cv.addEventListener('pointerdown', e => { S.drag = true; S.moved = 0; S.lx = e.clientX; S.ly = e.clientY; S.vx = S.vy = 0; cv.setPointerCapture && cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!S.drag) return; const h = cv.clientHeight * Z() / 2, dx = (e.clientX - S.lx) / h, dy = (e.clientY - S.ly) / h; S.lx = e.clientX; S.ly = e.clientY; S.tx -= dx; S.ty -= dy; S.vx = -dx * .6; S.vy = -dy * .6; S.moved += Math.abs(dx) + Math.abs(dy); if (S.moved > .05) used(); });
  const up = () => { S.drag = false; }; cv.addEventListener('pointercancel', up);
  // a click that did not drag plays that film in the pop-out
  cv.addEventListener('pointerup', e => { const tap = S.drag && S.moved < .03; S.drag = false; if (!tap) return; const f = FILMS[pick(e.clientX, e.clientY, S.ox, S.oy).idx]; if (f) openFilm('wall/' + f.k); });
  // the view also moves with the four arrow keys and the four buttons at the edges
  const push = (x, y) => { S.vx += x * .045; S.vy += y * .045; used(); };
  $$('.gw-e', fx).forEach(b => b.addEventListener('click', () => { const d = b.dataset.d.split(','); push(+d[0], +d[1]); }));
  addEventListener('keydown', e => { if (!S.on || S.intro < .9 || !$('#film').hidden || APP.view !== 'home') return; const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); push(d[0], d[1]); const k = $(`.gw-keys i[data-k="${e.key}"]`, fx); if (k) { k.classList.add('on'); setTimeout(() => k.classList.remove('on'), 180); } });
  fxScene('#wall', '#fxWall', { iris: true, from: '#ind .giant .dot', onOn: () => { S.on = true; requestAnimationFrame(draw); }, onOff: () => { S.on = false; }, onProgress: (p, q) => { S.intro = ease(clamp(q * .5 + seg(p, 0, .22) * .5)); S.scroll = p * 1.6; } });
}

/* 08 · tools: eleven cards you drag through; each opens the Services page */
function sceneTools() {
  const row = $('#tlRow'), PIC = ['pic-telescope.webp', 'pic-haze.webp', 'pic-flowers.webp', 'pic-tiles.webp', 'pic-faces.webp', 'ban-team.webp', 'pic-crew.webp', 'ban-services.webp', 'pic-train.webp', 'ban-cases.webp', 'pic-masks.webp'], COL = ['#2fe07a', '#ffd02b', '#b06bff', '#ef3067', '#ff7a1a', '#3ec5ff'];
  // one sign per tool, each drawn for its meaning. The eleven drawings live in pages.js (NJO_SIGNS) because the Services page uses them too.
  row.innerHTML = NJO.toolbox.map((t, i) => `<a class="tl-card" href="#services" style="--c:${COL[i % 6]}" draggable="false" data-cur="link"><div class="tl-pic"><video data-auto muted loop playsinline preload="none" poster="media/tool-${i + 1}.webp" src="media/tool-${i + 1}.mp4"></video></div><div class="tl-b"><h3>${t[0]}</h3><svg class="tl-s" viewBox="0 0 64 64" aria-hidden="true"><path fill-rule="evenodd" d="${NJO_SIGNS[i % NJO_SIGNS.length]}"/></svg></div><p>${t[1]}</p></a>`).join('');
  rowRail(row, $$('.tl-card', row), { cls: 'tl-rail' });
}

/* 09 · how we work: six stages on one line */
// in Russian the team wrote two of the results in the form that follows «Что вы получаете»; shown alone on this line they stand in the plain form
function sceneHow() { const NOM = { 'Стратегию с дорожной картой': 'Стратегия с дорожной картой', 'Карту ответственности': 'Карта ответственности' }, TILT = [-1.1, .8, -.6, 1, -.8, .6];
  // six papers, not six steps: every stage shows its accountable department, its document and its KPI stamp
  $('#hwLine').innerHTML = NJO.stages.map((s, i) => `<article class="hw-doc" style="--r:${TILT[i]}deg"><header class="mono"><b>${String(i + 1).padStart(2, '0')}</b><span>${s[2]}</span></header><h3>${s[0]}</h3><footer><span class="mono">${TR('Document')}</span><p>${NOM[s[3]] || s[3]}</p></footer><i class="hw-stamp">KPI</i></article>`).join('');
  const tl = gsap.timeline({ scrollTrigger: { trigger: '#hwLine', start: 'top 92%', end: 'top 34%', scrub: true } });
  tl.fromTo('.hw-doc', { y: 70, opacity: 0, rotation: i => TILT[i] * 4 }, { y: 0, opacity: 1, rotation: i => TILT[i], duration: .5, stagger: .12, ease: 'power2.out' }, 0)
    .fromTo('.hw-stamp', { scale: 2.6, opacity: 0 }, { scale: 1, opacity: .92, duration: .16, stagger: .12, ease: 'power4.in' }, .42);
}

/* 10 · engagement models: four simple options, as tickets */
function sceneEngage() {
  const PIC = ['ban-contact.webp', 'ban-work.webp', 'pic-crew.webp', 'ban-team.webp'], COL = ['#ef3067', '#ffd02b', '#2fe07a', '#b06bff'];
  $('#egRow').innerHTML = NJO.models.map((m, i) => `<article class="eg-card" style="--c:${COL[i]}"><div class="eg-pic"><video data-auto muted loop playsinline preload="none" poster="media/eg-${i}.webp" src="media/eg-${i}.mp4"></video></div><div class="eg-b"><h3>${m.t}</h3><h4>${m.s}</h4><p>${m.d}</p><small>${m.ideal ? `<b>Ideal if:</b> ${m.ideal}` : `<b>What you receive:</b> ${m.receive}<br><b>Commitment:</b> ${m.commit}`}</small>${i === 0 ? '<a class="tk" data-tk="pink" data-stub="Book" href="#contact">A tasting session</a>' : '<a class="tk" data-tk="line" data-stub="Ask" href="#contact">Discuss</a>'}</div></article>`).join('');
}

/* 11 · principles */
function scenePrinciples() {
  // five principles as five still lines, and beside them the three kinds of client the agency refuses, stamped like a refused visa
  $('#prFive').innerHTML = NJO.principles.map(p => `<li><h3>${p[0]}</h3><p>${p[1].split('. ')[0].replace(/\.$/, '')}.</p></li>`).join('');
  $('#prNo').innerHTML = `<span class="mono">${TR('[ WHO WE’RE NOT A GOOD FIT FOR ]')}</span>` + NJO.notfor.map((t, i) => `<div class="pr-ref r${i}"><b>${TR('Visa refused')}</b><span>${t}</span></div>`).join('');
  gsap.fromTo('.pr-ref', { scale: 2.2, opacity: 0 }, { scale: 1, opacity: 1, duration: .3, stagger: .3, ease: 'power4.in', scrollTrigger: { trigger: '#prNo', start: 'top 80%', end: 'top 30%', scrub: true } });
}

/* 12 · team */
function sceneTeam() { fxScene('#teamhome', '#fxTeam', { iris: true, from: '.pr-big .dot' }); }
