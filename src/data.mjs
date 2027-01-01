// Contenu du portfolio. Modifier ce fichier, puis lancer : node src/build.mjs
// Chiffres repris des README des dépôts, du CV et de la page Finance Check.

export const site = {
  nom: 'Cédric NANA',
  role: 'Lead BI & Data | Agentic & Automation IA',
  url: 'https://cnanaj-wq.github.io/',
  cv: 'assets/CV_Cedric_NANA.pdf',
  linkedin: 'https://www.linkedin.com/in/c%C3%A9dric-nana-68466a28/',
  github: 'https://github.com/cnanaj-wq',
  description:
    "Portfolio de Cédric NANA, consultant senior BI & Data et expert Qlik : du besoin métier au produit Data, projets BI, data engineering, qualité des données et IA appliquée, avec démos en ligne.",
};

const gh = (r) => `https://github.com/cnanaj-wq/${r}`;
const pages = (r, p = '') => `https://cnanaj-wq.github.io/${r}/${p}`;

export const projets = [
  {
    slug: 'aws-hr-data-governance',
    titre: 'AWS RH Data Governance',
    question: 'Avant de présenter la masse salariale en comité de direction, comment vérifier les chiffres et retrouver l\'origine d\'un écart ?',
    reponse: 'Cinq règles contrôlent chaque ligne de paie dans Amazon Athena, AWS Glue documente les champs et QuickSight restitue six écrans.',
    tags: ['Amazon Athena', 'AWS Glue', 'Amazon S3', 'Amazon QuickSight', 'SQL', 'Python', 'GitHub Actions'],
    code: gh('aws-hr-data-governance'),
    demo: pages('aws-hr-data-governance'),
    image: 'aws-hr-data-governance.jpg',
    legende: 'L\'écran Executive Overview dans QuickSight. Les six écrans s\'agrandissent dans la démo en ligne, en français et en anglais. Données fictives.',
    chiffres: [
      ['1 802', 'lignes de paie fictives contrôlées'],
      ['5', 'règles, un seul code par ligne'],
      ['13', 'champs documentés, dont 11 classés « Restreint »'],
      ['37', 'tests hors ligne, sans compte AWS'],
    ],
    contexte:
      "Un total de paie juste peut cacher deux erreurs. Un net trop élevé de 20 dans un département et trop faible de 20 dans un autre donnent un écart global de 0, alors qu'il reste 40 à examiner. Le contrôle doit donc se faire ligne par ligne, avant tout calcul.",
    donnees:
      "Un lot de paie fictif : 1 802 lignes, 154 départements et 13 champs. Les montants sont en unités monétaires, car la devise de la source n'est pas confirmée.",
    demarche: [
      'Décrire : définir les 13 champs, leur classification et leurs dépendances dans AWS Glue, avec des scripts Python rejouables.',
      'Contrôler : une vue Athena calcule le net attendu et donne à chaque ligne un code, de DQ01 à DQ05.',
      'Agréger : une seconde vue résume chaque département, puis un rapprochement vérifie qu\'aucune ligne ne manque.',
      'Restituer : deux datasets SPICE séparés alimentent six écrans QuickSight, de la synthèse à la gouvernance.',
      'Protéger : un contrôle automatique refuse les données individuelles, les clés et toute image non relue.',
    ],
    resultats: [
      '51 départements sur 154 concentrent 80 % de la masse brute.',
      '316,84 M de brut moins 96,18 M de déductions donnent bien 220,66 M de net.',
      'Aucune anomalie sur ce lot fictif ; les cinq codes sont vérifiés sur un jeu de test de 7 lignes.',
      'Limites : la séparation des accès pour les managers, l\'environnement de recette et la production ne sont pas construits.',
    ],
    retiens:
      "Une conformité de 100 % dit seulement que ces cinq règles passent sur ce lot. Je l'écris à côté du chiffre, pour qu'il ne soit pas pris pour une garantie sur une paie réelle.",
  },
  {
    slug: 'bigquery-terraform',
    titre: 'BigQuery FinOps avec Terraform',
    question: 'Pourquoi une requête sur un seul mois lit-elle quatre ans de données, et comment empêcher que cela revienne ?',
    reponse: 'Une table partitionnée et protégée par Terraform : 0,40 Mio lus pour un mois au lieu de 21,32, avec des montants identiques.',
    tags: ['BigQuery', 'Terraform', 'FinOps', 'SQL', 'Python', 'GitHub Actions'],
    code: gh('bigquery-terraform'),
    demo: pages('bigquery-terraform'),
    image: 'bigquery-terraform.jpg',
    legende: 'La solution : partition mensuelle, vue matérialisée, et des règles Terraform testées à chaque push.',
    chiffres: [
      ['− 98 %', 'd\'octets lus pour un mois'],
      ['3 360', 'octets lus pour l\'évolution depuis 2023, contre 19,23 Mio'],
      ['864 000', 'lignes synthétiques, sur 48 mois'],
      ['5', 'règles de structure testées sans accès Google Cloud'],
    ],
    contexte:
      "Le quittancement regroupe les sommes demandées chaque mois aux locataires : loyer, charges et taxe. La table d'origine n'a pas de partition et toutes ses colonnes sont en texte : BigQuery lit les 48 mois, même quand la question porte sur un seul.",
    donnees:
      "Des données synthétiques : 6 000 lots sur 48 mois, soit 864 000 lignes. La table est volontairement petite.",
    demarche: [
      'Mesurer : relever les octets lus et facturés dans le journal des requêtes BigQuery, avant et après chaque changement.',
      'Partitionner : découper la table par mois et refuser toute requête sans filtre sur le mois.',
      'Précalculer : une vue matérialisée de 144 lignes, que BigQuery utilise sans modifier le SQL.',
      'Protéger : décrire la structure dans Terraform et bloquer la suppression de la table.',
      'Contrôler : 5 règles Terraform et 3 tests Python hors ligne, sans identifiant Google Cloud dans la CI.',
    ],
    resultats: [
      'Montant d\'un mois : 0,40 Mio lus au lieu de 21,32.',
      'Évolution depuis 2023 : 3 360 octets lus au lieu de 19,23 Mio, grâce à la vue matérialisée.',
      'Même requête relancée : 0 octet facturé grâce au cache, contre 10 Mio au minimum sans cache.',
      'Loyer, charges et taxe de septembre 2026 identiques avant et après.',
      'Limites : une exécution par situation, aucune économie en euros revendiquée ; état Terraform partagé et déploiement depuis GitHub Actions restent à faire.',
    ],
    retiens:
      "Optimiser une table ne suffit pas : la règle doit survivre à la prochaine modification. C'est le rôle des tests, qui échouent dès qu'on retire le filtre obligatoire ou la partition.",
  },
  {
    slug: 'qlik-cloud-finops',
    titre: 'Qlik Cloud FinOps & Observability',
    question: 'Combien coûte vraiment une plateforme Qlik Cloud de groupe, et quels risques faut-il traiter d\'abord ?',
    reponse: 'Un cockpit pour 16 tenants dans 12 pays : licences, capacité, rechargements, incidents et habilitations.',
    tags: ['Qlik Cloud', 'FinOps', 'Observability', 'Python', 'DuckDB', 'Docker', 'GitHub Actions'],
    demo: 'https://finops.cedricnana.fr/',
    site: 'https://catalogue.cedricnana.fr/qlik-cloud-finops-observability/',
    image: 'qlik-cloud-finops.jpg',
    legende: 'La feuille FinOps du cockpit, vue par la DSI Groupe : budgets, capacité et comptes à examiner.',
    chiffres: [
      ['16', 'tenants simulés, dans 12 pays'],
      ['8', 'profils, chacun limité à son périmètre'],
      ['54', 'indicateurs documentés'],
      ['831', 'tests réussis, 94 % du code couvert'],
    ],
    contexte:
      "Dans un groupe international, Qlik Cloud se répartit entre pays, filiales et tenants. Les outils de suivi natifs donnent la vue technique ; ils ne disent pas à la DSI combien coûte un tenant, quels droits dorment, quand la capacité sera atteinte ni quel incident bloque une direction métier.",
    donnees:
      "Une entreprise fictive, Veloriax Global Services : 16 tenants, 1 010 comptes et 15 317 rechargements générés. Toutes les données sont synthétiques ; aucun tenant Qlik Cloud réel n'est interrogé.",
    demarche: [
      'Générer un patrimoine Qlik Cloud réaliste : usages, contrats, budgets, engagements de service et incidents.',
      'Construire la chaîne bronze, silver et gold avec Python, DuckDB et Parquet, avec 20 règles de qualité et une mise en quarantaine.',
      'Calculer les indicateurs avec leur statut : une valeur non calculable est affichée comme telle, jamais remplacée par un zéro.',
      'Filtrer chaque écran par un moteur d\'habilitation fermé par défaut, avec un journal d\'audit.',
      'Restituer dans un cockpit Streamlit en français et en anglais, testé à chaque envoi sous Windows et Linux.',
    ],
    resultats: [
      'Capacité : 91,6 % des 500 Go consommés, signalée comme à la limite.',
      'Licences : 80 comptes à examiner sur 1 010, sans compter les comptes techniques.',
      'Patrimoine : 8 applications rechargées mais jamais ouvertes, dont 3 protégées, et 12 fichiers QVD sans consommateur connu.',
      'Rechargements : 95,8 % réussis sur 15 317.',
      'Limites : aucune connexion à un Qlik Cloud réel, aucune économie en euros revendiquée, et le choix du profil dans la démo n\'est pas une authentification. Le dépôt est privé.',
    ],
    retiens:
      "Une piste d'optimisation n'est pas une économie. Tant que la finance n'a pas validé la règle de coût, je montre des comptes, des applications et des volumes, pas des euros.",
  },
  {
    slug: 'lab-sales-analysis',
    titre: 'Lab Sales Analysis, pipeline de données des ventes',
    question: 'Le chiffre d\'affaires consulté chaque matin est-il complet et sans doublon ?',
    reponse: 'Un pipeline Airflow, du fichier JSON à Power BI : deux portes qualité bloquent toute donnée incomplète.',
    tags: ['Python', 'SQL', 'PostgreSQL', 'Apache Airflow', 'Docker', 'Grafana', 'Power BI'],
    code: gh('lab-sales-analysis'),
    image: 'lab-sales-analysis.jpg',
    legende: 'Le rapport Power BI, vue d\'ensemble.',
    chiffres: [
      ['30 000', 'tickets de caisse'],
      ['18', 'pays, montants en devise locale'],
      ['12', 'questions métier couvertes'],
      ['2', 'portes qualité'],
    ],
    chaine: {
      titre: 'Le pipeline, du fichier au rapport',
      total: '30 000',
      totalLib: 'tickets, identiques dans les trois couches',
      legende: 'Résultat d\'un run complet du DAG Airflow, planifié chaque jour à minuit. Si une porte qualité trouve un écart, la suite ne tourne pas et une alerte part par mail.',
      etapes: [
        ['Bronze', 'Chargement du JSON', 'données brutes'],
        ['Silver', 'Construction', 'données préparées'],
        ['Porte RC01', 'Bronze = silver', '3 mesures'],
        ['Gold', 'Tables d\'analyse', 'modèle en étoile'],
        ['Porte RC02', 'Silver = gold', '3 mesures'],
        ['Bilan', 'Compte rendu', 'par mail'],
      ],
    },
    contexte:
      "La direction d'un réseau international de magasins de sport veut une vue complète de son activité. Le chiffre d'affaires consulté chaque matin peut être faussé par une livraison en retard ou en double, sans que rien ne le signale.",
    donnees:
      '30 000 tickets de caisse enregistrés entre 2023 et 2025 dans 18 pays : magasin, pays, devise, moyen de paiement, articles.',
    demarche: [
      'Cadrage métier, profilage du fichier source, contrat de données et modèle physique.',
      'Chargement en couches bronze, silver et gold, puis modèle en étoile dans PostgreSQL.',
      'DAG Airflow quotidien de 7 tâches avec deux portes qualité : tickets, CA et quantité comparés d\'une couche à l\'autre.',
      'Journal des tâches et des contrôles, alertes mail et suivi en temps réel dans Grafana.',
      'Rapport Power BI en lecture seule, avec bandeau de fraîcheur et sans addition de devises différentes.',
    ],
    resultats: [
      'Run complet : 30 000 tickets, 19 450 000,75 de CA et 180 091 articles, identiques dans bronze, silver et gold.',
      'Les douze questions métier ont leur requête.',
      'Chaque page Power BI indique la dernière journée chargée et le résultat de la porte qualité.',
    ],
    retiens:
      "Réessayer ne corrige pas un écart de données : les portes qualité n'ont aucun nouvel essai automatique. Et un rapport doit dire jusqu'à quelle date ses chiffres sont complets.",
  },
  {
    slug: 'technology-spend-intelligence',
    titre: 'Technology Spend Intelligence',
    question: 'Combien coûtera vraiment ce projet IT, et le budget voté a-t-il été tenu ?',
    reponse: 'Un seul outil relie budget, projets, licences, Cloud et agents IA, de la demande à la facture.',
    tags: ['FinOps', 'Python', 'FastAPI', 'API REST', 'Next.js', 'PostgreSQL', 'Docker'],
    demo: 'https://tsi.cedricnana.fr/',
    site: 'https://catalogue.cedricnana.fr/technology-spend-intelligence/',
    image: 'technology-spend-intelligence.jpg',
    legende: 'Le cockpit de la DSI dans la démo en ligne. Entreprise et chiffres fictifs.',
    chiffres: [
      ['10', 'profils métier à essayer, sans mot de passe'],
      ['1,8 M€', 'de budget fictif suivi, sur 24 projets'],
      ['11 / 11', 'anomalies d\'agents IA détectées en laboratoire'],
      ['0', 'licence retirée sans décision humaine'],
    ],
    contexte:
      "Au moment d'arbitrer un projet IT, le coût complet est éparpillé entre Excel, les outils de projet, les consoles Cloud, les contrats de licences et la comptabilité. Une fois le projet lancé, le budget voté est rarement comparé aux dépenses réelles. Les agents IA ajoutent un poste de coût et de risque de plus à surveiller.",
    donnees:
      "Une entreprise fictive : 1,8 million d'euros de budget, 24 projets et 23 applications. Les coûts AWS et Snowflake sont des exports simulés ; aucune source réelle n'est connectée.",
    demarche: [
      'Chiffrer la demande : réalisation, licences, Cloud, maintenance et provision pour risques, avec comparaison de scénarios.',
      'Figer le budget approuvé, puis le comparer au réalisé et aux engagements.',
      'Repérer les licences inutilisées et les renouvellements proches ; une personne valide ou écarte chaque piste.',
      'Inscrire les agents IA dans un registre, suivre leur activité et faire qualifier chaque alerte par un analyste.',
      'Limiter chaque profil à son périmètre, avec un contrôle fait par le serveur et isolé dans la base PostgreSQL.',
    ],
    resultats: [
      'Exemple de référence : une demande chiffrée à 30 250 € pour un budget de 35 000 €, soit 4 750 € de marge.',
      'Laboratoire sur les agents IA : 12 363 événements simulés, 11 anomalies sur 11 détectées, aucune fausse alerte.',
      '145 tests du serveur, 27 tests de l\'interface et 11 parcours complets réussis le 17/12/2026.',
      'Démo publique remise à zéro toutes les heures.',
      'Limites : version candidate, aucune donnée réelle, connecteurs Cloud simulés, pas de test de charge ni d\'audit de sécurité externe. Le dépôt est privé.',
    ],
    retiens:
      "Une économie potentielle, une économie validée et une économie réalisée sont trois choses différentes. Je ne compte la dernière qu'avec une pièce justificative.",
  },
  {
    slug: 'qlikview-ci-cd',
    titre: 'QlikView Assurance CI/CD',
    question: 'Comment livrer une application QlikView jusqu\'en production sans diffuser un montant de primes faux ?',
    reponse: 'Un seul lancement parcourt DEV, UAT, PPROD et PROD ; le moindre écart arrête la livraison.',
    tags: ['QlikView', 'GitHub Actions', 'Observability'],
    code: gh('qlikView-assurance-ci-cd'),
    demo: pages('qlikView-assurance-ci-cd'),
    image: 'qlikview-ci-cd.jpg',
    legende: 'Le tableau de bord d\'observabilité, réalisé dans QlikView : versions en service, livraisons et incidents par environnement.',
    chiffres: [
      ['4', 'environnements parcourus en un lancement'],
      ['6 min 11 s', 'pour une promotion complète de DEV à PROD'],
      ['286 / 286', 'contrôles qualité exécutés et réussis'],
      ['22 / 26', 'livraisons réussies, aucun échec en PROD'],
    ],
    chaine: {
      titre: 'Une promotion complète, de DEV à PROD',
      total: '6 min 11 s',
      totalLib: 'au total',
      legende: 'Exécution GitHub Actions n° 13 du 27/12/2026, lancée à la main puis enchaînée sans intervention. Le total comprend les attentes entre les étapes.',
      etapes: [
        ['Validation', 'Scripts et tests', '39 s'],
        ['DEV', 'Développement', '1 min 19 s'],
        ['UAT', 'Recette', '1 min 19 s'],
        ['PPROD', 'Préproduction', '1 min 14 s'],
        ['PROD', 'Production', '1 min 17 s'],
        ['Bilan', 'Compte rendu', '8 s'],
      ],
    },
    contexte:
      "Dans l'assurance, un doublon de contrat ou une prime rattachée à la mauvaise période fausse un tableau de bord sans faire planter le rechargement. Et quand un incident survient en production, il faut retrouver vite la version en cause et revenir à la dernière version validée.",
    donnees:
      "Des données synthétiques écrites dans les scripts QlikView (LOAD INLINE) : clients, contrats, sinistres, primes et historique, soit 72 lignes dans 5 fichiers QVD. Les quatre environnements sont des dossiers isolés sur un même poste Windows ; les rechargements QlikView sont réels.",
    demarche: [
      'Séparer l\'application de préparation des données et l\'application de restitution, avec des scripts versionnés dans Git.',
      'Lancer la promotion depuis GitHub Actions : chaque environnement repart du même commit, avec des fichiers vérifiés par empreinte SHA-256.',
      'Recharger les deux applications, puis contrôler les QVD, six règles de qualité et les montants de primes attendus.',
      'Activer la version seulement si tout est conforme ; sinon la version précédente reste en service.',
      'Suivre les livraisons, durées, contrôles, incidents et droits d\'accès dans un tableau de bord QlikView de cinq feuilles.',
    ],
    resultats: [
      'Promotion complète du 27/12/2026 : les quatre environnements validés en 6 min 11 s.',
      'Primes acquises conformes à la référence dans chaque environnement : 1 607,53 €.',
      '4 échecs sur 26 livraisons, tous en DEV et tous suivis d\'une livraison réussie.',
      'Limites : démonstrateur sur un seul poste, sans QlikView Server ni Publisher ; historique reconstitué depuis les dossiers livrés ; restauration automatique à éprouver davantage.',
    ],
    retiens:
      "Un rechargement sans erreur ne prouve pas que le chiffre est juste. Même sur un outil ancien comme QlikView, on peut livrer comme un logiciel moderne : même version partout, contrôles bloquants et retour arrière prévu.",
  },
  {
    slug: 'pilotage-fidelisation',
    titre: 'Pilotage de la fidélisation',
    question: 'Quels clients vont résilier, et qui appeler en premier ?',
    reponse: '1 039 clients à risque élevé classés, avec une action proposée pour chacun.',
    tags: ['Dataiku', 'Python', 'PostgreSQL', 'Power BI', 'Qlik Sense'],
    demo: pages('pilotage-fidelisation'),
    code: gh('pilotage-fidelisation'),
    image: 'pilotage-fidelisation.jpg',
    legende: 'Le dashboard en ligne : mêmes données et mêmes règles que les rapports Power BI et Qlik Sense.',
    chiffres: [
      ['7 043', 'clients analysés'],
      ['0,860', 'AUC du modèle retenu'],
      ['75,7 %', 'des départs touchés en appelant un tiers des clients'],
      ['21 / 21', 'valeurs identiques entre Power BI et Qlik Sense'],
    ],
    contexte:
      "Dans un abonnement, la résiliation arrive presque toujours comme une surprise. Un tableau de bord classique constate les départs du mois dernier ; il ne dit pas qui contacter. La direction commerciale pose trois questions : qui risque de partir, combien de revenu est en jeu, qui appeler en priorité et avec quelle action.",
    donnees:
      "Le jeu public Telco Customer Churn : 7 043 clients d'un opérateur télécom, dont 1 869 ont résilié (26,5 %). Côté BI, les codes clients sont pseudonymisés et ni le genre ni l'âge ne sont exposés.",
    demarche: [
      'Fiabiliser : règles de gestion RG01 à RG10 écrites dans Dataiku, aucun doublon, 11 nouveaux clients conservés au lieu d\'être supprimés.',
      'Comprendre : six indicateurs métier, dont l\'ancienneté, le nombre de services, la hausse de facture et le contrat sans engagement.',
      'Prédire : un score de risque par client. Régression logistique retenue pour sa lisibilité (AUC 0,860 sur 1 394 clients test).',
      'Prioriser : segments élevé (≥ 60 %), moyen et faible, publiés dans une table PostgreSQL pseudonymisée.',
      'Agir : une action suggérée par client dans Power BI et Qlik Sense, recalcul chaque lundi avec contrôles qualité bloquants.',
    ],
    resultats: [
      '1 039 clients actifs à risque élevé, classés, chacun avec une action proposée.',
      '79 828 $ de revenu mensuel exposé, soit 25,2 % du revenu des clients actifs.',
      'Sur les clients test, appeler environ un tiers des clients aurait touché 75,7 % des départs.',
      'Un client sans engagement part 15 fois plus souvent qu\'un client engagé deux ans (42,7 % contre 2,8 %).',
      'Power BI et Qlik Sense affichent les mêmes valeurs, contrôlées contre la base : 21 comparées, 21 identiques.',
    ],
    retiens:
      "Un score seul ne change rien : ce qui sert l'équipe, c'est la liste des clients classés et l'action associée. J'ai aussi choisi de montrer un biais plutôt que de le cacher : l'écart de ciblage sur les seniors (ratio 0,48) est affiché pour que le métier arbitre. Le revenu exposé reste un ordre de grandeur ; l'effet réel des actions se mesure face à un groupe témoin.",
  },
  {
    slug: 'veloriax-assurance',
    titre: 'Veloriax Assurance Labs',
    question: 'Pourquoi le ratio sinistres / primes dérive-t-il, et que lancer lundi ?',
    reponse: 'Un écart de 813 800 € localisé, trois modèles et cinq actions chiffrées en fourchette.',
    tags: ['Qlik Sense', 'Python', 'scikit-learn', 'Serveur MCP', 'LLM local'],
    demo: pages('veloriax-assurance-labs'),
    code: gh('veloriax-assurance-labs'),
    image: 'veloriax-assurance.jpg',
    legende: 'La synthèse : où se forme l\'écart à la cible, par région et par garantie.',
    chiffres: [
      ['70,6 %', 'S/P 2026 pour une cible de 68 %'],
      ['813 800 €', 'de charge au-delà de la cible'],
      ['12', 'KPI gouvernés'],
      ['5 000', 'scénarios simulés par action'],
    ],
    contexte:
      "Une direction technique IARD (habitation et garantie loyers impayés) voit son ratio sinistres / primes dériver. Le tableau de bord dit combien ; il ne dit ni pourquoi, ni ce qui va arriver, ni quoi faire.",
    donnees:
      "Données synthétiques : 12 000 contrats, 418 863 mouvements, 31,8 M€ de primes. Aucun chiffre ne provient d'un assureur réel.",
    demarche: [
      'Fiabiliser : 12 KPI gouvernés (définition, règle, propriétaire) et 8 contrôles de chargement bloquants dans Qlik Sense.',
      'Comprendre : 12 volets métier ; les dégâts des eaux pèsent 39,8 % de la charge.',
      'Anticiper : 3 modèles Python validés sur une période jamais vue (dégâts des eaux à 10 mois, coût final d\'un sinistre, premier impayé à 90 jours).',
      'Agir : 5 actions chiffrées en fourchette sur 5 000 tirages, un responsable pour chacune.',
      'Demander : un copilote en lecture seule qui cite ses sources ; une réponse contenant un nombre absent des sources est rejetée.',
    ],
    resultats: [
      'Auvergne-Rhône-Alpes (441 760 €), Occitanie et Provence-Alpes-Côte d\'Azur concentrent l\'écart.',
      '963 contrats à risque élevé de dégât des eaux sans détecteur ; 455 recours non encaissés (588 047 €).',
      'Sur le prochain trimestre, S/P médian de 72,4 % avec le plan contre 73,4 % sans ; le plan fait mieux dans 94 % des scénarios.',
      'Ajuster les provisions dégrade le S/P à court terme (− 2,08 points) mais évite une mauvaise surprise à la clôture : l\'arbitrage est affiché.',
    ],
    retiens:
      "La cible de 68 % ne se rejoint pas en un trimestre, et je préfère l'écrire. Les modèles battent une règle simple sans être spectaculaires (AUC 0,64 contre 0,57) : leur valeur tient dans les listes de dossiers qu'ils produisent. La règle que je garde pour l'IA : les chiffres sont calculés, jamais rédigés.",
  },
  {
    slug: 'migration-spotfire-qlik',
    titre: 'Migration Spotfire vers Qlik Sense',
    question: 'Que peut-on automatiser dans une migration BI, et comment le prouver ?',
    reponse: '611 valeurs sur 611 conformes après contrôle SQL et correction.',
    tags: ['Spotfire', 'Qlik Sense Cloud', 'Python', 'IronPython', 'SQL'],
    demo: pages('migration-spotfire-qlik-sense'),
    demoLabel: 'Voir le site du projet',
    code: gh('migration-spotfire-qlik-sense'),
    image: 'migration-spotfire-qlik.jpg',
    legende: 'Le site du projet : deux approches de migration, et leurs résultats contrôlés.',
    chiffres: [
      ['14 892', 'lignes de données fictives'],
      ['103 / 103', 'formules converties'],
      ['39 / 41', 'objets générés'],
      ['611 / 611', 'valeurs conformes après correction'],
    ],
    contexte:
      "Orvane Distribution, entreprise fictive, migre son tableau de bord de contrôle de gestion de Spotfire vers Qlik Sense Cloud : synthèse de direction, chiffre d'affaires et marge, agences, écarts budgétaires, BFR et trésorerie.",
    donnees: '14 892 lignes de données fictives réparties dans neuf tables CSV.',
    demarche: [
      'Lab 01, à la main : adaptation du modèle, réécriture des expressions, reconstruction des feuilles, sécurité par région.',
      'Comparaison des indicateurs entre Spotfire et Qlik Sense.',
      'Lab 02, par scripts : extraction des composants Spotfire et conversion des expressions par règles.',
      'Reconstruction des objets par les API Qlik Sense.',
      'Contrôle de toutes les valeurs en SQL, puis correction des écarts détectés.',
    ],
    resultats: [
      'Lab 01 : 5 feuilles migrées, 11 indicateurs sur 11 identiques entre les deux outils.',
      'Lab 02 : 103 formules sur 103 converties, 39 objets sur 41 générés.',
      'Premier contrôle SQL : 518 valeurs sur 611 conformes ; une erreur de conversion touchait neuf indicateurs.',
      'Après correction : 611 sur 611, avec un écart toléré de 0,005 par valeur.',
    ],
    retiens:
      "Automatiser une migration ne suffit pas : il faut aussi vérifier ce qu'elle produit. Sans le contrôle SQL, l'erreur de conversion sur neuf indicateurs serait passée inaperçue.",
  },
  {
    slug: 'enterprise-bi-discovery',
    titre: 'Enterprise BI Discovery & Migration Assessment',
    question: 'Que contient vraiment un patrimoine décisionnel, et qu\'est-ce qui casse si on le migre ?',
    reponse: 'Un audit automatisé : inventaire des métadonnées, dépendances, analyse d\'impact et historique des traitements, avant toute migration.',
    tags: ['Python', 'BigQuery', 'SQL'],
    code: gh('enterprise-bi-discovery'),
    demo: pages('enterprise-bi-discovery'),
    image: 'enterprise-bi-discovery.jpg',
    legende: 'L\'architecture : collecte, modèle commun de métadonnées, lineage et suivi des traitements, puis restitution.',
    chiffres: [
      ['329', 'objets inventoriés'],
      ['23', 'flux SQL résolus, 0 erreur d\'analyse'],
      ['582', 'traitements collectés sur 90 jours'],
      ['6,2 s', 'pour collecter l\'historique des traitements'],
    ],
    contexte:
      "Avant une migration, une modernisation ou une reprise en MCO, on passe des semaines à inventorier à la main ce qui existe : tables, vues, dépendances, traitements. Le projet part des métadonnées et de l'historique technique déjà disponibles pour réduire ce temps, identifier les dépendances, préparer les analyses d'impact et cibler les ateliers métier.",
    donnees:
      "Deux projets BigQuery de laboratoire : 3 datasets, 28 tables, 8 vues, 290 colonnes, et 90 jours d'historique des traitements. La collecte se limite au périmètre autorisé pour le compte utilisé, avec le moindre privilège et sans clé déposée dans le dépôt.",
    demarche: [
      'Inventorier : un collecteur BigQuery alimente un modèle commun de métadonnées, prévu pour accueillir d\'autres sources.',
      'Relier : l\'analyse SQL des vues reconstruit les flux et les dépendances entre objets.',
      'Mesurer l\'impact : un tableau de bord local reconstruit, pour un objet choisi, ses dépendances amont et aval, directes et indirectes.',
      'Observer l\'activité : durées, échecs et volumes de chaque traitement sur 90 jours.',
      'Restituer et tracer : rapport HTML autonome, exports SVG et PNG, chaque exécution chronométrée et archivée.',
    ],
    resultats: [
      '329 objets inventoriés et 326 relations structurelles sur deux projets.',
      '23 flux SQL résolus, aucune erreur d\'analyse ; une référence système historique identifiée et classée à part.',
      '582 traitements collectés sur 90 jours, durée connue pour chacun, 3 échecs observés.',
      'Résultats propres au laboratoire, au périmètre et aux autorisations utilisés : ce n\'est pas une mesure de production.',
      'À venir : connecteurs Looker, SAS Viya, Qlik Cloud et Power BI, score de complexité et préparation des lots de migration, portes qualité de non-régression.',
    ],
    retiens:
      "Il ne s'agit pas de recréer le catalogue de l'entreprise : je réutilise les outils de gouvernance déjà présents et je complète seulement ce qui manque à la migration, après validation du client. Et un objet absent du graphe n'est pas pour autant inutilisé : le rapport le présente à part plutôt que de conclure trop vite.",
  },
  {
    slug: 'qlik-airflow',
    titre: 'Qlik Cloud orchestré par Airflow',
    question: 'Comment refuser de publier un chiffre faux quand tous les rechargements sont verts ?',
    reponse: 'Une porte qualité avant la couche finale : un lot livré deux fois est bloqué.',
    tags: ['Apache Airflow', 'Qlik Cloud', 'API REST', 'PostgreSQL', 'GitHub Actions'],
    demo: pages('qlik-airflow-lab', 'workflow.html'),
    demoLabel: 'Voir le schéma interactif',
    code: gh('qlik-airflow-lab'),
    image: 'qlik-airflow.jpg',
    legende: 'Le schéma interactif de la chaîne : nominal, vert mais faux, reprise.',
    chiffres: [
      ['18 189', 'lignes de bout en bout'],
      ['+53 %', 'de CA du jour détecté sur un lot en double'],
      ['5 min 26 s', 'pour clore l\'incident qualité'],
      ['2 min 42 s', 'de reprise automatique après une panne'],
    ],
    contexte:
      "Chez un client Qlik, l'ordonnanceur (Control-M, OpCon, VTOM) sait dire si un rechargement a planté. Il ne sait pas dire si le chiffre d'affaires publié est juste. Un lot livré deux fois donne un rechargement réussi, un tableau de bord frais et un CA faux le lundi matin en comité de direction.",
    donnees:
      "Un ERP source simulé par un générateur déterministe. Le tenant Qlik Cloud, l'API REST, Airflow 3.4 et PostgreSQL sont réels : les incidents sont simulés, leurs effets dans Qlik sont réels.",
    demarche: [
      'Airflow dépose les fichiers dans Qlik Cloud et déclenche les rechargements par l\'API.',
      'Il suit chaque rechargement toutes les 15 secondes, sans bloquer de worker.',
      'Une porte qualité contrôle les données avant la couche finale : écrire, auditer, puis publier.',
      'En cas d\'écart, la couche finale n\'est pas publiée et un mail qualité part.',
      'Les scripts Qlik sont déployés depuis GitHub Actions.',
    ],
    resultats: [
      'Nominal : 18 189 lignes de bout en bout, 4 contrôles conformes, environ une minute.',
      'Lot livré deux fois : tous les rechargements réussis, CA total + 0,69 %, CA du jour + 53 %. Porte rouge, rien n\'est publié.',
      'Reprise qualité : porte verte, couche finale republiée, incident clos en 5 min 26 s.',
      'Panne passagère : 2 nouveaux essais automatiques, rétabli en 2 min 42 s sans intervention.',
    ],
    retiens:
      "L'écart sur le total détecte le problème ; l'écart sur la journée montre son ampleur réelle et désigne le lot en cause. Un statut technique vert ne dit rien de la justesse d'un chiffre.",
  },
  {
    slug: 'duckdb-quality-gate',
    titre: 'DuckDB Quality Gate',
    question: 'Peut-on bloquer des KPI financiers faux sans ralentir la chaîne ?',
    reponse: 'Six contrôles SQL pour 4 secondes de plus sur 9,6 millions de lignes.',
    tags: ['DuckDB', 'SQL', 'Apache Airflow', 'PostgreSQL', 'Python'],
    code: gh('duckdb-quality-gate'),
    demo: pages('duckdb-quality-gate'),
    image: 'duckdb-quality-gate.jpg',
    legende: 'Le déroulé de la porte qualité, avant la publication des KPI.',
    chiffres: [
      ['450', 'magasins dans 18 pays'],
      ['9,6 M', 'de lignes testées'],
      ['6', 'contrôles SQL automatiques'],
      ['+4,0 s', 'sur le plus gros volume'],
    ],
    contexte:
      "Un réseau fictif de 450 magasins, dans 18 pays et 14 devises, envoie chaque jour ses ventes et ses rapports de clôture. Fichier manquant, fichier en double, écart entre ventes et clôture : un pipeline entièrement vert peut produire des KPI faux.",
    donnees:
      'Un générateur déterministe : 450 magasins, 18 pays, 14 devises, jusqu\'à 9 560 242 lignes par jour. Les mesures sont réelles et dépendent du poste.',
    demarche: [
      'Charger les fichiers du jour en couches bronze, silver et gold.',
      'Exécuter six contrôles SQL dans DuckDB avant publication : complétude, unicité, cohérence ventes et clôture, tendance, source contre chargement, fichier déjà reçu.',
      'Bloquer la publication si un contrôle bloquant échoue ; la dernière version validée reste en ligne.',
      'Orchestrer avec Airflow et rejouer la journée une fois la source corrigée.',
      'Mesurer le coût des contrôles selon le volume et comparer DuckDB à PostgreSQL.',
    ],
    resultats: [
      'Sans contrôle, le fichier manquant d\'un magasin déplace le CA France de − 3,2 % et un fichier en double celui des États-Unis de + 3,7 %, sans qu\'aucun job échoue.',
      'Sur 9 560 242 lignes : 34,8 s sans contrôles, 38,8 s avec (médiane de 3 exécutions).',
      'Les contrôles et le comptage préalable des fichiers prennent 6,5 s.',
      '12 tests automatisés.',
    ],
    retiens:
      "La réussite technique d'un pipeline ne garantit pas la fiabilité des KPI. Quatre secondes de plus suffisent pour ne pas publier les anomalies testées ; d'autres anomalies demanderaient d'autres contrôles.",
  },
  {
    slug: 'mistral-conversion',
    titre: 'Conversion d\'expressions vérifiée',
    question: 'Un modèle de langage peut-il réécrire des expressions Spotfire pour Qlik Sense ?',
    reponse: '1 sur 5 au premier essai, 5 sur 5 quand Qlik Sense lui renvoie son erreur.',
    tags: ['Python', 'API Mistral', 'Qlik Sense Cloud', 'Spotfire'],
    demo: pages('mistral-ai'),
    demoLabel: 'Voir le site du projet',
    code: gh('mistral-ai'),
    image: 'mistral-conversion.jpg',
    legende: 'Le site du projet : chaque conversion, son exécution dans Qlik Sense et son verdict.',
    chiffres: [
      ['5', 'expressions de difficulté croissante'],
      ['10 352', 'lignes de données'],
      ['1 → 5', 'conversions conformes sur 5'],
      ['11', 'demandes au total'],
    ],
    contexte:
      "Migrer un tableau de bord de Spotfire vers Qlik Sense oblige à réécrire chaque expression : les deux outils ne filtrent pas les données de la même façon. La question : un modèle de langage peut-il faire cette réécriture, et peut-on le vérifier sans le croire sur parole ?",
    donnees:
      "Les données fictives d'Orvane Distribution, reprises du projet de migration : 3 tables, 10 352 lignes, 5 expressions.",
    demarche: [
      'Un script recalcule chaque valeur attendue depuis les données, sans Qlik ni Mistral.',
      'Mistral reçoit l\'expression Spotfire et le modèle Qlik, avec les champs renommés.',
      'Chaque réponse est exécutée dans Qlik Sense Cloud et comparée à la valeur attendue.',
      'Si elle n\'est pas conforme, Mistral reçoit sa réponse et le retour de Qlik, sans la valeur attendue.',
      'Après deux corrections sans succès, l\'expert BI réécrit l\'expression à la main.',
    ],
    resultats: [
      'Premier essai : 1 expression conforme sur 5. Les quatre échecs ont la même cause, une règle de syntaxe des analyses d\'ensembles.',
      'Avec le retour de Qlik Sense : 5 sur 5, en 11 demandes au total.',
      'Mistral n\'a pas trouvé la règle : il l\'a contournée en listant les valeurs une à une.',
    ],
    retiens:
      "Une conversion peut ressembler à du Qlik correct, se lire très bien et ne rien calculer. C'est la boucle convertir, exécuter, corriger qui fait passer de 1 à 5 sur 5, pas la conversion seule. Cinq expressions ne suffisent pas pour conclure sur un tableau de bord entier.",
  },
  {
    slug: 'observatoire-population-mondiale',
    titre: 'Observatoire de la population mondiale',
    question: 'Combien sommes-nous, à quel rythme la population augmente-t-elle, et où ?',
    reponse: 'Un rapport Power BI publié, construit de A à Z à partir d\'un CSV brut de la Banque mondiale.',
    tags: ['Power BI', 'DAX', 'Power Query', 'Deneb', 'Python'],
    image: 'observatoire-population-mondiale.jpg',
    legende: 'Le rapport publié sur le service Power BI : six KPI, carte du monde, courbe 1960-2021 et top 10.',
    chiffres: [
      ['217', 'pays suivis de 1960 à 2021'],
      ['65', 'mesures DAX'],
      ['3', 'visuels Deneb (Vega)'],
      ['7,84 Md', 'habitants en 2021, 2,58 fois plus qu\'en 1960'],
    ],
    contexte:
      "Construire une application Power BI de A à Z, chaque étape réalisée à la main dans Power BI Desktop : import, préparation, modèle, mesures, visuels, publication. Une seule page doit répondre en un coup d'œil à trois questions, combien, à quel rythme et où, et tout se recalcule quand on choisit une année.",
    donnees:
      "Données publiques de la Banque mondiale, indicateur SP.POP.TOTL : 266 zones (217 pays et 49 agrégats) sur 62 années, de 1960 à 2021. Le fichier a une colonne par année et arrive en encodage Windows 1252.",
    demarche: [
      'Préparer en Power Query (langage M) : encodage corrigé en UTF-8, 62 colonnes d\'années dépivotées en 16 387 lignes, aucune année écrite à la main.',
      'Modéliser en étoile : Dim_Zone (217 pays, 49 agrégats), Dim_Année générée de l\'année min à l\'année max, table de mesures.',
      'Mesurer : 65 mesures DAX pour les six KPI, leurs comparaisons fléchées, leurs couleurs et les titres dynamiques.',
      'Visualiser : carte du monde, frise des années et courbe mondiale en Deneb (Vega) ; rapport au format PBIP, page générée par script Python.',
      'Vérifier puis publier : la vue de requête DAX a prouvé que 2021 était bien dans les données avant de changer de visuel ; publication sur le service Power BI.',
    ],
    resultats: [
      'La population mondiale a été multipliée par 2,58 entre 1960 (3,03 Md) et 2021 (7,84 Md).',
      'La croissance a culminé à 2,13 % en 1971 ; elle n\'est plus que de 0,94 % en 2021.',
      'Le plus fort gain en un an date de 1990 (+90,1 M) ; en 2021, +72,7 M restent considérables.',
      '14 pays dépassent 100 M d\'habitants en 2021, contre 4 en 1960.',
      'Une version web, non publiée à ce jour, rejoue le rapport avec les mêmes chiffres, générés depuis le modèle, sans licence Power BI.',
    ],
    retiens:
      "Un fichier qui ne donne qu'un chiffre par pays et par année peut répondre à trois questions, à condition que chaque indicateur porte une comparaison qui lui donne du sens. Et quand un visuel n'affiche pas une valeur, je vérifie d'abord la donnée avec une requête DAX avant de conclure. Limite assumée : le rapport publié est un instantané, l'actualisation planifiée demandera une source en ligne.",
  },
  {
    slug: 'rag-entreprise',
    titre: 'Assistant documentaire gouverné',
    question: 'Comment un assistant documentaire respecte-t-il les droits de chacun ?',
    reponse: 'Même question, réponse différente et sourcée selon le pays, le rôle et l\'habilitation.',
    tags: ['Python', 'PostgreSQL', 'pgvector', 'Google Cloud Run', 'Cloudflare R2'],
    demo: pages('RAG-Enterprise-Lab'),
    demoLabel: 'Voir le site du projet',
    code: gh('RAG-Enterprise-Lab'),
    image: 'rag-enterprise.jpg',
    legende: 'La page du projet, avec sa vidéo de présentation.',
    chiffres: [
      ['14', 'pays'],
      ['165', 'documents PDF'],
      ['61', 'profils d\'accès'],
      ['191', 'tests automatisés'],
    ],
    contexte:
      "Dans une entreprise, la bonne réponse dépend de la personne qui pose la question, de la version du document et de son autorité. Un assistant qui cherche partout montre ce qu'il ne devrait pas montrer.",
    donnees:
      "Une entreprise fictive : 14 pays, 4 business units, 165 documents PDF synthétiques, 61 profils. Un catalogue modélise 5 000 ressources documentaires.",
    demarche: [
      'Identifier la personne, puis filtrer avant toute recherche : pays et business unit, rôle, niveau d\'habilitation.',
      'Recherche hybride, lexicale et sémantique, dans PostgreSQL et pgvector.',
      'Retenir la version qui fait autorité et signaler les conflits entre versions.',
      'Garde-fous de sécurité, de pertinence, de version et de sortie, puis évaluation de chaque réponse.',
      'Journal d\'audit de chaque question, lisible par le seul profil audit.',
    ],
    resultats: [
      'Un document d\'un autre pays ou d\'une autre business unit n\'entre jamais dans le contexte du modèle.',
      'Cas de démonstration : document de référence retrouvé, conflit de versions détecté, réponse évaluée à 0,97.',
      '191 tests automatisés ; environ 10 ms par réponse, mesurés en local.',
    ],
    retiens:
      "La sécurité se joue avant la recherche, pas après : une source interdite ne doit jamais atteindre le modèle. Et la bonne version d'un document compte autant que le bon document.",
  },
  {
    slug: 'brief-bi-telegram',
    titre: 'Brief BI dans Telegram',
    question: 'Un assistant peut-il préparer un brief chiffré sans inventer la cause d\'un écart ?',
    reponse: 'Il localise la baisse de marge et nomme les données qui manquent pour l\'expliquer.',
    tags: ['Hermes Agent', 'Telegram', 'Ubuntu', 'systemd'],
    demo: pages('hermes-brief-bi'),
    code: gh('hermes-brief-bi'),
    image: 'hermes-brief-bi.jpg',
    legende: 'La version web du lab : le brief, l\'exploration et les cinq tests.',
    chiffres: [
      ['+8,1 %', 'de chiffre d\'affaires'],
      ['− 2,3 %', 'de marge brute'],
      ['5', 'tests métier'],
      ['1', 'seul utilisateur autorisé'],
    ],
    contexte:
      "Une réunion commerciale commence dans cinq minutes. Le chiffre d'affaires monte : tout va bien ? Pas forcément. L'objectif : envoyer une capture de tableau de bord depuis son téléphone et recevoir un brief chiffré, avec les bonnes questions à poser au responsable commercial.",
    donnees:
      "Deux jeux fictifs. Dans le jeu de démonstration, le CA du réseau progresse de 8,1 % (390 000 € → 421 500 €) mais la marge brute recule de 2,3 % (156 600 € → 152 985 €).",
    demarche: [
      'Héberger : VPS Ubuntu 24.04, compte de service sans droits d\'administration.',
      'Installer Hermes Agent avec le script officiel, relu avant exécution.',
      'Connecter un bot Telegram limité à un seul identifiant, sans port web entrant.',
      'Analyser une capture : brief chiffré, faits séparés des hypothèses.',
      'Explorer les données dans une mini-application ouverte depuis le bot.',
    ],
    resultats: [
      'Trois constats chiffrés, un magasin prioritaire et trois questions au responsable, depuis un téléphone.',
      'Tous les montants se recalculent à partir de la capture ; l\'erreur volontaire de 10 000 € est repérée.',
      'La baisse est localisée (Lyon, puis deux produits) sans cause inventée.',
    ],
    retiens:
      "Imposer de séparer les faits des hypothèses change la qualité d'un brief. Cinq essais sur deux jeux fictifs ne valent pas une validation générale, et l'installation n'est pas prête pour la production : je l'écris dans le projet.",
  },
  {
    slug: 'veloriax-habitat',
    titre: 'Veloriax Habitat Lab',
    question: 'Peut-on présenter ce chiffre d\'affaires au comité, et s\'y fier ?',
    reponse: '129,93 M€ de chiffre d\'affaires 2026, chargé dans BigQuery, contrôlé 13 fois sur 13 et restitué dans Looker Studio.',
    tags: ['BigQuery', 'Looker', 'SQL', 'Python'],
    demo: pages('Veloriax-habitat-lab'),
    demoLabel: 'Voir le site du projet',
    code: gh('Veloriax-habitat-lab'),
    image: 'veloriax-habitat.jpg',
    legende: 'Le parcours du lab : 25 tables chargées dans BigQuery, 9 vues de calcul, 13 contrôles, puis le rapport Looker Studio.',
    chiffres: [
      ['2 219 346', 'lignes synthétiques'],
      ['25', 'tables chargées dans BigQuery'],
      ['13 / 13', 'contrôles conformes'],
      ['129,93 M€', 'chiffre d\'affaires 2026 (-0,03 %)'],
    ],
    contexte:
      "Veloriax Habitat est une société fictive qui vend, loue et assure des logements. Chaque mois, le comité de direction pose trois questions : combien avons-nous facturé, est-ce mieux que l'an dernier, et peut-on présenter ce chiffre ?",
    donnees:
      "Données entièrement synthétiques, de janvier 2023 à décembre 2026 : ventes, baux, quittancement, encaissements, occupation, contrats d'assurance, primes et sinistres. Deux générateurs Python déterministes et un manifeste d'empreintes.",
    demarche: [
      'Modéliser : 25 tables reliées pour la vente, la location et l\'assurance, avec un dictionnaire et des règles de jointure.',
      'Charger : les 25 tables dans BigQuery telles quelles ; rien n\'est corrigé en silence.',
      'Calculer : 9 vues de reporting, dont le chiffre d\'affaires (loyers quittancés + primes acquises) et la date du dernier chargement.',
      'Contrôler : 13 totaux recalculés et comparés à une référence Python indépendante ; un seul écart et le chiffre n\'est pas publié.',
      'Restituer : un rapport Looker Studio relié à BigQuery, avec une pastille rouge si le dernier chargement a plus de 24 heures, et sa version web.',
    ],
    resultats: [
      'Chiffre d\'affaires 2026 : 129,93 M€, stable par rapport à 2025 (-0,03 %), à 97,2 % issu de la location.',
      'Ventes nettes 2026 : 4,83 Md€ (+0,48 %) ; 13 836 réservations et 1 290 annulations.',
      'Taux d\'occupation 87,0 %, 98,5 % des loyers encaissés ; ratio sinistres / primes de 13,8 %.',
      'Réconciliation 2023-2026 : 514 361 781,35 € dans BigQuery comme dans la référence, écart 0,00 €. Les ratios ne représentent aucun marché réel.',
    ],
    retiens:
      "Un chiffre ne vaut que s'il se recalcule. La définition du chiffre d'affaires reste une hypothèse de lab à faire valider par le métier ; ce qui protège le comité, ce sont les contrôles et la date de chargement affichée.",
  },
  {
    slug: 'qlik-reload-monitor',
    titre: 'Qlik Reload Monitor',
    question: 'Que se passe-t-il vraiment pendant un rechargement Qlik ?',
    reponse: 'Une vue en direct des rechargements Qlik Sense et QlikView, en lecture seule : section, table, lignes, QVD, alertes.',
    tags: ['Qlik Sense', 'QlikView', 'Observability', 'Python', 'FastAPI', 'API REST', 'React', 'SQLite'],
    code: gh('qlik-reload-monitor'),
    demo: pages('qlik-reload-monitor'),
    image: 'qlik-reload-monitor.jpg',
    legende: 'L\'architecture : un modèle d\'événement commun à Qlik Sense et QlikView, une API en lecture seule, une vue en direct.',
    chiffres: [
      ['2', 'plateformes : Qlik Sense et QlikView'],
      ['3', 'scénarios de démo : réussi, lent, en erreur'],
      ['0', 'action sur Qlik : lecture seule'],
      ['1', 'modèle d\'événement commun'],
    ],
    contexte:
      "Un rechargement Qlik peut réussir, ralentir, échouer en partie ou produire des QVD inattendus sans que l'exploitation en ait une vue consolidée. Les questions reviennent : quelle section tourne, quelle table, combien de lignes, quel QVD est écrit et quand il est stable.",
    donnees:
      "Journaux de rechargement et métadonnées des dossiers QVD (taille, date), lus sans jamais être modifiés. La démo rejoue trois scénarios simulés.",
    demarche: [
      'Normaliser : Qlik Sense et QlikView convertis en un seul modèle d\'événement.',
      'Conserver : SQLite, numéros de séquence, dédoublonnage, état reconstruit après redémarrage.',
      'Surveiller les QVD : croissance sur disque, état « en écriture » puis « stable ».',
      'Diffuser : API FastAPI en lecture seule, flux SSE avec reprise après coupure, interface React.',
      'Alerter : mail sur rechargement en échec, dédoublonné, avec un mode test sans envoi.',
    ],
    resultats: [
      'Vue LIVE RELOAD, historique dépliable et détail par occurrence.',
      'Avertissements et erreurs suivis étape par étape.',
      'Prototype : les adaptateurs de vrais journaux Qlik sont la prochaine étape, et c\'est écrit dans le dépôt.',
    ],
    retiens:
      "Pour l'exploitation, la confiance vient d'abord de la lecture seule : l'outil ne lance, n'arrête et ne supprime rien. Un seul modèle d'événement évite d'écrire deux interfaces.",
  },
  {
    slug: 'pipeline-lens',
    titre: 'Pipeline Lens',
    question: 'Comment rendre un pipeline Airflow lisible pour quelqu\'un qui n\'est pas développeur ?',
    reponse: 'Une interface de suivi métier au-dessus d\'Airflow 3 : étapes, statuts, durées, volumes et rejeu contrôlé.',
    tags: ['Apache Airflow', 'Observability', 'API REST', 'Docker', 'PostgreSQL', 'React', 'GitHub Actions'],
    code: gh('pipeline-lens-lab'),
    demo: pages('pipeline-lens-lab'),
    image: 'pipeline-lens.jpg',
    legende: 'Le lab en local : Pipeline Lens lit l\'API d\'Airflow par un proxy, la supervision technique reste à part.',
    chiffres: [
      ['5', 'services locaux : Lens, Airflow, Grafana, Prometheus, Mailpit'],
      ['3.4', 'version d\'Apache Airflow'],
      ['1', 'seule écriture autorisée : le rejeu contrôlé'],
      ['100 %', 'données synthétiques'],
    ],
    contexte:
      "L'interface d'Airflow sert aux développeurs. Un responsable de données veut savoir en un coup d'œil si l'extraction, la transformation et le chargement ont tourné, combien de lignes sont passées et quoi relancer.",
    donnees:
      "Données 100 % synthétiques. Les volumes viennent de chaque tâche, qui publie son nombre de lignes ; sans publication, Lens affiche « non mesuré ».",
    demarche: [
      'Orchestrer : Apache Airflow 3.4 et PostgreSQL dans Docker, ports ouverts sur 127.0.0.1 seulement.',
      'Lire : un proxy local obtient un jeton auprès de l\'API Airflow ; le navigateur ne voit ni mot de passe ni jeton.',
      'Protéger : toute écriture refusée, sauf le rejeu contrôlé, entouré de garde-fous.',
      'Superviser : Prometheus et Grafana pour la santé technique, Mailpit pour tester les alertes d\'échec.',
      'Contrôler : vérification automatique des DAG par GitHub Actions ; installation reproductible par script.',
    ],
    resultats: [
      'Vue métier extraction → transformation → chargement, avec statuts, durées, volumes et historique.',
      'Aucun chiffre inventé : une tâche qui ne publie pas son volume est marquée « non mesuré ».',
      'Le code d\'Airflow n\'est pas modifié : Lens ne dépend que de son API.',
    ],
    retiens:
      "Une vue de suivi utile dit aussi ce qu'elle ne sait pas. Le « non mesuré » est plus honnête qu'un zéro.",
  },
  {
    slug: 'bi-agent-investigator',
    titre: 'BI Agent Investigator',
    question: 'Un agent peut-il enquêter sur le chiffre d\'affaires et la marge en justifiant chaque constat ?',
    reponse: 'Données d\'exercice, règles métier, corrigé, scripts Qlik et outils de lecture sont écrits. L\'agent n\'est pas encore branché.',
    tags: ['Qlik Sense', 'Python', 'Serveur MCP'],
    code: gh('bi-agent-investigator'),
    demo: pages('bi-agent-investigator'),
    image: 'bi-agent-investigator.jpg',
    legende: 'La cible : Qlik calcule, l\'agent choisit les investigations, l\'humain décide.',
    chiffres: [
      ['15 000', 'lignes de ventes de référence'],
      ['7', 'fichiers CSV d\'exercice'],
      ['371', 'retours'],
      ['3 ans', 'de données, d\'octobre 2023 à septembre 2026'],
    ],
    contexte:
      "Un responsable commercial demande d'analyser le chiffre d'affaires et la marge des 12 derniers mois, de repérer les anomalies, de décomposer les écarts et de justifier chaque constat. Dans la cible, Qlik calcule, un LLM choisit les investigations, des outils MCP en lecture seule exécutent, et l'humain décide.",
    donnees:
      "Données fictives générées par un script Python sans dépendance, à graine fixe : 7 500 commandes, 500 clients, 40 produits, 8 commerciaux, 6 villes, 3 canaux, 288 objectifs mensuels, avec les empreintes SHA-256 des fichiers.",
    demarche: [
      'Générer : un jeu reproductible à l\'identique, avec des anomalies qualité volontaires.',
      'Séparer : données d\'exercice, variante sans coûts, et corrigé réservé à l\'évaluateur.',
      'Documenter : KPI, dictionnaire et protocole avant toute modélisation.',
      'Préparer l\'accès : scripts de chargement Qlik et trois outils MCP en lecture seule, avec des mesures fixées à l\'avance.',
      'Prévoir la suite : boucle bornée, validation humaine, comparaison sur 5 + 5 exécutions.',
    ],
    resultats: [
      'Livré : générateur, CSV, scénarios qualité, contrôles, documentation, scripts Qlik et prototype du pont MCP.',
      'Pas encore réalisé, et écrit comme tel : comparaison des chiffres avec Qlik, orchestration, agent et comparaison des modèles.',
      'Limite assumée : un dossier nommé « privé » n\'est pas un contrôle d\'accès ; l\'accès de l\'agent devra être limité techniquement.',
    ],
    retiens:
      "Avant d'évaluer un agent, il faut un terrain où la bonne réponse est connue. J'ai commencé par le corrigé, pas par le modèle.",
  },
  {
    slug: 'agent-six',
    titre: 'Agent Six, plateforme multi-agents gouvernée',
    question: 'Comment faire collaborer six agents spécialisés, avec des responsabilités claires et une validation humaine ?',
    reponse: 'Six agents Hermes en ligne sur Buzz, une messagerie privée alternative à Slack, avec identités, tests et Kanban.',
    tags: ['Hermes Agent', 'Buzz', 'Python', 'PostgreSQL', 'Docker'],
    image: 'agent-six.jpg',
    legende: 'L\'organisation : six agents spécialisés dans un espace commun, un humain qui arbitre et valide.',
    chiffres: [
      ['6', 'agents joignables individuellement'],
      ['18 s', 'pour provisionner cinq profils'],
      ['2 / 2', 'tests des gateways réussis'],
      ['0', 'secret détecté par le scan Gitleaks'],
    ],
    contexte:
      "Les assistants IA individuels ne suffisent pas à structurer un processus d'entreprise qui mobilise plusieurs interlocuteurs et plusieurs niveaux de validation. Agent Six organise des agents spécialisés dans un espace de travail commun, avec un humain qui arbitre, autorise et valide.",
    donnees:
      "Pas de données métier à ce stade : identités des agents, configuration du relais, backlog YAML et catalogue de Data Products avec ses contrôles de gouvernance.",
    demarche: [
      'Héberger : relais Buzz privé sur un serveur dédié, avec DNS, TLS, PostgreSQL et Redis.',
      'Identifier : une identité par agent, six profils publiés, inscription au canal général.',
      'Fiabiliser : correctif de présence déployé sur les deux gateways, six agents vus en ligne.',
      'Tester : tests Pytest des gateways, rapport JUnit, scan Gitleaks.',
      'Piloter : GitHub Project privé, 20 champs, six statuts Kanban.',
    ],
    resultats: [
      'Six conversations individuelles recettées, six agents en ligne.',
      'Provisioning automatisé de cinq profils en 18 secondes.',
      'Incident d\'authentification résolu ; les reconnexions après 300 s d\'inactivité restent à l\'étude, et c\'est affiché.',
      'Prochaines étapes : délégation entre agents, validation humaine, premier workflow DataOps, indicateurs AgentOps et FinOps.',
    ],
    retiens:
      "L'enjeu n'est pas d'avoir six agents, mais de savoir qui fait quoi, qui valide et ce que ça coûte. J'ai commencé par l'identité, la présence et les tests, avant toute autonomie. Le dépôt est privé.",
  },
  {
    slug: 'hermes-squad-operations',
    titre: 'Hermes Squad Operations',
    question: 'Comment faire tourner six agents IA sur un serveur dédié sans perdre le contrôle des coûts ni des secrets ?',
    reponse: 'Un socle de référence : six rôles répartis dans deux conteneurs, avec sécurité, coûts et reprise documentés.',
    tags: ['Hermes Agent', 'Docker', 'Ubuntu', 'Telegram'],
    code: gh('hermes-squad-operations'),
    image: 'hermes-squad-operations.jpg',
    legende: 'Les six rôles : trois profils dans le conteneur coordination, trois dans le conteneur opérations.',
    chiffres: [
      ['6', 'agents, un rôle chacun'],
      ['2', 'conteneurs : coordination et opérations'],
      ['0', 'secret ou donnée métier dans Git'],
      ['1', 'version épinglée de Hermes'],
    ],
    contexte:
      "Un agent IA utile en entreprise doit avoir un rôle précis, un périmètre et un coût mesurable. Le projet pose le socle d'une équipe de six agents sur un serveur dédié avant de leur confier des missions.",
    donnees:
      "Pas de données métier : le dépôt contient la configuration Docker Compose, les instructions des six rôles, l'architecture de sécurité et les contrats de mission.",
    demarche: [
      'Répartir : orchestrateur, réception et documents dans le conteneur coordination ; contrôle, exécution et reporting dans le conteneur opérations.',
      'Épingler : image Hermes en version fixe, profils conservés après redémarrage.',
      'Sécuriser : aucun secret dans Git, sauvegardes chiffrées hors serveur prévues pour les mémoires et les sessions.',
      'Mesurer : un document dédié aux coûts et aux bénéfices, et un contrat de mission par rôle.',
    ],
    resultats: [
      'Hermes installé : deux conteneurs, trois profils par conteneur, instructions vérifiées.',
      'Modèles attribués aux six profils ; en attente, aucun appel n\'est lancé.',
      'Reste à faire, et affiché comme tel : gateways, Telegram, tableau de bord, protection de branche et test de restauration.',
    ],
    retiens:
      "Un profil d'agent n'est pas une barrière de sécurité, et Docker ne réduit pas la consommation de tokens : je l'écris noir sur blanc plutôt que de le laisser supposer. Le socle passe avant les missions.",
  },
  {
    slug: 'arrivee',
    titre: 'ARRIVÉE',
    question: 'Peut-on garantir à un voyageur son heure d\'arrivée, et pas seulement son heure de départ ?',
    reponse: 'Une plateforme ferroviaire : carte 3D des gares SNCF en temps réel, cockpit métier, simulateur voyageur et agent conversationnel.',
    tags: ['Python', 'FastAPI', 'API REST', 'React', 'Docker', 'Kubernetes'],
    demo: 'https://arrivee-flame.vercel.app',
    image: 'arrivee.jpg',
    legende: 'Le scénario « Incident en direct » : un TGV Paris → Lyon, son heure d\'arrivée estimée et la certitude d\'y arriver.',
    chiffres: [
      ['55', 'tests API réussis'],
      ['22', 'tests d\'interface réussis'],
      ['33', 'tests de bout en bout, sur 4 profils d\'appareil'],
      ['5', 'sources de données ouvertes, sans clé'],
    ],
    contexte:
      "Un voyageur se soucie moins de l'heure de départ que de l'heure à laquelle il arrivera. ARRIVÉE réunit un simulateur voyageur, un cockpit pour l'exploitant, une vue du réseau sensible, un module Aiguillage, une Vision 2060 et un agent conversationnel.",
    donnees:
      "Données ouvertes : horaires temps réel SNCF (SIRI Lite, via transport.data.gouv.fr, lus au plus une fois par minute), référentiel des gares, OpenStreetMap, relief Mapzen, plans et photos aériennes de l'IGN.",
    demarche: [
      'Construire l\'API : FastAPI pour les données, les itinéraires, l\'Aiguillage et l\'agent en flux continu.',
      'Construire l\'interface : application web installable en React 19, carte 3D gare par gare avec trains animés sur les vraies voies.',
      'Garder le contrôle : sans clé d\'API, l\'agent répond avec ses règles locales et aucune donnée ne sort.',
      'Industrialiser : Docker Compose, manifestes Kubernetes pour la recette et la production, politique de sécurité limitée aux sources déclarées.',
      'Tester : tests et lint de l\'API, tests d\'interface, tests de bout en bout sur la pile Docker.',
    ],
    resultats: [
      'Démo en ligne : interface et API servies depuis la même origine.',
      'Vue « En direct » : une colonne par gare, hauteur = départs dans l\'heure, couleur = ponctualité.',
      '« Remonter le temps » : photos aériennes de 1950 à 2005 et cartes anciennes en fondu.',
      '55 tests API, 22 tests d\'interface et 33 tests de bout en bout réussis au 4 novembre 2026.',
    ],
    retiens:
      "Les données ouvertes suffisent à construire une expérience riche, à condition d'en respecter les règles : une lecture par minute, des licences citées. Le dépôt reste privé ; la démo est publique.",
  },
  {
    slug: 'immo-agentic-ai',
    titre: 'Immo Agentic AI',
    question: 'Comment repérer les biens immobiliers rentables sans confondre une donnée inconnue avec un zéro ?',
    reponse: 'Un agent immobilier gouverné : outils déterministes, taxonomie stricte, recherche et filtres, en prototype local.',
    tags: ['Node.js', 'API REST', 'IA générative'],
    image: 'immo-agentic-ai.jpg',
    legende: 'L\'architecture retenue : un agent central, des compétences métier, des outils déterministes et des évaluations.',
    chiffres: [
      ['17', 'phases validées sur la feuille de route'],
      ['28 / 28', 'suites de tests réussies'],
      ['17', 'filtres de recherche'],
      ['31 ms', 'pour servir le contexte à 1 000 biens (p95)'],
    ],
    contexte:
      "Un investisseur compare des annonces immobilières : rendement, cash-flow, occupation, statut meublé. L'architecture retenue : un agent central, des compétences métier, des outils déterministes, une mémoire, une présentation et des évaluations ; les sous-agents restent optionnels.",
    donnees:
      "Jeu de développement synthétique et 100 % déterministe : 500 biens par défaut (1 000 testés), 15 villes françaises, 4 visuels par bien. Une part porte volontairement des valeurs inconnues.",
    demarche: [
      'Fixer les règles : inconnu ≠ 0 ≠ faux, rendement annoncé ≠ rendement calculé, jamais de substitution.',
      'Construire l\'API : recherche par référence exacte, 17 filtres, 12 tris déterministes, pagination côté serveur.',
      'Construire l\'écran Opportunités : application web installable, filtres en tiroir, états distincts (aucun résultat, erreur, hors ligne, données périmées).',
      'Tester : 28 suites, dont 30 contrôles sur le jeu synthétique, et un enregistrement de référence qui ne doit jamais bouger.',
    ],
    resultats: [
      'Écran Opportunités utilisable de bout en bout sur le prototype local.',
      'Contexte servi en 13 ms à 500 biens et 31 ms à 1 000 biens (p95).',
      'Enregistrement de référence intact : rendement annoncé 7,9 %, recalculé 8,476 %, jamais substitué.',
      'Limites : prototype local, collecte d\'une source externe bloquée, recette visuelle encore manuelle. Le dépôt est privé.',
    ],
    retiens:
      "Dans l'immobilier comme en finance, une valeur manquante affichée comme un zéro fausse tout le classement. J'ai inscrit ces règles dans les tests avant d'écrire l'interface.",
  },
];

