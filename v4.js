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

LOGOS = [[0,240,82],[1,240,88],[2,240,81],[3,240,120],[4,126,140],[5,240,71],[6,92,140],[7,132,140],[8,162,140],[9,240,38],[10,188,128],[11,240,114],[12,240,80],[13,240,43],[14,195,140],[15,215,140],[16,240,135],[17,190,140],[18,240,83],[19,240,93],[20,240,137],[21,140,140],[22,219,140],[23,180,140],[24,130,127],[25,140,140],[26,240,77],[27,143,140],[28,240,67],[29,208,140],[30,128,140],[31,240,102],[32,215,140],[33,191,126],[34,142,89],[35,206,95],[36,140,140],[37,160,140],[38,240,136],[39,180,140],[40,227,140],[41,113,140],[42,240,92],[43,173,140],[44,240,85],[45,240,127],[46,210,140],[47,240,48],[48,158,140],[49,193,140],[50,118,140],[51,212,92],[52,193,140],[53,240,74],[54,139,140],[55,240,72],[56,240,125],[57,240,58],[58,123,123],[59,235,140],[60,212,106],[61,224,117],[62,240,61],[63,240,61],[64,240,46],[65,209,140],[66,199,140],[67,240,119],[68,125,140],[69,156,140],[70,133,140],[71,128,140],[72,240,65],[73,139,140],[74,194,140],[75,100,140],[76,83,140],[77,72,140],[78,212,140],[79,122,118],[80,240,65],[81,137,140],[82,148,140],[83,134,140],[84,180,140],[85,129,140],[86,198,140],[87,83,140],[88,219,62],[89,240,42],[90,240,71],[91,240,43],[92,235,140],[93,164,140],[94,95,140],[95,70,140],[96,163,140],[97,112,140],[98,136,140],[99,133,140],[100,177,140],[101,240,69],[102,240,131],[103,114,112],[104,240,57],[105,240,88],[106,240,100],[107,240,131],[108,236,140],[109,240,123],[110,240,70],[111,145,140],[112,156,140],[113,147,140],[114,240,111],[115,80,100],[116,227,63],[117,240,101],[118,211,140],[119,239,126],[120,240,86],[121,212,90],[122,240,124],[123,240,140],[124,112,140],[125,73,140],[126,137,140],[127,163,140],[128,129,140],[129,116,140]];
const WALL_META = [["Orangina","Commercial film"],["Orangina","Commercial film"],["Orangina","Commercial film"],["ЧЗЭО","Industrial film"],["ЧЗЭО","Industrial film"],["ЧЗЭО","Industrial film"],["Axefeel","Swimwear campaign"],["Axefeel","Swimwear campaign"],["Axefeel","Swimwear campaign"],["Aisha","3D animated spot"],["Aisha","3D animated spot"],["Sarén","Fashion film"],["Sarén","Fashion film"],["Abu Auf","Brand film"],["Abu Auf","Brand film"],["Crispy","Food commercial"],["Crispy","Food commercial"],["Crispy","Food commercial"],["Можно Же","Social series"],["Можно Же","UGC reels"],["Axefeel","Product film"],["Juhayna","Ramadan campaign"],["Juhayna","Ramadan campaign"],["Juhayna","Ramadan campaign"],["Abu Auf","TV spot"],["Abu Auf","TV spot"],["Axefeel","Fitness campaign"],["Axefeel","Fitness campaign"],["Axefeel","Beach campaign"],["Axefeel","Beach campaign"],["Desert Run","Sneaker launch"],["Desert Run","Sneaker launch"],["Можно Же","Street series"],["Можно Же","Charger spot"],["Abu Auf","Wealth spot"],["Abu Auf","Wealth spot"]];

/* ================= scene engine ================= */
let vh = innerHeight, lastY = -1, scenes = [], chapterEls = [], secEls = [], lenis = null;
const $v = {mx: 0, my: 0, tx: 0, ty: 0, px: innerWidth / 2, py: innerHeight / 2};
const PA = 2688 / 1520, VA = 16 / 9;
function coverRect(A, W = innerWidth, H = vh) { const w = Math.max(W, H * A), h = w / A; return {x: (W - w) / 2, y: (H - h) / 2, w, h}; }
/* zoom so that region r (fractions of a cover-fit image of aspect A) lands on target rect t; z in 0..1 */
function zoomXf(A, r, t, z) {
  const c = coverRect(A), X = c.x + r[0] * c.w, Y = c.y + r[1] * c.h, RW = r[2] * c.w, k = t.w / RW;
  const tx = t.x - k * X, ty = t.y - k * Y, fx = tx / (1 - k), fy = ty / (1 - k), s = Math.pow(k, z);
  return {o: `${(fx - c.x).toFixed(2)}px ${(fy - c.y).toFixed(2)}px`, t: `scale(${s.toFixed(5)})`, s, fx, fy, X, Y, RW, RH: r[3] * c.h};
}
function measure() {
  vh = innerHeight;
  scenes = $$('[data-scene]').map(el => ({el, name: el.dataset.scene, top: el.offsetTop, h: el.offsetHeight, join: el.classList.contains('joined')}));
  chapterEls = CHAPS.map(c => document.getElementById(c[0])?.offsetTop || 0);
  secEls = $$('main>section').map(el => ({id: el.id, top: el.offsetTop, h: el.offsetHeight}));
  for (const k in SEQ) SEQ[k].cur = -1;
  layoutEd(); layoutLisa();
}
function layoutEd() {
  const c = coverRect(PA), f = $('#edFace'), r = [.5294, .1191, .3571, .3553], box = {inset: 'auto', left: c.x + 'px', top: c.y + 'px', width: c.w + 'px', height: c.h + 'px'};
  Object.assign($('#edZoom').style, box); Object.assign($('#osPic').style, box);
  Object.assign(f.style, {inset: 'auto', left: (r[0] * c.w) + 'px', top: (r[1] * c.h) + 'px', width: (r[2] * c.w) + 'px', height: (r[3] * c.h) + 'px'});
}
const op = (el, v) => { el.style.opacity = v; el.style.visibility = v > .001 ? 'visible' : 'hidden'; };

