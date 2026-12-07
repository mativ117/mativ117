# Instructions pour la vitrine de Mathieu Orfila

## Descriptions des projets

- Lors de tout ajout ou changement d’objectif, de périmètre ou de disponibilité d’un projet présenté, vérifier sa description sur la vitrine.
- Lire le README actuel du dépôt source et, si nécessaire, sa documentation de conception. Expliquer en une ou deux phrases le but du projet, à qui ou à quoi il sert, puis son principe. Ne pas copier une liste de fonctionnalités ni un numéro de version dans le texte public.
- Distinguer l’objectif, les fonctionnalités effectivement livrées et les pistes futures. Ne pas annoncer une démo ou une publication non vérifiée.
- Mettre à jour ensemble `docs/projects.js` et `docs/projects.en.json`, y compris le statut si nécessaire. Lancer `node build.cjs` et committer les deux pages HTML régénérées avec les sources.
- Vérifier l’alignement français/anglais et préserver les noms propres des projets.
- Si une demande concerne l’évolution d’un autre dépôt, inclure cette vitrine dans le suivi lorsque l’accès est disponible. Si la mise à jour ne peut pas être faite, signaler précisément ce qui reste à aligner. Cette consigne est un processus éditorial, pas une synchronisation automatique.

## Présentation personnelle

La section « Un terrain d’expérimentation » / « A space to experiment » présente la démarche : tester des idées, apprendre en construisant et affiner les projets. Ne pas remettre de liste de centres d’intérêt ni de détails biographiques. L’univers personnel reste suggéré par l’esthétique. Ne pas réintroduire d’anciennes informations personnelles dans les pages ni les notes publiques de maintenance.

## Direction artistique

Conserver le bleu nuit, l’ambre et les références orbitales subtiles. Garder le parcours court : introduction, projets, démarche d’expérimentation. Toute modification visible doit être cohérente en français et en anglais.

## Ton des descriptions et cohérence GitHub

- Privilégier une formulation naturelle centrée sur la promesse, l’usage et les bénéfices. Laisser les détails d’architecture au README technique.
- Aligner le sens entre vitrine FR/EN, introduction des README et champ About/Description des dépôts. Mettre à jour ce dernier lorsque les outils le permettent ; sinon fournir le texte exact et signaler la limite, sans prétendre l’avoir changé.
- Calque : simplicité et confidentialité (FR : « Transformez vos PDF et scans en documents Word, simplement et en toute confidentialité. » ; EN : « Turn PDFs and scans into Word documents, simply and privately. »).
- Ne pas qualifier Calque d’outil d’anonymisation : il ne supprime pas les données personnelles du document. Éviter les garanties absolues de sécurité ou d’anonymat.
- Illustrations CoachOS : conserver une géométrie cohérente de demi-terrain ou terrain complet, anneau centré, arc à trois points centré sur l’anneau et raccordé aux segments de coin.

## Liens des projets

Pour chaque projet publié, afficher d’abord un lien direct vers l’application ou le site, avec un libellé adapté au projet et traduit en FR/EN ; afficher ensuite le lien GitHub « Code source » / « Source code ». Conserver les adresses de publication vérifiées dans `docs/projects.js` et les libellés anglais dans `docs/projects.en.json`. Pour un projet non publié, ne pas inventer de lien : garder le lien source jusqu’à sa publication.

## Positionnement Processarium

Présenter explicitement Processarium comme un atelier pour comprendre les processus de travail avec l’IA (rôles, échanges, parallélisme, validations humaines), et non le travail en général. Garder cette précision dans la catégorie et la première phrase, en français et en anglais. L’atelier illustre des scénarios ; ne pas prétendre qu’il exécute réellement des agents IA.

## Statut visible obligatoire

Chaque fiche doit afficher sous son titre une ligne « Statut » / « Status » avec un badge explicite et lisible (au moins 12 px), sur ordinateur et mobile. La génération doit refuser une valeur manquante. Vérifier le README du projet avant de changer son état ; utiliser exclusivement la nomenclature définie ci-dessous. Maintenir les deux langues en même temps.

## Nomenclature fixe des statuts

Source unique : `docs/statuses.json`. Trois codes exclusivement : `building`, `try`, `ready`. La génération traduit le code commun et refuse tout code inconnu. Ne pas dupliquer le statut dans les traductions des projets.

- `building` — En chantier / Work in progress : encore en construction, usage principal ou validations en chantier ; une version publique peut exister.
- `try` — À essayer / Try it out : expérience accessible pour découvrir et tester, encore expérimentale ou en validation.
- `ready` — Prêt à utiliser / Ready to use : usage principal validé pour une utilisation courante, sans sous-entendre une garantie absolue.

