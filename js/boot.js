// Start-up: a counter, a wall of pixel blocks that opens, then the site.
(function () {
  const pre = $('#pre'), n = $('#preN'), g = $('#preG'); let h = ''; for (let i = 0; i < 144; i++) h += '<i></i>'; g.innerHTML = h;
  const cells = $$('i', g); let v = 0;
  const fast = navigator.webdriver || location.search.includes('fast');
  function start() {
    buildTickets(); initCursor(); initHeader(); tickClocks(); setInterval(tickClocks, 30000);
    if (window.Lenis && !navigator.webdriver) { APP.lenis = new Lenis({ lerp: .1, wheelMultiplier: 1 }); APP.lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => APP.lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    try { APP.aqua = new Aqua($('#aqua'), $('#aquaVid')); } catch (e) {}
    initHome(); route(true); addEventListener('hashchange', () => route(false));
    document.addEventListener('click', e => { const f = e.target.closest('[data-film]'); if (f) openFilm(f.dataset.film); if (e.target.closest('#filmX')) closeFilm(); });
  }
  function open() {
    pre.classList.add('go'); const order = cells.map((_, i) => i).sort(() => Math.random() - .5);
    order.forEach((i, k) => setTimeout(() => cells[i].style.opacity = 0, fast ? 0 : 60 + k * 5));
    setTimeout(() => pre.classList.add('done'), fast ? 50 : 1150);
  }
  start();
  if (fast) { n.textContent = '100'; open(); return; }
  const t = setInterval(() => { v = Math.min(100, v + 3 + Math.random() * 9); n.textContent = String(Math.floor(v)).padStart(3, '0'); if (v >= 100) { clearInterval(t); setTimeout(open, 180); } }, 45);
})();