const S = {
  hero(p) {
    const fly = ease(seg(p, .005, .15));
    $('#room').style.transform = `translateZ(${(fly * 1800).toFixed(1)}px)`;
    $$('#room .wall').forEach(w => { w.style.opacity = 1 - seg(fly, .5, .7); });
    const hc = $('#heroC'), a = seg(p, .003, .03);
    hc.style.opacity = 1 - a; hc.style.transform = `translate(-50%,-50%) scale(${1 + a * .3})`; hc.style.pointerEvents = a > .5 ? 'none' : 'auto';
    $('#sHint').style.opacity = 1 - seg(p, 0, .01);
    // depth field of real footage: the camera flies through 24 frames
    const cz = seg(p, .1, .8) * 6400, fv = seg(p, .09, .13) * (1 - seg(p, .8, .86));
    $$('#field .fd').forEach(el => {
      const z = el._z + cz, o = seg(z, -5200, -3400) * (1 - seg(z, 250, 760)) * fv;
      if (o <= 0) { el.style.opacity = 0; return; }
      const par = 1 + Math.max(0, z) / 500;
      el.style.opacity = o;
      el.style.transform = `translate3d(calc(${el._x}vw + ${(-$v.mx * 40 * par).toFixed(1)}px),calc(${el._y}vh + ${(-$v.my * 26 * par).toFixed(1)}px),${z.toFixed(0)}px)`;
    });
    op($('#fieldCap'), bell(p, .2, .26, .6, .66));
    const g = $('#grow'), gs = ease(seg(p, .72, .985));
    op(g, seg(p, .7, .74));
    g.style.transform = `translate(-50%,-50%) scale(${lerp(.07, 1, gs).toFixed(4)}) rotate(${((1 - gs) * -4).toFixed(2)}deg)`;
    g.style.borderRadius = `${((1 - gs) * 40).toFixed(1)}px`;
  },
  edition(p) {
    const W = innerWidth, H = vh;
    SEQ.live.load(); if (p > .4) SEQ.dive.load();
    // 1 · living painting, ping-pong so it starts and ends on the still
    const u = seg(p, 0, .26);
    SEQ.live.set((1 - Math.cos(u * Math.PI * 2)) / 2);
    const box = $('#edBox'), bo = bell(p, .03, .07, .2, .24);
    op(box, bo); box.style.transform = `translate(-50%,${((1 - bo) * 30).toFixed(0)}px)`;
    $$('#edList li').forEach((li, i) => { li.style.opacity = clamp(seg(p, .05, .14) * 14 - i); });
    // 2 · engraving opens from the centre, the stars come out, one word
    const eg = $('#edEngr'); op(eg, seg(p, .25, .26) * (1 - seg(p, .44, .5)));
    eg.style.setProperty('--rv', (ease(seg(p, .25, .34)) * 130).toFixed(1) + '%');
    op($('#starsTw'), bell(p, .3, .34, .43, .47));
    const ew = $('#edWord'), wo = bell(p, .31, .35, .42, .46);
    op(ew, wo); ew.firstElementChild.style.transform = `scale(${(1.25 - wo * .25).toFixed(3)})`; ew.style.filter = `blur(${((1 - wo) * 18).toFixed(1)}px)`;
    const el = $('#edLine'), lo = bell(p, .34, .37, .42, .46); op(el, lo); el.style.transform = `translate(-50%,${((1 - lo) * 24).toFixed(0)}px)`;
    // 3 · zoom into the eye, exact hand-over to the dive sequence
    const z = ease(seg(p, .48, .63)), vc = coverRect(VA);
    const zx = zoomXf(PA, [.654, .2434, .1079, .1072], vc, z), ez = $('#edZoom');
    ez.style.transformOrigin = zx.o;
    ez.style.transform = `${zx.t} translate(${((1 - z) * -$v.mx * 10).toFixed(1)}px,${((1 - z) * -$v.my * 6).toFixed(1)}px)`;
    op($('#edFace'), seg(p, .49, .53));
    op(ez, 1 - seg(p, .64, .655));
    const dv = $('#diveSeq'); op(dv, seg(p, .625, .645));
    SEQ.dive.set(seg(p, .64, .985));
  },
  numbers(p) {
    const W = innerWidth, H = vh;
    const nm = seg(p, 0, .08); $('#numBg').style.transform = `scale(${(1 + seg(p, 0, .9) * .12).toFixed(4)}) translate(${(-$v.mx * 14 * nm).toFixed(1)}px,${(-$v.my * 9 * nm).toFixed(1)}px)`;
    burnDraw(p);
    // clay globe rises with the offices
    const gr = eo(seg(p, .13, .24)), gx = 1 - seg(p, .44, .52);
    const gw = $('#globeWrap'); op(gw, seg(p, .12, .14) * (1 - seg(p, .5, .53)));
    gw.style.transform = MOB() ? `translate(-50%,${lerp(100, 30, gr) + (1 - gx) * 60}%)` : `translate(${lerp(-20, -30, gr).toFixed(2)}%,${(lerp(100, 34, gr) + (1 - gx) * 60).toFixed(2)}%)`;
    GLOBE.vis = seg(p, .11, .54) > 0 && seg(p, .11, .54) < 1;
    const jn = $('#join'), jo = bell(p, .19, .24, .44, .5); op(jn, jo); jn.style.transform = `translateY(${((1 - jo) * 30).toFixed(0)}px)`;
    // concave wall of numbers
    const cy = $('#cyl'), co = bell(p, .5, .54, .86, .9); op(cy, co);
    const rot = lerp(-74, 74, ease(seg(p, .5, .88)));
    $('#cylIn').style.transform = `translateZ(${MOB() ? 700 : 1020}px) rotateX(${(-$v.my * 4).toFixed(2)}deg) rotateY(${(rot + $v.mx * 6).toFixed(2)}deg)`;
    let act = -1;
    $$('#cylIn .cy').forEach((c, i) => {
      const ang = -(i - (NUMS.length - 1) / 2) * 30 + rot, a = clamp(1 - Math.abs(ang) / 26);
      if (a > .5) act = i;
      const roll = seg(p, .52 + i * .06, .6 + i * .06);
      if (c._r !== Math.round(roll * 40)) {
        c._r = Math.round(roll * 40);
        const v = Math.round(NUMS[i][0] * eo(roll)), ds = String(v).padStart(String(NUMS[i][0]).length, '0');
        $$('b>span', c).forEach((sp, k) => { sp.style.transform = `translateY(${-(+ds[k]) * 1}em)`; });
      }
      c.style.opacity = (.35 + a * .65).toFixed(3);
    });
    const nn = $('#numNote'); op(nn, co * (act >= 0 ? 1 : 0)); if (act >= 0 && nn._a !== act + lang) { nn._a = act + lang; nn.textContent = tr(NUM_NOTE[act]); }
    // iris opens on the casebook painting
    const ir = $('#numIris'), io = seg(p, .89, .995);
    op(ir, io > 0 ? 1 : 0); ir.style.clipPath = `circle(${(eo(io) * 80).toFixed(2)}% at 50% 50%)`;
    ir.style.transform = `scale(${(1.25 - eo(io) * .25).toFixed(4)})`;
  },
  casebook(p) {
    const cm = seg(p, 0, .1); $('#cbPic').style.transform = `scale(${(1 + seg(p, 0, .7) * .06).toFixed(4)}) translate(${(-$v.mx * 10 * cm).toFixed(1)}px,${(-$v.my * 6 * cm).toFixed(1)}px)`;
    $$('#cbCards .cbc').forEach(c => {
      const t = ease(seg(p, .04 + c._d, .62 + c._d));
      c.style.opacity = t > 0 ? 1 - seg(t, .9, 1) : 0;
      c.style.transform = `translate(${(c._vx * t).toFixed(2)}vw,${(c._vy * t).toFixed(2)}vh) rotate(${(c._r * t).toFixed(1)}deg) scale(${(1 + t * .35).toFixed(3)})`;
    });
    const w = $('#cbWord'), wo = bell(p, .18, .24, .48, .55); op(w, wo); w.style.filter = `blur(${((1 - wo) * 16).toFixed(1)}px)`;
    const l = $('#cbLine'), lo = bell(p, .24, .28, .48, .55); op(l, lo); l.style.transform = `translate(-50%,${((1 - lo) * 24).toFixed(0)}px)`;
    const r = ease(seg(p, .6, .98)); document.body.classList.toggle('mute', r > .35); $('#rip').style.transform = `translateY(${((1 - r) * 112).toFixed(2)}%)`;
  },
  kick(p) { kickDraw(p); },
  wall(p) { WALL.scrollY = p * 3.2; WALL.intro = ease(seg(p, 0, .2)); },
  clients(p) {
    SEQ.lap.load(); if (p > .3) SEQ.box.load();
    const f = $('#frameIn'), w = $('#clWorld');
    const o = ease(seg(p, 0, .1)), ins = lerp(30, 0, o), insx = lerp(34, 0, o);
    f.style.clipPath = `inset(${ins}% ${insx}% ${ins}% ${insx}%)`;
    $('#alex').style.transform = `scale(${(1.25 - o * .23 + seg(p, .1, .16) * .02).toFixed(4)}) translate(${(-$v.mx * 10).toFixed(1)}px,${(-$v.my * 8).toFixed(1)}px)`;
    op($('#museum2'), bell(p, .08, .1, .15, .17));
    const fa = seg(p, .16, .18), fb = seg(p, .66, .685);
    op($('#lapSeq'), fa * (1 - fb)); op(f, 1 - seg(p, .18, .2));
    SEQ.lap.set(seg(p, .17, .42));
    const wo = bell(p, .43, .47, .63, .66); op(w, wo);
    if (wo > .3 && !w._c) { w._c = 1; $$('[data-cnt]', w).forEach(b => tween(b, b.dataset.cnt)); $('[data-split]', w)?.classList.add('in'); }
    op($('#boxSeq'), fb); SEQ.box.set(seg(p, .685, .97));
    op($('#museum3'), seg(p, .93, .97));
  },
  passport(p) {
    const hz = ease(seg(p, 0, .12));
    const hl0 = $('#hall'), back = seg(p, .1, .15);
    hl0.style.transform = `scale(${(1 + hz * 1.3).toFixed(4)})`;
    hl0.classList.toggle('back', back > .5); op(hl0, 1 - back * .62);
    const hw = $('#hallWord'), wo = bell(p, .015, .045, .085, .11); op(hw, wo); hw.style.filter = `blur(${((1 - wo) * 16).toFixed(1)}px)`;
    const hl = $('#hallLine'), lo = bell(p, .035, .06, .085, .11); op(hl, lo); hl.style.transform = `translate(-50%,${((1 - lo) * 24).toFixed(0)}px)`;
    op($('#ppCopy'), bell(p, .13, .16, .97, .995));
    const pps = $$('#ppShelf .pp'), n = pps.length, span = .84 / n, t0 = .15;
    let stamps = 0, cur = 0;
    pps.forEach((pp, k) => {
      const q = seg(p, t0 + k * span - span * .18, t0 + (k + 1) * span), inn = ease(seg(q, 0, .17)), open = ease(seg(q, .16, .34)), out = ease(seg(q, .85, 1));
      if (q > 0 && q < 1) cur = k;
      const vis = q > 0 && q < 1 ? 1 : 0;
      pp.style.opacity = vis;
      if (!vis) { pp.style.visibility = 'hidden'; $$('.stmp', pp).forEach(s => { if (q >= 1) stamps++; s.classList.toggle('on', q >= 1); }); return; }
      pp.style.visibility = 'visible';
      const x = (1 - inn) * 60 - out * 90, y = (1 - inn) * 30 + out * -10, ry = (1 - inn) * -40 + out * 30;
      pp.style.transform = `translate(calc(-50% + ${(x + open * 12).toFixed(2)}vw),calc(-50% + ${y.toFixed(2)}vh)) rotateX(${(8 * (1 - open) + $v.my * -5).toFixed(2)}deg) rotateY(${(ry + $v.mx * 7).toFixed(2)}deg) rotateZ(${((1 - inn) * 12 - out * 14).toFixed(2)}deg)`;
      $('.pp-cov', pp).style.transform = `rotateY(${(-open * 178).toFixed(1)}deg)`;
      const right = $$('.pp-pg .stmp', pp), left = $$('.pgl-in .stmp', pp);
      right.forEach((s, j) => { const on = q > .36 + j * .022; s.classList.toggle('on', on); if (on) stamps++; });
      left.forEach((s, j) => { const on = q > .36 + (right.length + j) * .022; s.classList.toggle('on', on); if (on) stamps++; });
    });
    $('#psN').textContent = pad(stamps, 3);
    $$('#ppDots li').forEach((d, i) => d.classList.toggle('on', i === cur));
  },
  tools(p) {
    setTotem(Math.min(6, Math.floor(p * 7)));
    $('#totMedia').style.transform = `translate(${(-$v.mx * 22).toFixed(1)}px,${(-$v.my * 14).toFixed(1)}px) scale(1.02)`;
    $('#totTitle').style.transform = `translate(${($v.mx * 14).toFixed(1)}px,calc(-55% + ${($v.my * 10).toFixed(1)}px))`;
  },
  nrip(p) {
    const r = ease(seg(p, .05, .72));
    $('#nrPaper').style.width = `${(r * 100).toFixed(2)}vw`;
    $('.nr-h').style.transform = `translate(-50%,-50%) scale(${(1.15 - r * .15).toFixed(3)})`;
    $$('.nr-stk').forEach((s, i) => { s.style.translate = `${((i === 0 ? -1 : 1) * r * 40 + $v.mx * (i + 1) * 10).toFixed(1)}vw ${(r * (i === 2 ? 30 : -30)).toFixed(1)}vh`; s.style.rotate = `${((i - 1) * r * 30).toFixed(1)}deg`; });
  },
  formats(p) {
    const m = seg(p, .02, .46) * 2, k = Math.min(1, Math.floor(m)), u = ease(clamp(m - k)), A = SH[k], B = SH[k + 1];
    const pts = A.map((a, j) => [lerp(a[0], B[j][0], u), lerp(a[1], B[j][1], u)]);
    const sh = $('#shape');
    sh.style.clipPath = `polygon(${pts.map(q => `${q[0].toFixed(2)}% ${q[1].toFixed(2)}%`).join(',')})`;
    const kk = u > .5 ? k + 1 : k; setFmt(kk); sh.dataset.k = kk;
    // shapes inside the shape: four echoes spin inward
    const ech = $$('#shapeTxt .ech');
    ech.forEach((pl, e) => { const sc = .82 - e * .17, rt = (p * 900 + e * 40) * (e % 2 ? -1 : 1) * Math.PI / 180, ca = Math.cos(rt), sa = Math.sin(rt); pl.setAttribute('points', pts.map(q => { const x = (q[0] - 50) * sc, y = (q[1] - 50) * sc; return `${(50 + x * ca - y * sa).toFixed(2)},${(50 + x * sa + y * ca).toFixed(2)}`; }).join(' ')); });
    $('#stp')?.parentElement && $('#shapeTxt textPath')?.setAttribute('startOffset', `${(-(p * 1400) % 100).toFixed(1)}%`);
    const out = seg(p, .47, .53), tf = 1 - seg(p, .45, .48);
    $('#shapeIn').style.opacity = tf; $('#shapeTxt').style.opacity = tf;
    sh.style.opacity = 1 - seg(p, .56, .58);
    sh.style.transform = `translate(-50%,-50%) rotate(${(Math.sin(u * Math.PI) * 10).toFixed(2)}deg) scale(${(1 + ease(out) * 9).toFixed(3)})`;
    $$('#fmtCards .fc').forEach((c, i) => {
      const ph = p * 6 + i * 1.6, vis = bell(p, .02 + i * .02, .06 + i * .02, .44, .5);
      c.style.opacity = vis;
      c.style.transform = `translate(${(Math.sin(ph) * 30 + $v.mx * (i + 1) * 8).toFixed(1)}px,${(Math.cos(ph * .8) * 24 + (1 - vis) * 80).toFixed(1)}px) rotate(calc(var(--r) + ${(Math.sin(ph) * 4).toFixed(2)}deg))`;
    });
    const roll = $('#fmtRoll div'), rs = $$('#fmtRoll span'), half = rs.length / 2, lh = rs[0]?.offsetHeight || 30, rp = p * 30, ri = Math.floor(rp) % half;
    $('#fmtRoll').style.opacity = 1 - seg(p, .44, .5);
    if (roll) { roll.style.transform = `translateY(${(-(rp % half) * lh).toFixed(1)}px)`; rs.forEach((s, j) => s.classList.toggle('on', j % half === ri)); }
    // the dive: rings open one inside the other
    const q = seg(p, .5, .6), por = $('#portal'); por.style.opacity = 1 - seg(p, .585, .62);
    $$('#portal i').forEach((r, i) => { const s = Math.max(0, q - i * .14) * 70; r.style.transform = `scale(${s.toFixed(2)})`; });
    const d = $('#dial'), di = seg(p, .575, .635);
    d.style.opacity = di; d.style.transform = `translate(-50%,${(62 + (1 - di) * 20).toFixed(1)}%)`;
    const sp = seg(p, .64, .99), n = D.symptoms.length, si = Math.min(n - 1, Math.floor(sp * n));
    $('#dialSvg').style.transform = `rotate(${(-sp * (n - 1) / n * 360).toFixed(2)}deg)`;
    const sy = $('#sym'); sy.style.opacity = di; sy.style.transform = `translate(-50%,calc(-50% + ${((1 - di) * 40).toFixed(0)}px))`;
    setSym(si);
  },
  os(p) {
    const W = innerWidth, H = vh, R = [.157, .469, .132, .2005];
    op($('#osWord'), bell(p, .02, .05, .1, .13)); $('#osWord').style.filter = `blur(${((1 - bell(p, .02, .05, .1, .13)) * 16).toFixed(1)}px)`;
    const ol = $('#osLine'), lo = bell(p, .04, .07, .1, .13); op(ol, lo); ol.style.transform = `translate(-50%,${((1 - lo) * 24).toFixed(0)}px)`;
    const z = ease(seg(p, .13, .36)), c = coverRect(PA);
    const RW = R[2] * c.w, RH = R[3] * c.h, k = Math.max(W / RW, H / RH);
    const tgt = {x: W / 2 - k * RW / 2, y: H / 2 - k * RH / 2, w: k * RW};
    const zx = zoomXf(PA, R, tgt, z), pic = $('#osPic');
    pic.style.transformOrigin = zx.o; pic.style.transform = zx.t;
    op(pic, 1 - seg(p, .36, .39));
    // the desktop lives on the painted screen, then becomes the screen
    const s = zx.s, X = zx.fx + (zx.X - zx.fx) * s, Y = zx.fy + (zx.Y - zx.fy) * s, w = RW * s, h = RH * s;
    const dz = ease(seg(p, .3, .37)), dk = $('#desk');
    let dx = lerp(X, 0, dz), dy = lerp(Y, 0, dz), sx = lerp(w / W, 1, dz), sy = lerp(h / H, 1, dz);
    // exit: the desktop shrinks into the pink computer
    const e = ease(seg(p, .8, .95)), mac = $('#mac'), mw = mac.offsetWidth || W * .56, mh = mw * 1194 / 1600, M = [.338, .142, .348, .352];
    const m = lerp(W / (M[2] * mw), 1, e), fly = ease(seg(p, .95, 1));
    if (e > 0) {
      const scrW = M[2] * mw * m, scrH = M[3] * mh * m, cx = W / 2 + (M[0] + M[2] / 2 - .5) * mw * m, cyy = H / 2 + (M[1] + M[3] / 2 - .5) * mh * m - fly * H * 1.2;
      dx = cx - scrW / 2; dy = cyy - scrH / 2; sx = scrW / W; sy = scrH / H;
    }
    dk.style.transformOrigin = '0 0';
    dk.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(${sx.toFixed(5)},${sy.toFixed(5)})`;
    op(dk, seg(p, .14, .18) * (1 - seg(p, .875, .91)));
    $('#macEyes').style.opacity = seg(p, .86, .9);
    dk.classList.toggle('live', p > .37 && p < .8); document.body.classList.toggle('os-live', p > .34 && p < .82); dk.style.borderRadius = e > 0 ? `${(e * 60).toFixed(0)}px` : '';
    dk.style.filter = p < .37 ? `saturate(${(.6 + dz * .4).toFixed(2)}) contrast(${(1.1 - dz * .1).toFixed(2)})` : '';
    op(mac, seg(p, .8, .81));
    mac.style.transform = `translate(-50%,calc(-50% - ${(fly * 120).toFixed(1)}vh)) scale(${m.toFixed(4)}) rotate(${(fly * -14).toFixed(2)}deg)`;
    if (p > .37 && p < .8 && !dk._auto) { dk._auto = 1; ['cases', 'chat', 'readme'].forEach((a, i) => setTimeout(() => openApp(a, 1), i * 260)); }
  },
  ushaOpen(p) {
    $('#uoPic').style.transform = `scale(${(1.02 + seg(p, 0, 1) * .14).toFixed(4)}) translate(${(-$v.mx * 10).toFixed(1)}px,${(-$v.my * 6).toFixed(1)}px)`;
    const w = $('#uoWord'), wo = bell(p, .1, .18, .55, .65); op(w, wo); w.style.filter = `blur(${((1 - wo) * 16).toFixed(1)}px)`;
    const l = $('#uoLine'), lo = bell(p, .16, .22, .55, .65); op(l, lo); l.style.transform = `translate(-50%,${((1 - lo) * 24).toFixed(0)}px)`;
    op($('#uoPic'), seg(p, .02, .12) * (1 - seg(p, .78, .97))); $('#uoDark').style.opacity = 1 - seg(p, .08, .16);
  }
};
const NUM_NOTE = [L2('Since 2016 · Moscow, then the world', 'С 2016 · Москва, затем весь мир'), L2('Seven offices · three continents', 'Семь офисов · три континента'), L2('Strategy · brands · campaigns · production', 'Стратегия · бренды · кампании · продакшн'), L2('From car chemicals and cheese to heavy equipment', 'От автохимии и сыра до спецтехники'), L2("$1 of advertising → $200 of sales · one client's record", '$1 рекламы → $200 продаж · рекорд клиента')];

/* ================= burn act card (Monolith) ================= */
const BURN = {N: null, w: 192, h: 108, card: null, key: ''};
function burnInit() {
  const {w, h} = BURN, g = 12, gw = Math.ceil(w / g) + 2, gh = Math.ceil(h / g) + 2;
  let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  const oct = [1, 2, 4].map(f => { const a = []; for (let i = 0; i < gw * f * gh * f; i++) a.push(rnd()); return {f, a, gw: gw * f}; });
  const N = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let v = 0, amp = .55, tot = 0;
    oct.forEach(o => { const fx = x / g * o.f, fy = y / g * o.f, ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy, sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty), A = o.a, G = o.gw;
      const a = A[iy * G + ix], b = A[iy * G + ix + 1], c = A[(iy + 1) * G + ix], d = A[(iy + 1) * G + ix + 1];
      v += amp * lerp(lerp(a, b, sx), lerp(c, d, sx), sy); tot += amp; amp *= .5; });
    const dx = x / w - .5, dy = y / h - .5; N[y * w + x] = v / tot * .75 + Math.sqrt(dx * dx + dy * dy) * .5;
  }
  BURN.N = N; BURN.m = document.createElement('canvas'); BURN.m.width = w; BURN.m.height = h; BURN.e = document.createElement('canvas'); BURN.e.width = w; BURN.e.height = h;
}
function burnCard(W, H) {
  const c = document.createElement('canvas'), d = Math.min(devicePixelRatio || 1, 1.5); c.width = W * d; c.height = H * d;
  const x = c.getContext('2d'); x.scale(d, d);
  x.fillStyle = '#0d0b0c'; x.fillRect(0, 0, W, H);
  x.fillStyle = 'rgba(255,255,255,.04)'; for (let i = 0; i < 900; i++) x.fillRect((i * 97.3) % W, (i * 57.1) % H, 1, 1);
  x.textAlign = 'center'; x.fillStyle = '#f4efec';
  x.font = '500 12px "JetBrains Mono",monospace'; x.fillText(lang === 'ru' ? 'АКТ I' : 'ACT I', W / 2, H / 2 - Math.min(W * .08, 120));
  const fs = Math.min(W * .14, 190); x.font = `400 ${fs}px "Instrument Serif",serif`; x.fillText(lang === 'ru' ? 'Цифры' : 'The Numbers', W / 2, H / 2 + fs * .28);
  x.font = '500 13px Manrope,sans-serif'; x.fillStyle = 'rgba(244,239,236,.6)';
  x.fillText(lang === 'ru' ? 'Десять лет. Двадцать две страны. Семьсот проектов.' : 'Ten years. Twenty-two countries. Seven hundred projects.', W / 2, H / 2 + fs * .28 + 46);
  x.strokeStyle = '#ef3067'; x.lineWidth = 1; x.beginPath(); x.moveTo(W / 2 - 30, H / 2 - Math.min(W * .08, 120) + 16); x.lineTo(W / 2 + 30, H / 2 - Math.min(W * .08, 120) + 16); x.stroke();
  return c;
}
function burnDraw(p) {
  const cv = $('#burn'), vis = ease(seg(p, 0, .035)), thr = ease(seg(p, .07, .135)) * 1.15 - .08;
  if (vis <= 0 || thr >= 1.05) { if (cv._on) { cv.getContext('2d').clearRect(0, 0, cv.width, cv.height); cv._on = 0; } cv.style.opacity = 0; return; }
  if (!BURN.N) burnInit();
  const W = innerWidth, H = vh, d = Math.min(devicePixelRatio || 1, 1.5), key = W + 'x' + H + lang;
  if (BURN.key !== key) { BURN.key = key; BURN.card = burnCard(W, H); cv.width = W * d; cv.height = H * d; }
  cv._on = 1; cv.style.opacity = vis;
  const {w, h, N} = BURN, mx = BURN.m.getContext('2d'), ex = BURN.e.getContext('2d'), mi = mx.createImageData(w, h), ei = ex.createImageData(w, h);
  for (let i = 0; i < w * h; i++) {
    const v = N[i] - thr, a = clamp(v / .03), j = i * 4;
    mi.data[j + 3] = a * 255;
    const b = clamp(1 - Math.abs(v - .012) / .03);
    ei.data[j] = 255; ei.data[j + 1] = 120 + b * 110; ei.data[j + 2] = 40 + b * 60; ei.data[j + 3] = b * 255 * (thr > -.05 ? 1 : 0);
  }
  mx.putImageData(mi, 0, 0); ex.putImageData(ei, 0, 0);
  const c = cv.getContext('2d'); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, cv.width, cv.height);
  c.drawImage(BURN.card, 0, 0, cv.width, cv.height);
  c.globalCompositeOperation = 'destination-in'; c.imageSmoothingEnabled = true; c.drawImage(BURN.m, 0, 0, cv.width, cv.height);
  c.globalCompositeOperation = 'lighter'; c.filter = 'blur(2px)'; c.drawImage(BURN.e, 0, 0, cv.width, cv.height); c.filter = 'none';
  c.globalCompositeOperation = 'source-over';
}

/* ================= clay globe (Neue) ================= */
const GLOBE = {lam: -40, phi: -22, vl: .06, drag: false, land: null, vis: false};
function globeTags() { $('#gtags').innerHTML = D.offices.map(o => `<span class="gtag">${esc(tr(o.city))}</span>`).join(''); }
function drawGlobe() {
  const cv = $('#globe'), wr = $('#globeWrap'); if (!window.d3 || !GLOBE.land) return;
  const S = wr.clientWidth, d = Math.min(devicePixelRatio || 1, 1.5);
  if (cv.width !== Math.round(S * d)) { cv.width = cv.height = Math.round(S * d); }
  const c = cv.getContext('2d'), r = S * .48;
  c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, S, S);
  const pr = d3.geoOrthographic().scale(r).translate([S / 2, S / 2]).rotate([GLOBE.lam, GLOBE.phi]).clipAngle(90), path = d3.geoPath(pr, c);
  let g = c.createRadialGradient(S * .38, S * .32, r * .1, S / 2, S / 2, r);
  g.addColorStop(0, '#ffb3c6'); g.addColorStop(.6, '#f2577f'); g.addColorStop(1, '#a5163f');
  c.beginPath(); path({type: 'Sphere'}); c.fillStyle = g; c.fill();
  c.beginPath(); path(d3.geoGraticule10()); c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 1; c.stroke();
  c.save(); c.shadowColor = 'rgba(90,10,35,.55)'; c.shadowBlur = 14; c.shadowOffsetY = 6;
  c.beginPath(); path(GLOBE.land); c.fillStyle = '#fbf3ea'; c.fill(); c.restore();
  c.beginPath(); path(GLOBE.land); c.strokeStyle = 'rgba(122,16,50,.25)'; c.lineWidth = 1; c.stroke();
  g = c.createRadialGradient(S * .35, S * .28, r * .05, S / 2, S / 2, r * 1.02);
  g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(.45, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(40,0,15,.45)');
  c.beginPath(); path({type: 'Sphere'}); c.fillStyle = g; c.fill();
  const tags = $$('#gtags .gtag'), center = [-GLOBE.lam, -GLOBE.phi], L = [];
  D.offices.forEach((o, i) => { const ll = [o.lon, o.lat], vis = d3.geoDistance(ll, center) < 1.4, xy = pr(ll); if (tags[i]) L.push({i, vis: vis && xy, x: xy ? xy[0] : 0, y: xy ? xy[1] : 0, lx: xy ? xy[0] : 0, ly: xy ? xy[1] - 46 : 0, w: tags[i].offsetWidth || 70}); });
  const V = L.filter(l => l.vis);
  for (let it = 0; it < 24; it++) for (let a = 0; a < V.length; a++) for (let b = a + 1; b < V.length; b++) {
    const A = V[a], B = V[b], dx = B.lx - A.lx, dy = B.ly - A.ly, ox = (A.w + B.w) / 2 + 8 - Math.abs(dx), oy = 34 - Math.abs(dy);
    if (ox > 0 && oy > 0) { if (oy < ox) { const s = (dy >= 0 ? 1 : -1) * oy / 2; A.ly -= s; B.ly += s; } else { const s = (dx >= 0 ? 1 : -1) * ox / 2; A.lx -= s; B.lx += s; } }
  }
  L.forEach(l => {
    const t = tags[l.i]; t.style.opacity = l.vis ? 1 : 0; if (!l.vis) return;
    t.style.transform = `translate(${l.lx.toFixed(1)}px,${l.ly.toFixed(1)}px) translate(-50%,-50%)`;
    c.beginPath(); c.moveTo(l.x, l.y); c.lineTo(l.lx, l.ly + 12); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.2; c.stroke();
    c.beginPath(); c.arc(l.x, l.y, 5, 0, 7); c.fillStyle = '#1c1719'; c.fill();
    c.beginPath(); c.arc(l.x, l.y, 9 + 3 * Math.sin(performance.now() / 300 + l.i), 0, 7); c.strokeStyle = 'rgba(28,23,25,.5)'; c.stroke();
  });
}
{
  const gw = $('#globeWrap'); let lx = 0, ly = 0;
  gw.addEventListener('pointerdown', e => { GLOBE.drag = true; lx = e.clientX; ly = e.clientY; gw.setPointerCapture?.(e.pointerId); gw.style.cursor = 'grabbing'; });
  gw.addEventListener('pointermove', e => { if (!GLOBE.drag) return; const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; GLOBE.lam += dx * .35; GLOBE.vl = dx * .35; GLOBE.phi = clamp(GLOBE.phi - dy * .3, -60, 60); });
  const up = () => { GLOBE.drag = false; gw.style.cursor = ''; }; gw.addEventListener('pointerup', up); gw.addEventListener('pointercancel', up);
}

/* ================= Grids letter kick ================= */
const KICK = {w1: [], w2: [], key: ''};
function buildKick() {
  const k = $('#kick'), w1 = lang === 'ru' ? 'КЕЙСЫ' : 'CASES', w2 = lang === 'ru' ? 'С ЧЕКАМИ' : 'RECEIPTS';
  k.innerHTML = [...w1].map(ch => `<span class="kl a">${ch}</span>`).join('') + [...w2].map(ch => `<span class="kl b">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
  const W = innerWidth, place = (els, fs) => { els.forEach(e => e.style.fontSize = fs + 'px'); const ws = els.map(e => e.offsetWidth), tot = ws.reduce((a, b) => a + b, 0); let x = (W - tot) / 2; return els.map((e, i) => { const o = {e, x, w: ws[i], h: e.offsetHeight}; x += ws[i]; return o; }); };
  const A = $$('.kl.a', k), B = $$('.kl.b', k);
  let fa = Math.min(W * .19, 330); A.forEach(e => e.style.fontSize = fa + 'px'); let tw = A.reduce((s, e) => s + e.offsetWidth, 0); if (tw > W * .9) fa *= W * .9 / tw;
  let fb = Math.min(W * .17, 300); B.forEach(e => e.style.fontSize = fb + 'px'); tw = B.reduce((s, e) => s + e.offsetWidth, 0); if (tw > W * .92) fb *= W * .92 / tw;
  KICK.w1 = place(A, fa); KICK.w2 = place(B, fb);
  let s = 11; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  KICK.w1.forEach((o, i) => { o.vx = 6 + rnd() * 10; o.vy = 30 + rnd() * 26; o.w0 = (rnd() - .3) * 260; o.e.style.left = o.x + 'px'; });
  KICK.w2.forEach((o, i) => { o.e.style.left = o.x + 'px'; o.d = i * .018; });
  lastY = -1;
}
function kickDraw(p) {
  const W = innerWidth, H = vh, sq = $('#kickSq'), s = sq.offsetWidth || 100, k = $('#kick'), kr = k.getBoundingClientRect(), ground = kr.bottom, w1 = KICK.w1;
  if (!w1.length) return;
  const w2 = KICK.w2, x0 = w1[0].x, xe = Math.max(w1[w1.length - 1].x + w1[w1.length - 1].w, w2.length ? w2[w2.length - 1].x + w2[w2.length - 1].w : 0);
  const fall = seg(p, 0, .12), roll = seg(p, .12, .44);
  let x, y, rot = 0, sx = 1, sy = 1;
  if (p < .12) { x = x0 - s - 8; y = lerp(-s * 1.5, ground - s, fall * fall); }
  else if (p < .62) { const d = (xe + 30 - (x0 - s - 8)) * roll; x = x0 - s - 8 + d; y = ground - s - Math.abs(Math.sin(d / s * Math.PI / 2)) * s * .21; rot = d / s * 90; }
  else { x = xe + 30; y = ground - s; }
  // the square grows into the bar of the index
  const g = ease(seg(p, .72, .98)), gd = ease(seg(p, .63, .72)), yb = Math.max(ground + 24, H - 58);
  if (gd > 0) { y = lerp(ground - s, yb - s, gd); rot = gd * 90; }
  if (g > 0) { const gl = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--g')) || 24; const gh = ease(seg(p, .72, .78)), gw = ease(seg(p, .76, .98)); x = lerp(xe + 30, gl, gw); sx = lerp(1, (W - 2 * gl) / s, gw); sy = lerp(1, 10 / s, gh); y = lerp(yb - s, yb - 10, gh); rot = 0; }
  sq.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(rot % 360).toFixed(1)}deg) scale(${sx.toFixed(4)},${sy.toFixed(4)})`;
  sq.style.transformOrigin = g > 0 ? '0 0' : '50% 50%';
  const sqR = p < .12 ? -1e9 : x + s;
  w1.forEach(o => {
    const hitP = .12 + clamp((o.x - (x0 - 8)) / (xe + 30 - (x0 - s - 8))) * .32, t = Math.max(0, p - hitP) * 30;
    if (p <= hitP) { o.e.style.transform = ''; o.e.style.opacity = 1; return; }
    o.e.style.transform = `translate(${(o.vx * t * 6).toFixed(1)}px,${(-o.vy * t * 6 + 60 * t * t * 6).toFixed(1)}px) rotate(${(o.w0 * t).toFixed(1)}deg)`;
    o.e.style.opacity = 1 - seg(t, 1.6, 2.4);
  });
  KICK.w2.forEach(o => {
    const q = seg(p, .44 + o.d, .6 + o.d), b = q < 1 ? 1 - bounceOut(q) : 0;
    o.e.style.transform = `translateY(${(-b * H * 1.1).toFixed(1)}px) rotate(${(b * (o.d * 300 - 20)).toFixed(1)}deg)`;
    o.e.style.opacity = q > 0 ? 1 : 0;
  });
}
function bounceOut(t) { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375; }

/* ================= Garcy wall (WebGL barrel) ================= */
const WALL = {ox: .4, oy: .5, vx: 0, vy: .0, scrollY: 0, drag: false, gl: null, ok: false, hover: [-99, -99], meta: WALL_META, speed: 0, vis: false};
function wallInit() {
  const cv = $('#gw'), gl = cv.getContext('webgl', {antialias: false, alpha: false}) || null;
  if (!gl) return;
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision mediump float;uniform sampler2D T;uniform vec2 R,O,H,M;uniform float K,Z,tm;
  vec2 wp(vec2 fc){vec2 q=(fc/R*2.-1.)*vec2(R.x/R.y,-1.);float r2=dot(q,q);return q*(1.+K*r2)/Z+O;}
  void main(){vec2 fc=gl_FragCoord.xy;vec2 q=(fc/R*2.-1.)*vec2(R.x/R.y,-1.);float r2=dot(q,q);
  vec2 w=wp(fc);vec2 g=w/vec2(.8,1.);vec2 t=floor(g);vec2 f=fract(g);float gap=.035;
  vec3 bg=vec3(.043,.043,.047);
  if(f.x<gap||f.x>1.-gap||f.y<gap*.8||f.y>1.-gap*.8){gl_FragColor=vec4(bg*(1.-r2*.25),1.);return;}
  vec2 ff=(f-vec2(gap,gap*.8))/vec2(1.-2.*gap,1.-1.6*gap);
  vec2 cell=mod(t,6.);vec2 uv=(cell+ff)/6.;vec3 c=texture2D(T,uv).rgb;
  float hov=1.-step(.5,length(t-H));
  float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l)*vec3(1.,.97,.95),c,.35+hov*.65);
  vec2 m=(M/R*2.-1.)*vec2(R.x/R.y,-1.);float sp=exp(-dot(q-m,q-m)*2.2);
  c*=.42+.38*sp+hov*.45;c*=1.-r2*.32;
  float n=fract(sin(dot(fc+tm,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.05;
  gl_FragColor=vec4(c,1.);}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
  try {
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ['T', 'R', 'O', 'H', 'M', 'K', 'Z', 'tm'].forEach(n => U[n] = gl.getUniformLocation(pr, n));
    const tex = gl.createTexture(), im = new Image();
    im.onload = () => { gl.bindTexture(gl.TEXTURE_2D, tex); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); WALL.ok = true; };
    im.src = 'a/v4/wall_atlas.jpg';
    Object.assign(WALL, {gl, U});
  } catch (e) { console.warn('wall', e); WALL.gl = null; }
}
const wallZ = () => lerp(2.6, MOB() ? .78 : .52, WALL.intro ?? 1), wallK = () => (.22 + Math.min(.35, WALL.speed * 6)) * (WALL.intro ?? 1);
function wallPick(cx, cy) {
  const cv = $('#gw'), r = cv.getBoundingClientRect(), W = r.width, H = r.height, qx = ((cx - r.left) / W * 2 - 1) * W / H, qy = (cy - r.top) / H * 2 - 1, r2 = qx * qx + qy * qy, k = 1 + wallK() * r2;
  const wx = qx * k / wallZ() + WALL.ox, wy = qy * k / wallZ() + WALL.oy + WALL.scrollY;
  const tx = Math.floor(wx / .8), ty = Math.floor(wy), idx = ((ty % 6) + 6) % 6 * 6 + ((tx % 6) + 6) % 6;
  return {tx, ty, idx};
}
function wallDraw(t) {
  if (!WALL.vis) return;
  if (!WALL.drag) { WALL.ox += WALL.vx; WALL.oy += WALL.vy; WALL.vx *= .94; WALL.vy *= .94; WALL.ox += .0006; }
  WALL.speed = lerp(WALL.speed, Math.hypot(WALL.vx, WALL.vy), .1);
  const cv = $('#gw'), d = Math.min(devicePixelRatio || 1, MOB() ? 1.25 : 1.5), W = Math.round(cv.clientWidth * d), H = Math.round(cv.clientHeight * d);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const pk = wallPick($v.px, $v.py);
  if (pk.idx !== WALL._i) { WALL._i = pk.idx; const m = WALL.meta[pk.idx]; if (m) { $('#gwNow').innerHTML = `${esc(m[0])}<br><span style="opacity:.6">${esc(m[1])} · ${pad(pk.idx + 1)}/36</span>`; $('#gwStage').dataset.cursor = m[0]; } }
  const gl = WALL.gl;
  if (gl && WALL.ok) {
    const U = WALL.U; gl.viewport(0, 0, W, H);
    gl.uniform1i(U.T, 0); gl.uniform2f(U.R, W, H); gl.uniform2f(U.O, WALL.ox, WALL.oy + WALL.scrollY); gl.uniform2f(U.H, pk.tx, pk.ty);
    const r = cv.getBoundingClientRect(); gl.uniform2f(U.M, ($v.px - r.left) * d, ($v.py - r.top) * d);
    gl.uniform1f(U.K, wallK()); gl.uniform1f(U.Z, wallZ()); gl.uniform1f(U.tm, t % 1000);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  } else if (!gl) {
    const c = cv.getContext('2d'); if (!WALL.img) { WALL.img = new Image(); WALL.img.src = 'a/v4/wall_atlas.jpg'; }
    c.fillStyle = '#0b0b0c'; c.fillRect(0, 0, W, H); if (!WALL.img.complete) return;
    const th = H / 2 * wallZ(), tw = th * .8, ox = WALL.ox / .8, oy = WALL.oy + WALL.scrollY;
    for (let j = -3; j < 4; j++) for (let i = -6; i < 7; i++) { const tx = Math.floor(ox) + i, ty = Math.floor(oy) + j, idx = ((ty % 6) + 6) % 6 * 6 + ((tx % 6) + 6) % 6; c.drawImage(WALL.img, (idx % 6) * 400, Math.floor(idx / 6) * 500, 400, 500, W / 2 + (tx - ox) * tw + 4, H / 2 + (ty - oy) * th + 4, tw - 8, th - 8); }
  }
}
{
  const st = $('#gwStage'); let lx = 0, ly = 0, moved = 0;
  st.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; WALL.drag = true; moved = 0; lx = e.clientX; ly = e.clientY; st.classList.add('drag'); st.setPointerCapture?.(e.pointerId); });
  st.addEventListener('pointermove', e => { if (!WALL.drag) return; const h = st.clientHeight * wallZ() / 2, dx = (e.clientX - lx) / h, dy = (e.clientY - ly) / h; moved += Math.abs(dx) + Math.abs(dy); lx = e.clientX; ly = e.clientY; WALL.ox -= dx; WALL.oy -= dy; WALL.vx = -dx; WALL.vy = -dy; });
  const up = () => { WALL.drag = false; st.classList.remove('drag'); }; st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
  $('#gwBack').addEventListener('click', () => goScene('casebook', 1)); $('#gwNext').addEventListener('click', () => goScene('clients', 0));
}
function goScene(name, end) { const s = scenes.find(x => x.name === name); if (!s) return; const y = end ? s.top + s.h - vh : s.top + 2; lenis ? lenis.scrollTo(y) : scrollTo(0, y); }

/* ================= Lama dot matrix ================= */
const DOTS = {v: null, s: null, vis: false, t: 0, blob: [0.5, 0.5]};
function dotsDraw(t) {
  if (!DOTS.vis) { DOTS.v && !DOTS.v.paused && DOTS.v.pause(); return; }
  if (!DOTS.v) { const v = document.createElement('video'); Object.assign(v, {muted: true, loop: true, playsInline: true, src: 'a/v4/dots.mp4'}); v.setAttribute('playsinline', ''); DOTS.v = v; DOTS.s = document.createElement('canvas'); }
  if (DOTS.v.paused) DOTS.v.play().catch(() => {});
  if (t - DOTS.t < 33) return; DOTS.t = t;
  const cv = $('#dots'), d = Math.min(devicePixelRatio || 1, 1.5), W = cv.clientWidth, H = cv.clientHeight;
  if (cv.width !== Math.round(W * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
  const cols = MOB() ? 46 : 84, cell = W / cols, rows = Math.ceil(H / cell), s = DOTS.s; s.width = cols; s.height = rows;
  const sx = s.getContext('2d', {willReadFrequently: true});
  sx.fillStyle = '#000'; sx.fillRect(0, 0, cols, rows);
  if (DOTS.v.readyState >= 2) { const a = 16 / 9, ch = cols / a; if (ch >= rows) sx.drawImage(DOTS.v, 0, (rows - ch) / 2, cols, ch); else { const cw = rows * a; sx.drawImage(DOTS.v, (cols - cw) / 2, 0, cw, rows); } }
  const px = sx.getImageData(0, 0, cols, rows).data, c = cv.getContext('2d');
  c.setTransform(d, 0, 0, d, 0, 0); c.fillStyle = '#151515'; c.fillRect(0, 0, W, H);
  const r = cv.getBoundingClientRect(), mx = $v.px - r.left, my = $v.py - r.top, tt = t / 4000;
  const bx = W * (.5 + .22 * Math.sin(tt * 1.3)), by = H * (.46 + .14 * Math.cos(tt)), br = Math.min(W, H) * (.42 + .05 * Math.sin(tt * 2.1));
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const i = (y * cols + x) * 4, l = (px[i] * .3 + px[i + 1] * .59 + px[i + 2] * .11) / 255, X = x * cell + cell / 2, Y = y * cell + cell / 2;
    const db = Math.hypot(X - bx, Y - by) / br, wob = Math.sin(x * .7 + tt * 9) * .06 + Math.cos(y * .9 - tt * 7) * .06, inB = clamp((1 - db + wob) * 4);
    const dm = Math.hypot(X - mx, Y - my), near = clamp(1 - dm / (cell * 9));
    const rad = cell * .46 * (inB * (.18 + l * .82) + (1 - inB) * .12);
    if (rad < .4) continue;
    c.fillStyle = near > 0 ? `rgb(${Math.round(lerp(200 * l + 40, 239, near))},${Math.round(lerp(200 * l + 40, 48, near))},${Math.round(lerp(200 * l + 40, 103, near))})` : `rgb(${Math.round(200 * l + 40)},${Math.round(200 * l + 40)},${Math.round(196 * l + 40)})`;
    c.beginPath(); c.arc(X, Y, rad * (1 + near * .5), 0, 6.283); c.fill();
  }
  const faces = [':)', ':D', ';)', ':o', '^_^'], fi = Math.floor(t / 1600) % faces.length; if ($('#laFace')._f !== fi) { $('#laFace')._f = fi; $('#laFace').textContent = faces[fi]; }
}

/* ================= NJO·OS desktop (Neutomni) ================= */
const APPS = [
  ['cases', 'folder', L2('Cases', 'Кейсы')], ['clients', 'folder', L2('Clients', 'Клиенты')], ['chat', 'chat', L2('Chat · NJO', 'Чат · NJO')],
  ['usha', 'usha', L2('USHA', 'USHA')], ['game', 'fish', L2('Catch a client', 'Поймай клиента')], ['readme', 'doc', L2('Read me.txt', 'Прочти.txt')], ['trash', 'trash', L2('Trash', 'Корзина')]
];
const DICON = {
  folder: '<svg viewBox="0 0 48 48"><path d="M5 12h14l4 4h20v24H5z"/><path d="M5 20h38" fill="none"/></svg>',
  chat: '<svg viewBox="0 0 48 48"><path d="M6 8h36v24H22l-10 8v-8H6z"/><path d="M14 18h20M14 24h12" fill="none"/></svg>',
  usha: '<svg viewBox="0 0 48 48"><path d="M24 5c11 0 18 9 18 20s-7 18-18 18S6 36 6 25 13 5 24 5z" style="fill:#f4efec"/><rect x="14" y="22" width="8" height="4" rx="2" style="fill:#ff5a1f;stroke:none"/><rect x="27" y="22" width="8" height="4" rx="2" style="fill:#ff5a1f;stroke:none"/></svg>',
  fish: '<svg viewBox="0 0 48 48"><path d="M5 24c6-10 18-12 26-4l10-6v20l-10-6c-8 8-20 6-26-4z" style="fill:#ef3067"/><circle cx="15" cy="22" r="2" style="fill:#1c1719"/></svg>',
  doc: '<svg viewBox="0 0 48 48"><path d="M10 4h20l8 8v32H10z"/><path d="M30 4v8h8M16 20h16M16 26h16M16 32h10" fill="none"/></svg>',
  trash: '<svg viewBox="0 0 48 48"><path d="M10 12h28l-3 32H13z"/><path d="M6 12h36M18 12V6h12v6M18 20v18M24 20v18M30 20v18" fill="none"/></svg>'
};
function buildDesk() {
  $('#deskIcons').innerHTML = APPS.map(([id, ic, t]) => `<div class="dico" tabindex="0" data-app="${id}">${DICON[ic]}<span>${esc(tr(t))}</span></div>`).join('');
  $('#deskWins').innerHTML = '';
}
let zTop = 10;
function openApp(id, quiet) {
  const ex = $(`#deskWins .dwin[data-app="${id}"]`); if (ex) { ex.style.zIndex = ++zTop; return; }
  const app = APPS.find(a => a[0] === id), w = document.createElement('div'), n = $('#deskWins').children.length, mobile = MOB();
  w.className = 'dwin'; w.dataset.app = id; w.style.zIndex = ++zTop;
  const POS = {cases: [.04, .06], clients: [.3, .12], chat: [.62, .1], usha: [.42, .5], game: [.06, .5], readme: [.36, .36], trash: [.68, .54]}, W = innerWidth, H = innerHeight, x = mobile ? 8 : POS[id][0] * (W - 120), y = mobile ? 40 + n * 20 : 34 + POS[id][1] * H;
  Object.assign(w.style, {left: x + 'px', top: y + 'px', width: mobile ? (W - 16) + 'px' : ({cases: 460, clients: 520, chat: 360, usha: 380, game: 444, readme: 400, trash: 300}[id] + 'px')});
  w.innerHTML = `<div class="dwin-t"><button type="button" class="dwin-x" aria-label="Close"></button><b>${esc(tr(app[2]))}</b></div><div class="dwin-b">${appBody(id)}</div>`;
  $('#deskWins').appendChild(w);
  if (id === 'chat') chatReset(w); if (id === 'game') gameStart(w); if (id === 'usha') usReset(w);
  w.animate([{transform: 'scale(.6)', opacity: 0}, {transform: 'scale(1)', opacity: 1}], {duration: 260, easing: 'cubic-bezier(.3,1.4,.5,1)'});
}
function appBody(id) {
  const ru = lang === 'ru';
  if (id === 'cases') return `<ul class="flist">${D.cases.map((c, i) => `<li data-case="${i}"><img src="a/k/${LG(c.id)}.webp" alt=""><span>${esc(NAMES[c.id])}<br><em style="color:#ef3067;font-style:normal">${esc(c.hero)}</em></span></li>`).join('')}</ul>`;
  if (id === 'clients') return `<p style="margin:0 0 10px">${ru ? `${LOGOS.length} логотипов. Каждый — рынок, куда нас впустили.` : `${LOGOS.length} logos. Each one is a market that let us in.`}</p><div class="dlogos">${LOGOS.map(L => `<i style="--m:url(a/v4/lg/${pad(L[0], 3)}.webp);--w:${Math.round(34 * L[1] / L[2])}px"></i>`).join('')}</div>`;
  if (id === 'chat') return `<div class="chat"></div><div class="chat-q"></div>`;
  if (id === 'usha') return `<div class="us-face"><i></i><i></i></div><p class="us-say"></p><div class="chat-q"><button type="button" data-us="next">${ru ? 'Ещё сигнал' : 'Another signal'}</button><button type="button" data-us="go">${ru ? 'Открыть USHA' : 'Open USHA'}</button></div>`;
  if (id === 'game') return `<div class="game"><span class="hud"></span></div><p style="margin:8px 0 0;font-size:11px">${ru ? 'Кликайте по рыбам. Золотые — это клиенты на 10 лет.' : 'Click the fish. Gold ones are ten-year clients.'}</p>`;
  if (id === 'readme') return `<pre class="readme">${esc(ru
    ? 'NJO BUSINESS SOLUTIONS — NEW JOURNEY ONWARD\n\nМеждународное агентство бизнес-решений.\nС 2016 года. 7 офисов. 22 страны. 700+ проектов.\n\nМы отвечаем за выручку, а не за охваты.\nРекорд клиента: $1 рекламы → $200 продаж.\n\nПапки слева — настоящие.\nКейсы открываются. Чат отвечает. Рыбы ловятся.\n\nЛистайте дальше, чтобы выйти из компьютера.'
    : 'NJO BUSINESS SOLUTIONS — NEW JOURNEY ONWARD\n\nAn international agency of business solutions.\nSince 2016. 7 offices. 22 countries. 700+ projects.\n\nWe answer for revenue, not reach.\nOne client\'s record: $1 of ads → $200 of sales.\n\nThe folders are real.\nCases open. The chat answers. The fish can be caught.\n\nScroll on to leave the computer.')}</pre>`;
  if (id === 'trash') return `<ul class="flist">${(ru ? ['метрики_ради_метрик.xls', 'отчёт_по_лайкам.pdf', 'посмотрим.doc', 'просто_красиво.psd'] : ['vanity_metrics.xls', 'likes_report.pdf', 'we_will_see.doc', 'just_pretty.psd']).map(f => `<li>${DICON.doc}<span>${esc(f)}</span></li>`).join('')}</ul><p style="margin:8px 0 0;font-size:11px">${ru ? 'Здесь то, чем мы не занимаемся.' : 'Everything we refuse to do lives here.'}</p>`;
  return '';
}
const CHAT = [
  [L2('How much does it cost?', 'Сколько это стоит?'), L2('The first step is free: a 30-minute talk, a strategy draft and a demo on your product. Price comes after you have seen the work.', 'Первый шаг бесплатный: разговор на 30 минут, черновик стратегии и демо на вашем продукте. Цена — после того, как вы увидите работу.')],
  [L2('Where do you work?', 'Где вы работаете?'), L2('Cairo, Dubai, Doha, Riyadh, Lomé, Tbilisi and Moscow. 22 countries so far.', 'Каир, Дубай, Доха, Эр-Рияд, Ломе, Тбилиси и Москва. Пока 22 страны.')],
  [L2('What do you actually do?', 'Что вы делаете?'), L2('Strategy, brands and packaging, campaigns and content, exhibitions, digital and research. All of it answers to one number: revenue.', 'Стратегия, бренды и упаковка, кампании и контент, выставки, digital и исследования. Всё отвечает за одну цифру — выручку.')],
  [L2('Talk to a human', 'Позвать человека'), L2('Telegram @njo_manager · WhatsApp +7 927 882 83 27 · darina@njobusinesssolutions.com', 'Telegram @njo_manager · WhatsApp +7 927 882 83 27 · darina@njobusinesssolutions.com')]
];
function chatReset(w) {
  w = w || $('#deskWins .dwin[data-app="chat"]'); if (!w) return;
  $('.chat', w).innerHTML = `<p>${lang === 'ru' ? 'Привет! Это команда NJO. Спросите что угодно.' : 'Hi! This is the NJO team. Ask anything.'}</p>`;
  $('.chat-q', w).innerHTML = CHAT.map((q, i) => `<button type="button" data-chat="${i}">${esc(tr(q[0]))}</button>`).join('');
}
function chatAsk(w, i) {
  const ch = $('.chat', w); ch.insertAdjacentHTML('beforeend', `<p class="me">${esc(tr(CHAT[i][0]))}</p><p class="typing">…</p>`);
  ch.parentElement.scrollTop = 1e5;
  setTimeout(() => { const t = $('.typing', ch); if (t) { t.classList.remove('typing'); t.textContent = tr(CHAT[i][1]); ch.parentElement.scrollTop = 1e5; } }, 700);
}
const US_SIG = [L2('Two competitors cut prices overnight. I noticed at 02:14.', 'Два конкурента снизили цены ночью. Я заметила в 02:14.'), L2("It's not you. Demand moved to the evening. Move the budget after 7 pm.", 'Дело не в вас. Спрос сместился на вечер. Перенесите бюджет на после 19:00.'), L2('Searches for your category rose 18% this week. Stock up before the weekend.', 'Запросы по вашей категории выросли на 18% за неделю. Пополните склад до выходных.')];
let usI = 0;
function usReset(w) { w = w || $('#deskWins .dwin[data-app="usha"]'); if (!w) return; $('.us-say', w).textContent = tr(US_SIG[usI % US_SIG.length]) + (lang === 'ru' ? ' (пример)' : ' (example)'); }
function gameStart(w) {
  const g = $('.game', w), hud = $('.hud', g); let score = 0, t0 = performance.now(), fish = [];
  for (let i = 0; i < 7; i++) { const f = document.createElement('span'); f.className = 'fsh' + (i === 0 ? ' gold' : ''); f.innerHTML = DICON.fish.replace(/style="fill:#ef3067"/, ''); g.appendChild(f); fish.push({f, x: Math.random() * 380, y: 30 + Math.random() * 200, v: (Math.random() * .8 + .5) * (Math.random() < .5 ? -1 : 1), ph: Math.random() * 6}); }
  g.addEventListener('pointerdown', e => { const k = fish.findIndex(o => o.f === e.target.closest('.fsh')); if (k < 0) return; const o = fish[k]; score += o.f.classList.contains('gold') ? 10 : 1; o.f.animate([{transform: o.f.style.transform + ' scale(1)'}, {transform: o.f.style.transform + ' scale(1.8)', opacity: 0}], {duration: 300}); o.x = o.v > 0 ? -50 : 440; o.y = 30 + Math.random() * 200; });
  const step = t => {
    if (!g.isConnected) return; const left = Math.max(0, 30 - (t - t0) / 1000);
    hud.textContent = left > 0 ? `${lang === 'ru' ? 'Клиенты' : 'Clients'}: ${score} · ${left.toFixed(0)}s` : `${lang === 'ru' ? 'Итог' : 'Final'}: ${score} · ${score >= 15 ? (lang === 'ru' ? 'вы маркетолог' : 'you are hired') : (lang === 'ru' ? 'нужна стратегия' : 'you need a strategy')}`;
    if (left > 0) fish.forEach(o => { o.x += o.v * 1.6; o.ph += .08; if (o.x > 440) o.x = -50; if (o.x < -50) o.x = 440; o.f.style.transform = `translate(${o.x}px,${(o.y + Math.sin(o.ph) * 6).toFixed(1)}px) scaleX(${o.v > 0 ? -1 : 1})`; });
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
{
  const dk = $('#desk'); let drag = null, ox = 0, oy = 0;
  dk.addEventListener('dblclick', e => { const ic = e.target.closest('.dico'); if (ic) openApp(ic.dataset.app); });
  dk.addEventListener('click', e => {
    const ic = e.target.closest('.dico'); if (ic) { $$('.dico', dk).forEach(d => d.classList.toggle('sel', d === ic)); if (MOB() || e.detail === 0) openApp(ic.dataset.app); }
    const x = e.target.closest('.dwin-x'); if (x) x.closest('.dwin').remove();
    const cs = e.target.closest('[data-case]'); if (cs) openCase(+cs.dataset.case, e);
    const q = e.target.closest('[data-chat]'); if (q) chatAsk(q.closest('.dwin'), +q.dataset.chat);
    const u = e.target.closest('[data-us]'); if (u) { if (u.dataset.us === 'go') { const t = $('#usha'); lenis ? lenis.scrollTo(t) : t.scrollIntoView(); } else { usI++; usReset(u.closest('.dwin')); } }
    const w = e.target.closest('.dwin'); if (w) w.style.zIndex = ++zTop;
  });
  dk.addEventListener('keydown', e => { const ic = e.target.closest('.dico'); if (ic && e.key === 'Enter') openApp(ic.dataset.app); });
  dk.addEventListener('pointerdown', e => { const t = e.target.closest('.dwin-t'); if (!t || e.target.closest('button')) return; drag = t.parentElement; drag.style.zIndex = ++zTop; const s = dk.getBoundingClientRect().width / dk.offsetWidth || 1; ox = e.clientX / s - drag.offsetLeft; oy = e.clientY / s - drag.offsetTop; t.setPointerCapture?.(e.pointerId); });
  dk.addEventListener('pointermove', e => { if (!drag) return; const s = dk.getBoundingClientRect().width / dk.offsetWidth || 1; drag.style.left = (e.clientX / s - ox) + 'px'; drag.style.top = Math.max(28, e.clientY / s - oy) + 'px'; });
  dk.addEventListener('pointerup', () => { drag = null; });
}

/* ================= USHA conversation (LISA) ================= */
const LS = {step: 'hi', data: {}, slotT: 0};
const LQ = {
  hi: {say: L2("Hi, I'm USHA, NJO's business engine. I read markets so you can make the move. What brings you here?", 'Привет, я USHA — бизнес-движок NJO. Я читаю рынки, чтобы вы сделали ход. Что вас привело?'), scr: 'eyes', ch: [[L2('Start a project', 'Начать проект'), 'name'], [L2('What do you read?', 'Что ты читаешь?'), 'read'], [L2('Show me a signal', 'Покажи сигнал'), 'signal'], [L2('Join the team', 'Хочу в команду'), 'join']]},
  read: {say: L2('Markets, marketplaces, competitors and platforms. Every night. Then I tell you what changed, why it matters and one move.', 'Рынки, маркетплейсы, конкурентов и площадки. Каждую ночь. Потом говорю, что изменилось, почему это важно, и один ход.'), scr: 'slot', ch: [[L2('Show me a signal', 'Покажи сигнал'), 'signal'], [L2('Start a project', 'Начать проект'), 'name']]},
  signal: {say: L2("Example: two competitors cut prices overnight. It's not you, demand moved to the evening. Move the budget after 7 pm.", 'Пример: два конкурента ночью снизили цены. Дело не в вас, спрос сместился на вечер. Перенесите бюджет на после 19:00.'), scr: 'num', ch: [[L2('Start a project', 'Начать проект'), 'name'], [L2('What do you read?', 'Что ты читаешь?'), 'read']]},
  join: {say: L2('We hire people who answer for numbers, not for slides. Send your work to darina@njobusinesssolutions.com.', 'Мы берём тех, кто отвечает за цифры, а не за слайды. Присылайте работы на darina@njobusinesssolutions.com.'), scr: 'eyes', ch: [[L2('Start over', 'Сначала'), 'hi']]},
  name: {say: L2("Good. What's your company called?", 'Хорошо. Как называется ваша компания?'), scr: 'eyes', input: 'name', next: 'market'},
  market: {say: L2('Nice to meet {name}. Which market are you in?', 'Приятно познакомиться, {name}. На каком вы рынке?'), scr: 'slot', ch: [[L2('Russia', 'Россия'), 'pain', 'market'], [L2('Gulf', 'Залив'), 'pain', 'market'], [L2('Egypt', 'Египет'), 'pain', 'market'], [L2('Elsewhere', 'Другой'), 'pain', 'market']]},
  pain: {say: L2('What hurts most right now?', 'Что болит сильнее всего?'), scr: 'eyes', ch: [[L2('Sales are flat', 'Продажи стоят'), 'done', 'pain'], [L2("Ads don't pay back", 'Реклама не окупается'), 'done', 'pain'], [L2('A new launch', 'Новый запуск'), 'done', 'pain'], [L2('A new market', 'Новый рынок'), 'done', 'pain']]},
  done: {say: L2('Noted: {name}, {market}, "{pain}". My read: start with one task and one number. The team usually starts with a free demo. Nothing has been sent yet: copy the brief and send it to them.', 'Записала: {name}, {market}, «{pain}». Мой совет: начать с одной задачи и одной цифры. Команда обычно начинает с бесплатного демо. Пока ничего не отправлено: скопируйте бриф и отправьте им.'), scr: 'num', ch: [[L2('Copy the brief', 'Скопировать бриф'), 'copy'], [L2('Open Telegram', 'Открыть Telegram'), 'tg'], [L2('Start over', 'Сначала'), 'hi']]}
};
function lisaSay(step) {
  const q = LQ[step]; if (!q) return; LS.step = step;
  const fill = s => s.replace(/\{(\w+)\}/g, (_, k) => LS.data[k] || '—');
  $('#liPrev').textContent = $('#liNow').textContent;
  const el = $('#liNow'), s = fill(tr(q.say)); let k = 0; clearTimeout(liTimer);
  const stepT = () => { el.textContent = s.slice(0, k); if (k++ < s.length) liTimer = setTimeout(stepT, 14); };
  stepT();
  $('#liChips').innerHTML = (q.ch || []).map(([t, nx, key]) => `<button type="button" data-ls="${nx}"${key ? ` data-k="${key}" data-v="${esc(tr(t))}"` : ''}>${icon('chat', '')}${esc(tr(t))}</button>`).join('');
  const f = $('#liForm'); f.hidden = !q.input; if (q.input) { $('#liIn').value = ''; $('#liIn').placeholder = lang === 'ru' ? 'Название компании' : 'Company name'; }
  lisaScreen(q.scr);
}
function lisaScreen(mode) {
  const s = $('#liSlot'); if (!s) return; s.dataset.m = mode;
  if (mode === 'num') s.innerHTML = `<b>−12%</b><span>${lang === 'ru' ? 'цена конкурента · 02:14 · пример' : 'competitor price · 02:14 · example'}</span>`;
  else if (mode === 'slot') s.innerHTML = `<div class="sl">${(lang === 'ru' ? ['рынки', 'маркетплейсы', 'конкуренты', 'площадки', 'цены', 'спрос', 'отзывы', 'рынки'] : ['markets', 'marketplaces', 'competitors', 'platforms', 'prices', 'demand', 'reviews', 'markets']).map(w => `<span>${w}</span>`).join('')}</div>`;
  else s.innerHTML = '';
}
function layoutLisa() {
  const tv = $('#liTv'); if (!tv) return;
  const W = tv.clientWidth, H = tv.clientHeight, A = 1344 / 752, w = Math.max(W, H * A), h = w / A, pos = (getComputedStyle($('#liHero')).objectPosition || '50% 50%').split(' ').map(v => parseFloat(v) / 100), ox = (W - w) * (isNaN(pos[0]) ? .5 : pos[0]), oy = (H - h) * (isNaN(pos[1]) ? .5 : pos[1]);
  const X = f => ox + f * w, Y = f => oy + f * h, ew = .052 * w;
  const sc = $('#liScr'); Object.assign(sc.style, {left: (X(.6) - ew * .62) + 'px', top: (Y(.425) - ew * .5) + 'px', width: (X(.677) - X(.6) + ew * 1.24) + 'px', height: ew + 'px'});
  sc.style.setProperty('--ew', ew + 'px');
  const sl = $('#liSlot'); if (sl) Object.assign(sl.style, {left: Math.max(16, X(.645) - .34 * w) + 'px', top: Y(.2) + 'px'});
}
function lisaBlink() { const e = $('.li-eyes'); if (!e) return; e.classList.add('bl'); setTimeout(() => e.classList.remove('bl'), 140); setTimeout(lisaBlink, 2400 + Math.random() * 2600); }
$('#liChips').addEventListener('click', e => {
  const b = e.target.closest('[data-ls]'); if (!b) return;
  if (b.dataset.k) LS.data[b.dataset.k] = b.dataset.v;
  const nx = b.dataset.ls;
  if (nx === 'copy') { const t = `NJO brief · ${LS.data.name || '—'} · ${LS.data.market || '—'} · ${LS.data.pain || '—'}`; navigator.clipboard?.writeText(t).then(() => { b.lastChild.textContent = lang === 'ru' ? 'Скопировано' : 'Copied'; }).catch(() => { b.lastChild.textContent = t; }); return; }
  if (nx === 'tg') { window.open?.('https://t.me/njo_manager', '_blank', 'noopener'); return; }
  lisaSay(nx);
});
$('#liForm').addEventListener('submit', e => { e.preventDefault(); const v = $('#liIn').value.trim().slice(0, 40); if (!v) return; LS.data.name = v; lisaSay(LQ[LS.step].next); });

/* ================= physics wordmark (Neutomni footer) ================= */
const PHYS = {b: [], on: false, drag: null};
function physInit() {
  const ph = $('#phys'); ph.innerHTML = 'NJO·ONWARD'.split('').map(c => `<span>${c}</span>`).join('');
  const W = ph.clientWidth; let s = 3; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  PHYS.b = $$('span', ph).map((e, i) => ({e, w: e.offsetWidth, h: e.offsetHeight * .78, x: (i * W / 10.5) % (W - e.offsetWidth), y: -200 - i * 120 - rnd() * 100, vx: (rnd() - .5) * 4, vy: 0, r: (rnd() - .5) * 40, vr: 0}));
  PHYS.on = true;
}
function physStep() {
  if (!PHYS.on) return; const ph = $('#phys'), W = ph.clientWidth, H = ph.clientHeight, B = PHYS.b;
  B.forEach(o => { if (o === PHYS.drag) return; o.vy += .9; o.vx *= .99; o.x += o.vx; o.y += o.vy; o.r += o.vr; o.vr *= .96;
    if (o.y + o.h > H) { o.y = H - o.h; o.vy *= -.35; o.vx *= .8; o.vr = o.vx * .4; o.r *= .9; }
    if (o.x < 0) { o.x = 0; o.vx *= -.5; } if (o.x + o.w > W) { o.x = W - o.w; o.vx *= -.5; } });
  for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const a = B[i], b = B[j], dx = (a.x + a.w / 2) - (b.x + b.w / 2), dy = (a.y + a.h / 2) - (b.y + b.h / 2), ox = (a.w + b.w) / 2 - Math.abs(dx), oy = (a.h + b.h) / 2 - Math.abs(dy);
    if (ox > 0 && oy > 0) { if (ox < oy) { const s = Math.sign(dx) * ox / 2; a.x += s; b.x -= s; const v = (a.vx - b.vx) * .5; a.vx -= v; b.vx += v; } else { const s = Math.sign(dy) * oy / 2; a.y += s; b.y -= s; const v = (a.vy - b.vy) * .5; a.vy -= v; b.vy += v; } } }
  B.forEach(o => { o.e.style.transform = `translate(${o.x.toFixed(1)}px,${(o.y - o.h * .14).toFixed(1)}px) rotate(${o.r.toFixed(1)}deg)`; });
}
{
  const ph = $('#phys'); let lx, ly;
  ph.addEventListener('pointerdown', e => { const s = e.target.closest('span'); if (!s) return; PHYS.drag = PHYS.b.find(o => o.e === s); lx = e.clientX; ly = e.clientY; ph.setPointerCapture?.(e.pointerId); });
  ph.addEventListener('pointermove', e => { const o = PHYS.drag; if (!o) return; o.vx = e.clientX - lx; o.vy = e.clientY - ly; o.x += o.vx; o.y += o.vy; lx = e.clientX; ly = e.clientY; });
  const up = () => { PHYS.drag = null; }; ph.addEventListener('pointerup', up); ph.addEventListener('pointercancel', up);
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !PHYS.on) physInit(); }), {threshold: .3}).observe(ph);
}

