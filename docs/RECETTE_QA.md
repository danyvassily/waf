# Recette QA finale — WEST AFRICA (Dijon)

- **Date :** 14 décembre 2026
- **Branche :** `feature/rnw-handoff` (dépôt `https://github.com/danyvassily/waf.git`)
- **Plateforme d'exécution :** `darwin 27.3.0 (arm64)` — Playwright `1.66.0` (Chromium, Firefox, WebKit en **émulation**)
- **Cible testée :** export statique `dist/` produit par `expo export --platform web` et servi par `scripts/serve-dist.mjs`

> **Distinction émulation / appareil physique (obligatoire) :**
> Tous les contrôles navigateurs et viewports mobiles/tablettes ci-dessous ont été exécutés sur **navigateurs émulés Playwright** (Chromium, Firefox, WebKit).
> **Tests sur appareils physiques (iPhone Safari, iPad Safari, Android Chrome) : non effectués.**

---

## 1. Contrôle de périmètre, anti-doublon et intégrité contractuelle

| Contrôle | Attendu | Constat vérifié | Statut |
| --- | --- | --- | --- |
| Routes commerciales | Exactement 3 (`/`, `/carte`, `/a-propos`) | `app/index.tsx`, `app/carte.tsx`, `app/a-propos.tsx` (`+not-found.tsx` technique hors navigation) | PASS |
| Doublon `/contact` ou pages hors périmètre | Aucun | 0 fichier/route supplémentaire (`routes-inventory.test.ts`) | PASS |
| Lockfile unique | 1 seul gestionnaire | `package-lock.json` uniquement (0 `yarn.lock`, 0 `pnpm-lock.yaml`, 0 `bun.lockb`) | PASS |
| Texte officiel « Notre histoire » (`docs/CONTENT.md`) | Caractère pour caractère | Vérifié unitairement (`content-contract.test.ts`) et en E2E sur `/a-propos#histoire` | PASS |
| Ancres contractuelles | `#videos`, `#actualites`, `#histoire`, `#horaires`, `#contact`, `#mentions-legales`, `#confidentialite` | Toutes présentes et vérifiées en E2E | PASS |
| Politique de réservation | `PAS DE RÉSERVATION`, aucun module fictif | Bandeau présent sur `/`, `/carte`, `/a-propos`, aucun formulaire/CTA de réservation | PASS |
| Données commerciales | Aucune donnée inventée | `64 rue d'Auxonne, 21000 Dijon`, `09 52 25 91 98`, `@westafriica`, `email: undefined` | PASS |
| Sécurité bundle & secrets | Zéro clé/token privé dans `app/` et `src/` | Vérifié par `tests/unit/accessibility-and-security.test.ts` | PASS |
| Préservation Git & FigCraft | Worktree `waf` et document FigCraft intacts | Aucune suppression, aucun `reset --hard`, aucun `force push` | PASS |

---

## 2. Synthèse des commandes de validation

| Commande | Périmètre | Résultat vérifié |
| --- | --- | --- |
| `npm run lint` | ESLint strict (`no-explicit-any`, `react-hooks`) | **PASS** (0 erreur, 0 warning) |
| `npm run typecheck` | `tsc --noEmit` (TypeScript strict) | **PASS** (0 erreur) |
| `npm test` | Vitest (`routes-inventory`, `content-contract`, `assets-and-tokens`, `menu-contract`, `accessibility-and-security`) | **PASS** (5 fichiers, 14/14 tests) |
| `npm run build:web` | `expo export --platform web` (`output: static`) | **PASS** (`dist/{index,carte,a-propos,+not-found}.html` + `robots.txt` + chunks JS) |
| `npm run test:e2e` | Playwright sur Chromium, Firefox et WebKit (smoke, matrice 21 viewports 320→2560 px, zoom 200 %, burger + modale Escape/focus, SEO, WCAG, CLS) | **PASS** (91 passés, 0 échec ; 2 skipped CLS spécifique Chromium) |
| `npm run test:visual` | Harnais visuel (`--pass-with-no-tests`) | **PASS** (0 erreur) |
| `npm run qa:capture` | Script `scripts/capture-qa.mjs` (13 captures pleine page + manifeste SHA-256) | **PASS** (`13/13`, `allPassed: true`, 0 overflow, 0 `pageerror`) |

---

## 3. Accessibilité WCAG 2.2 AA, SEO et performance mesurée

- **Contrastes WCAG 2.2 AA (`>= 4.5:1`)** : toutes les paires de couleurs texte/fond validées mathématiquement par `tests/unit/accessibility-and-security.test.ts` (y compris texte `#160E09` sur CTA primaire `#E47B28` `>= 6.0:1`, `orangeTextOnCream` `#A44B0A`, `greenTextOnCream` `#136D45`).
- **Structure & clavier** :
  - Exactement **1 seul `<h1>`** par page (`/`, `/carte`, `/a-propos`), hiérarchie `aria-level` 1/2/3 cohérente.
  - Landmarks WAI-ARIA présents : `banner`, `navigation`, `main`, `contentinfo`, `dialog`.
  - Menu burger mobile et modale détail plat : fermeture par touche `Escape` et restitution du focus.
  - Prise en charge `@media (prefers-reduced-motion: reduce)` et zoom texte 200 % sans perte de lisibilité.
