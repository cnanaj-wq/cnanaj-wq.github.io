// Génère index.html et projets/*.html, en français et en anglais dans la même page.
// Usage : node src/build.mjs   (Node 18+, aucune dépendance)
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, projets, autres, mvpPhare, mvps, competences, parcours, familles } from './data.mjs';
import { siteEn, tagsEn, projetsEn, autresEn, mvpsEn, competencesEn, parcoursEn } from './data.en.mjs';
import { esc, L, LH, A } from './i18n.mjs';
import { sceneHtml } from './scene.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const all = [...projets, mvpPhare];
const bySlug = Object.fromEntries(all.map((p) => [p.slug, p]));
const en = (p) => projetsEn[p.slug] || {};
const fam = (t) => familles[t] || t;
const famsOf = (p) => [...new Set(p.tags.map(fam))];
const order = Object.values(familles);
const techs = [...new Set(projets.flatMap(famsOf))].sort((a, b) => projets.filter((p) => famsOf(p).includes(b)).length - projets.filter((p) => famsOf(p).includes(a)).length || order.indexOf(a) - order.indexOf(b));
const T = (t) => L(t, tagsEn[t]);

/* ---------- Gabarit commun ---------- */
const icon = {
  dl: '<svg aria-hidden="true" viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/></svg>',
  ext: '<svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3.5H3.5v9h9V10M9 3h4v4M13 3 7.5 8.5"/></svg>',
  back: '<svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 3.5 5.5 8l4.5 4.5"/></svg>',
  moon: '<svg class="i-moon" aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M16.5 12.4A7 7 0 0 1 7.6 3.5a7 7 0 1 0 8.9 8.9z"/></svg>',
  sun: '<svg class="i-sun" aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="3.6"/><path d="M10 1.8v2.1M10 16.1v2.1M1.8 10h2.1M16.1 10h2.1M4.2 4.2l1.5 1.5M14.3 14.3l1.5 1.5M4.2 15.8l1.5-1.5M14.3 5.7l1.5-1.5"/></svg>',
};

function page({ title, titleEn, desc, base, body, canonical, scene = false }) {
  return `<!DOCTYPE html>
<html lang="fr" data-lang="fr" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; style-src-attr 'unsafe-inline'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'">
<meta name="color-scheme" content="light dark">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/ibm-plex-sans-condensed-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<script src="${base}assets/js/prefs.js"></script>
<link rel="stylesheet" href="${base}assets/css/site.css">
<script src="${base}assets/vendor/motion.js" defer></script>
<script src="${base}assets/js/site.js" defer></script>${scene ? `\n<script src="${base}assets/js/scene.js" defer></script>` : ''}
</head>
<body data-title-fr="${esc(title)}" data-title-en="${esc(titleEn)}">
<a class="skip" href="#contenu">${L('Aller au contenu', 'Skip to content')}</a>
<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="${base}index.html" ${A('aria-label', `${site.nom}, accueil`, `${site.nom}, home`)}>${L('Du besoin métier au produit Data', 'From business need to data product')}</a>
    <nav ${A('aria-label', 'Sections', 'Sections')}>
      <a href="${base}index.html#projets">${L('Projets', 'Projects')}</a>
      <a href="${base}index.html#mvp">MVP</a>
      <a href="${base}index.html#competences">${L('Compétences', 'Skills')}</a>
      <a href="${base}index.html#parcours">${L('Parcours', 'Experience')}</a>
      <a href="${base}index.html#contact">Contact</a>
      <a class="btn btn-small" href="${base}${site.cv}" download ${A('aria-label', 'Télécharger le CV (PDF)', 'Download the CV (PDF, in French)')}>${icon.dl}<span>CV</span></a>
      <button type="button" class="icon-btn" id="theme-toggle" aria-pressed="false" ${A('aria-label', 'Mode sombre', 'Dark mode')}>${icon.moon}${icon.sun}</button>
      <div class="lang-switch" role="group" ${A('aria-label', 'Langue', 'Language')}>
        <button type="button" data-set-lang="fr" aria-pressed="true" ${A('aria-label', 'Français', 'French')}>FR</button>
        <button type="button" data-set-lang="en" aria-pressed="false" ${A('aria-label', 'Anglais', 'English')}>EN</button>
      </div>
    </nav>
  </div>
</header>
<main id="contenu">
${body}
</main>
<footer class="foot" id="contact">
  <div class="wrap foot-in">
    <div>
      <h2>${L('Parlons de votre prochain projet data.', "Let's talk about your next data project.")}</h2>
      <p>${L(
    "Migration BI, plateforme Qlik Sense, fiabilité des chiffres publiés : je suis disponible en freelance, en hybride ou à distance depuis l'Île-de-France.",
    'BI migration, Qlik Sense platform, reliable published figures: I am available as a freelancer, hybrid or remote from the Paris region.',
  )}</p>
    </div>
    <ul class="contact-list">
      <li><a href="${site.linkedin}" rel="noopener">LinkedIn ${icon.ext}</a></li>
      <li><a href="${site.github}" rel="noopener">GitHub ${icon.ext}</a></li>
      <li><a href="${base}${site.cv}" download>${L('Télécharger le CV (PDF)', 'Download the CV (PDF, in French)')} ${icon.dl}</a></li>
    </ul>
  </div>
  <div class="wrap foot-note"><p>${L(
    "Les démonstrations utilisent des données fictives ou publiques. Aucun cookie, aucune mesure d'audience : la langue et le thème choisis restent dans votre navigateur.",
    'The demos use fictitious or public data. No cookies, no analytics: the language and theme you choose stay in your browser.',
  )}</p></div>
</footer>
</body>
</html>
`;
}