/* ================= loop + chrome ================= */
function frame(t) {
  $v.mx = lerp($v.mx, $v.tx, .08); $v.my = lerp($v.my, $v.ty, .08);
  const y = scrollY;
  scenes.forEach(s => {
    if (s.join) s.el.classList.toggle('pre', y < s.top - 1);
    if (y + vh < s.top - vh * .3 || y > s.top + s.h + vh * .3) return;
    S[s.name]?.(clamp((y - s.top) / Math.max(1, s.h - vh)), s.el);
  });
  if (y !== lastY) { chrome(y); lastY = y; }
  const wl = scenes.find(s => s.name === 'wall'); WALL.vis = !!wl && y + vh > wl.top && y < wl.top + wl.h; wallDraw(t);
  if (GLOBE.vis) { if (!GLOBE.drag) { GLOBE.lam += GLOBE.vl; GLOBE.vl = lerp(GLOBE.vl, .08, .02); } drawGlobe(); }
  const lh = $('#laHero').getBoundingClientRect(); DOTS.vis = lh.top < vh && lh.bottom > 0; dotsDraw(t);
  const lt = $('#liTv').getBoundingClientRect(); if (lt.top < vh && lt.bottom > 0) { const e = $('.li-eyes'); if (e) { e.style.setProperty('--ex', $v.mx.toFixed(3)); e.style.setProperty('--ey', $v.my.toFixed(3)); } $('#liHero').style.transform = `translate(${(-$v.mx * 10).toFixed(1)}px,${(-$v.my * 6).toFixed(1)}px) scale(1.03)`; $('#liScr').style.translate = `${(-$v.mx * 10).toFixed(1)}px ${(-$v.my * 6).toFixed(1)}px`; }
  physStep();
  const win = $('#win'); if (win) { const r = win.getBoundingClientRect(); const k = clamp((t - stopT0) / 3200); $('#winProg').style.width = (k * 100) + '%'; if (k >= 1 && r.top < vh && r.bottom > 0) setStop((stopI + 1) % D.stops.length); }
  const hb = $('#howBoard').getBoundingClientRect(); if (hb.top < vh && hb.bottom > 0) { $$('#neLayer>*').forEach(e => e.style.setProperty('--py', (hb.top * -.12) + 'px')); $$('#doodles path').forEach((pth, i) => { const L = pth._L || (pth._L = pth.getTotalLength()); pth.style.strokeDasharray = L; pth.style.strokeDashoffset = (L * (1 - clamp((vh - hb.top) / (hb.height * .9) * 1.3 - i * .08))).toFixed(1); }); }
  requestAnimationFrame(frame);
}
let chapI = -1, secI = '';
function chrome(y) {
  const mid = y + vh * .5; let ci = 0;
  chapterEls.forEach((t, i) => { if (t <= mid) ci = i; });
  if (ci !== chapI) {
    chapI = ci; $('#chapNo').textContent = pad(ci + 1); $('#chapName').textContent = tr(CHAPS[ci][1]);
    $$('#railList li').forEach((l, i) => l.classList.toggle('on', i === ci));
    const pt = $('#pillT'); pt.style.opacity = 0; setTimeout(() => { pt.textContent = tr(PILL[CHAPS[ci][0]]); pt.style.opacity = 1; }, 250);
  }
  const a = chapterEls[ci], b = chapterEls[ci + 1] || document.body.scrollHeight - vh; $('#pillP').style.width = (clamp((y - a) / Math.max(1, b - a)) * 100).toFixed(1) + '%';
  const hy = y + 40; let sid = ''; secEls.forEach(s => { if (hy >= s.top && hy < s.top + s.h) sid = s.id; });
  if (sid !== 'os') document.body.classList.remove('os-live');
  if (sid !== secI) { secI = sid; document.body.classList.toggle('lt', LIGHT.includes(sid)); document.body.classList.toggle('band', HDBAND.includes(sid)); document.body.classList.toggle('gr', sid === 'index'); }
  $('#rail').classList.toggle('on', y > vh * .9 && ['edition', 'numbers', 'casebook', 'how', 'formats'].includes(sid));
  $('#pill').classList.toggle('hide', y < vh * .5);
}

