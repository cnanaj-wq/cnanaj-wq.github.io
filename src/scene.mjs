// Scène d'ouverture : écosystème de données en CSS 3D, sans bibliothèque.
// Le plan (x vers la droite, y vers l'avant, z vers le haut) mesure W × D pixels.
// Les volumes sont générés ici ; assets/js/scene.js fait circuler les flux, pilote la caméra
// et remplit le tableau de bord.
import { esc, L, A } from './i18n.mjs';

export const W = 1240, D = 560;

// Volume : x, y = coin arrière gauche ; z0 = base ; w, d, h = dimensions.
function cub(x, y, z0, w, d, h, cls, attrs = '') {
  return `<div class="cub ${cls}" style="--x:${x}px;--y:${y}px;--z:${z0}px;--w:${w}px;--d:${d}px;--h:${h}px"${attrs}>` +
    '<i class="fc f-top"></i><i class="fc f-front"></i><i class="fc f-back"></i><i class="fc f-left"></i><i class="fc f-right"></i></div>';
}
// Panneau toujours tourné vers la caméra, ancré par le milieu de son bord bas au point (x, y, z).
function board(x, y, z, inner, cls = '') {
  return `<div class="bb ${cls}" style="--x:${x}px;--y:${y}px;--z:${z}px"><div class="bb-in">${inner}</div></div>`;
}
const tag = (fr, en, cls = '') => `<span class="tagline ${cls}">${L(fr, en)}</span>`;
const tagB = (bFr, bEn, fr, en, cls = '') => `<span class="tagline ${cls}"><b>${L(bFr, bEn)}</b> ${L(fr, en)}</span>`;
const fileIcon = (ext) => `<span class="doc doc-${ext.toLowerCase()}"><span class="doc-ext">${ext}</span></span>`;
const apiIcon = () => `<span class="src-ico"><span class="api-ico">{ }</span><span class="src-name">API</span></span>`;
const crmIcon = () => `<span class="src-ico"><svg viewBox="0 0 40 40" class="crm-ico" aria-hidden="true"><rect x="3" y="6" width="34" height="28" rx="4"/><circle cx="15" cy="18" r="5"/><path d="M7 30c1.5-4.5 4.5-6.5 8-6.5s6.5 2 8 6.5M25 15h8M25 21h8" fill="none"/></svg><span class="src-name">CRM</span></span>`;
const cloudIcon = (label) => `<span class="src-ico"><svg viewBox="0 0 120 64" class="cloud-ico" aria-hidden="true"><path d="M30 58h62a20 20 0 0 0 2-40 28 28 0 0 0-53-6A22 22 0 0 0 30 58z"/></svg><span class="src-name">${label}</span></span>`;
const dbIcon = (name) => `<span class="db"><svg viewBox="0 0 40 48" aria-hidden="true"><ellipse cx="20" cy="8" rx="17" ry="6"/><path d="M3 8v32c0 3.3 7.6 6 17 6s17-2.7 17-6V8"/><path d="M3 19c0 3.3 7.6 6 17 6s17-2.7 17-6M3 30c0 3.3 7.6 6 17 6s17-2.7 17-6" fill="none"/></svg><span class="db-name">${name}</span></span>`;

// Positions partagées avec le moteur d'animation (data-plan).
export const plan = {
  sources: [
    { kind: 'CSV', x: 80, y: 120 }, { kind: 'XLSX', x: 80, y: 225 }, { kind: 'XML', x: 80, y: 330 }, { kind: 'JSON', x: 80, y: 435 },
    { kind: 'API', x: 210, y: 110 }, { kind: 'DB', x: 210, y: 220 }, { kind: 'CRM', x: 210, y: 330 }, { kind: 'CLOUD', x: 210, y: 440 },
  ],
  bronze: { x: 410, z: 22 }, silver: { x: 640, z: 44 }, gate1: { x: 768, z: 44 },
  gold: { x: 880, z: 66 }, gate2: { x: 1008, z: 66 }, dash: { x: 1100, y: 280, z: 12 },
  laneMin: 170, laneMax: 390,
  bars: ['files', 'db', 'crm', 'api', 'cloud'],
};

const layer = (x, h, cls, name, fr, en) =>
  cub(x - 100, 100, 0, 200, 360, h, `layer ${cls}`) + board(x, 478, h, tagB(name, name, fr, en), 'lbl');

// Arche de contrôle qualité (Quality Gate), comme une arche d'arrivée de course :
// trois tranches d'un arc épais posées dans le plan vertical y-z, plus deux plots au sol.
const ARCH = '<svg viewBox="0 0 200 336" preserveAspectRatio="none" aria-hidden="true">' +
  '<path class="arch-band" d="M0 0A200 168 0 0 1 0 336L0 304A170 136 0 0 0 0 32Z"/>' +
  '<path class="arch-line" d="M0 13A188 155 0 0 1 0 323" fill="none"/></svg>';