export const autres = [
  { titre: 'Journal data', texte: 'Une note technique publiée chaque soir par GitHub Actions, après validation de l\'auteur.', tags: 'GitHub Actions, Python', url: pages('data-notes') },
  { titre: 'BI Migration Framework', texte: 'Pilotage d\'un projet de migration BI par le code : backlog YAML, tableau Kanban, indicateurs.', tags: 'GitHub Actions, YAML', url: gh('bi-migration-framework') },
  { titre: 'Mon premier CI/CD', texte: 'Tester un changement puis publier un site automatiquement : le parcours complet, expliqué.', tags: 'Python, GitHub Actions', url: pages('mon-premier-ci-cd') },
];

// MVP : opportunités qualifiées dans la veille Product Factory.
export const mvpPhare = {
  slug: 'finance-check',
  titre: 'Finance Check',
  question: 'Le reporting des établissements est-il complet et juste avant d\'aller en direction ?',
  reponse: '21 contrôles en quelques secondes, dans le navigateur, sans rien envoyer.',
  tags: ['TypeScript', 'React', 'Web Worker', 'Excel et CSV'],
  demo: 'https://catalogue.cedricnana.fr/finance-check/',
  site: 'https://catalogue.cedricnana.fr/',
  image: 'finance-check.jpg',
  legende: 'La démo en ligne, sur les données d\'une entreprise fictive.',
  chiffres: [
    ['21', 'contrôles à chaque dépôt'],
    ['0', 'fichier envoyé à un serveur'],
    ['190 000', 'lignes contrôlées en 1,5 seconde'],
    ['0', 'anomalie masquée ou supprimée'],
  ],
  contexte:
    "Un contrôleur de gestion multi-sites reçoit chaque mois les fichiers de ses établissements et la consolidation. Un site absent, une pièce en double ou un écart de montant passe facilement jusqu'au comité de direction.",
  donnees:
    "Une entreprise fictive de 20 établissements : fichiers CSV ou Excel et consolidation du mois. Deux jeux : une clôture propre et une clôture à problèmes.",
  demarche: [
    'Déposer les fichiers du mois : ils restent sur le poste, le contrôle s\'exécute dans l\'onglet du navigateur.',
    'Contrôler : lecture, complétude, doublons de pièces, rapprochement avec la consolidation. Chaque étape est horodatée.',
    'Classer chaque anomalie (bloquante, majeure, mineure) avec le fichier et la ligne source.',
    'Décider : un contrôle non exécuté ou en erreur bloque la clôture. Rapport Excel ou PDF pour le comité.',
  ],
  resultats: [
    '21 contrôles exécutés à chaque dépôt, aucun fichier envoyé à un serveur.',
    '190 000 lignes contrôlées en 1,5 seconde (mesure du 15/12/2026 sur un ordinateur portable récent).',
    'Sur la clôture à problèmes, la clôture est bloquée et chaque anomalie est prouvée jusqu\'à la ligne.',
  ],
  retiens:
    "Une absence de donnée n'est pas un zéro déclaré, et un contrôle qui n'a pas tourné ne vaut pas un contrôle conforme. Le rapport aide à décider ; ce n'est pas une certification comptable.",
};

