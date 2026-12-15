// Génère index.html et projets/*.html à partir de src/data.mjs.
// Usage : node src/build.mjs   (Node 18+, aucune dépendance)
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, projets, autres, mvpPhare, mvps, competences, parcours, familles } from './data.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const all = [...projets, mvpPhare];
const bySlug = Object.fromEntries(all.map((p) => [p.slug, p]));
const fam = (t) => familles[t] || t;
const famsOf = (p) => [...new Set(p.tags.map(fam))];
const order = Object.values(familles);
const techs = [...new Set(projets.flatMap(famsOf))].sort((a, b) => projets.filter((p) => famsOf(p).includes(b)).length - projets.filter((p) => famsOf(p).includes(a)).length || order.indexOf(a) - order.indexOf(b));

/* ---------- Scène isométrique (SVG calculé ici, animé par assets/js/site.js) ---------- */
const S = 26, OX = 200, OY = 120;
const bb = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
const iso = (x, y, z) => {
  const p = [OX + (x - y) * S * 0.866, OY + (x + y) * S * 0.5 - z * S];
  bb.x0 = Math.min(bb.x0, p[0]); bb.x1 = Math.max(bb.x1, p[0]); bb.y0 = Math.min(bb.y0, p[1]); bb.y1 = Math.max(bb.y1, p[1]);
  return p;
};
function label([x, y], text, cls = '', id = '') {
  const w = text.length * 6.6 + 18;
  bb.x0 = Math.min(bb.x0, x - w / 2); bb.x1 = Math.max(bb.x1, x + w / 2); bb.y0 = Math.min(bb.y0, y - 12);
  return `<g class="lbl ${cls}"${id ? ` id="${id}"` : ''}><rect x="${(x - w / 2).toFixed(1)}" y="${(y - 12).toFixed(1)}" width="${w.toFixed(1)}" height="22" rx="11"/><text x="${x.toFixed(1)}" y="${(y + 3.5).toFixed(1)}" text-anchor="middle">${esc(text)}</text></g>`;
}
const pt = (p) => p.map((v) => v.toFixed(1)).join(',');
function box(x, y, z, w, d, h, cls, extra = '') {
  const A = iso(x, y, z + h), B = iso(x + w, y, z + h), C = iso(x + w, y + d, z + h), D = iso(x, y + d, z + h);
  const C0 = iso(x + w, y + d, z), D0 = iso(x, y + d, z), B0 = iso(x + w, y, z);
  return `<g class="${cls}"${extra}>` +
    `<polygon class="f-l" points="${pt(D)} ${pt(C)} ${pt(C0)} ${pt(D0)}"/>` +
    `<polygon class="f-r" points="${pt(C)} ${pt(B)} ${pt(B0)} ${pt(C0)}"/>` +
    `<polygon class="f-t" points="${pt(A)} ${pt(B)} ${pt(C)} ${pt(D)}"/></g>`;
}
function scene() {
  const parts = [];
  parts.push(box(0, 0, -0.5, 13, 4.4, 0.5, 'iso-slab'));
  // Fichiers sources : trois feuilles empilées
  for (let i = 0; i < 3; i++) parts.push(box(0.6, 1.0, 0.25 * i, 2.2, 2.4, 0.14, 'iso-sheet'));
  // Porte qualité
  parts.push(box(5.6, 0.5, 0, 0.5, 0.5, 3.0, 'iso-gate'));
  parts.push(box(5.6, 3.4, 0, 0.5, 0.5, 3.0, 'iso-gate'));
  parts.push(box(5.6, 0.5, 3.0, 0.5, 3.4, 0.45, 'iso-lintel', ' id="lintel"'));
  // Tableau de bord : barres
  const bars = [1.4, 2.2, 1.8, 2.9];
  bars.forEach((h, i) => parts.push(box(9.2 + (i % 2) * 1.5, 0.9 + Math.floor(i / 2) * 1.5, 0, 1.0, 1.0, h, 'iso-bar', ` data-h="${h}"`)));
  // Paquets : départ x=3.1, arrivée x=8.8, porte à x=5.0 (avant le pilier)
  const start = iso(3.1, 1.75, 0), gate = iso(4.8, 1.75, 0), end = iso(8.0, 1.75, 0), out = iso(4.8, 5.4, -0.5);
  const d = (a) => `${(a[0] - start[0]).toFixed(1)},${(a[1] - start[1]).toFixed(1)}`;
  // Sans JavaScript ou en mouvement réduit : le lot rouge est déjà mis de côté.
  const pk = (cls, id) => box(3.1, 1.75, 0, 0.9, 0.9, 0.9, `iso-packet ${cls}`, ` id="${id}"${cls === 'ko' ? ` transform="translate(${d(out)})"` : ''}`);
  parts.splice(4, 0, pk('ok', 'pk1'), pk('ok', 'pk2'), pk('ko', 'pk3'));
  parts.push(label(iso(1.7, 2.2, 1.6), 'Fichiers reçus'));
  parts.push(label(iso(5.85, 2.2, 4.4), 'Contrôle', 'lbl-gate'));
  parts.push(label(iso(10.6, 1.4, 3.8), 'Tableau de bord'));
  parts.push(label(iso(4.8, 6.2, 1.2), 'Lot en double, arrêté', 'lbl-ko', 'ko-tag'));
  const vb = [bb.x0 - 12, bb.y0 - 12, bb.x1 - bb.x0 + 24, bb.y1 - bb.y0 + 24].map((v) => v.toFixed(0)).join(' ');
  return { svg: parts.join(''), vb, gate: d(gate), end: d(end), out: d(out) };
}
const sc = scene();
const sceneHtml = `
<figure class="stage is-ko" data-gate="${sc.gate}" data-end="${sc.end}" data-out="${sc.out}">
  <svg viewBox="${sc.vb}" role="img" aria-labelledby="scene-desc" focusable="false">${sc.svg}</svg>
  <figcaption id="scene-desc" class="sr-only">Illustration : des lots de données passent un contrôle avant d'alimenter un tableau de bord ; un lot en double est arrêté et mis de côté.</figcaption>
</figure>`;