/* ================= clicks ================= */
document.addEventListener('click', e => {
  const g = e.target.closest('.gb'); if (g) openCase(+g.dataset.i, e);
  const ind = e.target.closest('[data-ind]'); if (ind) setInd(+ind.dataset.ind, !!ind.closest('.toc'));
  const ch = e.target.closest('#chips button'); if (ch) { const s = scenes.find(x => x.name === 'tools'); const y = s.top + (s.h - vh) * ((+ch.dataset.i + .5) / 7); lenis ? lenis.scrollTo(y) : scrollTo(0, y); }
  const st = e.target.closest('#stops li'); if (st) setStop(+st.dataset.i);
  const cp = e.target.closest('.copy'); if (cp) { navigator.clipboard?.writeText(cp.dataset.copy).then(() => { $('em', cp).textContent = lang === 'ru' ? 'Скопировано' : 'Copied'; }).catch(() => {}); }
  const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href').length > 1) { e.preventDefault(); const t = document.getElementById(a.getAttribute('href').slice(1)); closeMenu(); if (t) lenis ? lenis.scrollTo(t) : t.scrollIntoView(); }
});
function closeMenu() { $('#menu').hidden = true; $('#chapBtn').setAttribute('aria-expanded', 'false'); }
$('#chapBtn').addEventListener('click', () => { const m = $('#menu'); m.hidden = !m.hidden; $('#chapBtn').setAttribute('aria-expanded', String(!m.hidden)); });
$('#menu').addEventListener('click', e => { if (e.target === $('#menu')) closeMenu(); });
$('#langBtn').addEventListener('click', () => { lang = lang === 'en' ? 'ru' : 'en'; try { localStorage.setItem('njo-lang', lang); } catch (e) {} applyLang(); });