// statut : 'instruire' (en cours de qualification) ou 'reserve' (gardé en réserve)
export const mvps = [
  { secteur: 'Finance', probleme: 'Suivre les rejets de facturation électronique entre l\'ERP et la plateforme', pour: 'RAF, responsable facturation', idee: 'Une file d\'exceptions en lecture seule : statut, cause, responsable et preuve.', statut: 'instruire' },
  { secteur: 'Finance', probleme: 'Isoler les factures en retard réellement bloquées par un litige', pour: 'Credit manager, RAF', idee: 'Rapprocher balance âgée, litiges et avoirs avant toute relance.', statut: 'instruire' },
  { secteur: 'Immobilier', probleme: 'Contrôler le loyer de référence avant de signer un bail', pour: 'Responsable gestion locative', idee: 'Précontrôle d\'un lot de baux : arrêté daté, catégorie, plafond, exceptions en revue humaine.', statut: 'instruire' },
  { secteur: 'Assurance', probleme: 'Vérifier l\'exhaustivité des réclamations remontées par les délégataires', pour: 'Responsable réclamations, conformité', idee: 'Distinguer un zéro confirmé, une absence de remise et un désaccord.', statut: 'instruire' },
  { secteur: 'Assurance', probleme: 'Justifier les écarts de commissions de courtage', pour: 'Responsable financier du courtier', idee: 'Réutiliser le moteur de rapprochement de Finance Check.', statut: 'reserve' },
  { secteur: 'Banque', probleme: 'Prouver la complétude et la datation des dossiers LCB-FT', pour: 'Conformité, contrôle permanent', idee: 'Contrôler métadonnées et dates des pièces, sans notation du client.', statut: 'reserve' },
  { secteur: 'Banque', probleme: 'Contrôler les totaux d\'un export avant la collecte OFR', pour: 'Responsable reporting réglementaire', idee: 'Vérifier schéma, totaux et versions sans rapatrier de données transactionnelles.', statut: 'reserve' },
  { secteur: 'Banque, assurance', probleme: 'Expliquer les rejets de validation du registre DORA', pour: 'Responsable risques TIC', idee: 'Prévalider les références entre tables et expliquer chaque rejet.', statut: 'reserve' },
  { secteur: 'PMO', probleme: 'Rapprocher les preuves de décision des projets d\'un portefeuille', pour: 'Directeur de projet, PMO', idee: 'Relier décision, lot, version, contrôle et preuve.', statut: 'reserve' },
  { secteur: 'Finance, achats', probleme: 'Qualifier les exceptions de la chaîne commande, livraison, facture', pour: 'Responsable achats, comptabilité', idee: 'Caractériser une exception à la fois, paiement hors périmètre.', statut: 'reserve' },
  { secteur: 'Conformité', probleme: 'Assembler les preuves d\'un contrôle sur pièces', pour: 'DPO, contrôle interne', idee: 'Index des justificatifs et liste des pièces manquantes.', statut: 'reserve' },
];

