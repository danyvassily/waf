# État initial — 2026-12-13
Documentation initiale créée. Le dépôt était vide. Stack choisie : Expo Router, React Native Web, TypeScript. Aucun code applicatif, test ou déploiement réalisé.
Blocages : références binaires à ajouter et vérifier ; mapping et mesures à établir ; droits des visuels et données commerciales à valider. Les commandes et seuils décrits sont des cibles, pas des tests exécutés. Prochain lot : P0, puis P1.


## Mise à jour du 14 décembre 2026
Périmètre réduit à trois pages commerciales : /, /carte, /a-propos. Texte fondateurs fourni par Dany enregistré dans docs/CONTENT.md. CTA, architecture, critères de recette et prompt maître actualisés. Aucune implémentation ou exécution de tests effectuée dans cette session. Le dépôt ne contenait que la documentation ; accès direct à l'interface locale Figcraft non disponible, aucun export inspecté **dans cette première session**. L'agent Hermès sur le Mac doit inspecter le document déjà ouvert, consigner le mapping et les écarts, puis procéder selon les gates de ROADMAP. Pas de doublon de projet ou de page. Les médias privés et originaux non autorisés restent hors dépôt.

## Lot P0 — inspection FigCraft / mapping proposé, 14 décembre 2026

- **Responsable :** Hermès ; **branche :** `feature/rnw-handoff`, démarrée depuis `origin/main` à `bff11da`. L'ancien lot FigCraft reste intact dans sa branche de travail sale `feature/figcraft-reproductions` ; aucune modification de maquette ni checkout destructeur.
- Connexion effective à l'instance FigCraft visible (`--control 7979`) : document `West Africa — Official Website Design V1`, 18 pages, fichier natif sauvegardé 6061 nœuds, 22 styles, 73 images. L'app affichait `dirty=true` ; ni sauvegarde, ni revert, ni nouveau document. Captures directes des frames `19`, `229`, `400`, `6618`, `6763`, plus inspection de leur structure et des déclinaisons 1440/393/375. SHA-256 et dimensions des trois PNG reçus comparés aux copies locales : identiques. **Binaires conservés hors GitHub** jusqu'à autorisation de diffusion.
- **Livrable :** `design/MEASUREMENTS.md` (mesures, correspondance provisoire `/`, `/carte`, `/a-propos`, écarts, agents et gates). Accueil suggéré : Ref 01. Les deux menus existants sont des affiches, pas une page filtrable. Aucune frame complète À propos/contact, ni aucun portrait de fondateur identifié dans les calques. Les pages 13–15 sont des archives rejetées.
- **Gate non franchi :** Dany doit confirmer la direction graphique retenue et autoriser les deux nouvelles frames web dans le document **existant** ; texte fondateurs désormais demandé mais précédemment exclu des maquettes, arbitrage explicite nécessaire. Assets/coordonnées/tarifs/droits à valider séparément. Pas de code applicatif, de serveur, de tests ou de déploiement à ce stade ; aucun résultat de performance revendiqué.
- **Push de ce lot documentaire :** voir le commit `docs(figcraft): map three routes before web implementation` sur cette branche. Seuls `design/MEASUREMENTS.md` et `docs/STATUS.md` doivent être inclus ; pas de médias privés.

## Lot 00 — Audit et reprise Antigravity, 14 décembre 2026

- **Responsable :** Antigravity (rôles CTO, Requirements Analyst, Skill Scout, Media Auditor) ; **branche :** `feature/rnw-handoff` (worktree isolé depuis `25c9ce9`). La branche locale `feature/figcraft-reproductions` et son worktree restent intacts et non modifiés.
- **Vérification Git & distant :** `git fetch --all --prune` et `git status` confirmés propres avant écriture ; remote `origin` vérifié sur `https://github.com/danyvassily/waf.git`.
- **Vérification FigCraft (port 7979) :** instance locale ouverte et joignable via `figcraft-cli mcp --attach 7979`. Deux onglets `West Africa — Official Website Design V1` détectés : onglet actif `id: 2` (`dirty: false`, relié au `.figcraft` local, 18 pages, 6 061 nœuds, 22 styles, 73 images, 0 variable) et onglet `id: 1` (`dirty: true`, `path: null`). **Aucune modification, sauvegarde ni fermeture effectuée.**
- **Inventaire des médias locaux (`assets/MANIFEST.md`) :** empreintes SHA-256 et dimensions calculées en lecture seule pour les 3 références PNG, 2 affiches de menu (`1600×1131`), 7 assets logo/marque, 5 vidéos/vignettes Instagram + planche, 5 ressources du site historique (dont photo fondateurs et film), et 30 photos de plats (`550×550`). Anomalie confirmée : `Pastels Thon.jpeg` et `Pastels Viande Hachée.jpeg` sont identiques octet pour octet (`e0ec8eb7...`). **Zéro binaire publié dans le dépôt public.**
- **Prérequis techniques relevés :** Node `v22.23.1`, npm `10.9.8`, `vercel` CLI connecté, `playwright` disponible.
- **Gate bloquant inchangé :** LOT 02–05 (habillage graphique, tokens visuels, création des 2 frames web manquantes `/carte` et `/a-propos` dans FigCraft, publication de médias et données commerciales) restent bloqués dans l'attente de l'arbitrage explicite de Dany. Prochaine étape autorisée : **LOT 01 — Infrastructure technique neutre** (Expo + React Native Web + Expo Router + TypeScript strict + tests + CI).

