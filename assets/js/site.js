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
  var list = cards.length ? cards[0].parentNode : null;
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Comme dans Qlik : les projets associés remontent en tête, les exclus passent après, en gris.
  // Ordre d'origine conservé dans chaque groupe ; glissement FLIP, sans animation si mouvement réduit.
  function reorder() {
    if (!list) return;
    var before = cards.map(function (c) { return c.getBoundingClientRect(); });
    var hits = cards.filter(function (c) { return !c.classList.contains('is-excluded'); });
    var rest = cards.filter(function (c) { return c.classList.contains('is-excluded'); });
    hits.concat(rest).forEach(function (c) { list.appendChild(c); });
    if (calm || !cards[0].animate) return;
    cards.forEach(function (c, i) {
      var a = before[i], b = c.getBoundingClientRect();
      var dx = a.left - b.left, dy = a.top - b.top;
      if (!dx && !dy) return;
      c.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }],
        { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
  }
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
    reorder();
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      applyFilter();
      // Sur petit écran, les projets remontés sont sous les filtres : on les amène à l'écran.
      var status = document.querySelector('.filter-status');
      if (status && list && list.firstElementChild && list.firstElementChild.getBoundingClientRect().top > window.innerHeight * 0.6) {
        var y = status.getBoundingClientRect().top + window.pageYOffset - 76;
        window.scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' });
      }
    });
  });
  if (clear) clear.addEventListener('click', function () {
    chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
    applyFilter();
    if (chips[0]) chips[0].focus();
  });

  /* ---------- Chaîne d'étapes : elle se remplit une fois, à l'arrivée à l'écran ---------- */
  var flow = document.querySelector('.flow');
  if (flow && !calm && 'IntersectionObserver' in window) {
    flow.classList.add('wait');
    new IntersectionObserver(function (es, io) {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      flow.classList.add('play');
      flow.classList.remove('wait');
    }, { threshold: 0.3 }).observe(flow);
  }

  applyLang(lang());
  applyFilter();
})();
