/* Portfolio : langue FR/EN et thème clair/sombre sans rechargement, filtre façon sélection Qlik.
   Aucune donnée envoyée. */
(function () {
  'use strict';
  var d = document.documentElement;
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* stockage bloqué */ } }
  var lang = function () { return d.getAttribute('data-lang') === 'en' ? 'en' : 'fr'; };

  /* ---------- Langue ---------- */
  function applyLang(l) {
    d.setAttribute('data-lang', l);
    d.setAttribute('lang', l);
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.setAttribute(el.getAttribute('data-i18n-attr'), el.getAttribute('data-' + l));
    });
    var t = document.body.getAttribute('data-title-' + l);
    if (t) document.title = t;
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-set-lang') === l ? 'true' : 'false');
    });
    document.dispatchEvent(new CustomEvent('langchange', { detail: l }));
  }
  document.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-set-lang');
      store('lang', l);
      applyLang(l);
      applyFilter();
    });
  });

  /* ---------- Thème ---------- */
  var tt = document.getElementById('theme-toggle');
  function syncTheme() { if (tt) tt.setAttribute('aria-pressed', d.getAttribute('data-theme') === 'dark' ? 'true' : 'false'); }
  if (tt) tt.addEventListener('click', function () {
    var next = d.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    d.setAttribute('data-theme', next);
    store('theme', next);
    syncTheme();
  });
  syncTheme();

  /* ---------- Filtre des projets ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
  var count = document.getElementById('filter-count');
  var clear = document.querySelector('.clear');

  function countText(n, total, filtered) {
    if (lang() === 'en') return filtered ? n + ' associated project' + (n > 1 ? 's' : '') + ' out of ' + total : total + ' projects';
    return filtered ? n + ' projet' + (n > 1 ? 's' : '') + ' associé' + (n > 1 ? 's' : '') + ' sur ' + total : total + ' projets';
  }
  function applyFilter() {
    if (!cards.length) return;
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
    if (count) count.textContent = countText(n, cards.length, sel.length > 0);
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

  applyLang(lang());
  applyFilter();
})();
