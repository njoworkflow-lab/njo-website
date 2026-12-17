
/* ================= v4 copy ================= */
Object.assign(V, {
  fd_cap: L2('700+ projects fly past. One of them is yours.', '700+ проектов пролетают мимо. Один из них — ваш.'),
  ed_t1: L2('The', ''), ed_t2: L2('New J<i>o</i>urney', 'Новый П<i>у</i>ть'), ed_t3: L2('Edition', 'Издание'),
  ed_sub: L2('A new world of business. 700+ projects since 2016.', 'Новый мир бизнеса. 700+ проектов с 2016.'),
  ed_w: L2('Strategy', 'Стратегия'), ed_l: L2('t starts with one look. The look that notices what everyone else in the market missed.', 'се начинается с одного взгляда. Взгляда, который замечает то, что пропустил весь рынок.'),
  jn_k: L2('Offices', 'Офисы'), jn_h1: L2('Join 700+ brands', 'Присоединяйтесь к 700+ брендам,'), jn_h2: L2('that went onward.', 'которые пошли вперёд.'),
  jn_p: L2('Seven offices, 22 countries. Wherever your market is, one of us has already been there. Drag the globe.', 'Семь офисов, 22 страны. Где бы ни был ваш рынок, кто-то из нас там уже был. Покрутите глобус.'),
  cb_w: L2('Cases', 'Кейсы'), cb_l: L2('very card that flies out of this book is a business that grew. Fifteen of them have receipts.', 'аждая карточка из этой книги — бизнес, который вырос. У пятнадцати есть чеки.'),
  hl_w: L2('Clients', 'Клиенты'), hl_l: L2('en years of entry stamps. One passport was never going to be enough.', 'есять лет печатей о въезде. Одного паспорта не хватило бы никогда.'),
  ps_k: L2('[ Passports of trust ]', '[ Паспорта доверия ]'), ps_h: L2('Six passports. 130+ stamps.', 'Шесть паспортов. 130+ печатей.'),
  ps_p: L2('Every stamp is a brand that let us into its market. Most of them never asked us to leave.', 'Каждая печать — бренд, который впустил нас на свой рынок. Большинство так и не попросили уйти.'),
  nr_1: L2('Your next', 'Ваш'), nr_2: L2('project', 'следующий'), nr_3: L2('starts here', 'проект — здесь'),
  bu_yrs: L2('f*n years', 'чёртовых лет'),
  la_b_1: L2('A business agency', 'Бизнес-агентство,'), la_b_2: L2('that goes all in', 'которое идёт ва-банк'), la_b_3: L2('or not at all.', 'или не идёт вовсе.'),
  os_l: L2('ome inside. The whole agency fits on one desktop.', 'аходите. Всё агентство помещается на одном рабочем столе.'),
  os_tip: L2('Double-click anything. Scroll on to leave the computer.', 'Дважды кликните что угодно. Листайте дальше, чтобы выйти из компьютера.'),
  uo_l: L2('he algorithm that understands algorithms. She reads the market so you can make the move.', 'лгоритм, который понимает алгоритмы. Она читает рынок, чтобы вы сделали ход.'),
  lc_1: L2("Let's talk", 'Поговорим'), lc_2: L2('before your competitor does.', 'пока не поговорил ваш конкурент.'),
  ft_rights: L2('Client logos belong to their owners. Painted scenes are AI concept art made for this preview.', 'Логотипы принадлежат владельцам. Живописные сцены — AI-концепты для превью.'),
  dn_h: L2('To do', 'Сделать'), dn_1: L2('✓ one number: revenue', '✓ одна цифра: выручка'), dn_2: L2('✓ free demo first', '✓ сначала демо'), dn_3: L2('chase likes', 'гнаться за лайками'),
  kt_1: L2('Cases', 'Кейсы'), kt_2: L2('15 receipts', '15 чеков'),
  gc_k: L2('[ Work wall ]', '[ Стена работ ]'), gc_h: L2('Frames from NJO productions: Orangina, Juhayna, Abu Auf, Axefeel, ЧЗЭО and more. Drag in any direction.', 'Кадры из продакшна NJO: Orangina, Juhayna, Abu Auf, Axefeel, ЧЗЭО и другие. Тяните в любую сторону.')
});
const CHAPS = [['hero', L2('Departure', 'Вылет')], ['edition', L2('Edition', 'Издание')], ['numbers', L2('Numbers', 'Цифры')], ['casebook', L2('Cases', 'Кейсы')], ['wall', L2('Work wall', 'Стена работ')], ['clients', L2('Clients', 'Клиенты')], ['passport', L2('Passports', 'Паспорта')], ['tools', L2('Seven tools', 'Инструменты')], ['how', L2('How we work', 'Как работаем')], ['formats', L2('Formats', 'Форматы')], ['why', L2('Principles', 'Принципы')], ['team', L2('Team', 'Команда')], ['os', L2('NJO·OS', 'NJO·OS')], ['ushaOpen', L2('USHA', 'USHA')], ['contact', L2('Free demo', 'Демо')]];
const PILL = {
  hero: L2('We are NJO. The journey has started.', 'Мы — NJO. Путешествие началось.'), edition: L2('Oil on canvas. Scroll to make it move.', 'Холст, масло. Листайте — и она оживёт.'),
  numbers: L2('Drag the globe. We have probably been there.', 'Покрутите глобус. Мы, скорее всего, там были.'), casebook: L2('15 cases. All with receipts.', '15 кейсов. Все с чеками.'),
  wall: L2('Real frames from real NJO productions.', 'Настоящие кадры из настоящего продакшна NJO.'), clients: L2('Follow the light in the screen.', 'Следуйте за светом экрана.'),
  passport: L2('Six passports. Still collecting stamps.', 'Шесть паспортов. Печати всё ещё собираем.'), tools: L2('Seven tools. One number: revenue.', 'Семь инструментов. Одна цифра: выручка.'),
  how: L2('Five stops from brief to growth.', 'Пять остановок от брифа до роста.'), formats: L2('Pick a shape. Start small.', 'Выберите форму. Начните с малого.'),
  why: L2('Ten years. Zero vanity metrics.', 'Десять лет. Ноль метрик ради метрик.'), team: L2('30+ people. No politics, no games.', '30+ человек. Без политики и игр.'),
  os: L2('Double-click anything. It all works.', 'Кликайте что угодно. Всё работает.'), ushaOpen: L2('She notices first. You move first.', 'Она замечает первой. Вы ходите первым.'),
  contact: L2('Free demo. No contract before you see the work.', 'Бесплатное демо. Никакого договора, пока не увидите работу.')
};
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];
const LIGHT = ['cases', 'index', 'how', 'howBoard', 'why', 'usha', 'contact'];
const HDBAND = ['cases', 'index', 'why'];
const IND_D = [L2('Dealers, wholesale and the shelf. Chemicals that sell themselves once the system is right.', 'Дилеры, опт и полка. Химия, которая продаёт себя, когда выстроена система.'), L2('Rebrands, launches, stores and export. Food people pick twice.', 'Ребрендинги, запуски, магазины и экспорт. Еду, которую берут второй раз.'), L2('Doctors, shoppers and retail chains. Trust built one visit at a time.', 'Врачи, покупатели и сети. Доверие, собранное визит за визитом.'), L2('Dealer models, logistics in six countries, 30+ studios.', 'Дилерские модели, логистика в шести странах, 30+ студий.')];
const FIELD_T = ['v01_2', 'v02_1', 'v03_1', 'v04_0', 'v05_0', 'v06_1', 'v07_2', 'v11_1', 'v12_1', 'v13_1', 'v15_2', 'v16_0', 'v19_2', 'v01_3', 'v02_3', 'v08_2', 'v11_3', 'v13_3', 'v17_0', 'v05_1', 'v07_3', 'v10_3', 'v12_0', 'v16_2'];
const OFFICES_LL = [[31.24, 30.04], [55.27, 25.2], [51.53, 25.29], [46.68, 24.71], [1.22, 6.13], [44.79, 41.72], [37.62, 55.75]];
const NUMS = [[10, '', L2('Years', 'Лет'), '#F4EFEC'], [22, '', L2('Countries', 'Стран'), '#EF3067'], [700, '+', L2('Projects', 'Проектов'), '#F7C9D4'], [55, '+', L2('Industries', 'Отраслей'), '#E4C06A'], [200, '×', L2('Record ROI', 'Рекорд ROI'), '#EF3067']];
let LOGOS = [];

