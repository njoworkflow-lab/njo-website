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
        if (q < 1) { const side = ease(q) * Math.max(W, H) * 1.06; st.clipPath = `inset(${Math.max(0, (H - side) / 2)}px ${Math.max(0, (W - side) / 2)}px)`; s.veil.style.opacity = clamp(1 - q * 1.5); }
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
    const fitted = r => { const t = r[0].toUpperCase(), ws = t.split(' '); let lines = [t];
      if (t.length > 24 && ws.length > 2) { let best = 1, bd = 1e9, acc = 0; for (let i = 1; i < ws.length; i++) { acc += ws[i - 1].length + 1; const d = Math.abs(acc - t.length / 2); if (d < bd) { bd = d; best = i; } } lines = [ws.slice(0, best).join(' '), ws.slice(best).join(' ')]; }
      return lines.map(l => { const fs = Math.min(300, 100 * W * .93 / Math.max(1, tw(l))), h = fs * .96; return { h, html: `<div${cls(r)} style="font-size:${fs.toFixed(1)}px;line-height:${h.toFixed(1)}px;height:${h.toFixed(1)}px">${l}</div>` }; }); };
    const flat = () => { let h = '', tot = 0; while (tot < D) for (const x of fitted(next())) { h += x.html; tot += x.h; } return { h, fs: 100, c: ' tn-f' }; };
    const side = () => { const n = 4, fs = H / n; let h = ''; for (let i = 0; i < n; i++) { const r = next(), t = r[0].toUpperCase() + ' · ', rep = Math.ceil(D / Math.max(40, tw(t) * fs / 100)) + 1; h += `<div${cls(r)}>${t.repeat(rep)}</div>`; } return { h, fs, c: '' }; };
    const F = flat(), C = flat(), L = side(), R = side();
    const wall = (o, w, h, tf) => `<div class="tn-w${o.c}" style="width:${w}px;height:${h}px;font-size:${o.fs}px;backface-visibility:visible;transform:translate(-50%,-50%) ${tf}">${o.h}</div>`;
    cam.innerHTML = wall(L, D, H, `translate3d(${-W / 2}px,0,${-D / 2}px) rotateY(90deg)`) + wall(R, D, H, `translate3d(${W / 2}px,0,${-D / 2}px) rotateY(-90deg)`) +
      wall(F, W, D, `translate3d(0,${H / 2}px,${-D / 2}px) rotateX(90deg)`) + wall(C, W, D, `translate3d(0,${-H / 2}px,${-D / 2}px) rotateX(-90deg)`);
  }
  build(); addEventListener('resize', build); if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
  fxScene('#intro', '#fxIntro', { onProgress: p => {
    const fly = seg(p, 0, .5), z = Math.pow(fly, 1.12) * D, k = P / (P + (D - z));
    const inTunnel = p < .505; stage.style.display = inTunnel ? 'block' : 'none'; if (inTunnel) cam.style.transform = `translateZ(${z}px)`;
    win.style.transform = `scale(${Math.min(1, k)})`; cap.style.opacity = 1 - seg(p, .36, .46);
    const tin = seg(p, .5, .58), tout = seg(p, .74, .82), o = tin * (1 - tout);
    txt.style.opacity = o; txt.style.transform = `translateY(${(1 - eo(tin)) * 34 - tout * 40}px)`; txt.style.pointerEvents = o > .6 ? 'auto' : 'none'; shade.style.opacity = o;
    dv.hide = p < .72; cv.style.opacity = seg(p, .74, .82); win.style.opacity = 1 - seg(p, .78, .88); dv.fade = eo(seg(p, .86, 1));
    const lb = TR(p < .5 ? 'SOUNDS FAMILIAR?' : 'SALES GROWTH'); if (sp.dataset.label !== lb) sp.dataset.label = lb;
  } });
}

