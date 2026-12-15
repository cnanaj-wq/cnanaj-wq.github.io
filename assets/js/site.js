/* Portfolio : scène isométrique (Motion) et filtre façon sélection Qlik. Aucune donnée envoyée. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Filtre des projets ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
  var count = document.getElementById('filter-count');
  var clear = document.querySelector('.clear');

  function applyFilter() {
    var sel = chips.filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; }).map(function (c) { return c.dataset.tech; });
    var possible = {};
    var n = 0;
    cards.forEach(function (card) {
      var tags = card.dataset.tags.split('|');
      // Comme dans Qlik : plusieurs valeurs d'un même champ = OU.
      var hit = sel.length === 0 || sel.some(function (t) { return tags.indexOf(t) !== -1; });
      card.classList.toggle('is-excluded', !hit);
      card.querySelectorAll('.tag').forEach(function (tag) { tag.classList.toggle('is-hit', sel.indexOf(tag.dataset.tag) !== -1); });
      if (hit) { n++; tags.forEach(function (t) { possible[t] = true; }); }
    });
    chips.forEach(function (c) {
      var on = c.getAttribute('aria-pressed') === 'true';
      c.classList.toggle('is-excluded', sel.length > 0 && !on && !possible[c.dataset.tech]);
    });
    if (count) count.textContent = sel.length ? n + ' projet' + (n > 1 ? 's' : '') + ' associé' + (n > 1 ? 's' : '') + ' sur ' + cards.length : cards.length + ' projets';
    if (clear) clear.hidden = sel.length === 0;
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      applyFilter();
    });
  });
  if (clear) clear.addEventListener('click', function () {
    chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
    applyFilter();
    if (chips[0]) chips[0].focus();
  });

  /* ---------- Scène isométrique ---------- */
  var stage = document.querySelector('.stage');
  if (!stage || !window.Motion || reduce.matches) return;
  var M = window.Motion;
  var xy = function (s) { var p = s.split(','); return { x: +p[0], y: +p[1] }; };
  var gate = xy(stage.dataset.gate), end = xy(stage.dataset.end), out = xy(stage.dataset.out);
  var pk = ['pk1', 'pk2', 'pk3'].map(function (id) { return document.getElementById(id); });
  var ko = document.getElementById('ko-tag');
  var bars = Array.prototype.slice.call(stage.querySelectorAll('.iso-bar'));

  stage.classList.add('animated');
  stage.classList.remove('is-ko');
  pk[2].removeAttribute('transform');
  bars.forEach(function (b) { b.style.transformBox = 'fill-box'; b.style.transformOrigin = '50% 100%'; });

  var running = true, visible = true;
  function setState(s) { stage.classList.toggle('is-ok', s === 'ok'); stage.classList.toggle('is-ko', s === 'ko'); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function go(el, kf, opt) { return M.animate(el, kf, opt).finished; }

  async function passOk(el) {
    await go(el, { opacity: [0, 1], x: 0, y: 0 }, { duration: 0.3 });
    await go(el, { x: gate.x, y: gate.y }, { duration: 0.9, ease: 'easeInOut' });
    setState('ok');
    await go(el, { x: end.x, y: end.y }, { duration: 0.9, ease: 'easeInOut' });
    setState(null);
    await go(el, { opacity: 0 }, { duration: 0.25 });
    M.animate(el, { x: 0, y: 0 }, { duration: 0 });
  }
  async function cycle() {
    // Les barres s'assemblent une fois (scaleY), puis respirent à chaque lot validé.
    await go(bars, { scaleY: [0, 1] }, { delay: M.stagger(0.12), duration: 0.7, ease: [0.2, 0.7, 0.2, 1] });
    while (running) {
      if (!visible) { await wait(400); continue; }
      await passOk(pk[0]);
      M.animate(bars, { scaleY: [1, 1.08, 1] }, { duration: 0.5, delay: M.stagger(0.05) });
      await wait(250);
      // Lot en double : arrêté à la porte, mis de côté.
      var el = pk[2];
      await go(el, { opacity: [0, 1], x: 0, y: 0 }, { duration: 0.3 });
      await go(el, { x: gate.x, y: gate.y }, { duration: 0.9, ease: 'easeInOut' });
      setState('ko');
      await go(el, { x: [gate.x, gate.x - 4, gate.x + 4, gate.x] }, { duration: 0.3 });
      await go(el, { x: out.x, y: out.y }, { duration: 0.8, ease: 'easeInOut' });
      await go(ko, { opacity: 1 }, { duration: 0.3 });
      await wait(1600);
      setState(null);
      await Promise.all([go(el, { opacity: 0 }, { duration: 0.4 }), go(ko, { opacity: 0 }, { duration: 0.4 })]);
      M.animate(el, { x: 0, y: 0 }, { duration: 0 });
      await passOk(pk[1]);
      M.animate(bars, { scaleY: [1, 1.08, 1] }, { duration: 0.5, delay: M.stagger(0.05) });
      await wait(900);
    }
  }
  // N'anime que lorsque la scène est visible et l'onglet actif.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting && !document.hidden; }).observe(stage);
  }
  document.addEventListener('visibilitychange', function () { visible = !document.hidden; });
  reduce.addEventListener && reduce.addEventListener('change', function (e) { if (e.matches) { running = false; location.reload(); } });
  cycle();
})();