/* ================= helpers ================= */
const pad = (n, k = 2) => String(n).padStart(k, '0');
function cover(iw, ih, W = innerWidth, H = vh) { const s = Math.max(W / iw, H / ih); return {s, w: iw * s, h: ih * s, x: (W - iw * s) / 2, y: (H - ih * s) / 2}; }
class Seq {
  constructor(cv) { this.cv = cv; this.base = cv.dataset.seq; this.n = +cv.dataset.n; this.imgs = []; this.cur = -1; this.want = 0; this.ok = false; this.ctx = cv.getContext('2d'); }
  load() { if (this.ok) return; this.ok = true; for (let i = 1; i <= this.n; i++) { const im = new Image(); im.decoding = 'async'; im.onload = () => { if (Math.abs(i - 1 - this.want) < 2) this.draw(this.want, true); }; im.src = this.base + pad(i, 3) + '.webp'; this.imgs.push(im); } }
  fit() { const d = Math.min(devicePixelRatio || 1, 1.5), w = Math.round((this.cv.clientWidth || innerWidth) * d), h = Math.round((this.cv.clientHeight || vh) * d); if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; this.cur = -1; } }
  set(t) { this.want = Math.round(clamp(t) * (this.n - 1)); this.draw(this.want); }
  draw(i, f) {
    if (i === this.cur && !f) return; let im = this.imgs[i];
    const ok = m => m && m.complete && m.naturalWidth;
    if (!ok(im)) { im = null; for (let d = 1; d < this.n && !im; d++) { if (ok(this.imgs[i - d])) im = this.imgs[i - d]; else if (ok(this.imgs[i + d])) im = this.imgs[i + d]; } if (!im) return; }
    this.fit(); const W = this.cv.width, H = this.cv.height, c = cover(im.naturalWidth, im.naturalHeight, W, H);
    this.ctx.drawImage(im, c.x, c.y, c.w, c.h); this.cur = i;
  }
}
const SEQ = {};

