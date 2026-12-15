// Contenu du portfolio. Modifier ce fichier, puis lancer : node src/build.mjs
// Chiffres repris des README des dépôts, du CV et de la page Finance Check.

export const site = {
  nom: 'Cédric NANA',
  role: 'Expert Qlik Sense et lead BI & Data',
  url: 'https://cnanaj-wq.github.io/',
  cv: 'assets/CV_Cedric_NANA.pdf',
  linkedin: 'https://www.linkedin.com/in/c%C3%A9dric-nana-68466a28/',
  github: 'https://github.com/cnanaj-wq',
  description:
    "Portfolio de Cédric NANA, expert Qlik Sense et lead BI & Data : projets BI, data engineering et qualité des données, avec démos en ligne.",
};

const gh = (r) => `https://github.com/cnanaj-wq/${r}`;
const pages = (r, p = '') => `https://cnanaj-wq.github.io/${r}/${p}`;

export const projets = [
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
    reponse: 'Quatre contrôles SQL pour 2,8 secondes de plus sur 9,6 millions de lignes.',
    tags: ['DuckDB', 'SQL', 'Apache Airflow', 'PostgreSQL', 'Python'],
    code: gh('duckdb-quality-gate'),
    image: 'duckdb-quality-gate.jpg',
    legende: 'Le déroulé de la porte qualité, avant la publication des KPI.',
    chiffres: [
      ['450', 'magasins dans 18 pays'],
      ['9,6 M', 'de lignes testées'],
      ['4', 'contrôles SQL automatiques'],
      ['+2,8 s', 'sur le plus gros volume'],
    ],
    contexte:
      "Un réseau fictif de 450 magasins, dans 18 pays et 14 devises, envoie chaque jour ses ventes et ses rapports de clôture. Fichier manquant, fichier en double, écart entre ventes et clôture : un pipeline entièrement vert peut produire des KPI faux.",
    donnees:
      'Un générateur déterministe : 450 magasins, 18 pays, 14 devises, jusqu\'à 9 560 242 lignes par jour. Les mesures sont réelles et dépendent du poste.',
    demarche: [
      'Charger les fichiers du jour en couches bronze, silver et gold.',
      'Exécuter quatre contrôles SQL dans DuckDB avant publication : complétude, unicité, cohérence ventes et clôture, KPI.',
      'Bloquer la publication si un contrôle bloquant échoue ; la dernière version validée reste en ligne.',
      'Orchestrer avec Airflow et rejouer la journée une fois la source corrigée.',
      'Mesurer le coût des contrôles selon le volume et comparer DuckDB à PostgreSQL.',
    ],
    resultats: [
      'Sans contrôle, le fichier manquant d\'un magasin déplace le CA France de − 3,2 % et un fichier en double celui des États-Unis de + 3,7 %, sans qu\'aucun job échoue.',
      'Sur 9 560 242 lignes : 27,6 s sans contrôles, 30,4 s avec (médiane de 3 exécutions).',
      'Les contrôles seuls prennent 3,3 s.',
      '7 tests automatisés.',
    ],
    retiens:
      "La réussite technique d'un pipeline ne garantit pas la fiabilité des KPI. Trois secondes de plus suffisent pour ne pas publier les anomalies testées ; d'autres anomalies demanderaient d'autres contrôles.",
  },
  {
    slug: 'mistral-conversion',
    titre: 'Conversion d\'expressions vérifiée',
    question: 'Un modèle de langage peut-il réécrire des expressions Spotfire pour Qlik Sense ?',
    reponse: '1 sur 5 au premier essai, 5 sur 5 quand Qlik Sense lui renvoie son erreur.',
    tags: ['Python', 'API Mistral', 'Qlik Sense Cloud'],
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
    slug: 'lab-sales-analysis',
    titre: 'Ventes d\'un réseau multi-pays',
    question: 'Le chiffre d\'affaires consulté chaque matin est-il complet et sans doublon ?',
    reponse: 'Deux portes qualité entre les couches : rien d\'incomplet n\'arrive dans Power BI.',
    tags: ['Python', 'SQL', 'PostgreSQL', 'Apache Airflow', 'Docker', 'Power BI'],
    code: gh('lab-sales-analysis'),
    image: 'lab-sales-analysis.jpg',
    legende: 'Le rapport Power BI, vue d\'ensemble.',
    chiffres: [
      ['30 000', 'tickets de caisse'],
      ['18', 'pays, montants en devise locale'],
      ['12', 'questions métier couvertes'],
      ['2', 'portes qualité'],
    ],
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
    slug: 'rag-entreprise',
    titre: 'Assistant documentaire gouverné',
    question: 'Comment un assistant documentaire respecte-t-il les droits de chacun ?',
    reponse: 'Même question, réponse différente et sourcée selon le pays, le rôle et l\'habilitation.',
    tags: ['Python', 'PostgreSQL', 'pgvector', 'Google Cloud Run', 'Cloudflare R2'],
    demo: 'https://lab.cedricnana.fr',
    code: gh('RAG-Enterprise-Lab'),
    site: pages('RAG-Enterprise-Lab'),
    image: 'rag-enterprise.jpg',
    legende: 'La page du projet, avec la vidéo et l\'accès à la démo.',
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
];