/* ================= pointer ================= */
const cur = $('#cur');
addEventListener('pointermove', e => {
  $v.tx = e.clientX / innerWidth * 2 - 1; $v.ty = e.clientY / innerHeight * 2 - 1; $v.px = e.clientX; $v.py = e.clientY;
  cur.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
  const t = e.target.closest?.('[data-cursor],a,button');
  cur.classList.toggle('big', !!t);
  const lab = t?.dataset?.cursor; cur.classList.toggle('lbl', !!lab); $('#curT').textContent = lab || '';
}, {passive: true});

/* ================= reveals ================= */
const gbIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); gbIO.unobserve(e.target); } }), {rootMargin: '0px 0px -10% 0px'});
const rvIO = new IntersectionObserver(es => es.forEach((e, k) => {
  if (!e.isIntersecting) return;
  const el = e.target; setTimeout(() => el.classList.add('in'), k * 70);
  $$('[data-count]', el).forEach(countUp); if (el.dataset.count) countUp(el);
  rvIO.unobserve(el);
}), {rootMargin: '0px 0px -12% 0px'});
function observeRv() { $$('.rv:not(.in),[data-split]:not(.in),[data-count],.blockword,.neut-steps,.la-bottom,.g-count,.toc li').forEach(el => { if (!el.closest('.cv')) rvIO.observe(el); }); }