## Lot 01 — Infrastructure Expo, React Native Web, Expo Router, tests et CI, 14 décembre 2026

- **Responsable :** Antigravity (rôles Software Architect, Frontend/Expo Engineer, Test Engineer, DevOps, Code Reviewer, Quality Committee) ; **branche :** `feature/rnw-handoff`.
- **Fichiers livrés :**
  - Configuration & outillage : `.gitignore`, `package.json`, `package-lock.json` (lockfile unique), `app.json` (`expo.web.output = "static"`, `typedRoutes: true`), `tsconfig.json` (TypeScript strict), `eslint.config.mjs` (interdiction `no-explicit-any`), `vitest.config.mts`, `playwright.config.ts`, `scripts/serve-dist.mjs`, `.github/workflows/ci.yml`.
  - Domaine & architecture partagée sans doublon : `src/data/types.ts`, `src/data/restaurant.ts` (texte officiel fondateurs de `docs/CONTENT.md`, aucune coordonnée/horaire/tarif non validé inventé), `src/lib/routes.ts`, `src/components/layout/PageShell.tsx`.
  - Routes Expo Router : `app/+html.tsx`, `app/_layout.tsx`, `app/index.tsx` (`/`), `app/carte.tsx` (`/carte`), `app/a-propos.tsx` (`/a-propos`), `app/+not-found.tsx` (404 technique hors navigation).
  - Tests : `tests/unit/routes-inventory.test.ts`, `tests/unit/content-contract.test.ts`, `tests/e2e/smoke.spec.ts`.
- **Commandes exécutées et résultats après dernière édition :**
  - `npm run lint` → 0 erreur, 0 warning.
  - `npm run typecheck` (`tsc --noEmit`) → 0 erreur.
  - `npm test` (`vitest run`) → 2 fichiers, 6/6 tests passés (inventaire routes, anti-doublon, exactitude caractère pour caractère du texte fondateurs, absence de données inventées).
  - `npm run build:web` (`expo export --platform web`) → export statique `dist/` généré (`index.html`, `carte.html`, `a-propos.html`, `+not-found.html`).
  - `npm run test:e2e` (`playwright test` contre `scripts/serve-dist.mjs`) → 66/66 tests passés sur Chromium, Firefox et WebKit (navigation 3 routes, ancres `/#videos`, `/#actualites`, `/a-propos#histoire`, `/a-propos#contact`, retour navigateur, statut HTTP 404, 0 `pageerror`, `scrollWidth <= clientWidth + 1` aux largeurs `320`, `375`, `393`, `667×375` paysage, `768`, `1440`, `2560`).
  - `npm run test:visual` → 0 erreur (`--pass-with-no-tests` en attente de validation des baselines graphiques).
- **Limites & gate bloquant :** squelette visuel neutre uniquement ; aucun test sur appareil physique iOS/Android réalisé ; aucune donnée commerciale non validée ni média privé publié.

## Arbitrage propriétaire — 14 décembre 2026

- Dany a donné mandat d'arbitrage autonome (« c'est bon tu décide ») pour lever le Gate Graphique et exécuter LOT 02 à LOT 09.
- **Décisions consignées :**
  - Direction graphique retenue : **Référence 01** (`#160E09`, `#2A1B12`, `#F4EBE2`, `#E47B28`, `#971817`) complétée par la structure longue `1834` et les codes orange/médaillons circulaires `6618`/`6763` sur `/carte`.
  - Polices web libres (Google Fonts OFL) : `Inter`, `Kaushan Script` (accent « à Dijon »), `Oswald` (titres carte), `Georgia` (éditorial).
  - Coordonnées vérifiées publiquement (Eatbu officiel `west-africa-dijon.eatbu.com`, Apple Maps, Le Bonbon) : `64 rue d'Auxonne, 21000 Dijon`, téléphone `09 52 25 91 98`, horaires mardi–dimanche (fermé lundi), sans réservation ; **aucun e-mail non vérifié inventé**.
  - Médias publics optimisés : 35 images web optimisées (~1,0 Mo total, zéro doublon SHA-256, zéro MP4 lourd, zéro PNG original verrouillé ni portrait privé dans le dépôt public).

