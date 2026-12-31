<p align="center">
  <a href="https://cnanaj-wq.github.io/"><img src="img/entete.png" alt="Portfolio de Cédric NANA : projets BI et data, MVP et CV" width="820"></a>
</p>

<h1 align="center">Mes projets BI et data, au même endroit</h1>

<p align="center">
  Le portfolio de Cédric NANA, consultant senior BI &amp; Data et expert Qlik : 24 projets avec leur démo, 12 MVP et le CV, sur une seule page.
</p>

<p align="center">
  <strong>Français</strong> · <a href="README.en.md">English</a>
</p>

<p align="center">
  <img alt="Licence : code MIT, contenus réservés" src="https://img.shields.io/badge/licence-MIT%20%2B%20contenus%20r%C3%A9serv%C3%A9s-13233a">
  <img alt="Site statique HTML, CSS et JavaScript" src="https://img.shields.io/badge/site-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-2b4a73">
  <img alt="Aucune dépendance externe" src="https://img.shields.io/badge/ressources%20externes-0-1d7f46">
  <img alt="Dernier commit" src="https://img.shields.io/github/last-commit/cnanaj-wq/cnanaj-wq.github.io?label=mise%20%C3%A0%20jour">
</p>

<p align="center">
  <a href="https://cnanaj-wq.github.io/">Voir le site</a> ·
  <a href="https://cnanaj-wq.github.io/#projets">Projets</a> ·
  <a href="https://cnanaj-wq.github.io/#mvp">MVP</a> ·
  <a href="assets/CV_Cedric_NANA.pdf">CV</a> ·
  <a href="#démarrage-rapide">Démarrage</a> ·
  <a href="CHANGELOG.md">Nouveautés</a>
</p>

## Démarrage rapide

Prérequis : Node.js 18 ou plus récent, Python 3 pour servir les fichiers.

```powershell
git clone https://github.com/cnanaj-wq/cnanaj-wq.github.io.git
cd cnanaj-wq.github.io
python -m http.server 8000
```

Ouvrir http://localhost:8000 : la page d'accueil s'affiche avec la scène animée, les 24 projets et le volet MVP.

## Choisis ta prochaine étape

| Tu veux… | Va ici |
|---|---|
| Parcourir les projets et ouvrir leurs démos | [cnanaj-wq.github.io/#projets](https://cnanaj-wq.github.io/#projets) |
| Voir les MVP, dont Finance Check | [cnanaj-wq.github.io/#mvp](https://cnanaj-wq.github.io/#mvp) |
| Lire une fiche projet complète | [Qlik Cloud orchestré par Airflow](https://cnanaj-wq.github.io/projets/qlik-airflow.html) |
| Télécharger le CV | [assets/CV_Cedric_NANA.pdf](assets/CV_Cedric_NANA.pdf) |
| Modifier un texte du site | [src/data.mjs](src/data.mjs), puis `node src/build.mjs` |
| Me contacter | [LinkedIn](https://www.linkedin.com/in/c%C3%A9dric-nana-68466a28/) |

## Pourquoi ce portfolio

Mes projets étaient publiés sur une dizaine de sites GitHub Pages séparés, sans page d'accueil : un recruteur ou un client devait savoir où chercher. Ce dépôt les réunit sur une seule adresse, avec la même lecture pour chacun : une question métier, la démarche, des résultats mesurés et un lien vers la démo.

## Ce qu'il y a dedans

| Élément | Nombre | Où |
|---|---|---|
| Fiches projet (contexte, données, démarche, résultats, ce que j'en retiens) | 24 | [projets/](projets/) |
| Autres dépôts présentés | 3 | section « Autres dépôts » |
| MVP : Finance Check, en démo en ligne, et idées qualifiées | 1 + 11 | section « MVP », [fiche Finance Check](projets/finance-check.html) |
| Familles de technologies dans le filtre | 16 | [src/data.mjs](src/data.mjs) |
| Ressources chargées depuis un autre site | 0 | vérifié par [scripts/verifier.mjs](scripts/verifier.mjs) |

<p align="center">
  <img src="img/projets.png" alt="La grille des projets filtrée sur Qlik : 5 projets associés sur 9, les autres technologies en gris" width="820">
</p>

Le filtre fonctionne comme une sélection Qlik : la technologie choisie passe en vert, les projets associés restent en blanc, les autres passent en gris.

## Architecture

```mermaid
flowchart LR
  D["src/data.mjs<br/>projets, MVP, compétences"] --> B["src/build.mjs<br/>génération"]
  B --> I["index.html"]
  B --> P["projets/*.html"]
  A["assets/<br/>CSS, JS, polices, captures"] --> I
  A --> P
  I --> V["scripts/verifier.mjs<br/>contrôle à chaque push"]
  P --> V
  V --> G["GitHub Pages<br/>cnanaj-wq.github.io"]
```

Le contenu vit dans un seul fichier. Le script de génération produit des pages HTML statiques, lisibles sans JavaScript ; le JavaScript n'ajoute que le filtre et l'animation.

## Plan du dépôt

```text
index.html               page d'accueil générée
projets/                 une page par projet, générée
src/data.mjs             tout le contenu du site
src/build.mjs            génère index.html et projets/ (Node, aucune dépendance)
scripts/verifier.mjs     liens, ressources externes, pages à jour
assets/css/site.css      thème : couleurs, typographie, espacements
assets/js/prefs.js       langue et thème appliqués avant l'affichage
assets/js/site.js        bascule FR/EN, thème clair/sombre, filtre des projets
assets/js/scene.js       scène 3D, caméra, flux et tableau de bord en direct
src/data.en.mjs          version anglaise du contenu
src/scene.mjs            volumes de la scène 3D
assets/vendor/           Motion, bibliothèque d'animation (MIT)
assets/fonts/            IBM Plex Sans (SIL OFL)
assets/img/              captures des démos
img/                     visuels de ce README
.github/                 contrôle automatique, modèles d'issue et de pull request
```

## Limites

- Les captures des démos sont figées au 15/12/2026 (plus récentes pour les trois derniers projets ajoutés) ; elles ne suivent pas les évolutions des sites de chaque projet.
- Les chiffres des fiches viennent des README des projets : ils se vérifient dans chaque dépôt, pas dans celui-ci.
- La rubrique « Ce que j'en retiens » est un point de vue personnel, pas une mesure.
- La version anglaise est une traduction maison relue, pas une traduction professionnelle ; le CV reste en français.
- La scène 3D utilise le CSS 3D du navigateur : les très vieux navigateurs l'affichent mal.

## Nouveautés

- **Non publié** : trois projets de plus, QlikView Assurance CI/CD, Technology Spend Intelligence et Qlik Cloud FinOps & Observability ; site en français et en anglais ; mode sombre ; scène 3D orientable avec arches Quality Gate et tableau de bord en direct ; nouvelle ouverture ; contrôle automatique du site.
- **2026-12-15 · v1.0.0** : première version, 9 projets, volet MVP, filtre par technologie, CV.

Historique complet : [CHANGELOG.md](CHANGELOG.md).

## Contribuer, sécurité, licence

[Contribuer](CONTRIBUTING.md) · [Signaler un problème de sécurité](SECURITY.md) · Code sous licence [MIT](LICENSE) ; textes, captures et CV : tous droits réservés.

## Auteur

**Cédric NANA** · Consultant senior BI &amp; Data, expert Qlik, 18 ans d'expérience · [LinkedIn](https://www.linkedin.com/in/c%C3%A9dric-nana-68466a28/) · [GitHub](https://github.com/cnanaj-wq)