/* ================= builders ================= */
function buildField() {
  $('#field').innerHTML = FIELD_T.map((t, i) => { const w = 14 + (i * 37 % 13), ar = [4 / 5, 16 / 10, 3 / 4, 1][i % 4]; return `<div class="fd" style="--w:${w}vw;--ar:${ar};--arn:${ar};background-image:url(a/v4/t/${t}.webp)"></div>`; }).join('');
  FIELD_T.forEach((t, i) => { const el = $$('#field .fd')[i], a = i * 2.39996, r = 26 + (i * 53 % 26); el._x = Math.cos(a) * r; el._y = clamp(Math.sin(a) * r * .95, -36, 36); el._z = -i * 270; });
}
function buildEdition() {
  $('#edList').innerHTML = CHAPS.slice(2).map((c, i) => `<li><span>${esc(tr(c[1]))}</span><small>${ROMAN[i + 2]}</small></li>`).join('');
  $('#starsTw').innerHTML = Array.from({length: 26}, (_, i) => `<i style="--x:${(i * 37.7) % 100}%;--y:${(i * 61.3) % 92}%;--s:${8 + (i * 7) % 18}px;--dl:${(i * .37) % 2.4}s"></i>`).join('');
}
function buildCyl() {
  const n = NUMS.length, step = 30;
  $('#cylIn').innerHTML = NUMS.map(([v, s, t, c], i) => {
    const digits = String(v).length, col = `<span>${Array.from({length: 10}, (_, k) => k).join('<br>')}</span>`;
    return `<div class="cy" data-i="${i}" style="--cw:${digits > 2 ? 48 : 34}vw;--c:${c};transform:rotateY(${-(i - (n - 1) / 2) * step}deg) translateZ(-1300px)"><b>${s === '×' ? '×' : ''}${String(v).split('').map(() => col).join('')}${s === '+' ? '+' : ''}</b><em>${esc(tr(t))}</em></div>`;
  }).join('');
}
function buildCards() {
  $('#cbCards').innerHTML = D.cases.map((cs, i) => `<div class="cbc" style="--x:${64 + (i % 4) * 3}%;--y:${66 + (i % 3) * 3}%"><em>${lang === 'ru' ? 'Кейс' : 'Case'} ${pad(i + 1)}</em><img src="a/k/${LG(cs.id)}.webp" alt=""><b>${esc(cs.hero)}</b></div>`).join('');
  $$('#cbCards .cbc').forEach((c, i) => { c._vx = -6 - (i * 13 % 46); c._vy = -30 - (i * 17 % 44); c._r = (i % 2 ? 1 : -1) * (14 + i * 9 % 40); c._d = (i * .031) % .32; });
}
function renderToc() {
  $('#toc').innerHTML = IND.map((g, i) => { const cs = g.ids.map(id => D.cases.find(c => c.id === id)), yrs = (cs.reduce((a, c) => a + (+c.yrs || 0), 0) / cs.length).toFixed(1); return `<li class="${i === indI ? 'on' : ''}" data-ind="${i}" data-cursor="Open"><span class="n">${pad(i + 1)}</span><div class="t"><b>${esc(tr(g.t))}</b><span>${esc(tr(IND_D[i]))}</span></div><span class="lg">${g.ids.map(id => `<img src="a/k/${LG(id)}.webp" alt="${esc(NAMES[id])}">`).join('')}</span><span class="tm">${g.ids.length} · ${yrs}${lang === 'ru' ? ' г.' : ' yrs'}</span></li>`; }).join('');
  $('#gcapL').textContent = lang === 'ru' ? '4 отрасли' : '4 industries'; $('#gcapR').textContent = lang === 'ru' ? '15 кейсов' : '15 cases';
}
function renderCases() {
  renderToc();
  const g = IND[indI];
  $('#gSel').innerHTML = `<div class="gsel-hero" id="gHero"><img src="a/${g.img}.webp" alt=""><h3>${esc(tr(g.t))}</h3><span class="mono">${g.ids.length} ${tr(V.g_cases)} · ${lang === 'ru' ? 'концепт-кадр' : 'concept frame'}</span></div><div class="gsel-tabs">${IND.map((x, i) => `<button type="button" class="chipb${i === indI ? ' on' : ''}" data-ind="${i}">${esc(tr(x.t))}</button>`).join('')}</div>`;
  requestAnimationFrame(() => requestAnimationFrame(() => $('#gHero')?.classList.add('in')));
  const LAY = [[1, 6, 26], [8, 5, 22], [2, 5, 24], [7, 6, 28], [1, 7, 30]];
  $('#gBoard').innerHTML = g.ids.map((id, k) => {
    const i = D.cases.findIndex(c => c.id === id), c = D.cases[i], [s, w, h] = LAY[k % LAY.length];
    return `<div class="gb" data-i="${i}" style="grid-column:${s}/span ${w};--hh:${h}vw" data-cursor="Open case"><div class="bar"><div class="face"><div class="logo-t"><img src="a/k/${LG(id)}.webp" alt="${esc(NAMES[id])}"></div><div class="shot"><img src="a/${c.img}.webp" alt="" loading="lazy"></div></div><span class="big">${esc(c.hero)}</span></div><div class="cap"><b>${pad(i + 1)}</b><span><b>${esc(NAMES[id])}</b><br>${esc(tr(c.res))}</span><em>${c.yrs} ${lang === 'ru' ? 'г.' : 'yrs'}</em></div></div>`;
  }).join('');
  $$('.gb').forEach(el => gbIO.observe(el));
}
let indI = 0;
function setInd(i, scroll) { indI = i; renderCases(); if (scroll) { const t = $('#gSel'); lenis ? lenis.scrollTo(t, {offset: -80}) : t.scrollIntoView(); } }
const PP = [['#EF3067', 'I'], ['#1C1719', 'II'], ['#7A1032', 'III'], ['#2a3f6b', 'IV'], ['#b8862b', 'V'], ['#1f4f55', 'VI']];
const SC = ['#EF3067', '#7A1032', '#2b4a8a', '#1C1719', '#c2185b', '#0f5b4f'];
function buildPassports() {
  const per = Math.ceil(LOGOS.length / 6) || 22, city = ['CAIRO', 'DUBAI', 'DOHA', 'RIYADH', 'MOSCOW', 'TBILISI', 'LOMÉ'];
  $('#ppShelf').innerHTML = PP.map(([cv, no], pi) => {
    const set = LOGOS.slice(pi * per, pi * per + per), half = Math.ceil(set.length / 2);
    const stamp = (L, k, side) => { const j = k % 12, col = j % 3, row = Math.floor(j / 3), x = 23 + col * 27 + ((k * 7) % 7 - 3), y = 15 + row * 22 + ((k * 11) % 7 - 3), s = 22 + (k * 5) % 5, br = k % 3 === 1 ? '10px' : '50%'; return `<span class="stmp" style="--x:${x}%;--y:${y}%;--s:${s}%;--r:${((k * 37) % 40) - 20}deg;--sc:${SC[(k + pi) % SC.length]};--br:${br}"><i style="--m:url(a/v4/lg/${pad(L[0], 3)}.webp)"></i><em>${city[(k + pi) % 7]}</em></span>`; };
    return `<div class="pp" data-p="${pi}"><div class="pp-pg">${set.slice(half).map((L, k) => stamp(L, k)).join('')}<span class="pg-no">${pad(pi * 2 + 3)}</span></div><div class="pp-cov"><div class="f" style="--cv:${cv}"><b>NJO</b><em>${no}</em><span>New Journey Onward<br>${lang === 'ru' ? 'Паспорт' : 'Passport'} № ${pi + 1}</span></div><div class="b"><div class="pgl-in">${set.slice(0, half).map((L, k) => stamp(L, k + half)).join('')}</div><span class="pg-no">${pad(pi * 2 + 2)}</span></div></div></div>`;
  }).join('');
  $('#ppDots').innerHTML = PP.map(() => '<li></li>').join('');
}
function buildBuro() {
  const ic = (id, sp) => `<span class="ico${sp ? ' sp' : ''}">${icon(id, '')}</span>`;
  $('#buH').innerHTML = lang === 'ru'
    ? `Мы агентство, где ${ic('anchor')} бизнес на первом месте: десять лет ремесла, 22 ${ic('globe', 1)} страны, 55+ отраслей и одна цифра в каждом ${ic('eye')} проекте — выручка.`
    : `We're a business-first ${ic('anchor')} agency with ten years of craft, 22 ${ic('globe', 1)} countries, 55+ industries and one number we watch ${ic('eye')} in every project: revenue.`;
  const names = ['Abu Auf · Agthia', 'Avanti', 'Bausch + Lomb', 'Bison', 'Bubblzz', 'Caterpillar', 'Crystal', 'Edita · Oniro', 'Fogg', 'Givrex', 'i-motion', 'Juhayna', 'Kandeel', 'Mansour Group', 'Palma', 'Servex', 'SIEN', 'Sting', 'WD-40', 'Qatar Charity', 'Egypt Post', 'Visit Georgia', 'Saudi Egyptian Developers', 'Netflix', lang === 'ru' ? 'и ещё 680+ проектов' : 'and 680+ more projects'];
  $('#buNames').innerHTML = names.map((n, i) => `<li style="--i:${i}">${esc(n)}</li>`).join('');
  const BIG = [[700, '+', L2('Projects', 'Проектов'), L2('strategy, brands, campaigns, production', 'стратегия, бренды, кампании, продакшн')], [22, '', L2('Countries', 'Стран'), L2('and territories', 'и территорий')], [55, '+', L2('Industries', 'Отраслей'), L2('from FMCG to heavy equipment', 'от FMCG до спецтехники')], [7, '', L2('Offices', 'Офисов'), L2('Cairo · Dubai · Doha · Riyadh · Lomé · Tbilisi · Moscow', 'Каир · Дубай · Доха · Эр-Рияд · Ломе · Тбилиси · Москва')], [200, '×', L2('Record ROI', 'Рекорд ROI'), L2('sales per $1 of advertising', 'продаж на $1 рекламы')], [17, '/18', L2('Stayed', 'Остались'), L2('clients from the deck still with us', 'клиентов из презентации всё ещё с нами')]];
  $('#buBig').innerHTML = BIG.map(([n, s, t, e]) => `<div class="rv"><b data-count="${n}" data-${s === '×' ? 'pre' : 'suf'}="${s}">0</b><span>${esc(tr(t))}</span><em>${esc(tr(e))}</em></div>`).join('');
  $('#buRows').innerHTML = D.why.map((w, i) => `<li class="rv"><b>${i + 1}</b><h4>${esc(tr(w[0]))}</h4><p>${esc(tr(w[1]))}</p></li>`).join('');
  $('#buOffices').innerHTML = D.offices.map(o => `<div class="rv"><b>${esc(tr(o.city))}</b><span>${esc(tr(o.c))}</span><em data-tz="${o.tz}">--:--</em></div>`).join('');
}
function buildRebus() {
  const ri = id => `<span class="ri">${icon(id, '')}</span>`, ru = lang === 'ru';
  $('#rebus').innerHTML = `<span class="rl">${ri('pin')}${ru ? 'Каир · Дубай · Доха · Эр-Рияд' : 'Cairo · Dubai · Doha · Riyadh'}</span><span class="rl">${ru ? 'Ломе · Тбилиси · Москва' : 'Lomé · Tbilisi · Moscow'}${ri('globe')}</span><span class="rl sm">${ri('anchor')}<span class="rb"><span>+7 927</span><span>882 83 27</span></span>${ri('chat')}darina@njobusinesssolutions.com</span>`;
}
function render() {
  buildTunnel(); buildEdition(); buildCyl(); buildCards(); renderCases(); buildPassports(); buildBuro(); buildRebus(); globeTags();
  $('#chapAll').textContent = pad(CHAPS.length);
  $('#menuList').innerHTML = CHAPS.map((c, i) => `<li><a href="#${c[0]}"><small>${pad(i + 1)}</small>${esc(tr(c[1]))}</a></li>`).join('');
  $('#railList').innerHTML = CHAPS.map((c, i) => `<li data-c="${c[0]}"><a href="#${c[0]}"><span>${esc(tr(c[1]))}</span><small>${ROMAN[i]}</small></a></li>`).join('');
  $('#totMedia').innerHTML = TOT.map((t, i) => `<div class="tm${i === totI ? ' on' : ''}"><img src="a/tot${i + 1}.webp" alt="" ${i ? 'loading="lazy"' : ''}><video data-src="a/loop_tot${i + 1}.mp4" muted loop playsinline preload="none"></video></div>`).join('');
  $('#chips').innerHTML = D.tools.map((t, i) => `<button type="button" data-i="${i}" class="${i === totI ? 'on' : ''}">${esc(tr(t.t))}</button>`).join('');
  setTotem(totI, true);
  $('#stops').innerHTML = D.stops.map((s, i) => `<li data-i="${i}"><i>0${i + 1}</i>${esc(tr(s[0]))}</li>`).join('');
  $('#tasks').innerHTML = D.tasks.map(t => `<li><div><b>${esc(tr(t[0]))}</b><span>${esc(tr(t[1]))}</span></div></li>`).join('');
  $('#folders').innerHTML = D.stops.map((s, i) => `<span style="--c:${['#f7c9d4', '#fde9a6', '#cfe8d8', '#c7b6f5', '#fff'][i % 5]}">0${i + 1} · ${esc(tr(s[0]))}</span>`).join('');
  const chipsW = [['Economics', 'Product', 'Audience'], ['Analytics', 'Digital', 'Hypotheses'], ['Brands', 'Packaging', 'Campaigns']], wImg = ['sticker_statue_zeus', 'sticker_rook', 'sticker_paper_boat'];
  $('#worlds').innerHTML = D.worlds.map((w, i) => `<div class="nc rv"><h4>${esc(tr(w[0]))}</h4><p>${esc(tr(w[1]))}</p><div class="chip-row">${chipsW[i].map(c => `<span>${c}</span>`).join('')}</div><img src="a/k/${wImg[i]}.webp" alt=""></div>`).join('');
  setStop(stopI);
  const imgs = ['tot1', 'tot3', 'tot5', 'tot6', 't_stand', 't_board'];
  $('#fmtBg').innerHTML = imgs.map((s, i) => `<img src="a/${s}.webp" alt="" class="${i ? '' : 'on'}" loading="lazy">`).join('');
  const roll = lang === 'ru' ? ['Одна задача', 'Под ключ', 'Партнёрство', 'Стратегия', 'Упаковка', 'Выставки', 'Digital', 'Ритейл', 'Продакшн', 'Исследования', 'Экспорт', 'Ребрендинг'] : ['One task', 'Turnkey', 'Partnership', 'Strategy', 'Packaging', 'Exhibitions', 'Digital', 'Retail', 'Production', 'Research', 'Export', 'Rebrand'];
  $('#fmtRoll').innerHTML = `<div>${[...roll, ...roll].map(w => `<span>${esc(w)}</span>`).join('')}</div>`;
  const FC = [['t_stand', 'HRZNTL', '16/10', '22vw', 8, 30, -6], ['tot2', 'VRTCL', '3/4', '12vw', 70, 18, 5], ['t_pack', 'SQR', '1/1', '13vw', 12, 66, 4], ['tot4', 'PNRM', '21/9', '20vw', 64, 70, -3]];
  $('#fmtCards').innerHTML = FC.map(([im, k, ar, w, x, y, r], i) => `<div class="fc" data-i="${i}" style="--w:${w};--ar:${ar};left:${x}%;top:${y}%;--r:${r}deg"><img src="a/${im}.webp" alt="" loading="lazy"><span class="mono"><span>${k}</span><span>${i + 1}.${i + 1}</span></span><b>${esc(roll[i + 3])}</b></div>`).join('');
  let svg = `<circle class="disc" cx="100" cy="100" r="99"/><circle cx="100" cy="100" r="70" fill="none" stroke="#111" stroke-width=".3"/>`;
  for (let i = 0; i < 180; i++) { const a = i / 180 * Math.PI * 2, r1 = i % 15 ? 95 : 91; svg += `<line x1="${100 + Math.sin(a) * r1}" y1="${100 - Math.cos(a) * r1}" x2="${100 + Math.sin(a) * 98}" y2="${100 - Math.cos(a) * 98}"/>`; }
  const n = D.symptoms.length;
  for (let i = 0; i < n; i++) svg += `<g transform="rotate(${i / n * 360} 100 100)"><text x="100" y="17" text-anchor="middle">${pad(i + 1)}</text><text x="100" y="24" text-anchor="middle" style="font-size:2.4px">${esc(tr(D.symptoms[i][1]).slice(0, 26))}</text></g>`;
  svg += `<circle cx="100" cy="5.5" r="1.8" fill="#EF3067"/>`;
  $('#dialSvg').innerHTML = svg;
  setFmt(fmtI, true); setSym(symI, true);
  $('#laRows').innerHTML = D.team.map(m => `<div class="la-row rv"><div><h3>${esc(tr(m.name))}</h3><span class="role">${esc(tr(m.role))}</span></div><p class="role">${esc(tr(m.pts[0]))}</p><span class="plus">( + )</span><div class="la-strip"><div style="padding:0;overflow:hidden"><img class="ph" src="a/${m.img}.jpg" alt="${esc(tr(m.name))}"></div>${m.nums.map(x => `<div><b>${esc(x[0])}</b><span>${esc(tr(x[1]))}</span></div>`).join('')}</div></div>`).join('') +
    DEPTS.map(([ic, t, d]) => `<div class="la-row rv"><div><h3>${esc(tr(t))}</h3></div><p class="role">${esc(tr(d))}</p><span class="plus">( + )</span><div class="la-strip"><div>${icon(ic)}<span>${lang === 'ru' ? 'в команде' : 'in-house'}</span></div></div></div>`).join('');
  $('#laMq').innerHTML = (() => { const s = LOGOS.slice(0, 44).map(L => `<i style="--w:${Math.round(44 * L[1] / L[2])}px;--m:url(a/v4/lg/${pad(L[0], 3)}.webp)"></i>`).join(''); return s + s; })();
  $('#steps').innerHTML = STEPS.map((x, i) => `<div class="ns" style="--i:${i}">${i === 3 ? '<span class="price">$0</span>' : ''}<h4>${tr(x[0])}</h4><p>${esc(tr(x[1]))}</p></div>`).join('');
  buildDesk(); chatReset(); usReset(); if (KICK) buildKick(); BURN.key = ''; lisaSay('hi');
  splitAll(); observeRv(); measure(); lastY = -1;
}