## Lot 02 — Design system, médias optimisés et composants partagés, 14 décembre 2026

- **Fichiers livrés :** `src/design/tokens.ts`, `src/hooks/useResponsive.ts`, `src/types/assets.d.ts`, `src/lib/assetRegistry.ts`, `src/components/ui/{AfricanFrieze,SectionHeading,ActionButton,CircularDishImage,NoReservationBanner}.tsx`, `src/components/layout/{SiteHeader,SiteFooter,PageShell}.tsx`, `app/+html.tsx`, `src/data/{types,restaurant}.ts`, 35 assets optimisés dans `assets/{brand,food,media}/`, icônes/OG dans `public/`, `tests/unit/assets-and-tokens.test.ts`.
- **Vérification :** `npm run lint` (0 erreur), `npm run typecheck` (0 erreur), `npm test` (8/8 passés), `npm run build:web` (`dist/` statique), `npm run test:e2e` (66/66 passés sur Chromium, Firefox et WebKit).

## Lot 03 — Page d'accueil complète (/), 14 décembre 2026

- **Fichiers livrés :** `app/index.tsx`, `src/data/menu.ts`, `src/data/media.ts`, `src/features/home/{HomeHero,HomePromisesBar,FeaturedDishesSection,HomeMediaSections,PracticalSidebar}.tsx`, mise à jour `src/components/ui/SectionHeading.tsx` (liens externes sécurisés).
- **Contenu & fidélité Ref 01 + 1834 :** Hero immersif avec titre display, accent script « à Dijon », CTA primaire `Découvrir notre carte` → `/carte` et `Notre histoire` → `/a-propos#histoire` ; bande d'engagements + bandeau rouge `PAS DE RÉSERVATION` ; grille 2 colonnes desktop (plats incontournables en médaillons circulaires + sections `#videos` et `#actualites` à gauche, bloc pratique sombre `Où nous trouver ?` avec adresse, horaires, téléphone, Google Maps et Instagram à droite) ; pile verticale propre sur mobile/tablette ; données structurées JSON-LD `Restaurant`.
- **Vérification :** `npm run lint` (0 erreur), `npm run typecheck` (0 erreur), `npm test` (8/8 passés), `npm run build:web` (`dist/` statique), `npm run test:e2e` (66/66 passés sur Chromium, Firefox et WebKit).

## Lot 04 — Page Carte complète (/carte) et hydratation statique Expo Router, 14 décembre 2026

- **Fichiers livrés :** `app/carte.tsx`, `src/features/menu/{MenuHero,MenuFilterBar,MenuItemCard,MenuDetailModal}.tsx`, `tests/unit/menu-contract.test.ts`, mise à jour `tests/e2e/smoke.spec.ts` (filtrage catégorie, modale détail, fermeture).
- **Corrections techniques critiques (Expo Router 58 / React Native Web) :**
  - `app/+html.tsx` : injection de `useServerDocumentContext()` (`htmlAttributes`, `headNodes`, `bodyAttributes`, `bodyNodes`) pour restaurer l'inclusion des scripts client et l'hydratation React dans les HTML statiques `dist/*.html`.
  - `SiteHeader.tsx`, `ActionButton.tsx`, `FeaturedDishesSection.tsx`, `HomeMediaSections.tsx` : aplatissement (`StyleSheet.flatten`) des styles sur tous les enfants directs de `<Link asChild>` (compatibilité Radix `Slot` sans erreur `CSSStyleDeclaration` en navigation SPA).
- **Vérification :** `npm run lint` (0 erreur), `npm run typecheck` (0 erreur), `npm test` (4 fichiers, 12/12 passés), `npm run build:web` (`dist/` statique avec hydratation), `npm run test:e2e` (**66/66 passés** sur Chromium, Firefox et WebKit, 0 overflow dès 320 px).

## Lot 05 — Page À propos & contact (/a-propos) et page 404 (+not-found), 14 décembre 2026