const gate = (x, n, fr, en, id) =>
  `<div class="arch" id="${id}" style="--x:${x - 9}px;--y:112px">` +
  [0, 9, 18].map((o) => `<div class="arch-face" style="--o:${o}px">${ARCH}</div>`).join('') + '</div>' +
  cub(x - 16, 104, 0, 32, 30, 10, 'arch-foot') + cub(x - 16, 418, 0, 32, 30, 10, 'arch-foot') +
  board(x, 278, 212, `<span class="qg-badge"><b>QG ${n}</b><small>${L(fr, en)}</small></span>`, 'lbl');

function dashPanel() {
  const kpi = (id, fr, en, v) => `<div class="kpi"><span class="kpi-l">${L(fr, en)}</span><span class="kpi-v" id="${id}">${v}</span></div>`;
  return `<aside class="dash" id="dash" ${A('aria-label', 'Tableau de bord alimenté par la scène', 'Dashboard fed by the scene')}>
  <div class="dash-head"><b>${L('Tableau de bord', 'Dashboard')}</b><span>${L('Données simulées, en direct', 'Simulated data, live')}</span></div>
  <div class="kpis">
    ${kpi('k-rows', 'Lignes publiées', 'Rows published', '0')}
    ${kpi('k-qual', 'Taux de qualité', 'Quality rate', '—')}
    ${kpi('k-rej', 'Lots rejetés', 'Batches rejected', '0')}
    ${kpi('k-fresh', 'Fraîcheur', 'Freshness', '—')}
  </div>
  <div class="charts">
    <figure class="chart"><figcaption>${L('Qualité, cible 95 %', 'Quality, 95% target')}</figcaption>
      <svg viewBox="0 0 120 70" class="gauge" aria-hidden="true"><path class="g-bg" d="M12 62a48 48 0 0 1 96 0"/><path class="g-val" id="g-val" d="M12 62a48 48 0 0 1 96 0" pathLength="100" stroke-dasharray="0 100"/><line class="g-target" x1="60" y1="8" x2="60" y2="22" transform="rotate(81 60 62)"/><text x="60" y="58" id="g-txt">—</text></svg></figure>
    <figure class="chart"><figcaption>${L('Dimensions qualité', 'Quality dimensions')}</figcaption>
      <svg viewBox="-64 -54 128 108" class="radar" aria-hidden="true"><g class="r-grid"></g><polygon class="r-val" id="r-val" points="0,0"/><g class="r-lbl"></g></svg></figure>
    <figure class="chart chart-wide"><figcaption>${L('Lignes publiées par source', 'Rows published by source')}</figcaption>
      <svg viewBox="0 0 240 64" class="bars" id="bars" aria-hidden="true"></svg></figure>
  </div>
  <table class="detail">
    <caption class="sr-only">${L('Derniers lots traités', 'Latest batches processed')}</caption>
    <thead><tr><th scope="col">${L('Heure', 'Time')}</th><th scope="col">${L('Lot', 'Batch')}</th><th scope="col" class="num">${L('Lignes', 'Rows')}</th><th scope="col">${L('Statut', 'Status')}</th></tr></thead>
    <tbody id="detail"><tr class="empty"><td colspan="4">${L('En attente du premier lot…', 'Waiting for the first batch…')}</td></tr></tbody>
  </table>
</aside>`;
}

