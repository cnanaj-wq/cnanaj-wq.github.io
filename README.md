# Cédric NANA · Portfolio

Expert Qlik Sense et lead BI & Data. Ce dépôt publie mon portfolio sur **https://cnanaj-wq.github.io/** : mes projets BI et data, mes MVP et mon CV, au même endroit.

| Je veux… | Aller à |
|---|---|
| Voir les projets et leurs démos | [cnanaj-wq.github.io/#projets](https://cnanaj-wq.github.io/#projets) |
| Voir les MVP, dont Finance Check | [cnanaj-wq.github.io/#mvp](https://cnanaj-wq.github.io/#mvp) |
| Télécharger le CV | [assets/CV_Cedric_NANA.pdf](assets/CV_Cedric_NANA.pdf) |
| Me contacter | [LinkedIn](https://www.linkedin.com/in/c%C3%A9dric-nana-68466a28/) |

## Les projets

| Projet | Question métier | Démo |
|---|---|---|
| Pilotage de la fidélisation | Quels clients vont résilier, et qui appeler en premier ? | [en ligne](https://cnanaj-wq.github.io/pilotage-fidelisation/) |
| Veloriax Assurance Labs | Pourquoi le ratio sinistres / primes dérive-t-il ? | [en ligne](https://cnanaj-wq.github.io/veloriax-assurance-labs/) |
| Migration Spotfire vers Qlik Sense | Que peut-on automatiser dans une migration BI ? | [en ligne](https://cnanaj-wq.github.io/migration-spotfire-qlik-sense/) |
| Qlik Cloud orchestré par Airflow | Comment refuser de publier un chiffre faux ? | [schéma](https://cnanaj-wq.github.io/qlik-airflow-lab/workflow.html) |
| DuckDB Quality Gate | Bloquer des KPI faux sans ralentir la chaîne ? | [code](https://github.com/cnanaj-wq/duckdb-quality-gate) |
| Conversion d'expressions vérifiée | Un modèle de langage peut-il réécrire des expressions Qlik ? | [en ligne](https://cnanaj-wq.github.io/mistral-ai/) |
| Ventes d'un réseau multi-pays | Le CA du matin est-il complet et sans doublon ? | [code](https://github.com/cnanaj-wq/lab-sales-analysis) |
| Assistant documentaire gouverné | Comment respecter les droits de chacun ? | [en ligne](https://lab.cedricnana.fr) |
| Brief BI dans Telegram | Un brief chiffré sans cause inventée ? | [en ligne](https://cnanaj-wq.github.io/hermes-brief-bi/) |

## Fonctionnement

Site statique, sans serveur, sans cookie ni mesure d'audience, sans ressource externe : polices et scripts sont servis depuis ce dépôt.

```text
src/data.mjs      contenu : projets, MVP, compétences, parcours
src/build.mjs     génère index.html et projets/*.html (Node 18+, aucune dépendance)
assets/css/       thème : couleurs, typographie, espacements
assets/js/        filtre des projets et animation de la scène
assets/vendor/    Motion (licence MIT)
assets/fonts/     IBM Plex Sans (licence SIL OFL)
assets/img/       captures des démos
```

Modifier un texte :

```powershell
node src/build.mjs
python -m http.server 8000
```

puis ouvrir http://localhost:8000.

## Licence

Contenus, textes et captures : © Cédric NANA, tous droits réservés. Motion est distribué sous licence MIT ([assets/vendor/LICENSE.md](assets/vendor/LICENSE.md)), IBM Plex sous licence SIL Open Font License ([assets/fonts/OFL.txt](assets/fonts/OFL.txt)).
