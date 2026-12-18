/* Scène 3D : caméra à la souris, au clavier et aux boutons ; flux de fichiers et de tables ;
   deux contrôles ; tableau de bord recalculé à chaque lot. Données simulées, rien n'est envoyé. */
(function () {
  'use strict';
  var vp = document.getElementById('viewport');
  var world = document.getElementById('world');
  if (!vp || !world) return;
  var M = window.Motion;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var plan = JSON.parse(world.dataset.plan);
  var $ = function (id) { return document.getElementById(id); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var lang = function () { return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'fr'; };
  var fmt = function (n) { return new Intl.NumberFormat(lang() === 'en' ? 'en-GB' : 'fr-FR').format(n); };

  var TXT = {
    fr: {
      dims: ['Complétude', 'Unicité', 'Validité', 'Cohérence', 'Fraîcheur'], ok: 'Publié', now: 'à l’instant', ago: function (s) { return 'il y a ' + s + ' s'; },
      g1: ['Doublon', 'Colonne manquante', 'Format de date'], g2: ['KPI hors tolérance', 'Écart de rapprochement'],
      bars: { files: 'Fichiers', db: 'Base', crm: 'CRM', api: 'API', cloud: 'Cloud' },
    },
    en: {
      dims: ['Completeness', 'Uniqueness', 'Validity', 'Consistency', 'Freshness'], ok: 'Published', now: 'just now', ago: function (s) { return s + ' s ago'; },
      g1: ['Duplicate', 'Missing column', 'Date format'], g2: ['KPI out of tolerance', 'Reconciliation gap'],
      bars: { files: 'Files', db: 'Database', crm: 'CRM', api: 'API', cloud: 'Cloud' },
    },
  };
  var t = function () { return TXT[lang()]; };

  /* ---------- Caméra ---------- */
  var DEF = { yaw: -28, pitch: 58 };
  var cam = { yaw: DEF.yaw, pitch: DEF.pitch, zoom: 0.5 };
  function fitZoom() { return clamp(vp.clientWidth / 1460, 0.24, 0.6); }
  function applyCam() {
    vp.style.setProperty('--yaw', cam.yaw.toFixed(2) + 'deg');
    vp.style.setProperty('--pitch', cam.pitch.toFixed(2) + 'deg');
    vp.style.setProperty('--zoom', cam.zoom.toFixed(3));
    // Étiquettes à taille lisible, quel que soit le zoom.
    vp.style.setProperty('--ls', Math.min(0.92, vp.clientWidth / 760).toFixed(3));
  }
  function tweenCam(to) {
    var from = { yaw: cam.yaw, pitch: cam.pitch, zoom: cam.zoom };
    if (!M || reduce) { Object.assign(cam, to); applyCam(); return; }
    M.animate(0, 1, { duration: 0.6, ease: [0.2, 0.7, 0.2, 1], onUpdate: function (k) {
      Object.keys(to).forEach(function (n) { cam[n] = from[n] + (to[n] - from[n]) * k; });
      applyCam();
    } });
  }
  cam.zoom = fitZoom();
  applyCam();
  var lastW = vp.clientWidth;
  window.addEventListener('resize', function () {
    if (vp.clientWidth === lastW) return;
    lastW = vp.clientWidth; cam.zoom = fitZoom(); applyCam();
  });

  // Glisser pour tourner (avec inertie), comme une caméra de jeu ; Ctrl + molette pour zoomer.
  var drag = null, vel = { yaw: 0, pitch: 0 }, inertia = 0;
  vp.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, t: performance.now() };
    vel.yaw = vel.pitch = 0;
    cancelAnimationFrame(inertia);
    vp.setPointerCapture(e.pointerId);
  });
  vp.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var now = performance.now(), dt = Math.max(16, now - drag.t);
    var dyaw = (e.clientX - drag.x) * 0.35, dpitch = -(e.clientY - drag.y) * 0.25;
    cam.yaw += dyaw;
    cam.pitch = clamp(cam.pitch + dpitch, 0, 82);
    vel.yaw = dyaw / dt * 16; vel.pitch = dpitch / dt * 16;
    drag.x = e.clientX; drag.y = e.clientY; drag.t = now;
    applyCam();
  });
  function endDrag() {
    if (!drag) return;
    drag = null;
    if (reduce) return;
    (function step() {
      vel.yaw *= 0.92; vel.pitch *= 0.92;
      if (Math.abs(vel.yaw) + Math.abs(vel.pitch) < 0.05) return;
      cam.yaw += vel.yaw; cam.pitch = clamp(cam.pitch + vel.pitch, 0, 82);
      applyCam();
      inertia = requestAnimationFrame(step);
    })();
  }
  vp.addEventListener('pointerup', endDrag);
  vp.addEventListener('pointercancel', function () { drag = null; });
  vp.addEventListener('wheel', function (e) {
    if (!e.ctrlKey && !e.metaKey) return; // la molette seule fait défiler la page
    e.preventDefault();
    cam.zoom = clamp(cam.zoom * (e.deltaY < 0 ? 1.08 : 1 / 1.08), 0.2, 1.4);
    applyCam();
  }, { passive: false });

  var actions = {
    left: function () { return { yaw: cam.yaw - 25 }; },
    right: function () { return { yaw: cam.yaw + 25 }; },
    up: function () { return { pitch: clamp(cam.pitch - 14, 0, 82) }; },
    down: function () { return { pitch: clamp(cam.pitch + 14, 0, 82) }; },
    in: function () { return { zoom: clamp(cam.zoom * 1.18, 0.2, 1.4) }; },
    out: function () { return { zoom: clamp(cam.zoom / 1.18, 0.2, 1.4) }; },
    top: function () { return { yaw: 0, pitch: 0 }; },
    side: function () { return { yaw: 0, pitch: 76 }; },
    reset: function () { return { yaw: DEF.yaw, pitch: DEF.pitch, zoom: fitZoom() }; },
  };
  document.querySelectorAll('[data-cam]').forEach(function (b) {
    b.addEventListener('click', function () { tweenCam(actions[b.dataset.cam]()); });
  });
  vp.addEventListener('keydown', function (e) {
    var map = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', '+': 'in', '=': 'in', '-': 'out', '0': 'reset', Home: 'reset' };
    var a = map[e.key];
    if (!a) return;
    e.preventDefault();
    tweenCam(actions[a]());
  });

  /* ---------- Tableau de bord ---------- */
  var SRC = plan.bars;
  var DIMKEY = ['comp', 'uniq', 'valid', 'coh', 'fresh'];
  var st = { ok: 0, ko: 0, rows: 0, last: 0, dim: { comp: 0, uniq: 0, valid: 0, coh: 0 }, bySrc: {}, log: [] };
  SRC.forEach(function (s) { st.bySrc[s] = 0; });
  var shownRows = 0;

  function ang(i) { return -Math.PI / 2 + i * 2 * Math.PI / DIMKEY.length; }
  function pts(vals) { return vals.map(function (v, i) { var a = ang(i); return (Math.cos(a) * 38 * v).toFixed(1) + ',' + (Math.sin(a) * 38 * v).toFixed(1); }).join(' '); }
  function radarFrame() {
    var g = document.querySelector('.r-grid'), l = document.querySelector('.r-lbl'), html = '', lbl = '';
    [0.33, 0.66, 1].forEach(function (k) { html += '<polygon points="' + pts(DIMKEY.map(function () { return k; })) + '"/>'; });
    t().dims.forEach(function (d, i) {
      var a = ang(i);
      html += '<line x1="0" y1="0" x2="' + (Math.cos(a) * 38).toFixed(1) + '" y2="' + (Math.sin(a) * 38).toFixed(1) + '"/>';
      lbl += '<text x="' + (Math.cos(a) * 50).toFixed(1) + '" y="' + (Math.sin(a) * 47).toFixed(1) + '">' + d + '</text>';
    });
    g.innerHTML = html; l.innerHTML = lbl;
  }
  function dimScores() {
    var n = Math.max(1, st.ok + st.ko);
    var age = st.last ? (Date.now() - st.last) / 1000 : 60;
    return DIMKEY.map(function (k) {
      if (k === 'fresh') return clamp(1 - Math.max(0, age - 4) / 60, 0.5, 1);
      return clamp(1 - st.dim[k] / n * 4, 0.5, 1);
    });
  }
  function renderBars() {
    var max = Math.max(1, Math.max.apply(null, SRC.map(function (s) { return st.bySrc[s]; })));
    var out = '';
    SRC.forEach(function (s, i) {
      var h = st.bySrc[s] / max * 44, x = 8 + i * 46;
      out += '<rect x="' + x + '" y="' + (50 - h).toFixed(1) + '" width="32" height="' + Math.max(1, h).toFixed(1) + '" rx="2"/><text x="' + (x + 16) + '" y="61">' + t().bars[s] + '</text>';
      var b = $('b3-' + s);
      if (b) b.style.setProperty('--h', (4 + st.bySrc[s] / max * 90).toFixed(0) + 'px');
    });
    $('bars').innerHTML = out;
  }
  function renderKpis(animateRows) {
    var n = st.ok + st.ko, rate = n ? st.ok / n * 100 : 0;
    if (M && !reduce && animateRows) {
      M.animate(shownRows, st.rows, { duration: 0.6, onUpdate: function (v) { $('k-rows').textContent = fmt(Math.round(v)); } });
    } else $('k-rows').textContent = fmt(st.rows);
    shownRows = st.rows;
    $('k-qual').textContent = n ? (lang() === 'en' ? rate.toFixed(1) + '%' : rate.toFixed(1).replace('.', ',') + ' %') : '—';
    $('k-rej').textContent = fmt(st.ko);
    var g = $('g-val');
    g.setAttribute('stroke-dasharray', rate.toFixed(1) + ' 100');
    g.classList.toggle('low', n > 0 && rate < 95);
    $('g-txt').textContent = n ? Math.round(rate) + (lang() === 'en' ? '%' : ' %') : '—';
    $('r-val').setAttribute('points', pts(dimScores()));
    renderBars();
    fresh();
  }
  function fresh() {
    if (!st.last) return;
    var s = Math.round((Date.now() - st.last) / 1000);
    $('k-fresh').textContent = s < 2 ? t().now : t().ago(s);
    $('r-val').setAttribute('points', pts(dimScores()));
  }
  setInterval(fresh, 1000);
  function rowHtml(r) {
    var label = r.ok ? t().ok : t()[r.gate === 1 ? 'g1' : 'g2'][r.reason] + ' · QG' + r.gate;
    return '<td>' + r.time.toLocaleTimeString(lang() === 'en' ? 'en-GB' : 'fr-FR') + '</td><td class="nm">' + r.name + '</td><td class="num">' + fmt(r.rows) + '</td><td><span class="st ' + (r.ok ? 'st-ok' : 'st-ko') + '">' + label + '</span></td>';
  }
  function renderTable() {
    if (!st.log.length) return;
    $('detail').innerHTML = st.log.map(function (r) { return '<tr>' + rowHtml(r) + '</tr>'; }).join('');
  }
  function record(tok, ok, gate, reason, dim) {
    if (ok) { st.ok++; st.rows += tok.rows; st.bySrc[tok.group] += tok.rows; st.last = Date.now(); }
    else { st.ko++; st.dim[dim]++; }
    st.log.unshift({ time: new Date(), name: tok.name, rows: tok.rows, ok: ok, gate: gate, reason: reason });
    if (st.log.length > 5) st.log.length = 5;
    renderTable();
    var tr = $('detail').firstChild;
    if (M && !reduce && tr) M.animate(tr, { opacity: [0, 1], backgroundColor: [ok ? 'rgba(29,127,70,.18)' : 'rgba(179,38,30,.18)', 'rgba(0,0,0,0)'] }, { duration: 1.2 });
    renderKpis(true);
  }
  document.addEventListener('langchange', function () { radarFrame(); renderTable(); renderKpis(false); });
  radarFrame();

  /* ---------- Flux ---------- */
  var flows = $('flows');
  var NAMES = {
    CSV: ['ventes_0412.csv', 'caisse_lyon.csv', 'stocks_j1.csv'], XLSX: ['budget_2027.xlsx', 'objectifs.xlsx', 'reporting_sites.xlsx'],
    XML: ['commandes.xml', 'factures.xml', 'flux_edi.xml'], JSON: ['tarifs.json', 'catalogue.json', 'evenements.json'],
    API: ['api/commandes', 'api/paiements', 'api/livraisons'], DB: ['erp.ventes', 'erp.articles', 'erp.stocks'],
    CRM: ['crm.clients', 'crm.contrats', 'crm.contacts'], CLOUD: ['cloud.factures', 'cloud.tickets', 'cloud.web_sessions'],
  };
  var G1DIM = ['uniq', 'comp', 'valid'], G2DIM = ['coh', 'coh'];
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var tokens = [];

  function gateFlash(id, ok) {
    var g = $(id);
    g.classList.remove('is-ok', 'is-ko');
    g.classList.add(ok ? 'is-ok' : 'is-ko');
    clearTimeout(g._t);
    g._t = setTimeout(function () { g.classList.remove('is-ok', 'is-ko'); }, 700);
  }
  var GROUP = { API: 'api', DB: 'db', CRM: 'crm', CLOUD: 'cloud' };
  function makeToken(s) {
    var isTable = s.kind === 'DB' || s.kind === 'CRM' || s.kind === 'CLOUD', isApi = s.kind === 'API';
    var tok = {
      name: pick(NAMES[s.kind]), group: GROUP[s.kind] || 'files',
      rows: Math.round(isTable ? 8000 + Math.random() * 40000 : 400 + Math.random() * 12000),
      fate: Math.random(), legs: [], pos: [s.x, s.y, isTable ? 56 : 30], alpha: 0,
    };
    var el = document.createElement('div');
    el.className = 'tok';
    el.innerHTML = '<div class="bb-in">' + (isTable
      ? '<span class="tbl"></span><span class="tbl-name">' + tok.name.split('.')[1] + '</span>'
      : isApi ? '<span class="api-tok">{ }</span><span class="tbl-name">' + tok.name.split('/')[1] + '</span>'
      : '<span class="doc doc-' + s.kind.toLowerCase() + '"><span class="doc-ext">' + s.kind + '</span></span>') + '</div>';
    flows.appendChild(el);
    tok.el = el;
    var lane = plan.laneMin + Math.random() * (plan.laneMax - plan.laneMin);
    var leg = function (x, y, z, dur, bump, end) { tok.legs.push({ to: [x, y, z], dur: dur, bump: bump || 0, end: end }); };
    var b = plan.bronze, sv = plan.silver, g = plan.gold;
    leg(tok.pos[0], tok.pos[1], tok.pos[2] + 10, 0.35);
    leg(b.x - 60, lane, b.z, 1.0, 40);
    leg(b.x + 60, lane, b.z, 0.8);
    leg(sv.x - 60, lane, sv.z, 0.8, 30);
    leg(sv.x + 60, lane, sv.z, 0.8);
    leg(plan.gate1.x, lane, sv.z + 4, 0.55, 0, function () {
      if (tok.fate < 0.12) { reject(tok, 1); return; }
      gateFlash('gate1', true);
    });
    leg(g.x - 60, lane, g.z, 0.5, 20);
    leg(g.x + 60, lane, g.z, 0.8);
    leg(plan.gate2.x, lane, g.z + 4, 0.55, 0, function () {
      if (tok.fate >= 0.12 && tok.fate < 0.18) { reject(tok, 2); return; }
      gateFlash('gate2', true);
    });
    leg(plan.dash.x, plan.dash.y + (Math.random() - 0.5) * 120, plan.dash.z + 20, 0.8, 30, function () {
      tok.fadeOut = 0.4; record(tok, true, 0);
    });
    tokens.push(tok);
    return tok;
  }
  function reject(tok, n) {
    gateFlash('gate' + n, false);
    tok.el.classList.add('ko');
    var x = plan['gate' + n].x;
    var r = Math.floor(Math.random() * (n === 1 ? 3 : 2));
    tok.legs = [{ to: [x + (n === 1 ? -14 : 14), 515 + Math.random() * 25, 2], dur: 0.9, bump: 25 }];
    tok.hold = 1.6;
    record(tok, false, n, r, (n === 1 ? G1DIM : G2DIM)[r]);
  }
  function place(tok) {
    tok.el.style.transform = 'translate3d(' + tok.pos[0].toFixed(1) + 'px,' + tok.pos[1].toFixed(1) + 'px,' + tok.pos[2].toFixed(1) + 'px)';
    tok.el.firstChild.style.opacity = tok.alpha.toFixed(2); // l'opacité sur .tok aplatirait la 3D
  }
  function update(tok, dt) {
    if (tok.alpha < 1 && !tok.fadeOut) tok.alpha = Math.min(1, tok.alpha + dt * 3);
    var leg = tok.legs[0];
    if (!leg) {
      if (tok.hold > 0) tok.hold -= dt;
      else tok.fadeOut = tok.fadeOut || 0.5;
    } else {
      if (!leg.from) { leg.from = tok.pos.slice(); leg.t = 0; }
      leg.t = Math.min(1, leg.t + dt / leg.dur);
      var u = leg.t < 0.5 ? 2 * leg.t * leg.t : 1 - Math.pow(-2 * leg.t + 2, 2) / 2;
      for (var i = 0; i < 3; i++) tok.pos[i] = leg.from[i] + (leg.to[i] - leg.from[i]) * u;
      tok.pos[2] += Math.sin(Math.PI * leg.t) * leg.bump;
      if (leg.t >= 1) { tok.legs.shift(); if (leg.end) leg.end(); }
    }
    if (tok.fadeOut) {
      tok.alpha -= dt / tok.fadeOut;
      if (tok.alpha <= 0) { tok.dead = true; tok.el.remove(); }
    }
    if (!tok.dead) place(tok);
  }

  /* ---------- Boucle ---------- */
  var playing = !reduce, visible = true, lastT = 0, spawnAcc = 0.6;
  var toggle = $('flow-toggle');
  function setPlaying(p) { playing = p; toggle.setAttribute('aria-pressed', p ? 'false' : 'true'); }
  toggle.addEventListener('click', function () { setPlaying(!playing); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(vp);

  function frame(now) {
    var dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0;
    lastT = now;
    if (playing && visible && !document.hidden) {
      spawnAcc += dt;
      if (spawnAcc > 1.05 && tokens.length < 16) { spawnAcc = 0; makeToken(pick(plan.sources)); }
      tokens.forEach(function (tk) { update(tk, dt); });
      tokens = tokens.filter(function (tk) { return !tk.dead; });
    }
    requestAnimationFrame(frame);
  }

  if (reduce) {
    // Mouvement réduit : aucun flux en mouvement. Vingt lots déjà traités, quelques fichiers figés en route.
    for (var k = 0; k < 20; k++) {
      var src = pick(plan.sources);
      var tk = { name: pick(NAMES[src.kind]), group: GROUP[src.kind] || 'files', rows: Math.round(500 + Math.random() * 20000) };
      if (k % 9 === 4) { st.ko++; st.dim.uniq++; st.log.unshift({ time: new Date(), name: tk.name, rows: tk.rows, ok: false, gate: 1, reason: 0 }); }
      else { st.ok++; st.rows += tk.rows; st.bySrc[tk.group] += tk.rows; st.last = Date.now(); st.log.unshift({ time: new Date(), name: tk.name, rows: tk.rows, ok: true, gate: 0 }); }
    }
    st.log.length = 5;
    renderTable(); renderKpis(false);
    setPlaying(false);
    toggle.disabled = true;
    plan.sources.forEach(function (s, j) {
      var tok = makeToken(s); tok.alpha = 1;
      for (var n = 0; n < 1 + j && tok.legs.length > 1; n++) tok.pos = tok.legs.shift().to.slice();
      place(tok);
    });
  } else {
    requestAnimationFrame(frame);
  }
})();