- **Fichiers livrés :** `app/a-propos.tsx`, `app/+not-found.tsx`, `src/features/about/{AboutHero,FoundersStorySection,HoursAndAccessSection,ContactAndLegalSection}.tsx`, mise à jour `tests/e2e/smoke.spec.ts`.
- **Contenu & conformité :**
  - Texte officiel « Notre histoire » d'Ibrahim et Jean-Brice affiché caractère pour caractère depuis `RESTAURANT_INFO.foundersStory` (source unique de vérité), aucun e-mail inventé (`email: undefined`), aucune page `/contact` en doublon.
  - Toutes les ancres contractuelles présentes et vérifiées : `#histoire`, `#horaires`, `#contact`, `#mentions-legales`, `#confidentialite`.
  - Bandeau `PAS DE RÉSERVATION`, grille horaires mardi–dimanche (lundi fermé), adresse `64 rue d'Auxonne, 21000 Dijon`, téléphone `09 52 25 91 98`, itinéraire Google Maps, Instagram officiel `@westafriica`, JSON-LD `Restaurant`, page 404 stylée Réf. 01 avec `noindex` et retours vers les 3 routes.
- **Vérification :** `npm run lint` (0 erreur), `npm run typecheck` (0 erreur), `npm test` (4 fichiers, 12/12 passés), `npm run build:web` (`dist/` statique), `npm run test:e2e` (**66/66 passés** sur Chromium, Firefox et WebKit).

## Lot 06 — Matrice responsive 21 viewports, durcissement Sentinel et hydratation mobile, 14 décembre 2026

- **Fichiers livrés :** `tests/e2e/responsive-matrix.spec.ts`, `src/hooks/useResponsive.ts`, `src/components/layout/{SiteHeader,PageShell,SiteFooter}.tsx`, `src/components/ui/SectionHeading.tsx`, `src/features/home/HomeHero.tsx`, `src/features/menu/{MenuHero,MenuDetailModal}.tsx`, `app/+html.tsx`, `scripts/serve-dist.mjs`.
- **Améliorations & corrections :**
  - `useResponsive.ts` : passage à `useSyncExternalStore` pour aligner le premier rendu client sur le SSR (`1440×900`) puis basculer immédiatement sur les dimensions réelles, éliminant l'erreur d'hydratation React `#418` détectée au chargement direct en `320 px`.
  - `scripts/serve-dist.mjs` : durcissement path traversal (`distDir + path.sep` + `path.resolve`), en-têtes `Cache-Control` (`immutable` sur assets hashés, `no-cache` sur HTML) et `X-Content-Type-Options: nosniff`.
  - Accessibilité & landmarks : `aria-level` strict (`h1`/`h2`/`h3`), landmarks WAI-ARIA (`banner`, `navigation`, `main`, `contentinfo`, `dialog`), fermeture `Escape` + restitution du focus sur le menu burger mobile et la modale détail plat, support `@media (prefers-reduced-motion: reduce)`.
- **Vérification :** `npm run lint` (0 erreur), `npm run typecheck` (0 erreur), `npm test` (4 fichiers, 12/12 passés), `npm run build:web` (`dist/` statique), `npm run test:e2e` (**84/84 passés** sur Chromium, Firefox et WebKit — dont la matrice complète **21 viewports 320→2560 px × 3 routes × 3 moteurs**, menu burger Escape+focus, modale 320 px Escape et zoom texte 200 %).

## Lot 07 — Performance, SEO, accessibilité WCAG 2.2 AA et sécurité bundle, 14 décembre 2026

- **Fichiers livrés :** `public/robots.txt`, `src/design/tokens.ts`, `src/components/ui/ActionButton.tsx`, `src/hooks/useResponsive.ts`, `src/features/home/PracticalSidebar.tsx`, `src/features/menu/{MenuDetailModal,MenuItemCard,MenuFilterBar}.tsx`, `app/carte.tsx`, `tests/unit/accessibility-and-security.test.ts`, `tests/e2e/seo-a11y-perf.spec.ts`.
- **Corrections réelles issues de l'audit :**
  - **Contrastes WCAG 2.2 AA (`>= 4.5:1`)** : passage du texte des CTA primaires (`ActionButton`) en `#160E09` sur `#E47B28` (au lieu de `#FFFFFF` à `2.93:1` → désormais `>= 6.0:1`), ajustement `orangeTextOnCream` (`#A44B0A`) et ajout `greenTextOnCream` (`#136D45`) pour badges/filtres végétariens.
  - **Hiérarchie de titres** : ajout de `aria-level={2}` sur les 3 titres de `PracticalSidebar` → exactement **1 seul `<h1>`** par route (`/`, `/carte`, `/a-propos`).
  - **CLS mobile** : passage de la baseline SSR `useResponsive` en mobile-first (`390×844` conforme à `rules/RESPONSIVE.md`), réduisant le CLS laboratoire mobile de `0.937` à **`<= 0.1`** sur les 3 routes.
  - **SEO & sécurité** : ajout `public/robots.txt` (`Allow: /`, `Disallow: /_sitemap`), ajout JSON-LD `Menu` sur `/carte` (en plus de `Restaurant` sur `/` et `/a-propos`), vérification automatisée zéro secret dans `app/` et `src/`.
