// Language: English is the page as written. Russian swaps the content object for the team's Russian text (js/data.ru.js)
// and translates interface strings through one dictionary (js/ui.ru.js) wherever they appear in the page.
(function () {
  let lang = 'en';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (q) lang = q; else if (/^njo-lang:/.test(window.name)) lang = window.name.slice(9); else { const s = localStorage.getItem('njo-lang'); if (s) lang = s; else if (/^ru\b/i.test(navigator.language || '')) lang = 'ru'; }
  } catch (e) {}
  if (lang !== 'ru') lang = 'en';
  window.LANG = lang; document.documentElement.lang = lang; document.documentElement.classList.add('lang-' + lang);
  window.NJO_EN = JSON.parse(JSON.stringify(window.NJO));   // figures are always computed from the English numbers
  const D = (lang === 'ru' && window.NJO_RU_UI) || {};
  window.TR = s => (D[s] !== undefined ? D[s] : s);
  window.setLang = l => { if (l === lang) return; try { window.name = 'njo-lang:' + l; } catch (e) {} try { localStorage.setItem('njo-lang', l); } catch (e) {} const u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); location.replace(u.toString()); } else location.reload(); };
  document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-lang]'); if (a) { e.preventDefault(); window.setLang(a.dataset.lang); } });
  document.querySelectorAll('[data-lang]').forEach(a => a.classList.toggle('on', a.dataset.lang === lang));
  if (lang !== 'ru') return;
  if (!/first draft/i.test(document.title)) document.title = 'NJO Business Solutions · Рост продаж';
  const md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', 'Мы не рекламное агентство. Бизнес, технологии и креатив в одной команде — и одна цифра в отчёте: выручка.');
  if (window.NJO_RU) Object.assign(window.NJO, window.NJO_RU);
  const ATTR = ['data-stub', 'data-label', 'aria-label', 'title', 'placeholder'];
  function tr(s) {
    const k = s.replace(/\s+/g, ' ').trim(); if (!k || !/[A-Za-z]/.test(k)) return null;
    let r = D[k]; if (r === undefined) { const m = k.match(/^\[ (.+) \]$/); if (m && D[m[1]] !== undefined) r = '[ ' + D[m[1]] + ' ]'; }
    if (r === undefined || r === k) return null;
    return s.match(/^\s*/)[0] + r + s.match(/\s*$/)[0];
  }
  // ticket buttons are outlined to the width of their words: after a label is translated the outline is drawn again
  let pend = false; const redraw = () => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; if (typeof drawTicket === 'function') document.querySelectorAll('.tk.tk-ok').forEach(el => drawTicket(el)); }); };
  function walk(n) {
    if (n.nodeType === 3) { const r = tr(n.nodeValue); if (r !== null) { n.nodeValue = r; if (n.parentElement && n.parentElement.closest('.tk')) redraw(); } return; }
    if (n.nodeType !== 1 || n.tagName === 'SCRIPT' || n.tagName === 'STYLE') return;
    for (const a of ATTR) { const v = n.getAttribute(a); if (v) { const r = tr(v); if (r !== null) n.setAttribute(a, r); } }
    for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  walk(document.body);
  new MutationObserver(list => { for (const m of list) { if (m.type === 'childList') m.addedNodes.forEach(walk); else if (m.type === 'characterData') walk(m.target); else { const v = m.target.getAttribute(m.attributeName); if (v) { const r = tr(v); if (r !== null) m.target.setAttribute(m.attributeName, r); } } } })
    .observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
})();