/* 02 · services: the word is a wedge with a flat top; the film card below is cut to lock under its slanted foot */
function sceneServices() {
  const R = $('#svRight'), S = NJO.services, COL = ['#ef3067', '#ffd02b', '#b06bff', '#2fe07a', '#ff7a1a'], DEG = 25, TH = DEG * Math.PI / 180;
  R.innerHTML = S.map((s, i) => `<article class="sx-item" data-i="${i}"><div class="sx-w"><div class="sx-word" style="color:${COL[i]}">${s.word}</div></div><div class="sx-card"><img src="media/svc-${i + 1}.webp" alt="" loading="lazy"><video data-auto muted loop playsinline preload="none" src="media/svc-${i + 1}.mp4"></video></div></article>`).join('');
  const fit = () => $$('.sx-item', R).forEach(it => {
    const wrap = $('.sx-w', it), w = $('.sx-word', it), card = $('.sx-card', it), C = R.clientWidth; w.style.fontSize = '200px';
    if (innerWidth < 860) { w.style.fontSize = 200 * C / w.scrollWidth + 'px'; wrap.style.perspective = 'none'; w.style.transform = 'none'; wrap.style.height = w.offsetHeight + 'px'; card.style.marginTop = '10px'; card.style.clipPath = 'none'; card.style.height = '46vh'; return; }
    const Wt = 2 * C / Math.cos(TH); w.style.fontSize = 200 * Wt / w.scrollWidth + 'px';
    const h = w.offsetHeight, d = h * .5; wrap.style.perspective = Wt * Math.sin(TH) + 'px'; wrap.style.height = h + 'px'; w.style.transform = `rotateY(${DEG}deg)`;
    card.style.marginTop = (14 - d) + 'px'; card.style.clipPath = `polygon(0 ${d}px,100% 0,100% 100%,0 100%)`; card.style.height = `calc(${d}px + 42vh)`;
  });
  fit(); addEventListener('resize', fit); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fit(); ScrollTrigger.refresh(); });
  const N = $('#svN'), T = $('#svT'), L = $('#svL'), B = $('#svB'), Pp = $('#svP'), all = [N, T, L, B, Pp]; let cur = -1;
  const fill = i => { const s = S[i]; N.textContent = `[ ${s.n} / 05 ]`; N.style.color = COL[i]; T.textContent = s.title; L.textContent = s.line; B.innerHTML = s.points.map(p => `<li>${p}</li>`).join(''); Pp.innerHTML = `<b>A result we're proud of</b>${s.proof}`; Pp.style.setProperty('--c', COL[i]); };
  const show = i => { if (i === cur) return; cur = i; gsap.killTweensOf(all); gsap.to(all, { opacity: 0, y: 10, duration: .16, onComplete: () => { fill(i); gsap.to(all, { opacity: 1, y: 0, duration: .4, stagger: .04, ease: 'power3.out' }); } }); };
  fill(0); cur = 0;
  $$('.sx-item', R).forEach((it, i) => {
    ScrollTrigger.create({ trigger: it, start: 'top 60%', end: 'bottom 60%', onToggle: st => st.isActive && show(i) });
    gsap.fromTo($('.sx-w', it), { xPercent: 14, opacity: 0 }, { xPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: it, start: 'top 96%', end: 'top 52%', scrub: true } });
    gsap.fromTo($('.sx-card', it), { y: 70 }, { y: 0, ease: 'none', scrollTrigger: { trigger: it, start: 'top 96%', end: 'top 40%', scrub: true } });
  });
}