export const autres = [
  { titre: 'Qlik Reload Monitor', texte: 'Suivi en temps réel des rechargements Qlik Sense et QlikView, en lecture seule : étapes, QVD, alertes.', tags: 'Python, FastAPI, React', url: gh('qlik-reload-monitor') },
  { titre: 'Journal data', texte: 'Une note technique publiée chaque soir par GitHub Actions, après validation de l\'auteur.', tags: 'GitHub Actions, Python', url: pages('data-notes') },
  { titre: 'Pipeline Lens', texte: 'Lab Airflow 3 local avec une interface de suivi lisible, des alertes et une supervision Grafana.', tags: 'Airflow, Docker, TypeScript', url: gh('pipeline-lens-lab') },
  { titre: 'Veloriax Habitat', texte: 'Socle de données immobilier et assurance : 2,2 millions de lignes synthétiques, 25 tables.', tags: 'Python, BigQuery', url: gh('Veloriax-habitat-lab') },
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

export const competences = [
  ['Qlik Sense et QlikView', 'Modélisation, scripting, performance, administration et MCO', ['veloriax-assurance', 'migration-spotfire-qlik', 'qlik-airflow', 'pilotage-fidelisation']],
  ['Power BI', 'Modèle en étoile, rapports en lecture seule', ['pilotage-fidelisation', 'lab-sales-analysis']],
  ['Migration BI', 'QlikView, SAS et Spotfire vers Qlik Sense, non-régression', ['migration-spotfire-qlik', 'mistral-conversion']],
  ['Qualité des données', 'Portes qualité, contrôles bloquants, preuve à la ligne', ['finance-check', 'duckdb-quality-gate', 'qlik-airflow', 'lab-sales-analysis']],
  ['Data engineering', 'Airflow, DuckDB, PostgreSQL, Docker, architecture médaillon', ['qlik-airflow', 'duckdb-quality-gate', 'lab-sales-analysis']],
  ['SQL', 'SQL Server, PostgreSQL, Oracle, DuckDB', ['migration-spotfire-qlik', 'duckdb-quality-gate', 'lab-sales-analysis']],
  ['Python et modèles', 'Scoring, prévision, simulation', ['pilotage-fidelisation', 'veloriax-assurance']],
  ['IA appliquée à la BI', 'Assistants tracés, RAG gouverné, vérification des réponses', ['veloriax-assurance', 'mistral-conversion', 'rag-entreprise', 'brief-bi-telegram']],
];

export const parcours = [
  ['Depuis 2023', 'Lead BI, référent plateforme Qlik Sense et MCO', 'Galian-SMABTP, Paris', 'Deux migrations Qlik Sense, reportings SQL Server vers PostgreSQL, décommissionnement SAS, supervision des rechargements.'],
  ['2023', 'Développeur BI Qlik Sense', 'Mercuria, Genève', 'Réconciliation de deux portefeuilles de trading et tableaux de bord de suivi.'],
  ['2022 – 2023', 'Expert BI Qlik Sense et MCO', 'BNP Paribas Cardif, Nanterre', 'Applications de 535 millions de lignes optimisées, migration de plateforme, MCO.'],
  ['2021 – 2022', 'Référent technique BI Qlik Sense', 'Airbus, Toulouse', 'Reporting des programmes A320 à A380, agilité SAFe.'],
  ['2021', 'Référent technique BI Qlik Sense', 'RATP Dev, Paris', 'Applications siège et ventes, ingestion depuis Amazon S3 et Snowflake.'],
];

// Familles utilisées par le filtre (une technologie → une famille).
export const familles = {
  'Qlik Sense': 'Qlik', 'Qlik Sense Cloud': 'Qlik', 'Qlik Cloud': 'Qlik',
  'Power BI': 'Power BI',
  Python: 'Python', 'scikit-learn': 'Python',
  SQL: 'SQL', DuckDB: 'SQL',
  PostgreSQL: 'PostgreSQL', pgvector: 'PostgreSQL',
  'Apache Airflow': 'Airflow',
  'Serveur MCP': 'IA générative', 'LLM local': 'IA générative', 'API Mistral': 'IA générative', 'Hermes Agent': 'IA générative',
  'Google Cloud Run': 'Cloud', 'Cloudflare R2': 'Cloud', Ubuntu: 'Cloud',
  Docker: 'Docker', 'GitHub Actions': 'CI/CD',
  Dataiku: 'Dataiku', Spotfire: 'Spotfire', IronPython: 'Spotfire',
  'API REST': 'API', Telegram: 'API', systemd: 'Cloud',
};