Attribution actuelle : Calque et CoachOS `building` ; Processarium et Les Royaumes de l’Éclipse `try` ; AI Learning Path (`ia_learning`) `ready` (parcours publié, activités disponibles et contrôles d’usage documentés). Réévaluer sur preuves. Cette nomenclature remplace tous les anciens statuts ; ne pas en créer de nouveaux. Mathieu ne veut aucune section ou légende explicative des statuts sur le site : afficher uniquement les badges dans les fiches. Garder les critères dans la documentation du dépôt.

## Signature personnelle discrète

Mathieu ne veut pas son prénom/nom en très grand. Garder `mo.` comme signature visuelle, et « Créer. Explorer. Affiner. » / « Create. Explore. Refine. » comme titre d’accueil. Le nom peut rester discret dans le pied de page et les métadonnées.

## Vie du décor orbital

Mathieu souhaite une animation orbitale toujours active, sans bouton. Les étoiles et poussières dérivent lentement ; la planète bouge légèrement. Utiliser les animations CSS directement, sans script ni lecture d’une ancienne préférence de stockage. Cette demande remplace les anciennes consignes de bouton et de désactivation automatique. Conserver l’effet en FR/EN, discret et non interactif, sans gêner la lecture.

## Sélection des dépôts

Présenter les projets publics ayant un objectif et un contenu vérifiables. Ne pas ajouter de fiche pour un dépôt vide. À la dernière revue, `d-clic` était vide et reste hors de la vitrine ; réévaluer lorsqu’il contient une présentation et du contenu. Le dépôt de la vitrine ne s’ajoute pas à sa propre liste de projets. L’index d’accueil doit être généré depuis la même liste que les fiches.

## Dernière revue éditoriale — 7 décembre 2026

Les cinq projets affichés ont été revus à partir de leurs README, des documents de conception pertinents et des livraisons publiques : Calque, CoachOS, Les Royaumes de l’Éclipse, Processarium et AI Learning Path. « Le Passage des noms » dispose maintenant d’une ouverture jouable publiée en sixième séquence ; le lien vérifié sélectionne `?v=2.0-sequence-6`. La fiche décrit l’aventure d’Iria et distingue toujours la campagne précédente, jouable séparément ; ne pas attribuer à cette refonte les trois chapitres de l’ancienne campagne. Les statuts des cinq projets restent inchangés, faute de preuve justifiant une promotion. Le lien anglais de Processarium doit sélectionner `?lang=en`. `Jarvis_assistant` est issu d’OpenJarvis ; ne pas le présenter comme une création originale de Mathieu sans travail spécifique vérifié et attribution claire au projet d’origine.

La recherche publique incluant les forks retrouve huit dépôts. `RTS-AAA` est vide et reste hors de la vitrine. `Jarvis_assistant` conserve le README et les liens d’OpenJarvis, sans réalisation personnelle identifiable : exclusion maintenue. La vitrine ne s’ajoute pas à elle-même. Les champs About de Processarium et AI Learning Path sont vides et celui de Calque décrit encore d’anciens choix de conversion ; les README actuels sont cohérents, mais l’outil connecté ne permet pas d’écrire ces champs About.

## Expérience et ressources locales — décembre 2026

Préserver un accueil court et les raccourcis d’usage (`intent` en français et anglais), la navigation clavier et les cibles tactiles. Les illustrations doivent rester entières (`object-fit: contain`), notamment le demi-terrain CoachOS. Le script local `docs/experience.js` améliore la progression et le repère du projet courant sans réseau ni stockage ; l’ensemble du contenu doit rester lisible sans JavaScript. Le décor reste animé quand il est visible et peut être mis en pause hors écran ou dans un onglet masqué.

Servir les polices et ressources localement avec leurs licences, garder la CSP et `no-referrer`. Ne jamais publier de fichier d’environnement, de clé ni de donnée issue d’un dépôt privé. Exécuter `node build.cjs`, `node tests/project-safety.cjs` et `node scripts/check-public.cjs` avant publication. Le validateur refuse les identifiants dangereux et les destinations non prévues ; ajouter délibérément une nouvelle destination si un projet change réellement d’hébergement. Ne pas réintroduire d’analytics sans une configuration demandée et fournie par le propriétaire.

## Découpage retenu — décembre 2026

Mathieu préfère l’accueil avec le slogan à gauche et le décor orbital à droite, puis Calque en fiche large et les autres projets en deux colonnes. Sur mobile, conserver une seule colonne. Prendre ce découpage comme base des prochaines améliorations visuelles et préserver les protections et ressources locales.