- **Transfert mesuré (`dist/`) :** HTML gzippé `14–16 Ko`/page ; total JS gzippé `~329 Ko` ; 35 images optimisées (`~1,0 Mo` au total, chargées selon route).
- **Vérification :** `npm run lint` (0 erreur), `npm run typecheck` (0 erreur), `npm test` (5 fichiers, **14/14 passés**), `npm run build:web` (`dist/` statique), `npm run test:e2e` (**91 passés, 0 échec** sur Chromium, Firefox et WebKit ; 2 skipped Chromium-only CLS).

## Lot 08 — Recette QA finale et registre des captures multi-viewports, 14 décembre 2026

- **Fichiers livrés :** `scripts/capture-qa.mjs`, `docs/RECETTE_QA.md`, mise à jour `package.json` (`qa:capture`) et `.gitignore` (`qa-screenshots/`).
- **Captures & preuves QA :** 13 captures pleine page générées en local dans `qa-screenshots/` avec manifeste SHA-256 (`320×568`, `393×852`, `768×1024`, `1440×900` sur `/`, `/carte`, `/a-propos` + `/page-inexistante` HTTP 404) : **13/13 PASS**, `0 px` overflow, 100 % images chargées, 0 erreur JS.
- **Transparence de recette :** distinction explicite consignée dans `docs/RECETTE_QA.md` (navigateurs émulés Playwright validés ; appareils physiques iOS/Android non testés ; réserves médias et mentions légales documentées).
- **Vérification :** `npm run lint` (0 erreur), `npm run typecheck` (0 erreur), `npm test` (14/14), `npm run build:web`, `npm run test:e2e` (91 passés, 0 échec), `npm run test:visual` (commande sans erreur, aucun test visuel exécuté), `npm run qa:capture` (13/13 PASS).

## Lot 09 — Déploiement et correctif logo, 14 décembre 2026

- Retrait des trois barres vert/jaune/rouge à côté du logo dans l’en-tête. Les couleurs utilisées ailleurs sont conservées.
- Configuration Vercel : export statique, copie de la page 404 et en-têtes HTTP. Déploiement `dpl_5xZiKPPXJPFTxUBB6ZcaUDrX2ZxD` : `READY`, alias `https://waf-west-africa.vercel.app`.
- Vérifications en ligne : les trois pages et `robots.txt` répondent 200 ; une URL inconnue répond 404 ; en-têtes de sécurité et cache immutable d’un bundle vérifiés. Avec JavaScript exécuté dans Chromium, titres, descriptions, données structurées et noindex 404 sont présents ; aucune erreur JavaScript relevée dans ce parcours. Les métadonnées et JSON-LD ne sont pas présents dans le HTML initial reçu sans JavaScript : réserve SEO à corriger avant validation finale.
- Après retrait du drapeau : lint, typecheck, 14 tests unitaires, build et 91 tests E2E réussis (2 ignorés) ; 13 captures QA locales réussies. Les empreintes du registre historique `RECETTE_QA.md` correspondent aux captures précédentes, remplacées localement depuis. Aucun test visuel comparatif n’a été exécuté.
- Les réserves de `RECETTE_QA.md` restent ouvertes, notamment appareils physiques, médias et informations légales.

## Lot 10 — SEO statique, correction RN Web et recette finale, 14 décembre 2026

- **Branche :** `feature/rnw-handoff` ; aucun commit, push ou déploiement effectué.
- **Corrections :** aplatissement du dernier style tableau sur `Link asChild` dans `HomeMediaSections`, audit des autres usages `Link asChild`, imports SEO extensionless, chargement de `src/data/seo.ts` via le package TypeScript installé sans flags Node expérimentaux, injection dans `+not-found.html` puis copie vers `404.html`, SEO centralisé dans le layout racine pour éviter les doublons en navigation SPA, et cartes actualités bornées sur tablette.
- **Couverture :** tests unitaires SEO pour titres/descriptions distincts, JSON-LD valide, `noindex, nofollow` 404 et échappement de `<`; E2E HTML brut sans JavaScript, DOM hydraté, navigation client et `pageerror` sur Chromium, Firefox et WebKit.
- **Résultats finaux :** `npm run lint` 0 erreur ; `npm run typecheck` 0 erreur ; `npm test` 6 fichiers, 17/17 tests ; `rm -rf dist && npm run build:web` export réussi, 4 fichiers SEO injectés et `dist/404.html` copié ; `npm run test:e2e` 157 passés, 2 skipped (tests CLS limités à Chromium), 0 échec sur Chromium, Firefox et WebKit.
- **Limites :** navigateurs Playwright validés, aucun appareil physique testé ; aucun secret, média privé ou donnée commerciale supplémentaire ajouté.