/* ---------- Accueil ---------- */
const cardHtml = (p) => {
  const e = en(p);
  return `
      <li class="card" data-tags="${esc(famsOf(p).join('|'))}">
        <a class="card-link" href="projets/${p.slug}.html">
          <span class="card-img"><img src="assets/img/${p.image}" alt="" width="640" height="400" loading="lazy" decoding="async"></span>
          <span class="card-body">
            <span class="card-title">${L(p.titre, e.titre)}</span>
            <span class="card-q">${L(p.question, e.question)}</span>
            <span class="card-a">${L(p.reponse, e.reponse)}</span>
            <span class="card-tags">${p.tags.map((t) => `<span class="tag" data-tag="${esc(fam(t))}">${T(t)}</span>`).join('')}</span>
            ${p.demo ? `<span class="live"><span class="dot" aria-hidden="true"></span>${p.demoLabel ? L('Site en ligne', 'Live site') : L('Démo en ligne', 'Live demo')}</span>` : p.code ? `<span class="live live-code">${L('Code source', 'Source code')}</span>` : `<span class="live live-code">${L('Dépôt privé', 'Private repository')}</span>`}
          </span>
        </a>
      </li>`;
};

const statut = { instruire: ['À l\'étude', 'Under study'], reserve: ['En réserve', 'On hold'] };
const eF = en(mvpPhare);
const home = `
<section class="hero" aria-labelledby="hero-title">
  <div class="wrap hero-in">
    <div class="hero-copy">
      <h1 id="hero-title">${esc(site.nom)}</h1>
      <p class="hero-role">${L('Lead BI & Data | Agentic & Automation IA', 'Lead BI & Data | Agentic AI & Automation')}</p>
      <p class="hero-areas">Analytics Engineering · Data Engineering · Agentic AI</p>
    </div>
    <div class="hero-side">
      <p class="hero-lead">${L(
    "Je transforme des problématiques métier en produits Data, de l'expression du besoin à la mise en production.",
    'I turn business problems into data products, from requirements to production.',
  )}</p>
      <p class="hero-text">${LH(
    "Fort de 18&nbsp;ans d'expérience dans le décisionnel, dont plus de 10&nbsp;ans sur QlikView et Qlik&nbsp;Sense, je conçois des applications analytiques, développe des pipelines de données et automatise les processus de contrôle. J'ai une forte appétence pour l'IA générative et l'IA agentique, et l'envie d'explorer leurs applications dans les environnements Data.",
    'With 18&nbsp;years of experience in business intelligence, including 10+&nbsp;years on QlikView and Qlik&nbsp;Sense, I design analytics applications, build data pipelines and automate control processes. I have a strong interest in generative and agentic AI, and a drive to explore how they apply to data environments.',
  )}</p>
      <p class="hero-text">${L(
    "Mon fil rouge : fiabiliser la donnée avant qu'elle ne serve à prendre une décision, qu'elle soit exploitée par un humain ou par une IA.",
    'My common thread: making data reliable before it is used to make a decision, whether by a person or by an AI.',
  )}</p>
      <div class="actions">
        <a class="btn btn-ink" href="#projets">${L('Découvrir mes projets', 'Explore my projects')}</a>
        <a class="btn btn-ghost" href="${site.cv}" download>${icon.dl}${L('Télécharger mon CV', 'Download my CV')}</a>
      </div>
    </div>
  </div>
  <div class="wrap">${sceneHtml()}</div>
</section>

<section class="block" id="projets" aria-labelledby="projets-title">
  <div class="wrap">
    <div class="block-head block-head-big">
      <h2 id="projets-title"><span class="big-n">${projets.length}</span> ${L('projets', 'projects')}</h2>
      <p>${L(
    "Sur données fictives ou publiques. Chacun part d'une question métier, montre la démarche et donne des résultats mesurés.",
    'On fictitious or public data. Each one starts from a business question, shows the approach and gives measured results.',
  )}</p>
    </div>
    <div class="filter" role="group" aria-labelledby="filter-label">
      <p id="filter-label" class="filter-label">${LH(
    'Filtrer par technologie ou par domaine, comme une sélection Qlik&nbsp;: les projets associés remontent en tête, en blanc&nbsp;; les autres passent après, en gris.',
    'Filter by technology or field, like a Qlik selection: associated projects move to the top, in white; the others follow, in grey.',
  )}</p>
      <div class="chips">
        ${techs.map((t) => { const n = projets.filter((p) => famsOf(p).includes(t)).length; return `<button type="button" class="chip" aria-pressed="false" data-tech="${esc(t)}"><span class="chip-name">${T(t)}</span><span class="chip-n" ${A('aria-label', `, ${n} projets`, `, ${n} projects`)}>${n}</span></button>`; }).join('\n        ')}
      </div>
      <p class="filter-status" aria-live="polite"><span id="filter-count" data-total="${projets.length}">${L(`${projets.length} projets`, `${projets.length} projects`)}</span> <button type="button" class="clear" hidden>${L('Effacer la sélection', 'Clear selection')}</button></p>
    </div>
    <ul class="cards" role="list">${projets.map(cardHtml).join('')}
    </ul>

    <h3 class="sub-title">${L('Autres dépôts', 'Other repositories')}</h3>
    <ul class="others" role="list">
      ${autres.map((o, i) => `<li><a href="${o.url}" rel="noopener"><span class="o-title">${L(o.titre, autresEn[i].titre)} ${icon.ext}</span><span class="o-text">${L(o.texte, autresEn[i].texte)}</span><span class="o-tags">${esc(o.tags)}</span></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>