// Titre, description, projets, articles LinkedIn (facultatif : titre court et adresse).
export const competences = [
  ['Qlik Sense et QlikView', 'Modélisation, scripting, performance, administration et MCO', ['qlik-cloud-finops', 'qlikview-ci-cd', 'veloriax-assurance', 'migration-spotfire-qlik', 'qlik-airflow', 'qlik-reload-monitor', 'pilotage-fidelisation'], [
    ['De la QMC à Qlik Automate', 'https://www.linkedin.com/pulse/de-la-qmc-%C3%A0-qlik-automate-orchestrer-un-pipeline-bronze-c%C3%A9dric-nana-zdkke/'],
  ]],
  ['Power BI', 'Power Query, DAX, Deneb, modèle en étoile, publication', ['observatoire-population-mondiale', 'pilotage-fidelisation', 'lab-sales-analysis']],
  ['CI/CD et DataOps', 'GitHub Actions, promotion de DEV à PROD, contrôles bloquants, tests automatisés', ['qlikview-ci-cd', 'bigquery-terraform'], [
    ['Qlik : de la CI/CD à l\'observabilité', 'https://www.linkedin.com/pulse/qlik-de-la-cicd-%C3%A0-lobservabilit%C3%A9-c%C3%A9dric-nana-yf3re/'],
  ]],
  ['Optimisation et FinOps', 'BigQuery : partitions, vues matérialisées, octets lus ; coûts Qlik Cloud et dépenses IT', ['bigquery-terraform', 'qlik-cloud-finops', 'technology-spend-intelligence']],
  ['Observabilité', 'Suivi des livraisons, des rechargements et des pipelines, historique des exécutions', ['qlikview-ci-cd', 'qlik-cloud-finops', 'qlik-reload-monitor', 'pipeline-lens', 'lab-sales-analysis'], [
    ['Qlik : de la CI/CD à l\'observabilité', 'https://www.linkedin.com/pulse/qlik-de-la-cicd-%C3%A0-lobservabilit%C3%A9-c%C3%A9dric-nana-yf3re/'],
  ]],
  ['Migration BI', 'QlikView, SAS et Spotfire vers Qlik Sense, audit du patrimoine, non-régression', ['enterprise-bi-discovery', 'migration-spotfire-qlik', 'mistral-conversion'], [
    ['Migration vers Qlik Cloud avec QAMT', 'https://www.linkedin.com/pulse/migration-vers-qlik-cloud-s%C3%A9curiser-la-continuit%C3%A9-m%C3%A9tier-c%C3%A9dric-nana-rdzje/'],
    ['Migrer un tableau de bord Spotfire vers Qlik Sense', 'https://www.linkedin.com/pulse/migrer-un-tableau-de-bord-spotfire-vers-qlik-sense-%C3%A0-la-c%C3%A9dric-nana-9z2ee/'],
  ]],
  ['Qualité des données', 'Portes qualité, contrôles bloquants, preuve à la ligne', ['finance-check', 'duckdb-quality-gate', 'qlik-airflow', 'lab-sales-analysis', 'veloriax-habitat', 'qlikview-ci-cd', 'bigquery-terraform', 'aws-hr-data-governance'], [
    ['Le reload est vert, le CA est faux', 'https://www.linkedin.com/pulse/le-reload-est-vert-ca-faux-une-quality-gate-dans-cha%C3%AEne-c%C3%A9dric-nana-3blce/'],
  ]],
  ['Data engineering', 'Pipelines de données, Airflow, DuckDB, PostgreSQL, BigQuery, Terraform, Docker, architecture médaillon', ['lab-sales-analysis', 'qlik-airflow', 'duckdb-quality-gate', 'pipeline-lens', 'veloriax-habitat', 'bigquery-terraform']],
  ['SQL', 'SQL Server, PostgreSQL, Oracle, DuckDB, BigQuery, Amazon Athena', ['migration-spotfire-qlik', 'duckdb-quality-gate', 'lab-sales-analysis', 'bigquery-terraform', 'aws-hr-data-governance']],
  ['Python et modèles', 'Scoring, prévision, simulation', ['pilotage-fidelisation', 'veloriax-assurance'], [
    ['Prédire le churn client', 'https://www.linkedin.com/pulse/pr%C3%A9dire-le-churn-client-du-besoin-m%C3%A9tier-%C3%A0-la-liste-dappels-nana-znk4e/'],
  ]],
  ['IA appliquée à la BI', 'Assistants tracés, RAG gouverné, solutions multi-LLM avec LiteLLM, vérification des réponses', ['veloriax-assurance', 'mistral-conversion', 'rag-entreprise', 'brief-bi-telegram', 'agent-six', 'hermes-squad-operations', 'bi-agent-investigator', 'immo-agentic-ai'], [
    ['Convertir des expressions avec l\'API Mistral', 'https://www.linkedin.com/pulse/api-mistral-et-python-convertir-5-expressions-spotfire-c%C3%A9dric-nana-8seue/'],
    ['Installer Hermes, du VPS au brief BI', 'https://www.linkedin.com/pulse/installer-hermes-du-vps-au-brief-bi-dans-telegram-c%C3%A9dric-nana-pvxoe/'],
    ['Construire un RAG d\'entreprise gouverné', 'https://www.linkedin.com/pulse/construire-un-rag-dentreprise-gouvern%C3%A9-pourquoi-le-llm-c%C3%A9dric-nana-2erne/'],
    ['AI Ops Investigator, du LLM à l\'agent IA', 'https://www.linkedin.com/pulse/ai-ops-investigator-du-llm-%C3%A0-lagent-ia-de-production-c%C3%A9dric-nana-ek2ee/'],
  ]],
];