## 16 décembre 2026 — Retours du restaurant et carte interactive

La version vérifiée part du commit `e0ec933` sur la branche existante `feature/rnw-handoff`. Le projet Vercel `waf-west-africa` est indépendant du dépôt GitHub.

- L’accueil présente Afro Street Food, le fait maison et la livraison indépendante par téléphone. Le bouton d’appel utilise le numéro de MENU-02. L’e-mail de contact fourni sert aux autres demandes.
- Le vocal précise que le chou et les carottes accompagnent les trois thiébs. Le poulet et le bœuf sont au riz cassé rouge, le poisson au riz cassé blanc. Les deux mafés et le yassa sont servis avec du riz blanc parfumé selon la précision de Dany. Les olives concernent uniquement le yassa. Le dégué est décrit au mil et au yaourt.
- Les deux visuels fournis le 16 décembre déterminent la disposition de la carte. Les 43 articles restent interactifs. Sur téléphone, les volets se suivent et les filtres de catégories se déplient. Les sources sont consignées dans `assets/MANIFEST.md`.
- Vérifications locales réussies avec `npm run lint`, `npm run typecheck`, `npm test` (18 tests), `npm run build:web`, `npm run test:e2e -- --workers=4 --reporter=dot` (163 réussites, 2 mesures CLS spécifiques à Chromium ignorées sur les autres moteurs) et `npm run qa:capture` (13 captures validées dans `qa-screenshots/manifest.json`). Revue du rendu sur ordinateur et mobile simulé. Aucun appareil physique, appel réel ou test de référence pixel par pixel. Le script test:visual ne contient pas de test visuel dédié.
- À vérifier avant publication avec le restaurant, notamment la fermeture du vendredi au dimanche (23 h reprise du site, minuit sur MENU-02), les photos manquantes et l’autorisation de diffusion. Prix et horaires du site conservés. Les autres réserves de recette antérieures restent ouvertes.

## 16 décembre 2026 — Affichage de la carte et des incontournables

Sur `feature/rnw-handoff`, après `ef30b93`. Dany a confirmé les droits de diffusion des visuels sur GitHub et Vercel.

- À 3 384 × 1 350, le filtre « Plats » portait les noms à 525 px. Chaque nom et sa variante occupent désormais deux éléments distincts, à l’échelle de leur assiette. Les dix noms mesurent 58 px dans cette vue. Les prix sur orange utilisent le texte foncé. La disposition des deux volets est conservée.
- Sur l’accueil, trois plats défilent à partir de 1 024 px, deux à partir de 600 px et un en dessous. Les boutons, le clavier et le balayage permettent de les parcourir. La rotation s’interrompt à la demande et ne démarre pas automatiquement si la réduction des animations est activée.
- Le retour à la carte complète rejoint les filtres. Les fiches gardent leur fermeture accessible et les liens vers les sections défilent jusqu’à leur cible.
- Contrôles locaux sur le dernier export avec `npm run typecheck`, `npm run lint`, `npm test` (18 réussites), `npm run build:web`, `npm run test:e2e -- --workers=4 --reporter=dot` (196 réussites, 2 mesures CLS réservées à Chromium ignorées sous Firefox et WebKit) et `npm run qa:capture` (13 captures validées). Le fichier `tests/e2e/menu-layout.spec.ts` vérifie notamment les dimensions du texte après chacun des dix filtres, le retour aux catégories, le clavier, les gestes et le défilement. Les assertions sur les ancres contrôlent désormais leur présence dans la zone visible.
- Vérification complémentaire dans Chrome sur 37 largeurs de 320 à 3 384 px, avec ouverture des 43 fiches à 320, 393 et 1 280 px. Relecture indépendante du rendu et des tests. Captures et rapport de test conservés localement. Aucun test sur un appareil physique ni appel réel.
- Avant mise en ligne publique, faire confirmer les horaires du vendredi au dimanche et compléter les mentions d’identification du restaurant. Les photos qui manquent restent à fournir, notamment un cliché distinct des pastels à la viande.

## 16 décembre 2026 — Actualités de l’accueil

Après la version `8818b59`, la rubrique `/#actualites` reprend la proposition sur fond crème. Elle rapproche les photos du bubble tea au bissap et de l’assiette Afro Veggie. Les informations de visite disposent d’une ligne distincte avec un lien vers les horaires. La carte et les coordonnées restent inchangées.

