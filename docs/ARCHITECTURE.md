# Architecture cible
## Décision
Web public en React Native + RN Web, Expo Router, TypeScript strict. Export statique (expo.web.output = static) et hébergement statique compatible. Les apps natives iOS/Android restent une possibilité, pas un livrable exigé. Le navigateur mobile est le produit prioritaire. Choisir les versions compatibles avec Expo via documentation, npm et lockfile. Vercel est une option, non encore déployée. Données de carte initialement typées et locales, CMS futur seulement si nécessaire.

## Arborescence cible (à implémenter)
```
app/
  _layout.tsx
  index.tsx
  carte/index.tsx
  carte/[slug].tsx
  notre-histoire.tsx
  notre-univers/index.tsx
  notre-univers/[slug].tsx
  nous-trouver.tsx
  mentions-legales.tsx
  confidentialite.tsx
  +not-found.tsx
src/
  components/{layout,ui,food,media}/
  features/{home,menu,story,journal,visit}/
  design/{tokens,typography,breakpoints}/
  data/{menu,restaurant,media}/
  hooks/
  lib/
assets/{brand,food,venue,media}/
design/{references,MEASUREMENTS.md}
tests/{unit,e2e,visual}/
.github/workflows/ci.yml
```
Les routes article/plat ne sont publiées que pour données réelles ; générer paramètres statiques si utilisées. Les composants de page utilisent une enveloppe commune, un header adaptatif et un footer. Le document web conserve un seul scroll vertical ; sur natif, ScrollView adapté. Les liens web doivent avoir des href sémantiques.
Modèles : MenuItem (id, slug, name, category, imageId, description?, priceCents?, allergens?, availability), Asset (id, uri, alt, rightsStatus, dimensions), RestaurantInfo (adresse?, horaires?, phone?, socialLinks, reservationPolicy?, verifiedAt?), MediaItem (id, type, title, sourceUrl?, imageId?, publishedAt?). Les ? signifient non validé, jamais remplacé par donnée fictive.
Scripts cibles : npm run lint, typecheck, test, build:web (npx expo export --platform web), test:e2e, test:visual. Prévoir un serveur statique de dist pour CI. Ne pas prétendre que ces scripts existent avant implémentation.
## Sources techniques
- https://docs.expo.dev/router/introduction/
- https://docs.expo.dev/workflow/web/
- https://docs.expo.dev/router/web/static-rendering/
- https://playwright.dev/docs/test-snapshots
- https://www.w3.org/TR/WCAG22/