export const parcours = [
  ['Depuis 2023', 'Lead BI, référent plateforme Qlik Sense et MCO', 'Galian-SMABTP, Paris', 'Deux migrations Qlik Sense, reportings SQL Server vers PostgreSQL, décommissionnement SAS. Applications sinistres, contrats, facturation et finance. Supervision des rechargements, lignage et réconciliation des données avec DataGalaxy.'],
  ['Pilote IA de la mission', 'Conception d\'une solution multi-LLM pour le rapprochement des factures', 'Galian-SMABTP, Paris', 'Contrôle de la facturation et détection d\'anomalies avec Python et LiteLLM : routage entre modèles, comparaison des modèles, suivi des coûts, de la qualité et des performances dans Power BI.'],
  ['2023', 'Développeur BI Qlik Sense', 'Mercuria, Genève', 'Réconciliation de deux portefeuilles de trading et tableaux de bord de suivi.'],
  ['2022 – 2023', 'Expert BI Qlik Sense et MCO', 'BNP Paribas Cardif, Nanterre', 'Applications de 535 millions de lignes optimisées, migration de plateforme, MCO.'],
  ['2021 – 2022', 'Référent technique BI Qlik Sense', 'Airbus, Toulouse', 'Reporting des programmes A320 à A380, agilité SAFe.'],
  ['2021', 'Référent technique BI Qlik Sense', 'RATP Dev, Paris', 'Applications siège et ventes, ingestion depuis Amazon S3 et Snowflake.'],
];