<section class="block block-alt" id="mvp" aria-labelledby="mvp-title">
  <div class="wrap">
    <div class="block-head">
      <h2 id="mvp-title">MVP</h2>
      <p>${LH(
    "Des produits nés de problèmes concrets de contrôle de gestion, de conformité et de pilotage. Chaque idée est qualifiée avant d'être construite&nbsp;; une seule passe en construction à la fois.",
    'Products born from concrete problems in management control, compliance and steering. Each idea is qualified before it is built; only one is built at a time.',
  )}</p>
    </div>
    <article class="feature">
      <a class="feature-img" href="projets/${mvpPhare.slug}.html" tabindex="-1" aria-hidden="true"><img src="assets/img/${mvpPhare.image}" alt="" width="640" height="400" loading="lazy" decoding="async"></a>
      <div class="feature-body">
        <p class="live"><span class="dot" aria-hidden="true"></span>${L('Démo en ligne', 'Live demo')}</p>
        <h3>${esc(mvpPhare.titre)}</h3>
        <p class="card-q">${L(mvpPhare.question, eF.question)}</p>
        <p>${L(`${mvpPhare.reponse} Pour les contrôleurs de gestion multi-sites et les directions financières.`, `${eF.reponse} For multi-site financial controllers and finance departments.`)}</p>
        <div class="actions">
          <a class="btn btn-ink" href="${mvpPhare.demo}" rel="noopener">${L('Essayer la démo en ligne', 'Try the live demo')} ${icon.ext}</a>
          <a class="btn btn-ghost" href="projets/${mvpPhare.slug}.html">${L('Lire la fiche', 'Read the case study')}</a>
        </div>
      </div>
    </article>
    <h3 class="sub-title">Backlog</h3>
    <div class="table-wrap">
      <table class="mvp-table">
        <caption class="sr-only">${L('Backlog des idées de MVP qualifiées, avec leur statut', 'Backlog of qualified MVP ideas, with their status')}</caption>
        <thead><tr><th scope="col">${L('Problème à résoudre', 'Problem to solve')}</th><th scope="col">${L('Pour qui', 'For whom')}</th><th scope="col">${L('Piste', 'Approach')}</th><th scope="col">${L('Statut', 'Status')}</th></tr></thead>
        <tbody>
          ${mvps.map((m, i) => { const e = mvpsEn[i]; return `<tr><th scope="row"><span class="sector">${L(m.secteur, e[0])}</span>${L(m.probleme, e[1])}</th><td>${L(m.pour, e[2])}</td><td>${L(m.idee, e[3])}</td><td><span class="status status-${m.statut}">${L(...statut[m.statut])}</span></td></tr>`; }).join('\n          ')}
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="block" id="competences" aria-labelledby="comp-title">
  <div class="wrap comp-grid">
    <div>
      <h2 id="comp-title">${L('Compétences', 'Skills')}</h2>
      <p class="muted">${L('Chaque compétence renvoie aux projets qui la montrent et à mes articles LinkedIn.', 'Each skill links to the projects that show it and to my LinkedIn articles.')}</p>
      <dl class="skills">
        ${competences.map(([k, d, ps, arts], i) => `<div class="skill"><dt>${L(k, competencesEn[i][0])}</dt><dd><span class="skill-d">${L(d, competencesEn[i][1])}</span><span class="skill-p">${ps.map((s) => `<a href="projets/${s}.html">${L(bySlug[s].titre, en(bySlug[s]).titre)}</a>`).join('')}</span>${arts ? `<span class="skill-a">${L('À lire :', 'Read (in French):')} ${arts.map(([t, u]) => `<a href="${u}" hreflang="fr" target="_blank" rel="noopener">${t}</a>`).join('')}</span>` : ''}</dd></div>`).join('\n        ')}
      </dl>
    </div>
    <div>
      <h2 id="parcours">${L('Parcours', 'Experience')}</h2>
      <p class="muted">${L('Missions récentes en freelance. Le détail est dans le CV.', 'Recent freelance assignments. Details are in the CV.')}</p>
      <ol class="timeline">
        ${parcours.map(([q, r, o, t], i) => { const e = parcoursEn[i]; return `<li><span class="t-when">${L(q, e[0])}</span><span class="t-role">${L(r, e[1])}</span><span class="t-org">${L(o, e[2])}</span><span class="t-text">${L(t, e[3])}</span></li>`; }).join('\n        ')}
      </ol>
      <a class="btn btn-ghost" href="${site.cv}" download>${icon.dl}${L('Télécharger le CV complet', 'Download the full CV (in French)')}</a>
    </div>
  </div>
