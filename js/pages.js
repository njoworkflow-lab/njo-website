// The pages behind the home journey. Names, numbers and details live here, not on the home page.
const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const CTA = (h, l = 'Strategy for ₽0') => `<div class="cta-end"><h2>${h}</h2><a class="tk" data-tk="pink" href="#contact">${l}</a></div>`;
const PG = { mode: 'ind', key: null };
const BAN = n => `<div class="pg-ban"><video autoplay muted loop playsinline poster="media/ban-${n}-p.webp" src="media/ban-${n}.mp4"></video></div>`;

function renderPage(name, arg) {
  const el = $('#v-' + name);
  if (name === 'cases') { if (arg && NJO.industries.some(i => i.k === arg)) { PG.mode = 'ind'; PG.key = arg; } pageCases(el); }
  else if (name === 'case') pageCase(el, arg);
  else if (name === 'services') pageServices(el);
  else if (name === 'work') pageWork(el);
  else if (name === 'team') pageTeam(el);
  else if (name === 'contact') pageContact(el);
  fitHeads(el); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitHeads(el));
  gsap.fromTo(el.children, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .7, stagger: .06, ease: 'power3.out', clearProps: 'transform' });
}
// A page headline never leaves the screen: each line stays whole and the size steps down until the longest line fits (Russian lines run longer than English).
function fitHeads(root) {
  $$('.cz-h', root || document).forEach(h => {
    h.style.fontSize = ''; const lines = [...h.children]; lines.forEach(l => l.style.whiteSpace = 'nowrap');
    const room = h.clientWidth; let fs = parseFloat(getComputedStyle(h).fontSize), n = 0;
    const over = () => lines.some(l => l.scrollWidth > room + 1 || l.getBoundingClientRect().width > room + 1);
    while (over() && n++ < 40) { fs *= .96; h.style.fontSize = fs.toFixed(1) + 'px'; }
    if (innerWidth <= 900 && fs < 34) { lines.forEach(l => l.style.whiteSpace = ''); h.style.fontSize = ''; }   // on a phone a very long line may wrap instead of shrinking to nothing
  });
}
addEventListener('resize', () => { if (APP.view !== 'home') fitHeads($('#v-' + APP.view)); });

/* ---------- cases ----------
   Type-led pages. Real pictures from the presentations and the films are ghosts: dotted, pale, never the hero.
   One rule per repeated set: every row and every figure sits on the same lines. */
const CCOL = ['#ef3067', '#ffd02b', '#2fe07a', '#b06bff', '#ff7a1a', '#3ec5ff'];
const CX = {
  // real picture cut from the case deck (ghost)
  el: { crystal: 1, kandeel: 1, wd40: 1, bison: 1, bausch: 1, caterpillar: 1, servex: 1, abuauf: 1, oniro: 1, avanti: 1, palma: 1, givrex: 1, sien: 1, bubblzz: 1, imotion: 1 },
  alt: { fogg: 'cs/fogg-03.webp', sting: 'cs/sting-a-03.webp', nbe: 'cs/nbe-f-03.webp' },
  // pages from the real project files
  gal: { wd40: [9, 'The campaign file: “The Legendary Mr. WD-40”'], kandeel: [12, 'Kandeel clubs: crests and kits'], sien: [10, 'Home Guard and Car Guard: packaging'], fogg: [9, 'FOGG Dashboard Laster: packaging options'] },
  // our commercials, as published
  yt: { sting: [['sting-a', 's8kdkZFUDyA', 'Sting × Ramadan'], ['sting-b', 'BJ7TJW89D9U', 'Sting Power']], nbe: [['nbe-f', 'cBiHnj0inVk', 'National Bank of Egypt']], oniro: [['oniro-f', '3LSzXGUq3Tk', 'Oniro × Zamalek']], abuauf: [['abuauf-f', 'oT0hsvgoiU0', 'Abu Auf · 2026']] }
};
CX.pic = { crystal: 1, kandeel: 1, wd40: 1, bison: 1, bausch: 1, caterpillar: 1, servex: 1, abuauf: 1, oniro: 1, avanti: 1, palma: 1, givrex: 1, sien: 1, bubblzz: 1, imotion: 1 };   // regenerated in the site's look from the real picture (filled below when the file exists)
const ghost = id => CX.el[id] ? `media/ce-${id}.webp` : CX.alt[id] ? 'media/' + CX.alt[id] : '';
const pic = id => CX.pic[id] ? `media/cg-${id}.webp` : '';
const thumb = id => pic(id) || ghost(id);
const z2 = n => String(n).padStart(2, '0');
function pageShade(el, hero) {   // the header gets its shade once the hero has passed (inner pages have no full-screen scenes)
  if (window.fxTick) fxTick.cover = null;
  const f = () => { if (el.hidden) return; document.body.classList.toggle('hd-shade', scrollY > 40); };
  removeEventListener('scroll', pageShade.f); pageShade.f = f; addEventListener('scroll', f, { passive: true }); f();
}