// Familles utilisées par le filtre (une technologie → une famille).
export const familles = {
  QlikView: 'Qlik', 'Qlik Sense': 'Qlik','Qlik Sense Cloud': 'Qlik', 'Qlik Cloud': 'Qlik',
  'Power BI': 'Power BI', DAX: 'Power BI', 'Power Query': 'Power BI', Deneb: 'Power BI',
  Python: 'Python', 'scikit-learn': 'Python', FastAPI: 'Python',
  SQL: 'SQL', DuckDB: 'SQL', SQLite: 'SQL', PostgreSQL: 'SQL', pgvector: 'SQL',
  'Apache Airflow': 'Airflow',
  'Serveur MCP': 'IA générative', 'LLM local': 'IA générative', 'API Mistral': 'IA générative', 'Hermes Agent': 'IA générative',
  'Google Cloud Run': 'Cloud', 'Cloudflare R2': 'Cloud', Ubuntu: 'Cloud', BigQuery: 'Cloud', Terraform: 'Cloud', Kubernetes: 'Cloud',
  'Amazon Athena': 'Cloud', 'AWS Glue': 'Cloud', 'Amazon S3': 'Cloud', 'Amazon QuickSight': 'Cloud',
  Docker: 'Docker', 'GitHub Actions': 'CI/CD',
  Dataiku: 'Dataiku', Spotfire: 'Spotfire', IronPython: 'Spotfire',
  'API REST': 'API', Telegram: 'API', Buzz: 'API', systemd: 'Cloud',
  FinOps: 'FinOps', Observability: 'Observability', Grafana: 'Observability',
  React: 'Web', 'Next.js': 'Web', 'Node.js': 'Web', Looker: 'Looker',
};