export function sceneHtml() {
  const p = [];
  p.push('<div class="ground"></div>');
  // Sources : écosystème cloud de fichiers et de tables
  p.push(cub(30, 50, 0, 250, 460, 8, 'src-zone'));
  // Fichiers plats regroupés sur leur propre socle
  p.push(cub(40, 66, 8, 80, 420, 6, 'flat-zone'));
  const icons = { API: apiIcon(), DB: dbIcon(L('Base', 'Database')), CRM: crmIcon(), CLOUD: cloudIcon('Cloud') };
  plan.sources.forEach((s) => {
    if (icons[s.kind]) p.push(board(s.x, s.y, 8, icons[s.kind], 'src'));
    else p.push(cub(s.x - 28, s.y - 34, 14, 56, 68, 12, 'stack') + board(s.x, s.y, 26, fileIcon(s.kind), 'src'));
  });
  p.push(board(80, 62, 16, tag('Fichiers plats', 'Flat files', 'tag-flat'), 'lbl'));
  p.push(board(155, 528, 8, tagB('Sources', 'Sources', 'fichiers, API, bases, CRM, cloud', 'files, API, databases, CRM, cloud'), 'lbl'));
  // Trois couches : chargement, transformation, modèle
  p.push(layer(plan.bronze.x, plan.bronze.z, 'bronze', 'Bronze', 'chargement', 'load'));
  p.push(layer(plan.silver.x, plan.silver.z, 'silver', 'Silver', 'transformation', 'transform'));
  p.push(gate(plan.gate1.x, 1, 'chaîne de traitement', 'processing chain', 'gate1'));
  p.push(layer(plan.gold.x, plan.gold.z, 'gold', 'Gold', 'modèle', 'model'));
  p.push(gate(plan.gate2.x, 2, 'tableau de bord', 'dashboard', 'gate2'));
  // Tableau de bord : socle et une barre 3D par source, alimentées par les lots publiés
  p.push(cub(1060, 170, 0, 150, 220, 12, 'dash-base'));
  plan.bars.forEach((b, i) => p.push(cub(1120, 190 + i * 38, 12, 30, 26, 4, 'bar3d', ` id="b3-${b}"`)));
  p.push(board(1135, 400, 110, tag('Tableau de bord', 'Dashboard'), 'lbl'));
  // Gouvernance : un plan au-dessus de toute la chaîne, relié à chaque couche par le lignage
  p.push('<div class="roof" style="--x:300px;--y:90px;--z:300px;--w:780px;--d:380px"></div>');
  [[plan.bronze.x, plan.bronze.z], [plan.silver.x, plan.silver.z], [plan.gold.x, plan.gold.z]].forEach(([x, z]) => {
    p.push(`<div class="lineage" style="--x:${x}px;--y:280px;--z:${z}px;--h:${300 - z}px"><i></i></div>`);
  });
  const gov = [
    ['Catalogue', 'Catalogue'], ['Dictionnaire des KPI', 'KPI dictionary'], ['Lignage', 'Lineage'],
    ['Règles qualité', 'Quality rules'], ['Droits d\'accès', 'Access rights'], ['Journal d\'audit', 'Audit log'],
  ];
  gov.forEach(([fr, en], i) => p.push(board(330 + i * 150, 96, 300, `<span class="gov-chip">${L(fr, en)}</span>`, 'gov')));
  p.push(board(690, 96, 400, tagB('Gouvernance des données', 'Data governance', 'sur toute la chaîne', 'across the whole chain', 'tag-gov'), 'lbl'));
  p.push('<div class="flows" id="flows"></div>');

  return `
<figure class="stage3d" id="stage3d" aria-labelledby="scene-title">
  <figcaption class="scene-bar">
    <span id="scene-title" class="scene-title">${L('Une chaîne de données, du fichier reçu au tableau de bord', 'A data pipeline, from incoming file to dashboard')}</span>
    <span class="scene-help">${L('Faites glisser pour tourner autour de la scène. Clavier : flèches, + et −.', 'Drag to orbit the scene. Keyboard: arrows, + and −.')}</span>
  </figcaption>
  <div class="stage-grid">
    <div class="viewport" id="viewport" tabindex="0" role="img" ${A('aria-label', 'Scène 3D de la chaîne de données. Flèches pour tourner, + et − pour zoomer.', '3D scene of the data pipeline. Arrows to rotate, + and − to zoom.')} style="--yaw:-28deg;--pitch:58deg;--zoom:.5">
      <div class="world" id="world" data-plan="${esc(JSON.stringify(plan))}" style="--W:${W}px;--D:${D}px">${p.join('')}</div>
    </div>
    ${dashPanel()}
  </div>
  <div class="scene-ctrl" role="toolbar" ${A('aria-label', 'Commandes de la scène', 'Scene controls')}>
    <button type="button" data-cam="left" ${A('aria-label', 'Tourner à gauche', 'Rotate left')}>◀</button>
    <button type="button" data-cam="right" ${A('aria-label', 'Tourner à droite', 'Rotate right')}>▶</button>
    <button type="button" data-cam="up" ${A('aria-label', 'Vue plus haute', 'Higher view')}>▲</button>
    <button type="button" data-cam="down" ${A('aria-label', 'Vue plus rasante', 'Lower view')}>▼</button>
    <button type="button" data-cam="in" ${A('aria-label', 'Rapprocher', 'Zoom in')}>+</button>
    <button type="button" data-cam="out" ${A('aria-label', 'Éloigner', 'Zoom out')}>−</button>
    <button type="button" data-cam="top">${L('Vue de dessus', 'Top view')}</button>
    <button type="button" data-cam="side">${L('Vue de face', 'Front view')}</button>
    <button type="button" data-cam="reset">${L('Vue initiale', 'Reset view')}</button>
    <button type="button" id="flow-toggle" aria-pressed="false"><span class="ft-pause">${L('Pause', 'Pause')}</span><span class="ft-play">${L('Lecture', 'Play')}</span></button>
  </div>
  <p class="sr-only">${L(
    'Des fichiers plats (CSV, XLSX, XML, JSON), des appels d\'API et des tables issues d\'une base, d\'un CRM et du cloud passent par trois couches : bronze pour le chargement, silver pour la transformation, gold pour le modèle. Une première arche de contrôle qualité (Quality Gate QG 1) vérifie la chaîne de traitement, une seconde (QG 2) le tableau de bord ; les lots rejetés sont mis de côté. Le tableau de bord affiche quatre indicateurs, une jauge de qualité, un radar, un histogramme et le détail des derniers lots. Une couche de gouvernance couvre l\'ensemble.',
    'Flat files (CSV, XLSX, XML, JSON), API calls and tables from a database, a CRM and the cloud go through three layers: bronze to load, silver to transform, gold for the model. A first quality arch (Quality Gate QG 1) checks the processing chain, a second one (QG 2) the dashboard; rejected batches are set aside. The dashboard shows four indicators, a quality gauge, a radar, a bar chart and the latest batches. A governance layer covers the whole chain.',
  )}</p>
</figure>`;
}