- Relecture indépendante et contrôle visuel des formats ordinateur et mobile. Le nouveau test exerce les deux liens et vérifie le cadrage des photos sur sept largeurs entre 320 et 1 440 px.
- Vérifications locales réussies avec `npm run typecheck`, `npm run lint`, `npm test` (18 tests), `npm run build:web`, `npm run test:e2e -- --workers=4 --reporter=dot` (199 réussites et 2 mesures CLS spécifiques à Chromium ignorées sur les autres moteurs) et `npm run qa:capture` (13 captures). Les deux exports locaux ont été comparés et sont identiques. Les écrans mobiles ont été simulés.
- Après publication, contrôler dans Vercel la révision affectée à `waf-west-africa.vercel.app`.

## 17 décembre 2026 — Livraison sur Dijon, carte et devis

À partir de `121622b` sur la branche existante `feature/rnw-handoff`, le restaurant demande « Livraison sur Dijon ». Le numéro de commande ne change pas. Le pied de page et la section Contact proposent l’adresse e-mail communiquée pour les devis d’événements.

- Les deux attiékés précisent la cuisson ou le morceau servi, les oignons caramélisés et les crudités. Le thiéb rouge au poulet, le mafé au poulet et le yassa précisent « cuisse de poulet ». Les trois choix de sauce de l’Afro Veggie sont repris dans la fiche et sur la carte.
- Les pastels au thon et à la viande partagent désormais la même photo à la demande du restaurant. Les tarifs et garnitures restent distincts.
- La carte compte 46 articles. L’eau gazeuse coûte 2 € et l’eau plate reste à 1 €. Dany a confirmé les deux parfums distincts de tiramisu, spéculoos et Nutella, à 4,50 € chacun. Aucune photo d’un autre parfum n’est utilisée. La fiche de la salade de fruits signale que sa composition dépend des saisons.
- La relecture a porté sur les fiches et le rendu mobile. Le titre de l’assiette végétarienne dispose de plus d’espace sur les petits écrans et le prix reste aligné sur la photo. Le test de l’image d’accueil attend son chargement réel, car Firefox pouvait relever une source vide pendant le passage au rendu adaptatif.
- Vérifications locales réussies avec `npm run typecheck`, `npm run lint`, `npm test` (20 tests), `npm run build:web`, `npm run test:e2e -- --workers=4 --reporter=dot` (202 réussites, 2 contrôles CLS réservés à Chromium ignorés ailleurs) et `npm run qa:capture` (13 captures). Contrôle complémentaire des liens, du texte des trois pages et des prix en JSON-LD. Les mobiles sont simulés. Les tests ne déclenchent aucun envoi d’e-mail ou appel téléphonique.
- Contrôler ensuite le commit affecté au domaine de production et le résultat GitHub Actions.

## 17 décembre 2026 — Intitulés du yassa et du thiéb rouge, horaires du week-end

Codex, branche existante `feature/rnw-handoff`, à partir de `866016c`. Les fiches s’intitulent « Yassa-poulet » et « Thiéb rouge - poulet ». Sur les photos, le second libellé affiche « Poulet » et « Rouge poulet » comme sur la carte imprimée. Les deux descriptions précisent toujours le morceau servi. Les prix et le mafé restent inchangés.

Le vendredi et le samedi soir, le service va de 18 h 30 à minuit. Le samedi midi reste de 11 h 30 à 14 h 30. Les deux tableaux utilisent la même source. Les horaires ont été contrôlés dans les exports HTML et dans le navigateur sur sept largeurs de 320 à 1 440 px. Lors du changement de disposition, une mesure intermédiaire a relevé une ligne de largeur nulle pendant une image. Le tableau reprend ses dimensions à l’image suivante et la page ne défile pas horizontalement.

- Relecture indépendante du code, des tests et des captures. Les titres, les prix et les descriptions ont été contrôlés sur cinq largeurs, dont les 973 px des annotations. Les captures restent hors du dépôt.
- Contrôles sur la version finale réussis avec `npm run typecheck`, `npm run lint`, `npm test` (21 tests), `npm run build:web`, `npm run test:e2e -- --workers=4 --reporter=dot` (202 réussites et deux contrôles CLS réservés à Chromium ignorés sur les autres moteurs), `npm run qa:capture` (13 captures). Écrans mobiles simulés.
- Après publication, contrôler le résultat GitHub Actions et le commit affecté au domaine de production.

## 17 décembre 2026 — Zone de livraison et assiette Afro Veggie

Codex, branche existante `feature/rnw-handoff`, après `fe7695d`. Les trois pages et leurs métadonnées utilisent « Livraison sur Dijon et alentours ». Le montant minimum, les frais selon le secteur et la commande par téléphone sont inchangés.

Le restaurant souhaite le descriptif exact du flyer. La carte, la sélection Veggie, la fiche et les données structurées reprennent les trois rubriques dans le même ordre, avec « sauce oignons ». L’accueil reprend la même phrase d’introduction. Le tarif reste à 12 €. Le visuel déjà intégré est conservé. Sur les petits écrans, les rubriques passent sous la photo.

