# mo. — carnet d’expérimentations

Vitrine statique en français et en anglais, publiée sur https://mativ117.github.io/mativ117/.

## Mettre à jour un projet

1. Vérifier son objectif, sa disponibilité et son état dans le dépôt source public.
2. Modifier `docs/projects.js` et `docs/projects.en.json`, y compris le court repère d’usage `intent`.
3. Conserver un des trois codes de `docs/statuses.json` : `building`, `try`, `ready`.
4. Lancer `node build.cjs`, `node tests/project-safety.cjs` et `node scripts/check-public.cjs`.
5. Envoyer les sources et les pages régénérées ensemble. GitHub Pages publie `main` → `/docs`.

Le site garde le lien de l’application avant le lien GitHub. Les illustrations sont des dessins de principe, pas des captures des applications. L’index est généré depuis les mêmes données que les fiches. Le nom complet ne sert pas de titre d’accueil ; aucune biographie ni liste d’intérêts personnels n’est nécessaire.

## Expérience de visite

Accueil centré sur une scène orbitale animée, navigation fixe et raccourcis décrivant l’usage de chaque projet. La galerie sans encadrements présente trois projets puis deux sur grand écran, passe à deux colonnes sur tablette et à une sur mobile. Les illustrations restent entières, sans recadrage des schémas. Le contenu, les liens et les statuts fonctionnent sans JavaScript.

`docs/experience.js` ajoute seulement la progression de lecture, le repère du projet courant et la pause du décor hors écran ou dans un onglet masqué. Aucun stockage, compte, formulaire, appel réseau ni suivi de visite n’est ajouté. L’animation orbitale reste active lorsqu’elle est visible, selon la préférence exprimée par le propriétaire.

## Ressources et sécurité

- Polices, illustrations, styles et script servis localement. Les licences SIL OFL des polices sont dans `docs/assets/fonts/`.
- Politique CSP dans les deux pages : scripts et polices locaux, connexions applicatives et intégrations de cadres bloquées, formulaires et objets désactivés. Les styles en ligne restent permis pour les paramètres décoratifs des étoiles.
- Politique de référent `no-referrer` pour les liens sortants.
- Validation au build des identifiants, traductions, trois statuts et URL HTTPS. Les liens source doivent pointer vers les dépôts publics prévus et les applications vers leur chemin GitHub Pages correspondant. Une nouvelle destination d’hébergement demande une adaptation délibérée de la validation.
- `scripts/check-public.cjs` vérifie les ressources publiables et quelques motifs courants de secrets ; il ne remplace pas un audit complet.
- Aucun outil analytics n’est installé. Un tableau de bord privé nécessite toujours le service et la configuration du propriétaire.

La revue porte sur l’état actuel des fichiers, sans audit complet de l’historique Git ou des métadonnées de compte. Les journaux d’hébergement GitHub Pages restent hors du contrôle de l’application. Une CSP en balise meta ne peut pas appliquer `frame-ancestors` : cette protection exige un en-tête HTTP de l’hébergeur. Aucune garantie absolue de sécurité n’est revendiquée.

## Vérification navigateur

Avec Python Playwright et Chromium disponibles : `python tests/browser.py`.

Le contrôle couvre les deux langues à 320, 375, 768 et 1440 px, les statuts, les liens directs/source, les ressources locales, l’absence de requête tierce, la pause du décor hors écran, le fonctionnement sans JavaScript et les débordements horizontaux. Les captures restent des fichiers locaux de développement et ne sont pas publiées.