/* ---------- Gabarit commun ---------- */
const icon = {
  dl: '<svg aria-hidden="true" viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/></svg>',
  ext: '<svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3.5H3.5v9h9V10M9 3h4v4M13 3 7.5 8.5"/></svg>',
  back: '<svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 3.5 5.5 8l4.5 4.5"/></svg>',
};
function page({ title, desc, base, body, canonical }) {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/ibm-plex-sans-condensed-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/css/site.css">
<script src="${base}assets/vendor/motion.js" defer></script>
<script src="${base}assets/js/site.js" defer></script>
</head>
<body>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="${base}index.html">${esc(site.nom)}</a>
    <nav aria-label="Sections">
      <a href="${base}index.html#projets">Projets</a>
      <a href="${base}index.html#mvp">MVP</a>
      <a href="${base}index.html#competences">Compétences</a>
      <a href="${base}index.html#contact">Contact</a>
      <a class="btn btn-small" href="${base}${site.cv}" download aria-label="Télécharger le CV (PDF)">${icon.dl}<span>CV</span></a>
    </nav>
  </div>
</header>
<main id="contenu">
${body}
</main>
<footer class="foot" id="contact">
  <div class="wrap foot-in">
    <div>
      <h2>Parlons de votre prochain projet data.</h2>
      <p>Migration BI, plateforme Qlik Sense, fiabilité des chiffres publiés : je suis disponible en freelance, en hybride ou à distance depuis l'Île-de-France.</p>
    </div>
    <ul class="contact-list">
      <li><a href="${site.linkedin}" rel="noopener">LinkedIn ${icon.ext}</a></li>
      <li><a href="${site.github}" rel="noopener">GitHub ${icon.ext}</a></li>
      <li><a href="${base}${site.cv}" download>Télécharger le CV (PDF) ${icon.dl}</a></li>
    </ul>
  </div>
  <div class="wrap foot-note"><p>Les démonstrations utilisent des données fictives ou publiques. Aucun cookie, aucune mesure d'audience.</p></div>
</footer>
</body>
</html>
`;
}

/* ---------- Accueil ---------- */
const cardHtml = (p, base = '') => `
      <li class="card" data-tags="${esc(famsOf(p).join('|'))}">
        <a class="card-link" href="${base}projets/${p.slug}.html">
          <span class="card-img"><img src="${base}assets/img/${p.image}" alt="" width="640" height="400" loading="lazy" decoding="async"></span>
          <span class="card-body">
            <span class="card-title">${esc(p.titre)}</span>
            <span class="card-q">${esc(p.question)}</span>
            <span class="card-a">${esc(p.reponse)}</span>
            <span class="card-tags">${p.tags.map((t) => `<span class="tag" data-tag="${esc(fam(t))}">${esc(t)}</span>`).join('')}</span>
            ${p.demo ? `<span class="live"><span class="dot" aria-hidden="true"></span>${p.demoLabel ? 'Site en ligne' : 'Démo en ligne'}</span>` : '<span class="live live-code">Code source</span>'}
          </span>
        </a>
      </li>`;

const statut = { instruire: 'À l\'étude', reserve: 'En réserve' };
const home = `
<section class="hero" aria-labelledby="hero-title">
  <div class="wrap hero-in">
    <div class="hero-copy">
      <h1 id="hero-title">${esc(site.nom)}</h1>
      <p class="hero-role">${esc(site.role)}, 18&nbsp;ans d'expérience.</p>
      <p class="hero-lead">Je construis des tableaux de bord et les chaînes de données qui les alimentent. Mon fil rouge&nbsp;: vérifier un chiffre avant qu'il arrive en comité de direction.</p>
      <div class="actions">
        <a class="btn btn-ink" href="#projets">Voir les projets</a>
        <a class="btn btn-ghost" href="${site.cv}" download>${icon.dl}Télécharger le CV</a>
      </div>
    </div>
    ${sceneHtml}
  </div>
</section>

<section class="block" id="projets" aria-labelledby="projets-title">
  <div class="wrap">
    <div class="block-head">
      <h2 id="projets-title">Projets</h2>
      <p>Neuf projets sur données fictives ou publiques. Chacun part d'une question métier, montre la démarche et donne des résultats mesurés.</p>
    </div>
    <div class="filter" role="group" aria-labelledby="filter-label">
      <p id="filter-label" class="filter-label">Filtrer par technologie, comme une sélection Qlik&nbsp;: les projets associés restent en blanc, les autres passent en gris.</p>
      <div class="chips">
        ${techs.map((t) => `<button type="button" class="chip" aria-pressed="false" data-tech="${esc(t)}">${esc(t)}</button>`).join('\n        ')}
      </div>
      <p class="filter-status" aria-live="polite"><span id="filter-count">${projets.length} projets</span> <button type="button" class="clear" hidden>Effacer la sélection</button></p>
    </div>
    <ul class="cards" role="list">${projets.map((p) => cardHtml(p)).join('')}
    </ul>

    <h3 class="sub-title">Autres dépôts</h3>
    <ul class="others" role="list">
      ${autres.map((o) => `<li><a href="${o.url}" rel="noopener"><span class="o-title">${esc(o.titre)} ${icon.ext}</span><span class="o-text">${esc(o.texte)}</span><span class="o-tags">${esc(o.tags)}</span></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>

<section class="block block-alt" id="mvp" aria-labelledby="mvp-title">
  <div class="wrap">
    <div class="block-head">
      <h2 id="mvp-title">MVP</h2>
      <p>Des produits nés de problèmes concrets de contrôle de gestion, de conformité et de pilotage. Chaque idée est qualifiée avant d'être construite&nbsp;; une seule passe en construction à la fois.</p>
    </div>
    <article class="feature">
      <a class="feature-img" href="projets/${mvpPhare.slug}.html" tabindex="-1" aria-hidden="true"><img src="assets/img/${mvpPhare.image}" alt="" width="640" height="400" loading="lazy" decoding="async"></a>
      <div class="feature-body">
        <p class="live"><span class="dot" aria-hidden="true"></span>Démo en ligne</p>
        <h3>${esc(mvpPhare.titre)}</h3>
        <p class="card-q">${esc(mvpPhare.question)}</p>
        <p>${esc(mvpPhare.reponse)} Pour les contrôleurs de gestion multi-sites et les directions financières.</p>
        <div class="actions">
          <a class="btn btn-ink" href="${mvpPhare.demo}" rel="noopener">Essayer la démo en ligne ${icon.ext}</a>
          <a class="btn btn-ghost" href="projets/${mvpPhare.slug}.html">Lire la fiche</a>
        </div>
      </div>
    </article>
    <h3 class="sub-title">Dans la file</h3>
    <div class="table-wrap">
      <table class="mvp-table">
        <caption class="sr-only">Idées de MVP qualifiées, avec leur statut</caption>
        <thead><tr><th scope="col">Problème à résoudre</th><th scope="col">Pour qui</th><th scope="col">Piste</th><th scope="col">Statut</th></tr></thead>
        <tbody>
          ${mvps.map((m) => `<tr><th scope="row"><span class="sector">${esc(m.secteur)}</span>${esc(m.probleme)}</th><td>${esc(m.pour)}</td><td>${esc(m.idee)}</td><td><span class="status status-${m.statut}">${statut[m.statut]}</span></td></tr>`).join('\n          ')}
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="block" id="competences" aria-labelledby="comp-title">
  <div class="wrap comp-grid">
    <div>
      <h2 id="comp-title">Compétences</h2>
      <p class="muted">Chaque compétence renvoie aux projets qui la montrent.</p>
      <dl class="skills">
        ${competences.map(([k, d, ps]) => `<div class="skill"><dt>${esc(k)}</dt><dd><span class="skill-d">${esc(d)}</span><span class="skill-p">${ps.map((s) => `<a href="projets/${s}.html">${esc(bySlug[s].titre)}</a>`).join('')}</span></dd></div>`).join('\n        ')}
      </dl>
    </div>
    <div>
      <h2>Parcours</h2>
      <p class="muted">Missions récentes en freelance. Le détail est dans le CV.</p>
      <ol class="timeline">
        ${parcours.map(([q, r, o, t]) => `<li><span class="t-when">${esc(q)}</span><span class="t-role">${esc(r)}</span><span class="t-org">${esc(o)}</span><span class="t-text">${esc(t)}</span></li>`).join('\n        ')}
      </ol>
      <a class="btn btn-ghost" href="${site.cv}" download>${icon.dl}Télécharger le CV complet</a>
    </div>
  </div>
</section>`;

writeFileSync(join(root, 'index.html'), page({ title: `${site.nom} · ${site.role}`, desc: site.description, base: '', body: home, canonical: site.url }));

/* ---------- Pages projet ---------- */
mkdirSync(join(root, 'projets'), { recursive: true });
const ordered = [...projets, mvpPhare];
ordered.forEach((p, i) => {
  const isMvp = p === mvpPhare;
  const next = isMvp ? projets[0] : ordered[i + 1];
  const buttons = [
    p.demo && `<a class="btn btn-ink" href="${p.demo}" rel="noopener">${esc(p.demoLabel || 'Essayer la démo en ligne')} ${icon.ext}</a>`,
    p.site && `<a class="btn btn-ghost" href="${p.site}" rel="noopener">Voir la présentation ${icon.ext}</a>`,
    p.code && `<a class="btn btn-ghost" href="${p.code}" rel="noopener">Voir le code sur GitHub ${icon.ext}</a>`,
  ].filter(Boolean).join('\n        ');
  const body = `
<article class="detail">
  <div class="wrap detail-head">
    <a class="crumb" href="../index.html#${isMvp ? 'mvp' : 'projets'}">${icon.back}${isMvp ? 'MVP' : 'Projets'}</a>
    <h1>${esc(p.titre)}</h1>
    <p class="d-q">${esc(p.question)}</p>
    <p class="d-a">${esc(p.reponse)}</p>
    <p class="d-tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</p>
    <div class="actions">
        ${buttons}
    </div>
  </div>
  <div class="wrap">
    <dl class="figures">
      ${p.chiffres.map(([v, l]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('\n      ')}
    </dl>
    <figure class="shot">
      <img src="../assets/img/${p.image}" alt="${esc(p.legende)}" width="1280" height="800" decoding="async">
      <figcaption>${esc(p.legende)}</figcaption>
    </figure>
    <div class="prose">
      <section><h2>Contexte</h2><p>${esc(p.contexte)}</p></section>
      <section><h2>Données</h2><p>${esc(p.donnees)}</p></section>
      <section><h2>Démarche</h2><ol class="steps">${p.demarche.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></section>
      <section><h2>Résultats</h2><ul class="results">${p.resultats.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></section>
      <section class="takeaway"><h2>Ce que j'en retiens</h2><p>${esc(p.retiens)}</p></section>
    </div>
    <nav class="next" aria-label="Projet suivant">
      <a href="${next.slug}.html"><span class="muted">Projet suivant</span><span class="next-title">${esc(next.titre)}</span></a>
    </nav>
  </div>
</article>`;
  writeFileSync(join(root, 'projets', `${p.slug}.html`), page({
    title: `${p.titre} · ${site.nom}`, desc: `${p.question} ${p.reponse}`, base: '../', body, canonical: `${site.url}projets/${p.slug}.html`,
  }));
});
console.log(`OK : index.html + ${ordered.length} pages projet, ${techs.length} technologies.`);