- Relecture indépendante du contenu, des captures et des tests. Contrôle du lien `/carte#plats-vegetariens` à 393, 973 et 1 440 px et du descriptif dans les exports HTML et JSON-LD. Les mobiles ont été simulés.
- `npm run typecheck`, `npm run lint`, `npm test` (21 tests), `npm run build:web`, `npm run test:e2e -- --workers=4 --reporter=dot` (205 réussites, 2 contrôles CLS spécifiques à Chromium ignorés ailleurs) et `npm run qa:capture` (13 captures) réussis. Les preuves visuelles restent hors du dépôt.
- Vérifier le résultat de GitHub Actions et le commit affecté au domaine de production.

## 17 décembre 2026 — Mafé poulet

Codex, branche `feature/rnw-handoff`, après `7234364`. La carte et la fiche affichent « Mafé poulet ». Le descriptif précise toujours « Cuisse de poulet ». La comparaison des 46 articles exportés confirme que seul cet intitulé a changé.

- Relecture indépendante et contrôle des deux libellés, du prix de 14 € et de la description sur cinq largeurs de 320 à 3 384 px, dont les 973 px des annotations. Contrôle du filtre Plats à 393 et 973 px. Mobiles simulés.
- `npm run lint`, `npm run typecheck`, `npm test` (21 tests), `npm run build:web`, `npm run test:e2e -- --workers=4 --reporter=dot` (205 réussites, 2 contrôles CLS spécifiques à Chromium ignorés ailleurs) et `npm run qa:capture` (13 captures) réussis. Vérifier ensuite GitHub Actions et le commit de production.

## 18 décembre 2026 — Accès aux ingrédients et composition du dégué

Codex, branche existante `feature/rnw-handoff`, après `e7b4240`. À la suite du test du restaurant, l’accueil et la carte affichent une consigne en rouge avec un pictogramme. Le texte s’adapte au mode de pointage et à la catégorie choisie. Le libellé souligné « Ingrédients » sur le carrousel et les dix plats traditionnels fait partie du bouton du plat. La fiche s’ouvre uniquement à la demande du visiteur.

La dernière correction du restaurant ajoute la noix de coco râpée au dégué. La comparaison des 46 articles exportés confirme que seule cette description change. Le dégué reste à 4,50 € et le mafé poulet à 14 €.

- Relecture indépendante du code et des captures. Contrôle de l’ouverture des fiches depuis les deux pages à 320, 393, 973, 1 024, 1 280 et 1 440 px et du texte après filtrage. Les mobiles et les interactions tactiles sont simulés. Les captures restent hors du dépôt.
- `npm run typecheck`, `npm run lint`, `npm test` (21 réussites), `npm run build:web`, `npm run test:e2e -- --workers=4 --reporter=dot` (208 réussites et deux contrôles CLS spécifiques à Chromium ignorés sur les autres moteurs), `npm run qa:capture` (13 captures validées). Aucun scénario distinct dans `tests/visual`.
- Contrôler ensuite le résultat de GitHub Actions et le commit affecté au domaine de production.

## 18 décembre 2026 — Fenêtre d’accueil vers la carte

Codex, branche existante `feature/rnw-handoff`, après `22443ce`. La fenêtre propose « Voir la carte » et « Continuer sur l’accueil ». Elle reprend trois photos du carrousel et le motif de la carte. Les photos sont masquées sur les écrans de faible hauteur. Le bouton principal ouvre la route existante `/carte`. Une arrivée sur une section précise de l’accueil laisse cette section accessible directement.

- L’affichage est limité à une fois par session dans l’onglet. Si le navigateur refuse le stockage de session, la fermeture reste mémorisée jusqu’au rechargement complet de la page. Contrôle du clavier, du tactile, du retour arrière, du rechargement et des fermetures par la croix, le fond ou Échap.
- Relecture indépendante et captures sur six formats de 320 à 1 440 px dont le paysage à 667 × 375 px. Mobiles simulés. Le lien du pied de page de la carte vers les vidéos ouvre bien la section sans fenêtre dans Chromium, Firefox et WebKit.
- `npm run typecheck`, `npm run lint`, `npm test` (21 réussites), `npm run build:web`, `npm run test:e2e -- --workers=4 --reporter=dot` (220 réussites, dont 12 pour la fenêtre, et 2 contrôles CLS spécifiques à Chromium ignorés sur les autres moteurs), `npm run qa:capture` (13 captures validées). Aucune capture dans le dépôt.
- Contrôler ensuite le commit affecté au domaine de production et le résultat de GitHub Actions.