</section>`;

writeFileSync(join(root, 'index.html'), page({
  title: `${site.nom} · ${site.role}`, titleEn: `${site.nom} · ${siteEn.role}`,
  desc: site.description, base: '', body: home, canonical: site.url, scene: true,
}));

/* ---------- Pages projet ---------- */
// Chaîne d'étapes réussies (champ facultatif « chaine » d'un projet), toujours sur fond blanc.
const chaineHtml = (c, e = c) => `
    <figure class="flow">
      <div class="flow-card">
        <div class="flow-head">
          <p class="flow-title">${L(c.titre, e.titre)}</p>
          <p class="flow-total"><strong>${L(c.total, e.total)}</strong> ${L(c.totalLib, e.totalLib)}</p>
        </div>
        <ol class="flow-steps">
          ${c.etapes.map(([n, t, s], k) => `<li style="--i:${k}"><span class="flow-dot"><svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5 6.7 11.5 12.5 5"/></svg><span class="sr-only">${L('Réussie : ', 'Passed: ')}</span></span><span class="flow-name">${L(n, e.etapes[k][0])}</span><span class="flow-text">${L(t, e.etapes[k][1])}</span><span class="flow-time">${L(s, e.etapes[k][2])}</span></li>`).join('\n          ')}
        </ol>
      </div>
      <figcaption>${L(c.legende, e.legende)}</figcaption>
    </figure>`;
mkdirSync(join(root, 'projets'), { recursive: true });
const ordered = [...projets, mvpPhare];
ordered.forEach((p, i) => {
  const e = en(p);
  const isMvp = p === mvpPhare;
  const next = isMvp ? projets[0] : ordered[i + 1];
  const buttons = [
    p.demo && `<a class="btn btn-ink" href="${p.demo}" rel="noopener">${p.demoLabel ? L(p.demoLabel, e.demoLabel) : L('Essayer la démo en ligne', 'Try the live demo')} ${icon.ext}</a>`,
    p.site && `<a class="btn btn-ghost" href="${p.site}" rel="noopener">${L('Voir la présentation', 'See the presentation')} ${icon.ext}</a>`,
    p.code && `<a class="btn btn-ghost" href="${p.code}" rel="noopener">${L('Voir le code sur GitHub', 'See the code on GitHub')} ${icon.ext}</a>`,
    !p.code && !isMvp && `<span class="private-note">${L('Dépôt privé : code présenté sur demande', 'Private repository: code shown on request')}</span>`,
  ].filter(Boolean).join('\n        ');
  const ech = e.chiffres || [];
  const body = `
