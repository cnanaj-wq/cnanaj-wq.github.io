<p align="center">
  <a href="https://cnanaj-wq.github.io/"><img src="img/entete.png" alt="Cédric NANA's portfolio: BI and data projects, MVPs and resume" width="820"></a>
</p>

<h1 align="center">My BI and data projects, in one place</h1>

<p align="center">
  Portfolio of Cédric NANA, senior BI &amp; Data consultant and Qlik expert: 23 projects with their demos, 12 MVPs and the resume, on a single page.
</p>

<p align="center">
  <a href="README.md">Français</a> · <strong>English</strong>
</p>

<p align="center">
  <img alt="License: MIT code, content reserved" src="https://img.shields.io/badge/license-MIT%20%2B%20content%20reserved-13233a">
  <img alt="Static site in HTML, CSS and JavaScript" src="https://img.shields.io/badge/site-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-2b4a73">
  <img alt="No external resources" src="https://img.shields.io/badge/external%20resources-0-1d7f46">
  <img alt="Last commit" src="https://img.shields.io/github/last-commit/cnanaj-wq/cnanaj-wq.github.io?label=updated">
</p>

<p align="center">
  <a href="https://cnanaj-wq.github.io/">Open the site</a> ·
  <a href="https://cnanaj-wq.github.io/#projets">Projects</a> ·
  <a href="https://cnanaj-wq.github.io/#mvp">MVPs</a> ·
  <a href="assets/CV_Cedric_NANA.pdf">Resume</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

> The site is available in French and English: use the FR / EN switch in the header, or open https://cnanaj-wq.github.io/?lang=en.

## Quick start

Requirements: Node.js 18 or later, Python 3 to serve the files.

```powershell
git clone https://github.com/cnanaj-wq/cnanaj-wq.github.io.git
cd cnanaj-wq.github.io
python -m http.server 8000
```

Open http://localhost:8000: the home page shows the animated scene, the 23 projects and the MVP section.

## Choose your next step

| You want to… | Go to |
|---|---|
| Browse the projects and open their demos | [cnanaj-wq.github.io/#projets](https://cnanaj-wq.github.io/#projets) |
| See the MVPs, including Finance Check | [cnanaj-wq.github.io/#mvp](https://cnanaj-wq.github.io/#mvp) |
| Read a full project page | [Qlik Cloud orchestrated by Airflow](https://cnanaj-wq.github.io/projets/qlik-airflow.html) |
| Download the resume (French) | [assets/CV_Cedric_NANA.pdf](assets/CV_Cedric_NANA.pdf) |
| Edit the site content | [src/data.mjs](src/data.mjs), then `node src/build.mjs` |
| Get in touch | [LinkedIn](https://www.linkedin.com/in/c%C3%A9dric-nana-68466a28/) |

## Why this portfolio

My projects were published on about ten separate GitHub Pages sites with no home page: a recruiter or client had to know where to look. This repository brings them together at one address, with the same reading for each: a business question, the approach, measured results and a link to the demo.

## What's inside

| Item | Count | Where |
|---|---|---|
| Project pages (context, data, approach, results, takeaways) | 23 | [projets/](projets/) |
| Other repositories listed | 3 | "Autres dépôts" section |
| MVPs: Finance Check with a live demo, plus qualified ideas | 1 + 11 | "MVP" section, [Finance Check page](projets/finance-check.html) |
| Technology families in the filter | 16 | [src/data.mjs](src/data.mjs) |
| Resources loaded from another site | 0 | checked by [scripts/verifier.mjs](scripts/verifier.mjs) |

<p align="center">
  <img src="img/projets.png" alt="The project grid filtered on Qlik: 5 related projects out of 9, the other technologies in grey" width="820">
</p>

The filter behaves like a Qlik selection: the chosen technology turns green, related projects stay white, the others turn grey.

## Architecture

```mermaid
flowchart LR
  D["src/data.mjs<br/>projects, MVPs, skills"] --> B["src/build.mjs<br/>generation"]
  B --> I["index.html"]
  B --> P["projets/*.html"]
  A["assets/<br/>CSS, JS, fonts, screenshots"] --> I
  A --> P
  I --> V["scripts/verifier.mjs<br/>check on every push"]
  P --> V
  V --> G["GitHub Pages<br/>cnanaj-wq.github.io"]
```

All content lives in one file. The build script produces static HTML pages that read without JavaScript; JavaScript only adds the filter and the animation.

## Repository map

```text
index.html               generated home page
projets/                 one generated page per project
src/data.mjs             all the site content
src/build.mjs            generates index.html and projets/ (Node, no dependencies)
scripts/verifier.mjs     links, external resources, pages up to date
assets/css/site.css      theme: colours, typography, spacing
assets/js/prefs.js       language and theme applied before display
assets/js/site.js        FR/EN switch, light/dark theme, project filter
assets/js/scene.js       3D scene, camera, flows and live dashboard
src/data.en.mjs          English content
src/scene.mjs            3D scene volumes
assets/vendor/           Motion animation library (MIT)
assets/fonts/            IBM Plex Sans (SIL OFL)
assets/img/              demo screenshots
img/                     images for this README
.github/                 automatic check, issue and pull request templates
```

## Limitations

- Demo screenshots are frozen as of 2026-12-15 (more recent for the last three projects added); they do not follow later changes to each project's site.
- Figures on the project pages come from each project's README: they are checked in each repository, not in this one.
- The "Ce que j'en retiens" (takeaways) section is a personal view, not a measurement.
- The English version is an in-house translation, reviewed but not professional; the CV stays in French.
- The 3D scene relies on browser CSS 3D: very old browsers render it poorly.

## What's new

- **Unreleased**: three more projects, QlikView Insurance CI/CD, Technology Spend Intelligence and Qlik Cloud FinOps & Observability; site in French and English; dark mode; rotatable 3D scene with Quality Gate arches and a live dashboard; new opening; automatic site check.
- **2026-12-15 · v1.0.0**: first version, 9 projects, MVP section, technology filter, resume.

Full history: [CHANGELOG.md](CHANGELOG.md) (French).

## Contributing, security, license

[Contributing](CONTRIBUTING.md) · [Report a security issue](SECURITY.md) · Code under the [MIT](LICENSE) license; texts, screenshots and resume: all rights reserved.

## Author

**Cédric NANA** · Senior BI &amp; Data consultant, Qlik expert, 18 years of experience · [LinkedIn](https://www.linkedin.com/in/c%C3%A9dric-nana-68466a28/) · [GitHub](https://github.com/cnanaj-wq)