/* ================= format extras ================= */
const NP = 72;
function shapePts(kind) {
  const pts = [];
  for (let i = 0; i < NP; i++) {
    const t = i / NP;
    if (kind === 0) { const a = t * Math.PI * 2 - Math.PI / 2; pts.push([50 + 50 * Math.cos(a), 50 + 50 * Math.sin(a)]); }
    else { const poly = kind === 1 ? [[50, 0], [100, 100], [0, 100]] : [[0, 18], [100, 18], [100, 82], [0, 82]]; const m = poly.length, f = t * m, k = Math.floor(f), u = f - k, A = poly[k], B = poly[(k + 1) % m]; pts.push([A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]); }
  }
  return pts;
}
const SH = [shapePts(0), shapePts(1), shapePts(2)];
let fmtI = -1, symI = -1;
const SHT = [L2('CIRCLE FORMAT · CALM AND SMOOTH · ONE TASK · ONE RESULT · ', 'КРУГ · СПОКОЙНО И ПЛАВНО · ОДНА ЗАДАЧА · ОДИН РЕЗУЛЬТАТ · '), L2('TRIANGLE · DIRECTION · EVERYTHING ON US · ', 'ТРЕУГОЛЬНИК · НАПРАВЛЕНИЕ · ВСЁ НА НАС · '), L2('RECTANGLE · STRUCTURE · YOUR OWN DEPARTMENT · ', 'ПРЯМОУГОЛЬНИК · СТРУКТУРА · ВАШ ОТДЕЛ · ')];
function setFmt(i, force) {
  if (i === fmtI && !force) return; fmtI = i < 0 ? 0 : i;
  const f = D.formats[fmtI], k = ['1.1 Circle', '1.2 Triangle', '1.3 Rectangle'][fmtI], tg = lang === 'ru' ? ['Пробный шаг', 'Всё на нас', 'Ваш отдел'][fmtI] : ['Trial step', 'All on us', 'Your department'][fmtI];
  $('#shapeIn').innerHTML = `<span class="k">${k}</span><h3>${esc(tr(f[0]))}</h3><p>${esc(tr(f[1]))}</p><span class="tag">${tg}</span>`;
  $('#fmtNo').textContent = k.split(' ')[0];
  $$('#fmtBg img').forEach((m, j) => m.classList.toggle('on', j === fmtI));
  const pth = ['M50 50 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0', 'M50 7 L93 93 L7 93 Z', 'M3 21 H97 V79 H3 Z'][fmtI];
  $('#shapeTxt').innerHTML = `<polygon class="ech"/><polygon class="ech"/><polygon class="ech"/><polygon class="ech"/><path id="stp" d="${pth}" fill="none"/><text><textPath href="#stp">${esc(tr(SHT[fmtI]).repeat(3))}</textPath></text>`;
}
function setSym(i, force) {
  if (i === symI && !force) return; symI = i < 0 ? 0 : i;
  const s = D.symptoms[symI];
  $('#sym').innerHTML = `<p class="mono">${pad(symI + 1)} / ${D.symptoms.length} · ${lang === 'ru' ? 'симптом' : 'symptom'}</p><p class="q">${esc(tr(s[0]))}</p><p class="d">${esc(tr(s[1]))}</p><span class="rx">Rx · ${esc(tr(s[2]))}</span>`;
}
