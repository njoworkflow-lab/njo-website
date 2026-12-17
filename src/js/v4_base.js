{
const D = window.NJO;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const eo = t => 1 - Math.pow(1 - t, 3);
const lerp = (a, b, t) => a + (b - a) * t;
const bell = (p, a, b, c, d) => seg(p, a, b) * (1 - seg(p, c, d));
const MOB = () => innerWidth <= 820;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
let lang = 'en';
try { lang = localStorage.getItem('njo-lang') || ((navigator.language || '').startsWith('ru') ? 'ru' : 'en'); } catch (e) {}
const tr = o => o == null ? '' : typeof o === 'string' ? o : (o[lang] ?? o.en ?? '');
const L2 = (en, ru) => ({en, ru});
const LG = id => id === 'abuauf' ? 'abuauf_ink' : id;
const stampSvg = (t, c = '#EF3067') => `<svg class="svst" viewBox="0 0 120 120"><defs><path id="ss${t.length}" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0"/></defs><circle cx="60" cy="60" r="56" fill="none" stroke="${c}" stroke-width="3"/><circle cx="60" cy="60" r="36" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="2 3"/><text fill="${c}" style="font:600 9px var(--mono);letter-spacing:.16em"><textPath href="#ss${t.length}">${t}</textPath></text><text x="60" y="66" text-anchor="middle" fill="${c}" style="font:700 20px var(--disp)">NJO</text></svg>`;
const icon = (id, cls = 'ic') => `<svg class="${cls}"><use href="#i-${id}"/></svg>`;

/* ================= copy ================= */
const V = {
  in_click: L2('Click on the float', 'Нажмите на поплавок'), in_proj: L2('/ 700+ projects', '/ 700+ проектов'), in_hint: L2('Sound off · scroll or tap to enter', 'Без звука · листайте или нажмите'),
  nav_cta: L2('Free demo', 'Бесплатное демо'), h_k: L2('NJO Business Solutions · since 2016', 'NJO Business Solutions · с 2016'),
  h_l1: L2('Business is', 'Бизнес —'), h_l2: L2('an adventure', 'это приключение'),
  h_sub2: L2('An international agency of business solutions. Strategy, technology and creativity that answer for sales.', 'Международное агентство бизнес-решений. Стратегия, технологии и креатив, которые отвечают за продажи.'),
  h_cta1: L2('See the cases', 'Смотреть кейсы'), scroll: L2('Scroll', 'Листайте'),
  mu_1: L2('Fig. 01', 'Илл. 01'), mu_2: L2('The Captain Sets Sail.', 'Капитан поднимает паруса.'), mu_3: L2('Oil on canvas, NJO, 2016. Look him in the eye.', 'Холст, масло, NJO, 2016. Посмотрите ему в глаза.'),
  g_m1: L2('New Journey Onward® × Cases with receipts', 'New Journey Onward® × Кейсы с чеками'),
  g_m2: L2('Pick an industry. Every case has the number that matters, and 17 of 18 clients from this list still work with us.', 'Выберите отрасль. У каждого кейса своя цифра, и 17 из 18 клиентов этого списка работают с нами сейчас.'),
  g_cases: L2('cases', 'кейсов'), g_inds: L2('industries', 'отрасли'),
  g_foot: L2('¹ yearly sales ÷ yearly marketing budget · ² marketing share of revenue · ³ average yearly revenue growth · ⁴ approximate', '¹ годовые продажи ÷ годовой маркетинговый бюджет · ² доля маркетинга в выручке · ³ средний годовой рост выручки · ⁴ приблизительно'),
  mu2_1: L2('Fig. 02', 'Илл. 02'), mu2_2: L2("He's checking who trusts us.", 'Он проверяет, кто нам доверяет.'), mu2_3: L2('Follow the light in the screen.', 'Следуйте за светом экрана.'),
  cl_k: L2('[ Clients ]', '[ Клиенты ]'), cl_h: L2('Brands that stay on their own.', 'Бренды, которые остаются сами.'),
  cl_s1: L2('clients from the deck work with us now', 'клиентов из презентации работают с нами сейчас'), cl_s2: L2('years together on average', 'года вместе в среднем'), cl_s3: L2('years — our longest partnership', 'лет — самое долгое партнёрство'),
  mu3_1: L2('Fig. 03', 'Илл. 03'), mu3_2: L2("It was never a world. It's a toy box on a record. Every market is.", 'Это был не мир, а шкатулка на пластинке. Как и любой рынок.'),
  ps_k: L2('[ Passport of trust ]', '[ Паспорт доверия ]'), ps_h: L2('Every client leaves a stamp.', 'Каждый клиент ставит печать.'),
  ps_p: L2('Ten years of entry stamps: brands that let us into their markets, and stayed.', 'Десять лет отметок о въезде: бренды, которые впустили нас на свои рынки и остались.'), ps_c: L2('stamps so far', 'печатей на сегодня'),
  tt_big: L2('Seven tools.<br>One number: revenue.', 'Семь инструментов.<br>Одна цифра: выручка.'),
  gc_k: L2('[ Work wall · 360° ]', '[ Стена работ · 360° ]'), gc_h: L2('Look around. Drag, move the mouse or scroll to turn the room. Concept frames for this preview.', 'Осмотритесь. Тяните, двигайте мышь или листайте, чтобы повернуть комнату. Концепт-кадры для превью.'),
  skip_ring: L2('SKIP THE ROOM · SKIP THE ROOM · ', 'ДАЛЬШЕ · ПРОПУСТИТЬ КОМНАТУ · '),
  ne_k: L2('How we work', 'Как мы работаем'), ne_h: L2('One team for strategy, technology and creativity. Five stops from brief to growth.', 'Одна команда для стратегии, технологий и креатива. Пять остановок от брифа до роста.'),
  ne_n1: L2('Dive in first.', 'Сначала погружение.'), ne_n2: L2('One number: revenue', 'Одна цифра: выручка'), ne_proj: L2('Project', 'Проект'),
  ne_pm: L2('Project manager · eight arms, all on your project', 'Проджект-менеджер · восемь рук, все на вашем проекте'), ne_get: L2('What we can take on', 'Что мы берём на себя'),
  fm_m1: L2('Formats → three ways to start', 'Форматы → три способа начать'), fm_m2: L2('Start with one project, judge the result, then choose the next step.', 'Начните с одного проекта, оцените результат и выберите следующий шаг.'),
  bu_m2: L2('Every project, one number: revenue.', 'В каждом проекте одна цифра — выручка.'), bu_m3: L2('Start a project', 'Начать проект'), bu_cl: L2('Clients, through the years.', 'Клиенты за эти годы.'),
  la_k: L2('[ Team ]', '[ Команда ]'), la_p: L2('Thirty-plus specialists across seven offices. Strategists, researchers, designers, producers and engineers on one team, so nothing gets lost between agencies.', 'Больше тридцати специалистов в семи офисах. Стратеги, исследователи, дизайнеры, продюсеры и инженеры в одной команде — ничего не теряется между подрядчиками.'),
  la_card: L2('This is us', 'Это мы'), la_b1: L2('specialists', 'специалистов'), la_b2: L2('offices', 'офисов'), la_b4: L2('countries', 'стран'), la_b3: L2('[ Since 2016 ]', '[ С 2016 ]'),
  li_tag: L2('USHA by NJO · our own product', 'USHA by NJO · наш продукт'),
  nt_1: L2('Business Solutions since 2016', 'Бизнес-решения с 2016'), nt_2: L2('Cases · Tools · Team · USHA', 'Кейсы · Инструменты · Команда · USHA'),
  nt_s1: L2('A portfolio shows past projects.', 'Портфолио показывает прошлые проекты.'), nt_s2: L2('But how do you know what we can do for your company? Start with a free demo.', 'Но как понять, что мы сделаем для вашей компании? Начните с бесплатного демо.'),
  nw_1: L2('Driving sales through', 'Продажи через'), nw_2: L2('content people finish.', 'контент, который досматривают.'),
  ct_copy: L2('Copy', 'Копировать'), ft_line: L2('NJO Business Solutions · New Journey Onward · since 2016', 'NJO Business Solutions · New Journey Onward · с 2016'),
  _x: L2('Client logos belong to their owners. Concept frames are marked as such.', 'Логотипы принадлежат владельцам. Концепт-кадры отмечены.')
};
const NAMES = {crystal: 'Crystal', kandeel: 'Kandeel', wd40: 'WD-40', bison: 'Bison', bausch: 'Bausch + Lomb', caterpillar: 'Caterpillar', servex: 'Servex', abuauf: 'Abu Auf', oniro: 'Oniro', avanti: 'Avanti', palma: 'Palma', givrex: 'Givrex', sien: 'SIEN', bubblzz: 'Bubblzz', imotion: 'i-motion'};
const IND = [
  {t: L2('Car care & chemicals', 'Автохимия и химия'), img: 'ind1', ids: ['crystal', 'kandeel', 'wd40', 'bison', 'sien']},
  {t: L2('Food & FMCG', 'Продукты и FMCG'), img: 'ind2', ids: ['abuauf', 'oniro', 'avanti', 'givrex']},
  {t: L2('Health, beauty & fashion', 'Здоровье, красота и мода'), img: 'ind3', ids: ['bausch', 'bubblzz', 'palma']},
  {t: L2('Industry, tech & logistics', 'Промышленность, техника, логистика'), img: 'ind4', ids: ['caterpillar', 'servex', 'imotion']}
];
const TOT = [
  [L2('The sardine<br>stand', 'Сардинья<br>лавка'), L2('A stand where contracts get signed. Marble counter, pink silk, one knight on duty.', 'Стенд, у которого подписывают контракты. Мраморный прилавок, розовый шёлк и конь на посту.')],
  [L2('The selfie<br>pact', 'Селфи-<br>пакт'), L2('Recommendations people believe. A statue and a flamingo already did.', 'Рекомендации, которым верят. Статуя и фламинго уже поверили.')],
  [L2('The hook<br>& cart', 'Крючок<br>с тележкой'), L2('Traffic that lands in the till, not in a report about reach.', 'Трафик, который заканчивается в кассе, а не в отчёте об охватах.')],
  [L2('The fish<br>ball', 'Рыбный<br>диско-шар'), L2('Events after which people buy. Even the pawns came.', 'События, после которых покупают. Даже пешки пришли.')],
  [L2('The jack<br>in the box', 'Голова<br>на пружине'), L2('Design that sells, not design your assistant likes.', 'Дизайн, который продаёт, а не нравится ассистенту.')],
  [L2('The eight-armed<br>analyst', 'Восьмирукий<br>аналитик'), L2('Market numbers first, budget second. Every arm holds an instrument.', 'Сначала цифры рынка, потом бюджет. В каждой руке — инструмент.')],
  [L2('The helmet<br>camera', 'Шлем<br>с объективом'), L2('Ideas, shoots, AI and real production under one helmet.', 'Идеи, съёмки, AI и реальный продакшн под одним шлемом.')]
];
const STEPS = [
  [L2('First<em>talk</em>', 'Первый<em>разговор</em>'), L2('We learn your product, market and the task. 30 minutes.', 'Разбираемся в продукте, рынке и задаче. 30 минут.')],
  [L2('Strategy<em>draft</em>', 'Черновик<em>стратегии</em>'), L2('How we would grow this business, on paper.', 'Как мы растили бы этот бизнес — на бумаге.')],
  [L2('Demo<em>production</em>', 'Демо<em>продакшн</em>'), L2('A sample of content or design on your product.', 'Пример контента или дизайна на вашем продукте.')],
  [L2('Your<em>decision</em>', 'Ваше<em>решение</em>'), L2('Price: $0. No contract before you see the work.', 'Цена: $0. Никакого договора, пока не увидите работу.')]
];
const LISA = [
  L2("Hi there, I am USHA, NJO's business engine.", 'Привет, я USHA — бизнес-движок NJO.'),
  L2('I read markets, marketplaces, competitors and platforms, then tell you what changed and the next move.', 'Я читаю рынки, маркетплейсы, конкурентов и площадки — и говорю, что изменилось и какой ход следующий.'),
  L2('Two competitors cut prices overnight. I noticed before your manager did.', 'Два конкурента ночью снизили цены. Я заметила раньше вашего менеджера.'),
  L2("It's not you. Demand moved to the evening. Move the budget after 7 pm.", 'Дело не в вас. Спрос сместился на вечер. Перенесите бюджет на после 19:00.')
];
const LISA_Q = [[L2('What do you read?', 'Что ты читаешь?'), 1], [L2('Show a signal', 'Покажи сигнал'), 2], [L2('What should I do?', 'Что мне делать?'), 3]];
const DEPTS = [
  ['globe', L2('Strategy & research', 'Стратегия и исследования'), L2('Market, audience and competitor research; positioning; the plan with numbers.', 'Исследования рынка, аудитории и конкурентов; позиционирование; план с цифрами.')],
  ['eye', L2('Creative & design', 'Креатив и дизайн'), L2('Identity, packaging, campaigns, stands, interiors.', 'Айдентика, упаковка, кампании, стенды, интерьеры.')],
  ['play', L2('Production & AI', 'Продакшн и AI'), L2('Shoots, video, motion, AI content with human taste.', 'Съёмки, видео, моушн, AI-контент со вкусом.')],
  ['anchor', L2('Digital & performance', 'Digital и перформанс'), L2('Ads, marketplaces, analytics, CRM and sales support.', 'Реклама, маркетплейсы, аналитика, CRM и поддержка продаж.')]
];
/* ================= i18n ================= */
function applyLang() {
  document.documentElement.lang = lang;
  $$('[data-t]').forEach(el => { const k = el.dataset.t, v = V[k] ? tr(V[k]) : D.t[lang]?.[k]; if (v != null) el.innerHTML = v; });
  $$('#neLayer .stk.sm').forEach((im, i) => { im.src = lang === 'ru' ? ['a/k/stamp_approved.webp', 'a/k/stamp_visa_round.webp'][i] : ['a/k/sticker_pigeon.webp', 'a/k/sticker_goldfish.webp'][i]; im.style.mixBlendMode = lang === 'ru' ? 'multiply' : 'normal'; });
  $('#langBtn').innerHTML = lang === 'en' ? '<b>EN</b><i>/</i><span>RU</span>' : '<b>RU</b><i>/</i><span>EN</span>';
  render();
}
function splitAll() {
  $$('[data-split]').forEach(el => {
    if (el.dataset.done === lang) return;
    el.dataset.done = lang;
    let i = 0;
    el.innerHTML = el.textContent.split(/(\s+)/).map(w => /^\s+$/.test(w) ? w : `<span class="w"><i style="--i:${i++}">${esc(w)}</i></span>`).join('');
  });
}

/* ================= builders ================= */
const BL = {C: ['11111', '1....', '1....', '1....', '11111'], A: ['11111', '1...1', '11111', '1...1', '1...1'], S: ['11111', '1....', '11111', '....1', '11111'], E: ['11111', '1....', '1111.', '1....', '11111'], F: ['11111', '1....', '1111.', '1....', '1....'], O: ['11111', '1...1', '1...1', '1...1', '11111'], R: ['11111', '1...1', '11111', '1..1.', '1...1'], M: ['1...1', '11.11', '1.1.1', '1...1', '1...1'], T: ['11111', '..1..', '..1..', '..1..', '..1..']};
function blockWord(svg, word, vbH) {
  const n = word.length, gap = 1.2, cw = (100 - gap * (n - 1)) / n, mw = cw / 5, mh = vbH / 5;
  let out = '', k = 0;
  [...word].forEach((ch, i) => { const x0 = i * (cw + gap); BL[ch].forEach((row, r) => [...row].forEach((c, q) => { if (c === '1') out += `<rect style="--d:${(k++ * 9) % 600}" x="${(x0 + q * mw).toFixed(3)}" y="${(r * mh).toFixed(3)}" width="${(mw + .02).toFixed(3)}" height="${(mh + .02).toFixed(3)}"/>`; })); });
  svg.innerHTML = out;
}
const TW = {top: [L2('New Journey', 'Новый путь'), L2('Onward', 'Вперёд')], bot: [L2('Yours to', 'Вам —'), L2('Grow', 'Расти')], l: L2('Your brand', 'Ваш бренд'), r: L2('Your market', 'Ваш рынок')};
function buildTunnel() {
  const W = innerWidth, H = innerHeight, DEP = 1800, mob = W < 820;
  const txt = (x, y, fs, len, s) => `<text x="${x}" y="${y}" font-size="${fs}" textLength="${len}" lengthAdjust="spacingAndGlyphs">${esc(s.toUpperCase())}</text>`;
  const tw = W * (mob ? .9 : .8), tx = (W - tw) / 2, tb = (y0, h, s) => txt(tx, y0 + h, h / .72, tw, s);
  $('#wTop').setAttribute('viewBox', `0 0 ${W} ${DEP}`); $('#wTop').innerHTML = tb(DEP * .03, DEP * .3, tr(TW.top[0])) + tb(DEP * .4, DEP * .26, tr(TW.top[1]));
  $('#wBot').setAttribute('viewBox', `0 0 ${W} ${DEP}`); $('#wBot').innerHTML = tb(DEP * .03, DEP * .24, tr(TW.bot[0])) + tb(DEP * .33, DEP * .36, tr(TW.bot[1]));
  const sh = H * .8;
  $('#wL').setAttribute('viewBox', `0 0 ${DEP} ${H}`); $('#wL').innerHTML = txt(DEP * .03, H * .5 + sh * .5, sh / .72, DEP * .66, tr(TW.l));
  $('#wR').setAttribute('viewBox', `0 0 ${DEP} ${H}`); $('#wR').innerHTML = txt(DEP * .31, H * .5 + sh * .5, sh / .72, DEP * .66, tr(TW.r));
}
/* ================= totems ================= */
let totI = 0;
function setTotem(i, force) {
  if (i === totI && !force) return; totI = i;
  const t = D.tools[i];
  $$('#totMedia .tm').forEach((m, k) => {
    m.classList.toggle('on', k === i);
    const v = $('video', m); if (!v) return;
    if (k === i) { if (!v.src) { v.src = v.dataset.src; v.addEventListener('loadeddata', () => v.classList.add('ready'), {once: true}); v.addEventListener('error', () => v.remove(), {once: true}); } v.play?.().catch(() => {}); } else v.pause?.();
  });
  const title = $('#totTitle');
  $$('.ln', title).forEach(l => { l.classList.remove('in'); l.classList.add('out'); setTimeout(() => l.remove(), 700); });
  const ln = document.createElement('span'); ln.className = 'ln in'; ln.innerHTML = tr(TOT[i][0]); title.appendChild(ln);
  $('#totNote').innerHTML = `<small>${t.n} — ${esc(tr(t.t))}</small>${esc(tr(TOT[i][1]))}`;
  $('#totCount').textContent = `(${i + 1})`;
  $('#totDesc').innerHTML = `<b>${esc(tr(t.h))}</b>${esc(tr(t.d))}`;
  $$('#chips button').forEach((b, k) => b.classList.toggle('on', k === i));
}
/* ================= neue ================= */
let stopI = 0, stopT0 = performance.now();
function setStop(i) {
  stopI = i; stopT0 = performance.now();
  $$('#stops li').forEach((l, k) => l.classList.toggle('on', k === i));
  $('#stopH').textContent = `0${i + 1} · ${tr(D.stops[i][0])}`;
  $('#stopP').textContent = tr(D.stops[i][1]);
  $$('#tasks li').forEach((l, k) => l.classList.toggle('on', k <= i + 1));
  const im = $('#winMedia img'); if (im) im.style.transform = `scale(${1.04 + i * .03}) translateX(${(i - 2) * -1.5}%)`;
}
/* ================= LISA ================= */
let liI = 0, liTimer;
function typeLisa() {
  clearTimeout(liTimer);
  const el = $('#liNow'), s = tr(LISA[liI]); let k = 0;
  const step = () => { el.textContent = s.slice(0, k); if (k++ < s.length) liTimer = setTimeout(step, 20); };
  step();
}
function sayLisa(k) { $('#liPrev').textContent = tr(LISA[liI]); liI = k; typeLisa(); }

/* ================= counters ================= */
function fmtNum(n) { return n >= 1000 ? Math.round(n).toLocaleString('en-US') : String(Math.round(n)); }
function countUp(el) {
  if (el._done) return; el._done = 1;
  const to = +el.dataset.count, pre = el.dataset.pre || '', suf = el.dataset.suf || '', t0 = performance.now(), dur = 1500;
  const step = t => { const k = clamp((t - t0) / dur); el.textContent = pre + fmtNum(to * eo(k)) + suf; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function parseNum(s) {
  const m = String(s).match(/^(.*?)([\d][\d.,]*)(.*)$/); if (!m) return null;
  return {pre: m[1], n: parseFloat(m[2].replace(/,/g, '')), dec: (m[2].split('.')[1] || '').length, comma: m[2].includes(','), suf: m[3]};
}
function tween(el, str, dur = 1600) {
  const p = parseNum(str); if (!p) { el.textContent = str; return; }
  const t0 = performance.now();
  const step = t => { const k = eo(clamp((t - t0) / dur)); let v = (p.n * k).toFixed(p.dec); if (p.comma) v = Number(v).toLocaleString('en-US'); el.textContent = p.pre + v + p.suf; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
/* ================= case pages ================= */
let cvI = 0;
function vizFor(val) {
  const s = String(val);
  if (s.includes('×')) { const n = parseFloat(s.replace(/[^\d.]/g, '')) || 10; return `<div class="vz-bars"><div><i style="--v:${Math.max(3, 100 / n)}%"></i>$1</div><div><i style="--v:100%"></i>$${n}</div></div>`; }
  if (s.includes('%')) { const n = Math.min(100, parseFloat(s.replace(/[^\d.]/g, '')) || 1); return `<svg class="vz-ring" viewBox="0 0 120 120"><circle class="bgc" cx="60" cy="60" r="50"/><circle class="fg" cx="60" cy="60" r="50" data-off="${314 - 314 * Math.max(n, 2) / 100}"/></svg>`; }
  const n = parseFloat(s.replace(/[^\d.]/g, '')) || 1, on = Math.max(4, Math.min(60, Math.round(Math.log10(n + 1) * 14)));
  return `<div class="vz-dots">${Array.from({length: 60}, (_, k) => `<i style="--k:${k}" class="${k < on ? 'on' : ''}"></i>`).join('')}</div>`;
}
function openCase(i, ev) {
  cvI = (i + D.cases.length) % D.cases.length;
  const c = D.cases[cvI], cv = $('#cv'), ind = IND.find(g => g.ids.includes(c.id));
  if (ev) { cv.style.setProperty('--cx', ev.clientX + 'px'); cv.style.setProperty('--cy', ev.clientY + 'px'); }
  const txt = tr(c.txt), dot = txt.indexOf('. '), sit = dot > 0 ? txt.slice(0, dot + 1) : txt, work = dot > 0 ? txt.slice(dot + 2) : '';
  const nx = D.cases[(cvI + 1) % D.cases.length];
  cv.classList.remove('ready');
  $('#cvIn').innerHTML = `
  <div class="cvbar"><span class="mono">${String(cvI + 1).padStart(2, '0')} / ${D.cases.length} · ${esc(tr(ind.t))}</span><nav><button class="icb" type="button" data-cv="-1" aria-label="Previous case">${icon('prev', '')}</button><button class="icb" type="button" data-cv="1" aria-label="Next case">${icon('next', '')}</button></nav><div class="r"><button class="icb" type="button" id="cvClose" aria-label="Close">${icon('close', '')}</button></div></div>
  <section class="cv-hero"><div class="cv-ind"><span class="p">${esc(tr(ind.t))}</span><span>${esc(tr(c.field))}</span></div><h2 class="cv-name" data-split>${esc(NAMES[c.id])}</h2><div class="cv-logo"><img src="a/k/${LG(c.id)}.webp" alt="${esc(NAMES[c.id])} logo"></div><p class="cv-lead">${esc(tr(c.h1))} <em>${esc(tr(c.h2))}</em></p><p class="cv-yrs">${c.yrs} ${lang === 'ru' ? 'года вместе' : 'years together'}${c.link ? ' · ' + esc(c.link) : ''}</p></section>
  <section class="cv-num"><img class="bgimg" src="a/${ind.img}.webp" alt=""><b class="bigN" id="cvBig">${esc(c.hero)}</b><p class="lbl">${esc(tr(c.res))}</p></section>
  <section class="cv-stats">${(c.st || []).map(s => `<div class="st"><b class="stv" data-v="${esc(s[0])}">${esc(s[0])}</b><span>${esc(tr(s[1]))}</span><div class="viz">${vizFor(s[0])}</div></div>`).join('')}</section>
  <section class="cv-story"><div class="col"><span class="mono">01 · ${lang === 'ru' ? 'Ситуация' : 'The situation'}</span><p>${esc(sit)}</p></div><div class="col"><span class="mono">02 · ${lang === 'ru' ? 'Что мы сделали' : 'What we did'}</span><p>${esc(work)}</p></div><div class="col"><span class="mono">03 · ${lang === 'ru' ? 'Результат' : 'The result'}</span><p>${esc(tr(c.h1))} ${esc(tr(c.h2))}.</p></div></section>
  <section class="cv-deck"><figure><img src="a/${c.img}.webp" alt="${esc(NAMES[c.id])} from the NJO deck"><figcaption>${lang === 'ru' ? 'Из презентации NJO · реальный проект' : 'From the NJO deck · real project'}</figcaption></figure><div class="stk">${stampSvg(lang === 'ru' ? 'ОДОБРЕНО · РЕКЛАМА → ПРОДАЖИ · ' : 'APPROVED · ADS → SALES · APPROVED · ')}</div></section>
  <button class="cv-next" type="button" data-cv="1"><span class="mono">${lang === 'ru' ? 'Следующий кейс' : 'Next case'}</span><b>${esc(NAMES[nx.id])}${icon('next', '')}</b></button>`;
  if (cv.hidden) { cv.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => cv.classList.add('open'))); lenis?.stop(); document.body.classList.add('hide-hd'); }
  cv.scrollTop = 0; splitAll();
  setTimeout(() => {
    cv.classList.add('ready'); $('.cv-name', cv)?.classList.add('in');
    tween($('#cvBig'), c.hero, 1800);
    $$('.stv', cv).forEach(b => tween(b, b.dataset.v, 1500));
    $$('.vz-ring .fg', cv).forEach(r => { r.style.strokeDashoffset = r.dataset.off; });
  }, 500);
  $('#cvClose').onclick = closeCase;
}
function closeCase() {
  const cv = $('#cv'); cv.classList.remove('open'); lenis?.start(); document.body.classList.remove('hide-hd');
  setTimeout(() => { cv.hidden = true; }, 1000);
}
$('#cv').addEventListener('click', e => { const b = e.target.closest('[data-cv]'); if (b) openCase(cvI + +b.dataset.cv); });
document.addEventListener('keydown', e => { if ($('#cv').hidden) return; if (e.key === 'Escape') closeCase(); if (e.key === 'ArrowRight') openCase(cvI + 1); if (e.key === 'ArrowLeft') openCase(cvI - 1); });