/* 03 · key figures: one packed wall of numbers, all the same height, each in its own colour, read from inside a curve */
function sceneNumbers() {
  /* Numbers, rebuilt as one system on the same ring and the same scroll:
     every figure is drawn on a canvas to one exact ink height (measured from the font), the small "$" and "+" sit top-aligned inside the same drawing,
     film plays inside the glyphs themselves (no box behind them), the label is fitted to its block, and every size comes from the free height of the screen. */
  const stage = $('#fxNum'), cyl = $('#nwCyl'), F = NJO.wall, N = F.length, pad2 = n => String(n).padStart(2, '0');
  const SET = [['nt-leaf', '#39e27c'], ['nt-fire', '#ff7a1f'], ['nt-ink', '#ff3d86'], ['nt-sea', '#3ec5ff'], ['nt-paper', '#f4f2f1'], ['nt-silk', '#b06bff'], ['nt-gold', '#ffc531']];
  const vbox = document.createElement('div'); vbox.className = 'nw-vids'; vbox.innerHTML = SET.map(s => `<video muted loop playsinline preload="none" src="media/${s[0]}.mp4"></video>`).join(''); stage.appendChild(vbox);
  const vids = $$('video', vbox);
  cyl.innerHTML = F.map((f, i) => `<div class="nw-b" style="--c:${SET[i][1]}"><canvas aria-label="${(f.pre || '') + f.v + (f.plus ? '+' : '')}" role="img"></canvas><span>${f.l[0]}</span><em>${f.l[1] || ''}</em></div>`).join('');
  const rail = $('#nwRail'); if (rail) rail.innerHTML = `<i class="ln"></i>${F.map((f, i) => `<span style="left:${(i + .5) / N * 100}%"><b></b></span>`).join('')}<i class="sq"></i>`;
  const bl = $$('.nw-b', cyl), ticks = rail ? $$('span', rail) : [], sq = rail ? $('.sq', rail) : null, G = bl.map(b => ({ cv: $('canvas', b), ctx: $('canvas', b).getContext('2d') }));
  const m = document.createElement('canvas').getContext('2d'), FONT = z => `700 ${z}px Oswald, "Arial Narrow", sans-serif`;
  let R = 1, ang = [], cur = -1, curA = 0, on = false, d = 1, fs = 100, fsS = 40;
  function lay() {
    const W = innerWidth, H = innerHeight, top = 96, bot = rail && W > 760 ? 96 : 58, avail = H - top - bot;
    d = Math.min(devicePixelRatio || 1, W < 860 ? 1.25 : 1.5);
    const Hn = Math.max(110, Math.min((avail - 78) / 1.25, W * (W < 760 ? .6 : .4))), LS = Hn * .22;
    m.font = FONT(200); const dm = m.measureText('0123456789'), A = dm.actualBoundingBoxAscent, D = dm.actualBoundingBoxDescent, k = Hn / (A + D);
    fs = 200 * k; fsS = fs * .4; const pad = Math.ceil(fs * .04), T = 22 + Hn + Hn * .05 + LS * .9 + 56;
    cyl.style.top = (top + avail / 2) + 'px'; R = Math.max(W, 700) * 1.6; let a = 0; ang = [];
    bl.forEach((b, i) => { const f = F[i], g = G[i], lab = $('span', b), det = $('em', b);
      m.font = FONT(fsS); const wPre = f.pre ? m.measureText(f.pre).width + fs * .012 : 0, wPlus = f.plus ? m.measureText('+').width + fs * .02 : 0;
      m.font = FONT(fs); const wMain = m.measureText(f.v).width, ink = wPre + wMain + wPlus, long = (f.l[1] || '').length > 34; m.font = FONT(100); const wl = m.measureText(f.l[0].toUpperCase()).width; const bw = Math.ceil(Math.max(ink, wl / 100 * LS, long ? Hn * .98 : 0)), ox = (bw - ink) / 2;
      Object.assign(g, { bw, ch: Math.ceil(Hn + pad * 2), xPre: ox, xMain: ox + wPre, xPlus: ox + wPre + wMain + fs * .02, base: pad + A * k, baseS: pad + A * k * .4, pre: f.pre || '', main: f.v, plus: !!f.plus, col: SET[i][1] });
      g.cv.width = Math.round(bw * d); g.cv.height = Math.round(g.ch * d); if (!g.sc) { g.sc = document.createElement('canvas'); g.sx = g.sc.getContext('2d'); } g.sc.width = g.cv.width; g.sc.height = g.cv.height; g.cv.style.cssText = `width:${bw}px;height:${g.ch}px;margin:${-pad}px 0`;
      const ls = LS;
      lab.style.cssText = `font-size:${ls.toFixed(1)}px;margin-top:${(Hn * .05).toFixed(1)}px`; det.style.width = bw + 'px'; b.style.width = bw + 'px';
      const da = 2 * Math.atan(bw / 2 / R) * 180 / Math.PI, gap = Hn * .17 / R * 180 / Math.PI; a += da / 2; ang.push(a);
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
      sq.style.left = (pos + .5) / N * 100 + '%'; if (k !== cur) { cur = k; ticks.forEach((t, i) => t.classList.toggle('on', i === k)); } } }
  function frame() { if (!on) return; for (let i = 0; i < N; i++) if (Math.abs(ang[i] - curA) < 42) paint(i); requestAnimationFrame(frame); }
  lay(); addEventListener('resize', lay); if (document.fonts && document.fonts.load) document.fonts.load('700 100px Oswald').then(lay).catch(() => {}); if (document.fonts && document.fonts.ready) document.fonts.ready.then(lay);
  mq($('#mqCountries'), NJO.countries.map(c => `<b>${c[0]}</b> ${c[1]}`).join(' <i></i> ') + ' <i></i> ', 46);
  fxScene('#numbers', '#fxNum', { iris: true, onOn: () => { on = true; requestAnimationFrame(frame); }, onOff: () => { on = false; }, onProgress: p => turn(p) });
}

/* 04 · clients: the names, the logos, the 34 industries, as three moving lines */
function sceneClients() {
  const g = NJO.names, line = a => a.map(x => `<b>${x[0]}</b> ${x[1]}`).join(' <i></i> ') + ' <i></i> ';
  mq($('#mqNames1'), line(g.slice(0, 3)), 90); mq($('#mqNames2'), line(g.slice(3)), 70);
  const R = window.NJO_CLIENTS || [];
  $('#clRows').innerHTML = R.map((r, i) => `<div class="mq cl${i % 2 ? ' rev' : ''}" id="clR${i}"></div>`).join('');
  R.forEach((r, i) => mq($('#clR' + i), r.map(l => `<img src="${l.f.startsWith('data:') ? l.f : 'media/cl/' + l.f}" width="${l.w}" height="${l.h}" alt="${l.n}" title="${l.n}" decoding="async" fetchpriority="low">`).join(''), 60 + r.length * 2.2));
  mq($('#mqInd'), NJO.industries34.map(c => `<b>${c[0]}</b> ${c[1]}`).join(' <i></i> ') + ' <i></i> ', 110);
}

/* 05 · passports: the sentence's own full stop grows into a bar, pushes the word out and carries the new one in; then the passport is stamped */
function scenePassports() {
  const Pd = NJO.passport, B = $('#psB'), sq = $('#psSq'), L2 = $('#psL2'), nw = $('#psNew');
  B.innerHTML = TR('TESTIMONIALS').split('').map(c => `<span>${c}</span>`).join('');
  $('#psP').textContent = Pd.p;
  $('#psVal').innerHTML = Pd.validity.map(v => `<div class="ps-v"><b>${v[0]}</b><span>${v[1]}</span></div>`).join('');
  $('#psStamps').innerHTML = Pd.stamps.map((s, i) => `<div class="ps-st s${i}"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');
  const letters = $$('span', B).reverse(), n = letters.length, ROT = [-9, 6, -4]; let tl = null, lastP = 0;
  const rnd = (i, a, b) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return a + (x - Math.floor(x)) * (b - a); };
  function build() {
    if (tl) tl.kill(); gsap.set([sq, nw, '#psA', '#psA2', '#psP', '.ps-v', '.ps-st', '.ps-col .mono', ...letters], { clearProps: 'all' });
    const fs = parseFloat(getComputedStyle(L2).fontSize), d = fs * .17, ww = B.offsetWidth, lh = L2.offsetHeight, gap = fs * .05, nwW = nw.scrollWidth + fs * .22;
    gsap.set(sq, { left: ww + gap, top: lh - d - fs * .12, width: d, height: d });
    tl = gsap.timeline({ paused: true });
    tl.to(sq, { scale: 1.7, duration: .03, ease: 'power2.out' }, .08).to(sq, { scale: 1, duration: .04, ease: 'power2.in' }, .11)
      .to(sq, { left: 0, top: lh * .03, width: ww + gap + d, height: lh * .92, duration: .26, ease: 'power2.inOut' }, .16);
    letters.forEach((l, i) => tl.to(l, { x: rnd(i, -34, 6) + 'vw', y: rnd(i + 9, -52, 48) + 'vh', rotation: rnd(i + 3, -260, 200), opacity: 0, duration: .17, ease: 'power2.out' }, .17 + .24 * ((i + .4) / n)));
    tl.to(sq, { width: nwW, duration: .09, ease: 'power3.inOut' }, .44)
      .to('#psA', { yPercent: -105, duration: .1, ease: 'power3.inOut' }, .43).fromTo('#psA2', { yPercent: 140 }, { yPercent: 0, duration: .1, ease: 'power3.inOut' }, .43)
      .fromTo(nw, { yPercent: 115 }, { yPercent: 0, duration: .09, ease: 'power3.out' }, .5)
      .fromTo('#psP', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .06 }, .6)
      .fromTo('.ps-col .mono', { opacity: 0 }, { opacity: 1, duration: .04 }, .63)
      .fromTo('.ps-v', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .06, stagger: .025 }, .64)
      .fromTo('.ps-st', { opacity: 0, scale: 2.6, rotation: i => ROT[i] - 22 }, { opacity: 1, scale: 1, rotation: i => ROT[i], duration: .045, stagger: .055, ease: 'power4.in' }, .74)
      .to({}, { duration: .08 });
    tl.time(lastP * tl.duration());
  }
  build(); addEventListener('resize', build); if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
  fxScene('#trust', '#fxTrust', { iris: true, onProgress: p => { lastP = p; if (tl) tl.time(p * tl.duration()); } });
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
  fxScene('#wall', '#fxWall', { iris: true, onOn: () => { S.on = true; requestAnimationFrame(draw); }, onOff: () => { S.on = false; }, onProgress: (p, q) => { S.intro = ease(clamp(q * .5 + seg(p, 0, .22) * .5)); S.scroll = p * 1.6; } });
}

/* 08 · tools: eleven cards you drag through; each opens the Services page */
function sceneTools() {
  const row = $('#tlRow'), PIC = ['pic-telescope.webp', 'pic-haze.webp', 'pic-flowers.webp', 'pic-tiles.webp', 'pic-faces.webp', 'ban-team.webp', 'pic-crew.webp', 'ban-services.webp', 'pic-train.webp', 'ban-cases.webp', 'pic-masks.webp'], COL = ['#2fe07a', '#ffd02b', '#b06bff', '#ef3067', '#ff7a1a', '#3ec5ff'];
  row.innerHTML = NJO.toolbox.map((t, i) => `<a class="tl-card" href="#services" style="--c:${COL[i % 6]}" draggable="false" data-cur="link"><div class="tl-pic"><video data-auto muted loop playsinline preload="none" poster="media/tool-${i + 1}.webp" src="media/tool-${i + 1}.mp4"></video></div><div class="tl-b"><h3>${t[0]}</h3><i class="tl-g g${i % 4}"></i></div><p>${t[1]}</p></a>`).join('');
  rowRail(row, $$('.tl-card', row), { cls: 'tl-rail' });
}

/* 09 · how we work: six stages on one line */
// in Russian the team wrote two of the results in the form that follows «Что вы получаете»; shown alone on this line they stand in the plain form
function sceneHow() { const NOM = { 'Стратегию с дорожной картой': 'Стратегия с дорожной картой', 'Карту ответственности': 'Карта ответственности' };
  $('#hwLine').innerHTML = NJO.stages.map((s, i) => `<div class="hw-n"><b>${String(i + 1).padStart(2, '0')}</b><span>${s[0]}</span><em>${NOM[s[3]] || s[3]}</em></div>`).join(''); }

/* 10 · engagement models: four simple options, as tickets */
function sceneEngage() {
  const PIC = ['ban-contact.webp', 'ban-work.webp', 'pic-crew.webp', 'ban-team.webp'], COL = ['#ef3067', '#ffd02b', '#2fe07a', '#b06bff'];
  $('#egRow').innerHTML = NJO.models.map((m, i) => `<article class="eg-card" style="--c:${COL[i]}"><div class="eg-pic"><video data-auto muted loop playsinline preload="none" poster="media/eg-${i}.webp" src="media/eg-${i}.mp4"></video></div><div class="eg-b"><h3>${m.t}</h3><h4>${m.s}</h4><p>${m.d}</p><small>${m.ideal ? `<b>Ideal if:</b> ${m.ideal}` : `<b>What you receive:</b> ${m.receive}<br><b>Commitment:</b> ${m.commit}`}</small>${i === 0 ? '<a class="tk" data-tk="pink" data-stub="Book" href="#contact">A tasting session</a>' : '<a class="tk" data-tk="line" data-stub="Ask" href="#contact">Discuss</a>'}</div></article>`).join('');
}

/* 11 · principles */
function scenePrinciples() { mq($('#mqBeliefs'), NJO.principles.map(p => p[0].toUpperCase()).join(' <i></i> ') + ' <i></i> ', 40); }

/* 12 · team */
function sceneTeam() { fxScene('#teamhome', '#fxTeam', { iris: true }); }