<article class="detail">
  <div class="wrap detail-head">
    <a class="crumb" href="../index.html#${isMvp ? 'mvp' : 'projets'}">${icon.back}${isMvp ? 'MVP' : L('Projets', 'Projects')}</a>
    <h1>${L(p.titre, e.titre)}</h1>
    <p class="d-q">${L(p.question, e.question)}</p>
    <p class="d-a">${L(p.reponse, e.reponse)}</p>
    <p class="d-tags">${p.tags.map((t) => `<span class="tag">${T(t)}</span>`).join('')}</p>
    <div class="actions">
        ${buttons}
    </div>
  </div>
  <div class="wrap">
    <dl class="figures">
      ${p.chiffres.map(([v, l], k) => `<div><dt>${L(l, ech[k]?.[1])}</dt><dd>${L(v, ech[k]?.[0])}</dd></div>`).join('\n      ')}
    </dl>
    <figure class="shot">
      <img src="../assets/img/${p.image}" ${A('alt', p.legende, e.legende)} width="1280" height="800" decoding="async">
      <figcaption>${L(p.legende, e.legende)}</figcaption>
    </figure>${p.chaine ? chaineHtml(p.chaine, e.chaine) : ''}
    <div class="prose">
      <section><h2>${L('Contexte', 'Context')}</h2><p>${L(p.contexte, e.contexte)}</p></section>
      <section><h2>${L('Données', 'Data')}</h2><p>${L(p.donnees, e.donnees)}</p></section>
      <section><h2>${L('Démarche', 'Approach')}</h2><ol class="steps">${p.demarche.map((s, k) => `<li>${L(s, e.demarche?.[k])}</li>`).join('')}</ol></section>
      <section><h2>${L('Résultats', 'Results')}</h2><ul class="results">${p.resultats.map((s, k) => `<li>${L(s, e.resultats?.[k])}</li>`).join('')}</ul></section>
      <section class="takeaway"><h2>${L('Ce que j\'en retiens', 'What I take away')}</h2><p>${L(p.retiens, e.retiens)}</p></section>
    </div>
    <nav class="next" ${A('aria-label', 'Projet suivant', 'Next project')}>
      <a href="${next.slug}.html"><span class="muted">${L('Projet suivant', 'Next project')}</span><span class="next-title">${L(next.titre, en(next).titre)}</span></a>
    </nav>
  </div>
</article>`;
  writeFileSync(join(root, 'projets', `${p.slug}.html`), page({
    title: `${p.titre} · ${site.nom}`, titleEn: `${e.titre || p.titre} · ${site.nom}`,
    desc: `${p.question} ${p.reponse}`, base: '../', body, canonical: `${site.url}projets/${p.slug}.html`,
  }));
});

// Contrôle : aucun texte anglais manquant pour les projets.
const missing = ordered.filter((p) => !projetsEn[p.slug]).map((p) => p.slug);
if (missing.length) { console.error('Traduction manquante :', missing.join(', ')); process.exit(1); }
console.log(`OK : index.html + ${ordered.length} pages projet, ${techs.length} technologies, FR et EN.`);