/* ---------- quiet infographics, drawn from the real figure in the site's dot language ----------
   percent: that many of 100 dots · "$N per $1" and "×N": one pink dot in, N dots out · counts: one dot each (or 100 dots with a scale) · money: a mark on a $1M–$1BN line */
function ig(m) {
  const v = String(m[0]), l = String(m[1] || ''), nums = v.replace(/,/g, '').match(/\d+(?:\.\d+)?/g); if (!nums) return '';
  const hi = parseFloat(nums[nums.length - 1]), lo = /[–-]/.test(v) && nums.length > 1 ? parseFloat(nums[0]) : hi, C = 20, S = 9, R = 2.3;
  const txt = v.replace(/[≈$×+%\s]/g, '');   // the figure as written, for the caption
  // full: lit at full strength · half: dimmer (the upper part of a range, or a fraction of a dot) · first: the one pink dot
  const dots = (total, full, half, first) => { const rows = Math.ceil(total / C), w = Math.min(total, C) * S, h = rows * S; let o = '';
    for (let i = 0; i < total; i++) o += `<circle cx="${(i % C) * S + S / 2}" cy="${Math.floor(i / C) * S + S / 2}" r="${R}" class="${first && i === 0 ? 'p' : i < full ? 'l' : i < full + half ? 'h' : 'u'}" style="transition-delay:${Math.min(i, 240) * 6}ms"/>`;
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${o}</svg>`; };
  const cap = t => `<span class="ig-c mono">[ ${t} ]</span>`, fmt = x => Math.round(x).toLocaleString('en-US');
  if (/%/.test(v)) { const full = Math.floor(lo), half = Math.max(Math.ceil(hi) - full, 0); return `<div class="ig">${dots(100, Math.min(100, full), Math.min(100 - full, half))}${cap(`${txt} OF 100`)}</div>`; }
  if (/per \$1/i.test(l) || /×/.test(v)) { const a = Math.min(240, Math.round(lo)), b = Math.min(240, Math.round(hi)); return `<div class="ig">${dots(b + 1, a + 1, b - a, true)}${cap(/per \$1/i.test(l) ? `1 IN · ${txt} OUT` : `1 BEFORE · ${txt} AFTER`)}</div>`; }
  if (/\$/.test(v)) { const mul = /BN/i.test(v) ? 1e9 : /M\b/.test(v) ? 1e6 : /K\b/.test(v) ? 1e3 : 1, val = hi * mul; if (val < 1e6) return '';
    const x = Math.max(0, Math.min(1, (Math.log10(val) - 6) / 3)), w = C * S; let o = ''; for (let i = 0; i <= 30; i++) o += `<circle cx="${4 + i * (w - 8) / 30}" cy="9" r="${i % 10 === 0 ? 2.4 : 1.3}" class="u"/>`;
    return `<div class="ig"><svg viewBox="0 0 ${w} 18" width="${w}" height="18" aria-hidden="true">${o}<rect class="mk" x="${4 + x * (w - 8) - 5}" y="4" width="10" height="10"/></svg>${cap('$1M to $1BN')}</div>`; }
  const mul = /M\b/.test(v) ? 1e6 : /K\b/.test(v) ? 1e3 : 1, a = lo * mul, b = hi * mul; if (b < 2) return '';
  if (b <= 240) return `<div class="ig">${dots(Math.round(b), Math.round(a), Math.round(b - a))}${cap(`ONE DOT EACH`)}</div>`;
  const unit = b / 100; return `<div class="ig">${dots(100, Math.round(a / unit), Math.round((b - a) / unit))}${cap(`1 DOT = ${fmt(unit)}`)}</div>`;
}

function pageCases(el) {
  const sets = { ind: NJO.industries, tool: NJO.tools, obj: NJO.objectives }, match = c => !PG.key || (PG.mode === 'ind' ? c.ind === PG.key : PG.mode === 'tool' ? c.tools.includes(PG.key) : c.obj.includes(PG.key));
  const list = NJO.cases.filter(match), tname = k => (NJO.tools.find(t => t.k === k) || {}).t, iname = k => (NJO.industries.find(t => t.k === k) || {}).t;
  el.innerHTML = `
    <section class="cz-hero">
      <video class="cz-bg" autoplay muted loop playsinline poster="media/ban-cases-p.webp" src="media/ban-cases.mp4"></video>
      <div class="cz-top mono"><span>[ CASE STUDIES · ${z2(NJO.cases.length)} ]</span><span>[ 2016 to 2026 ]</span></div>
      <h1 class="cz-h"><span>Find</span><span>your case<i class="dot"></i></span></h1>
      <div class="cz-sum"><p>Twenty-one projects, each with its numbers. Filter them by industry, by tool or by objective.</p>
        <div class="cz-count"><b>${z2(list.length)}</b><span class="mono">/ ${z2(NJO.cases.length)} SHOWN</span></div></div>
    </section>
    <div class="cz-filters">
      <div class="cz-modes">${[['ind', 'By industry'], ['tool', 'By tool'], ['obj', 'By objective']].map(([k, t]) => `<button class="tag${PG.mode === k ? ' on' : ''}" data-mode="${k}">${t}</button>`).join('')}</div>
      <div class="cz-keys"><button class="tag${!PG.key ? ' on' : ''}" data-key="">All</button>${sets[PG.mode].map(x => `<button class="tag${PG.key === x.k ? ' on' : ''}" data-key="${x.k}">${esc(x.t)}</button>`).join('')}</div>
    </div>
    <div class="cz-list">${list.map(c => { const i = NJO.cases.indexOf(c), g = thumb(c.id), m = c.m[0];
      return `<a class="cz-row" href="#case-${c.id}" data-cur="link" style="--c:${CCOL[i % 6]}">
        <span class="cz-no mono">${z2(i + 1)}</span>
        <h3 class="cz-name">${esc(c.name)}</h3>
        <span class="cz-fig">${m ? `<b>${esc(m[0])}</b><em>${esc(m[1])}</em>` : `<em class="solo">${esc(c.short)}</em>`}</span>
        <span class="cz-tags mono"><i>[ ${esc(iname(c.ind))} ]</i>${c.tools[0] ? `<i>[ ${esc(tname(c.tools[0]))} ]</i>` : ''}</span>
        <span class="cz-go"><i class="tk-a"></i></span>
        ${g ? `<img class="cz-gh${pic(c.id) ? ' full' : ''}" src="${g}" alt="" loading="lazy">` : ''}
      </a>`; }).join('') || '<p class="cz-none">No case under this filter yet.</p>'}</div>
    <section class="cz-end"><h2>Your case<br>could be next<i class="dot"></i></h2><a class="tk" data-tk="pink" href="#contact">Strategy for ₽0</a></section>`;
  $$('[data-mode]', el).forEach(b => b.onclick = () => { PG.mode = b.dataset.mode; PG.key = null; const y = scrollY; pageCases(el); buildTickets(el); scrollTo(0, y); });
  $$('[data-key]', el).forEach(b => b.onclick = () => { PG.key = b.dataset.key || null; const y = scrollY; pageCases(el); buildTickets(el); scrollTo(0, y); });
  pageShade(el);
}

/* ---------- one case ---------- */
function pageCase(el, id) {
  const i = NJO.cases.findIndex(c => c.id === id), c = NJO.cases[i]; if (!c) { location.hash = 'cases'; return; }
  const N = NJO.cases.length, nx = NJO.cases[(i + 1) % N], ind = NJO.industries.find(t => t.k === c.ind), g = ghost(c.id), pc = pic(c.id), gal = CX.gal[c.id], yt = CX.yt[c.id];
  const tname = k => (NJO.tools.find(t => t.k === k) || {}).t, oname = k => (NJO.objectives.find(t => t.k === k) || {}).t;
  const film = `media/cv-${c.id}.mp4`, clean = t => String(t || '').replace(/\s*\[to be confirmed\]/gi, '').trim(), ch = clean(c.ch), did = clean(c.did);
  el.innerHTML = `<article class="cp" style="--c:${CCOL[i % 6]}">
    <section class="cp-hero">
      <video class="cp-bg" autoplay muted loop playsinline src="${film}"></video>
      <div class="cp-num" aria-hidden="true">${z2(i + 1)}</div>
      ${pc ? `<img class="cp-pic" src="${pc}" alt="">` : g ? `<img class="cp-gh" src="${g}" alt="">` : ''}
      <div class="cp-tags"><span class="tag">${TR('Case')} ${z2(i + 1)} / ${N}</span><span class="tag">${esc(ind.t)}</span>${c.meta.split(' · ').filter(m => m.trim().toLowerCase() !== String(ind.t).trim().toLowerCase()).map(m => `<span class="tag">${esc(m)}</span>`).join('')}</div>
      <div class="cp-name"><i class="sq"></i>${esc(c.name)}</div>
      <h1 class="cp-h">${esc(c.head).replace(/(\d)([–-])(\d)/g, '$1$2\u2060$3')}</h1>
      <div class="cp-foot mono"><span>[ SCROLL ]</span><a href="#cases" data-cur="link">[ ALL CASES ]</a></div>
    </section>
    ${c.m.length ? `<section class="cp-figs n${Math.min(4, c.m.length)}">${c.m.map((m, k) => `<div class="cp-fig"><b${String(m[0]).length > 9 ? ' class="lg"' : ''}>${esc(m[0])}</b><span>${esc(m[1])}</span>${ig((((NJO_EN.cases.find(x => x.id === c.id) || c).m) || [])[k] || m)}</div>`).join('')}</section>` : ''}
    <section class="cp-story">
      ${ch ? `<div class="cp-blk"><span class="mono">[ CHALLENGE ]</span><p>${esc(ch)}</p></div>` : ''}
      ${did ? `<div class="cp-blk"><span class="mono">[ WHAT WE DID ]</span><p>${esc(did)}</p></div>` : ''}
      ${!ch && !did ? `<div class="cp-blk"><p class="dim">The details of this case are being prepared.</p></div>` : ''}
      ${(c.tools.length || c.obj.length) ? `<div class="cp-blk sm"><div class="cp-chips">${c.tools.map(t => `<span class="tag">${esc(tname(t))}</span>`).join('')}${c.obj.map(t => `<span class="tag">${esc(oname(t))}</span>`).join('')}</div></div>` : ''}
      <div class="cp-cta">${c.link ? `<a class="tk" data-tk="line" href="${c.link}" target="_blank" rel="noopener">${/youtu/.test(c.link) ? 'Watch the film' : 'Visit the brand'}</a>` : ''}<a class="tk" data-tk="pink" href="#contact">Strategy for ₽0</a></div>
    </section>
    ${gal ? `<section class="cp-gal"><div class="cp-gh2"><h2>Inside the project<i class="dot"></i></h2><p>${esc(gal[1])}</p></div>
      <div class="cp-row" data-cur="drag">${Array.from({ length: gal[0] }, (_, k) => `<figure class="cp-pg" data-k="${k}"><img src="media/cs/${c.id}-${z2(k + 1)}.webp" alt="" loading="lazy" draggable="false"></figure>`).join('')}</div></section>` : ''}
    ${yt ? `<section class="cp-films"><div class="cp-gh2"><h2>On screen<i class="dot"></i></h2></div>
      ${yt.map(([n, vid, t]) => `<a class="cp-film" href="https://www.youtube.com/watch?v=${vid}" target="_blank" rel="noopener" data-cur="film"><div class="cp-fr">${[1, 2, 3, 4].map(k => `<img src="media/cs/${n}-${z2(k)}.webp" alt="" loading="lazy">`).join('')}</div><div class="cp-ft"><b>${esc(t)}</b><span class="mono">[ WATCH ON YOUTUBE ]</span></div></a>`).join('')}</section>` : ''}
    <a class="cp-next" href="#case-${nx.id}" data-cur="link" style="--c:${CCOL[(i + 1) % 6]}">
      ${pic(nx.id) ? `<img class="cp-pic" src="${pic(nx.id)}" alt="" loading="lazy">` : ghost(nx.id) ? `<img class="cp-gh" src="${ghost(nx.id)}" alt="" loading="lazy">` : ''}
      <span class="mono">[ NEXT CASE ]</span><b>${esc(nx.name)}</b><span class="cp-nx-s">${esc(nx.short)}</span>
    </a>
  </article>`;
  const row = $('.cp-row', el);
  if (row) { rowRail(row, $$('.cp-pg', row), { cls: 'cp-rail' }); $$('img', row).forEach(im => im.addEventListener('load', () => row.dispatchEvent(new Event('scroll'))));
    row.addEventListener('click', e => { const f = e.target.closest('.cp-pg'); if (f) caseBox($$('.cp-pg img', row).map(x => x.src), +f.dataset.k); }); }
  // parallax of the ghost and the numeral in the hero
  const gh = $('.cp-hero .cp-gh', el), nm = $('.cp-num', el), pi = $('.cp-hero .cp-pic', el);
  removeEventListener('scroll', pageCase.f); pageCase.f = () => { if (el.hidden) return; const y = Math.min(scrollY, innerHeight); if (gh) gh.style.transform = `translate3d(0,${-y * .18}px,0) rotate(${-5 + y * .004}deg)`; if (nm) nm.style.transform = `translate3d(0,${y * .22}px,0)`; if (pi) pi.style.transform = `translate3d(0,${y * .12}px,0) scale(${1 + y * .00008})`; };
  addEventListener('scroll', pageCase.f, { passive: true }); pageCase.f();
  const figs = $('.cp-figs', el); if (figs) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { figs.classList.add('on'); o.disconnect(); } }), { threshold: .35 }).observe(figs);
  pageShade(el);
}
/* a plain viewer for the project pages */
function caseBox(list, k) {
  let box = $('#cbox'); if (!box) { box = document.createElement('div'); box.id = 'cbox'; box.innerHTML = '<img alt=""><button class="cb-x mono" data-cur="link">[ CLOSE ]</button><button class="cb-p mono" data-cur="link">←</button><button class="cb-n mono" data-cur="link">→</button><span class="cb-c mono"></span>'; document.body.appendChild(box);
    box.addEventListener('click', e => { if (e.target.classList.contains('cb-p')) box.go(-1); else if (e.target.classList.contains('cb-n')) box.go(1); else box.classList.remove('on'); });
    addEventListener('keydown', e => { if (!box.classList.contains('on')) return; if (e.key === 'Escape') box.classList.remove('on'); if (e.key === 'ArrowRight') box.go(1); if (e.key === 'ArrowLeft') box.go(-1); }); }
  box.go = d => { box.k = (box.k + d + box.list.length) % box.list.length; $('img', box).src = box.list[box.k]; $('.cb-c', box).textContent = `[ ${z2(box.k + 1)} / ${z2(box.list.length)} ]`; };
  box.list = list; box.k = k; box.go(0); box.classList.add('on');
}

/* ---------- the other inner pages, in the same language as Cases: type leads, films and pictures are pale hints,
   and every repeated set sits on one grid ---------- */
const pzHero = o => `<section class="cz-hero pz-hero${o.long ? ' long' : ''}">
    <video class="cz-bg" autoplay muted loop playsinline poster="media/ban-${o.film}-p.webp" src="media/ban-${o.film}.mp4"></video>
    <div class="cz-top mono"><span>${o.tag}</span><span>${o.right || '[ NJO BUSINESS SOLUTIONS ]'}</span></div>
    <h1 class="cz-h">${o.lines.map((l, i) => `<span>${l}${i === o.lines.length - 1 ? '<i class="dot"></i>' : ''}</span>`).join('')}</h1>
    <div class="cz-sum"><p>${o.sum}</p>${o.count ? `<div class="cz-count"><b>${o.count}</b><span class="mono">${o.countLabel}</span></div>` : ''}</div>
  </section>`;
const pzHead = (tag, h, p) => `<div class="cp-gh2 pz-head"><span class="mono">${tag}</span><h2>${h}<i class="dot"></i></h2>${p ? `<p>${p}</p>` : ''}</div>`;
const pzEnd = (h, l = 'Strategy for ₽0') => `<section class="cz-end"><h2>${h}<i class="dot"></i></h2><a class="tk" data-tk="pink" href="#contact">${l}</a></section>`;
function pzReveal(el) {   // rows light up as they come into view (numbers fill with colour)
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on', e.isIntersecting)), { rootMargin: '-30% 0px -30% 0px' });
  $$('.pz-st', el).forEach(r => io.observe(r));
}

/* ---------- services and tools ---------- */
// one sign per tool, each drawn for its meaning: strategy, analytics, packaging, performance, collaborations, events, exhibitions, production, websites, audit, management (also used by the tool cards on the home page)
const NJO_SIGNS = ['M8 56V24h14v18h18v14zM30 8h26v26H46V25L30 41l-7-7 16-16H30z', 'M8 56V36h12v20zM26 56V22h12v34zM44 56V8h12v48z', 'M32 4l24 12v32L32 60 8 48V16zM32 15.5L19.5 22 32 28.5 44.5 22zM14 26.5v17.8l14 7V33.5zM50 26.5l-14 7v17.8l14-7z', 'M6 8h52L38 32v22l-12 6V32z',
    'M24 12a20 20 0 1 0 0 40 20 20 0 0 0 0-40zM40 12a20 20 0 1 0 0 40 20 20 0 0 0 0-40z', 'M4 16h56v10a6 6 0 0 0 0 12v10H4V38a6 6 0 0 0 0-12z', 'M10 6h44v32H36v10h10v8H18v-8h10V38H10z', 'M12 6l44 26-44 26z', 'M4 10h56v44H4zM10 24v24h44V24zM10 15h5v4h-5zM18 15h5v4h-5z',
    'M26 4a22 22 0 0 1 17.6 35.2L60 55.6 55.6 60 39.2 43.6A22 22 0 1 1 26 4zm0 9a13 13 0 1 0 0 26 13 13 0 0 0 0-26z', 'M29 2h6v9.2a21 21 0 0 1 9.3 3.9l6.5-6.5 4.3 4.2-6.6 6.6A21 21 0 0 1 52.8 29H62v6h-9.2a21 21 0 0 1-3.9 9.3l6.6 6.5-4.3 4.3-6.5-6.6A21 21 0 0 1 35 52.8V62h-6v-9.2a21 21 0 0 1-9.3-3.9l-6.5 6.6-4.3-4.3 6.6-6.5A21 21 0 0 1 11.2 35H2v-6h9.2a21 21 0 0 1 3.9-9.3L8.5 13l4.3-4.3 6.5 6.6A21 21 0 0 1 29 11.2zM32 20a12 12 0 1 0 0 24 12 12 0 0 0 0-24z'];
const SVC_COL = ['#ef3067', '#ffd02b', '#b06bff', '#2fe07a', '#ff7a1a'], TOOL_COL = ['#2fe07a', '#ffd02b', '#b06bff', '#ef3067', '#ff7a1a', '#3ec5ff'];   // the same colours as on the home page
// a service line is two sentences: how the old masters did it, then how we do it. The second is the point and is marked like selected text.
const svTwo = t => { const k = t.indexOf('. '); return k < 0 ? `<mark class="sv-b">${esc(t)}</mark>` : `<span class="sv-a">${esc(t.slice(0, k + 1))}</span> <mark class="sv-b">${esc(t.slice(k + 2))}</mark>`; };
/* A word with its film playing inside the letters, the same idea as the key figures on the home page.
   The letters are cut from the film, then washed with the service colour so a dark film can never make the word unreadable. */
function filmWords(root) {
  const items = $$('.sv-wd', root).map(w => ({ w, cv: $('canvas', w), v: $('video', w), t: w.dataset.w, col: w.dataset.c, on: false }));
  if (!items.length) return;
  const m = document.createElement('canvas').getContext('2d'), FONT = z => `700 ${z}px Oswald, "Arial Narrow", sans-serif`;
  const paint = it => { if (!it.W) return; const c = it.cv.getContext('2d'), v = it.v, d = it.d;
    c.setTransform(d, 0, 0, d, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, it.W, it.H); c.textBaseline = 'alphabetic'; c.font = FONT(it.fs);
    let film = false;
    if (v.readyState >= 2 && v.videoWidth) { const z = Math.max(it.W / v.videoWidth, it.H / v.videoHeight), w = v.videoWidth * z, h = v.videoHeight * z; film = true;
      try { it.sx.drawImage(v, (it.W - w) / 2 * d, (it.H - h) / 2 * d, w * d, h * d); } catch (e) { film = false; } }
    if (!film) { c.fillStyle = it.col; c.fillText(it.t, it.x, it.y); return; }
    c.fillStyle = '#fff'; c.fillText(it.t, it.x, it.y); c.globalCompositeOperation = 'source-in'; c.drawImage(it.sc, 0, 0, it.W, it.H);
    c.globalCompositeOperation = 'source-atop'; c.globalAlpha = .42; c.fillStyle = '#000'; c.fillRect(0, 0, it.W, it.H);   /* the film is held back so a bright shot cannot bleach the word to white */
    c.globalCompositeOperation = 'screen'; c.globalAlpha = .92; c.fillStyle = it.col; c.fillText(it.t, it.x, it.y); c.globalAlpha = 1; };
  const lay = () => items.forEach(it => { const W = it.w.clientWidth; if (!W) return; const d = Math.min(devicePixelRatio || 1, 1.5);
    m.font = FONT(200); const mt = m.measureText(it.t), L = mt.actualBoundingBoxLeft, tw = L + mt.actualBoundingBoxRight, A = mt.actualBoundingBoxAscent, D = mt.actualBoundingBoxDescent;
    const k = Math.min(W / tw, innerHeight * (innerWidth < 860 ? .24 : .46) / (A + D)), H = Math.ceil((A + D) * k) + 2;
    Object.assign(it, { W: Math.ceil(tw * k) + 2, H, fs: 200 * k, x: L * k + 1, y: A * k + 1, d });
    it.cv.width = Math.round(it.W * d); it.cv.height = Math.round(H * d); it.cv.style.cssText = `width:${it.W}px;height:${H}px`;
    if (!it.sc) { it.sc = document.createElement('canvas'); it.sx = it.sc.getContext('2d'); } it.sc.width = it.cv.width; it.sc.height = it.cv.height; paint(it); });
  const io = new IntersectionObserver(es => es.forEach(e => { const it = items.find(x => x.w === e.target); if (!it) return; it.on = e.isIntersecting; if (it.on) { const pl = it.v.play(); if (pl && pl.catch) pl.catch(() => {}); } else it.v.pause(); }), { rootMargin: '12% 0px' });
  // the word is wiped in once, when it has really arrived on screen, and then stays
  const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); e.target.parentNode.classList.add('in'); io2.unobserve(e.target); } }), { rootMargin: '-16% 0px -16% 0px' });
  items.forEach(it => { io.observe(it.w); io2.observe(it.w); });
  const loop = () => { if (!items[0].cv.isConnected || root.hidden) { io.disconnect(); io2.disconnect(); removeEventListener('resize', lay); return; } items.forEach(it => it.on && paint(it)); requestAnimationFrame(loop); };
  lay(); addEventListener('resize', lay); if (document.fonts && document.fonts.load) document.fonts.load('700 100px Oswald').then(lay).catch(() => {}); requestAnimationFrame(loop);
}
function pageServices(el) {
  el.innerHTML = `
    ${pzHero({ film: 'services', tag: '[ SERVICES · 05 ] [ TOOLS · 11 ]', lines: ['Services', '&amp; tools'], sum: 'Eleven tools. One number: revenue.', count: '16', countLabel: '/ 05 SERVICES · 11 TOOLS' })}
    <section class="pz-sec sv-list">
      ${NJO.services.map((s, i) => `<article class="sv-row" style="--c:${SVC_COL[i % 5]}">
        <h3 class="sv-t">${esc(s.title)}</h3>
        <div class="sv-wd" data-w="${esc(String(s.word).toUpperCase())}" data-c="${SVC_COL[i % 5]}"><h2>${esc(s.word)}</h2><canvas aria-hidden="true"></canvas><video muted loop playsinline preload="none" src="media/svc-${i + 1}.mp4"></video></div>
        <div class="sv-two">
          <p class="sv-th">${svTwo(s.line)}</p>
          <div class="sv-do"><ol>${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ol>
            <p class="sv-pf"><b>${TR("A result we're proud of")}</b>${esc(s.proof)}</p></div>
        </div>
      </article>`).join('')}
      <div class="pz-cta"><a class="tk" data-tk="line" href="#cases">View all case studies</a></div>
    </section>
    <section class="pz-sec">
      ${pzHead('[ THE TOOLBOX · 11 ]', 'The eleven tools', 'Open a tool to read what is inside.')}
      <div class="cz-list tl-list">${NJO.toolbox.map((t, i) => `<div class="tl-it" style="--c:${TOOL_COL[i % 6]}">
        <button class="cz-row tl-row" data-cur="link" aria-expanded="false">
          <span class="tl-sg"><svg viewBox="0 0 64 64" aria-hidden="true"><path fill-rule="evenodd" d="${NJO_SIGNS[i % NJO_SIGNS.length]}"/></svg></span><h3 class="cz-name">${esc(t[0])}</h3><span class="tl-sub">${esc(t[1])}</span><span class="cz-go tl-plus"><i></i></span>
          <img class="cz-gh full" src="media/tool-${i + 1}.webp" alt="" loading="lazy">
        </button>
        <div class="tl-open"><div><p>${esc(t[2])}</p><em>${esc(t[3])}</em></div></div>
      </div>`).join('')}</div>
    </section>
    ${pzEnd('Not sure which<br>tool you need?', 'A free tasting session')}`;
  $$('.tl-row', el).forEach(b => b.onclick = () => { const it = b.parentElement, was = it.classList.contains('open'); $$('.tl-it.open', el).forEach(x => { x.classList.remove('open'); $('.tl-row', x).setAttribute('aria-expanded', 'false'); }); if (!was) { it.classList.add('open'); b.setAttribute('aria-expanded', 'true'); } });
  filmWords(el); pzReveal(el); pageShade(el);
}

/* ---------- how we work ---------- */
function pageWork(el) {
  el.innerHTML = `
    ${pzHero({ film: 'work', tag: '[ HOW WE WORK · 06 STAGES ]', lines: ['How', 'we work'], sum: 'We’re great at creating beautiful visuals. But we only believe in sales figures. A clear roadmap: every stage has an accountable department, a document and a KPI.', count: '06', countLabel: '/ STAGES' })}
    <section class="pz-sec st-list">
      <div class="st-rail" aria-hidden="true"><i></i></div>
      ${NJO.stages.map((s, i) => `<article class="pz-st st-row" style="--c:${CCOL[i % 6]};--r:${[1.4, -1.1, .9, -1.5, 1.2, -.8][i % 6]}deg">
        <div class="st-n">${z2(i + 1)}</div>
        <div class="st-b"><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p><div class="st-by"><span class="mono">[ LED BY ]</span><b>${esc(s[2])}</b></div></div>
        <div class="st-doc"><span class="mono">[ YOU RECEIVE ]</span><p>${esc(s[3])}</p><i class="st-kpi">KPI</i></div>
      </article>`).join('')}
    </section>
    <section class="pz-sec cp-story pz-story">
      <div class="cp-blk"><div><p>A project management department behind every project.</p><small>It tracks deadlines and KPIs throughout the entire project. Strategists, analysts, marketers, business consultants, the design department and the media production department work alongside it.</small></div></div>
      <div class="cp-blk"><div><p>Everything is documented.</p><small>The strategy, plans, KPIs, responsibility matrix and reports are presented in clear tables. At any time, you can see where the project stands and who is responsible for what.</small></div></div>
    </section>
    <section class="pz-state"><h2>We’re not a contractor; we’re a partner accountable for performance<i class="dot"></i></h2><p>That’s why clients love us: order in every table and results in the numbers. Beautiful spreadsheets are a nice bonus; company growth is what matters.</p></section>
    <section class="pz-sec">
      ${pzHead('[ ENGAGEMENT MODELS · 04 ]', 'Try us first. Then choose how to work with us', esc(NJO.modelsIntro[1]))}
      <div class="md-list">${NJO.models.map((m, i) => `<article class="md-row" style="--c:${CCOL[i % 6]}">
        <span class="cz-no mono">${esc(m.n)}</span>
        <div class="md-t"><h3>${esc(m.t)}</h3><h4>${esc(m.s)}</h4></div>
        <p class="md-d">${esc(m.d)}</p>
        <div class="md-x"><span class="mono">${m.ideal ? '[ IDEAL IF ]' : '[ WHAT YOU RECEIVE ]'}</span><p>${m.ideal ? esc(m.ideal) : esc(m.receive) + TR('. Commitment: ') + esc(m.commit) + '.'}</p>
          ${i === 0 ? '<a class="tk" data-tk="pink" data-stub="Book" href="#contact">A tasting session</a>' : '<a class="tk" data-tk="line" data-stub="Ask" href="#contact">Discuss</a>'}</div>
      </article>`).join('')}</div>
    </section>
    <section class="pz-sec">
      ${pzHead('[ PRINCIPLES · 10 YEARS WITHOUT MAGIC PILLS ]', 'What we believe in', 'We’re an agency that puts business first: ten years of hands-on experience, 22 countries, 34 industries and one number in every project: revenue. We’re not magicians. We’re just very good at what we do.')}
      <div class="pr-list">${NJO.principles.map((p, i) => `<article class="pz-st pr-row" style="--c:${CCOL[(i + 1) % 6]}"><span class="cz-no mono">${z2(i + 1)}</span><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></article>`).join('')}</div>
      <div class="pz-st nf"><span class="mono">[ WHO WE’RE NOT A GOOD FIT FOR ]</span><ul>${NJO.notfor.map(n => `<li><b>${TR('Visa refused')}</b>${esc(n)}</li>`).join('')}</ul></div>
    </section>
    ${pzEnd('Ten years.<br>Zero magic pills', 'Book a tasting session')}`;
  pzReveal(el); pageShade(el);
}

/* ---------- team ---------- */
function pageTeam(el) {
  const fig = t => { const m = String(t).match(/^([$]?[\d.,]+\+?(?:\s?(?:billion|million|млрд|млн))?)\s+(.*)$/i); if (m) return `<b>${esc(m[1].replace(/ billion/i, 'BN').replace(/ million/i, 'M'))}</b><span>${esc(m[2])}</span>`; const n = String(t).match(/^(.*?) (at|в) (\d[\d.,]*\+?) (.*)$/); return n ? `<b>${esc(n[3])}</b><span>${esc(n[2] === 'at' ? n[4] + ' as ' + n[1] : n[1] + ' в ' + n[4])}</span>` : `<b class="w">${esc(t)}</b>`; };
  el.innerHTML = `
    ${pzHero({ film: 'team', long: 1, tag: '[ TEAM · 35+ SPECIALISTS ]', right: '[ 7 OFFICES · 22 COUNTRIES · SINCE 2016 ]', lines: [LANG === 'ru' ? 'The team,' : 'The team', 'that doesn’t', 'give a damn', 'about your likes'], sum: 'We care about your sales. 35+ specialists across seven offices. Strategists, analysts, business consultants, designers, producers and marketers work as one team. Tasks don’t get lost between contractors.', count: '35+', countLabel: '/ SPECIALISTS' })}
    <section class="pz-sec ld-list">
      ${NJO.leaders.map((l, i) => `<article class="ld" style="--c:${CCOL[i === 0 ? 0 : 5]}">
        <div class="ld-h"><h2>${esc(l[0])}</h2><h3>${esc(l[1])}</h3></div>
        <p class="ld-bio">${esc(l[2])}</p>
        <div class="cp-figs n${Math.min(4, l[3].length)} ld-figs">${l[3].map(x => `<div class="cp-fig">${fig(x)}</div>`).join('')}</div>
      </article>`).join('')}
    </section>
    <section class="pz-sec">
      ${pzHead(`[ DEPARTMENT HEADS · ${z2(NJO.heads.length)} ]`, 'Department heads')}
      <div class="hd-list">${NJO.heads.map((h, i) => `<article class="hd-row" style="--c:${CCOL[i % 6]}"><span class="hd-dep mono">[ ${esc(h[0])} ]</span><div class="hd-n"><h3>${esc(h[1])}</h3><h4>${esc(h[2])}</h4></div><p>${esc(h[3])}</p><em class="mono">${esc(h[4])}</em></article>`).join('')}</div>
    </section>
    <section class="pz-sec">
      ${pzHead('[ CLIENTS ]', 'Names that speak for themselves')}
      <div class="nm-list">${NJO.names.map(n => `<div class="nm-row"><span class="mono">[ ${esc(n[0])} ]</span><p>${esc(n[1])}</p></div>`).join('')}</div>
    </section>
    ${pzEnd('35+ people.<br>No politics, no games')}`;
  pageShade(el);
}

/* ---------- contact ---------- */
function pageContact(el) {
  const c = NJO.contact, rows = [['WHATSAPP', c.waText, c.wa, 1], ['TELEGRAM', c.tgText, c.tg, 1], ['E-MAIL', c.mail, 'mailto:' + c.mail, 0]];
  el.innerHTML = `
    ${pzHero({ film: 'contact', long: 1, tag: '[ CONTACT ]', right: '[ FREE · NO COMMITMENT ]', lines: ['Start with', 'a free tasting', 'session'], sum: 'We review your business challenge and prepare a draft strategy for ₽0. No commitment.', count: '₽0', countLabel: '/ DRAFT STRATEGY' })}
    <section class="pz-sec ct-list">
      ${rows.map(([k, t, h, ext], i) => `<a class="ct-row" href="${h}"${ext ? ' target="_blank" rel="noopener"' : ''} data-cur="link" style="--c:${CCOL[[0, 5, 1][i]]}"><span class="cz-no mono">[ ${k} ]</span><b>${esc(t)}</b><span class="cz-go"><i class="tk-a"></i></span></a>`).join('')}
    </section>
    <section class="pz-state"><h2>We don’t publish testimonials. We share contact details<i class="dot"></i></h2><p>Anyone can write testimonials for a website. That’s why we share our clients’ phone numbers: call them and ask how we work.</p></section>`;
  pageShade(el);
}