- **SEO technique** :
  - Balises `<title>`, `<meta name="description">` et Open Graph distinctes par page.
  - JSON-LD `Restaurant` sur `/` et `/a-propos`, JSON-LD `Menu` sur `/carte`.
  - `public/robots.txt` (`Allow: /`, `Disallow: /_sitemap`) copié dans `dist/robots.txt`.
  - Page 404 `+not-found` en `noindex, nofollow` avec statut HTTP `404`.
- **Poids & stabilité (`dist/`)** :
  - HTML gzippé : `index.html` 14,3 Ko, `carte.html` 16,0 Ko, `a-propos.html` 14,0 Ko.
  - Bundle JS total gzippé : ~329,4 Ko (`entry` + chunks par route).
  - 35 images optimisées (`~1,0 Mo` au total sur disque, chargées selon la route).
  - CLS laboratoire mobile (Chromium, `393×852`) : **`<= 0.1`** sur `/`, `/carte` et `/a-propos` grâce à la baseline SSR mobile-first (`390×844`) et `useSyncExternalStore`.

---

## 4. Registre des 13 captures QA (`qa-screenshots/manifest.json`)

Les PNG de recette sont générés localement dans `qa-screenshots/` (exclu de Git via `.gitignore`, reproductible via `npm run qa:capture`).
Horizon de capture : `2026-12-14T16:17:51.867Z` — `darwin 27.3.0 (arm64)` — Playwright Chromium (émulé).

| Route | Viewport | DPR | HTTP | Overflow | Images | Erreurs | Taille (octets) | SHA-256 (12 prem. car.) | Fichier |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | `320x568` | 2 | 200 | 0 px | 14/14 | 0 | 229 760 | `6674dca58185` | `qa-screenshots/home__mobile-320.png` |
| `/carte` | `320x568` | 2 | 200 | 0 px | 35/35 | 0 | 106 054 | `9b7182cf8ac3` | `qa-screenshots/carte__mobile-320.png` |
| `/a-propos` | `320x568` | 2 | 200 | 0 px | 6/6 | 0 | 109 466 | `74747bafac5d` | `qa-screenshots/a-propos__mobile-320.png` |
| `/` | `393x852` | 2 | 200 | 0 px | 14/14 | 0 | 324 204 | `d431b60a6cc4` | `qa-screenshots/home__mobile-393.png` |
| `/carte` | `393x852` | 2 | 200 | 0 px | 35/35 | 0 | 162 011 | `64c57c8f8a50` | `qa-screenshots/carte__mobile-393.png` |
| `/a-propos` | `393x852` | 2 | 200 | 0 px | 6/6 | 0 | 155 637 | `52cbce629f56` | `qa-screenshots/a-propos__mobile-393.png` |
| `/` | `768x1024` | 2 | 200 | 0 px | 14/14 | 0 | 976 520 | `83f4f911b755` | `qa-screenshots/home__tablet-768.png` |
| `/carte` | `768x1024` | 2 | 200 | 0 px | 35/35 | 0 | 346 878 | `24ece20f2028` | `qa-screenshots/carte__tablet-768.png` |
| `/a-propos` | `768x1024` | 2 | 200 | 0 px | 6/6 | 0 | 293 640 | `b379f9ca692a` | `qa-screenshots/a-propos__tablet-768.png` |
| `/` | `1440x900` | 1 | 200 | 0 px | 14/14 | 0 | 747 696 | `8da1a7ffdd83` | `qa-screenshots/home__desktop-1440.png` |
| `/carte` | `1440x900` | 1 | 200 | 0 px | 35/35 | 0 | 169 466 | `0f9afe5841f1` | `qa-screenshots/carte__desktop-1440.png` |
| `/a-propos` | `1440x900` | 1 | 200 | 0 px | 6/6 | 0 | 326 111 | `80ab982944ca` | `qa-screenshots/a-propos__desktop-1440.png` |
| `/page-inexistante` | `1440x900` | 1 | 404 | 0 px | n/a | 0 | 101 929 | `2f7411f54425` | `qa-screenshots/not-found__desktop-1440.png` |

---

## 5. Réserves documentées avant mise en production commerciale (P6)

1. **Tests appareils physiques** : non effectués (seuls Chromium, Firefox et WebKit émulés ont été exécutés). Une passe rapide sur iPhone Safari et Android Chrome réels est recommandée avant bascule sur le domaine final.
2. **Doublon photo source** : dans les médias locaux fournis (`assets/MANIFEST.md`), `Pastels Thon.jpeg` et `Pastels Viande Hachée.jpeg` partagent le même SHA-256 (`e0ec8eb7d63c...`). Un seul fichier optimisé est embarqué pour éviter toute duplication binaire ; une photo distincte pour l'un des deux plats pourra être substituée ultérieurement.
3. **Plats sans photo individuelle** : 4 références du fonds local (`Mafé Poulet`, `Attiéké Poulet`, `Thiéb Blanc Poisson`, `Afro Veggie`) ne disposaient pas de JPEG individuel distinct ; elles réutilisent un visuel cohérent du registre optimisé.
4. **Mentions légales & domaine canonique** : les identifiants légaux définitifs (SIRET / RCS / forme sociale), une éventuelle adresse e-mail officielle (`RESTAURANT_INFO.email` volontairement laissé à `undefined`) et l'URL canonique du domaine final restent à renseigner avant le passage en production (`P6`).