/* ================= clocks ================= */
function tick() {
  $$('[data-tz]').forEach(el => { try { el.textContent = new Date().toLocaleTimeString('en-GB', {timeZone: el.dataset.tz, hour: '2-digit', minute: '2-digit'}); } catch (e) {} });
  $('#buDays').textContent = `${Math.floor((Date.now() - new Date(2016, 0, 1)) / 864e5).toLocaleString('en-US')} ${lang === 'ru' ? 'дней' : 'days'}`;
  $('#deskClock').textContent = new Date().toLocaleTimeString('en-GB', {hour: '2-digit', minute: '2-digit'});
}
setInterval(tick, 5000);

/* ================= intro: float + ASCII scramble ================= */
function enter() { const it = $('#intro'); if (!it || it.classList.contains('out')) return; it.classList.add('out'); try { sessionStorage.setItem('njo-in', '1'); } catch (e) {} setTimeout(() => it.remove(), 950); }
(function intro() {
  let seen = false; try { seen = sessionStorage.getItem('njo-in') === '1'; } catch (e) {}
  if (seen) { $('#intro').remove(); return; }
  const n = $('#introN'), sc = $('#introScr'), t0 = performance.now(), G = '#%&*+=<>/\\|01NJO', lines = ['NEW JOURNEY ONWARD', 'CAIRO DUBAI DOHA RIYADH', 'LOMÉ TBILISI MOSCOW'];
  const step = t => {
    if (!sc.isConnected) return; const k = clamp((t - t0) / 1800); n.textContent = pad(Math.round(ease(k) * 700), 3);
    sc.textContent = lines.map((l, li) => [...l].map((c, i) => c === ' ' ? ' ' : (k * 1.4 - li * .15 > i / l.length + .2 ? c : G[(Math.random() * G.length) | 0])).join('')).join('\n');
    if (k < 1 || Math.random() < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  $('#floatBtn').addEventListener('click', enter);
  addEventListener('wheel', enter, {once: true, passive: true}); addEventListener('touchstart', enter, {once: true, passive: true}); addEventListener('keydown', enter, {once: true});
})();

/* ================= boot ================= */
$$('canvas.seq[data-seq]').forEach(cv => { SEQ[cv.id.replace('Seq', '')] = new Seq(cv); });
blockWord($('#blockword'), 'CASES', 20);
blockWord($('#fmtWord'), 'FORMAT', 18);
(function rip() {
  let d = 'M0 120 L0 70', s = 5; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  let yy = 70; for (let x = 0; x <= 1440; x += 5) { yy = clamp(yy + (rnd() - .5) * 9 + (70 - yy) * .08, 40, 104); d += ` L${x} ${(yy + (rnd() < .12 ? -6 * rnd() : 0)).toFixed(1)}`; }
  $('#ripPath').setAttribute('d', d + ' L1440 120 Z');
})();
try {
  if (window.Lenis && !navigator.webdriver && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    lenis = new Lenis({duration: 1.15, smoothWheel: true});
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
  }
} catch (e) { lenis = null; }
buildField();
const sl = document.createElement('div'); sl.className = 'li-slot'; sl.id = 'liSlot'; $('#liTv').appendChild(sl);
$('#liScr').innerHTML = '<div class="li-eyes"><i></i><i></i></div>';
applyLang(); tick(); lisaSay('hi'); setTimeout(lisaBlink, 2000);
wallInit();
fetch('a/v4/land.json').then(r => r.json()).then(t => { GLOBE.land = topojson.feature(t, t.objects.land); }).catch(() => {});
document.fonts?.ready.then(() => { buildKick(); BURN.key = ''; measure(); lastY = -1; });
let rsT; addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(() => { buildTunnel(); buildKick(); measure(); lastY = -1; }, 150); });
addEventListener('load', () => { measure(); lastY = -1; });
let roT; new ResizeObserver(() => { clearTimeout(roT); roT = setTimeout(() => { measure(); lastY = -1; }, 60); }).observe(document.querySelector('main'));
requestAnimationFrame(frame);

}
