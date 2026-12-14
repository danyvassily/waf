# Architecture cible
## Décision
Web public en React Native + RN Web, Expo Router, TypeScript strict. Export statique (expo.web.output = static) et hébergement statique compatible. Les apps natives iOS/Android restent une possibilité, pas un livrable exigé. Le navigateur mobile est le produit prioritaire. Choisir les versions compatibles avec Expo via documentation, npm et lockfile. Vercel est une option, non encore déployée. Données de carte initialement typées et locales, CMS futur seulement si nécessaire.

## Périmètre impératif — décision de Dany du 14 décembre 2026
Exactement trois pages commerciales : Accueil `/`, Notre carte `/carte`, À propos & contact `/a-propos`. Les vidéos et actualités sont des sections de l'accueil (`/#actualites` ou `/#videos`), jamais des routes indépendantes. Histoire, fondateurs, adresse, horaires, itinéraire et contact cohabitent dans /a-propos ; CTA contact vers /a-propos#contact. Aucun détail plat/article en route autonome : utiliser un détail inline ou une modale accessible dans la page existante, uniquement si prévu par le design. La 404 est une surface technique hors navigation. Informations légales et confidentialité accessibles via sections/ancres dans À propos, sous réserve de validation des obligations applicables ; pas de quatrième page commerciale.
Cette décision remplace toute ancienne instruction prévoyant cinq pages ou plus. Les trois images initiales sont des références visuelles, pas nécessairement trois routes différentes : le mapping est fixé après inspection des frames Figcraft existantes.

## Architecture sans doublons
Avant création, inspecter fichiers suivis, branches, exports et document Figcraft existant ; réutiliser les composants, styles, données et ressources déjà valides. Une seule implémentation active par composant, route, token ou donnée métier. Un seul projet Expo et un seul lockfile. Pas de HomeV2, HomeFinal, index-copy, dossiers backup, anciens prototypes ou projets imbriqués dans le dépôt. Les adaptations .web.tsx sont permises uniquement si réellement nécessaires à la plateforme et partagent logique/données. Ne pas dupliquer une page pour chaque breakpoint ; même route, layout adaptatif. Ne pas créer de wrapper inutile. Nettoyer les variantes obsolètes après vérification des usages, sans supprimer les originaux, preuves de QA ou travaux non intégrés d'un autre agent. Les captures responsive constituent des preuves de test, pas des pages supplémentaires. Le header/footer, les cartes, les données menu/restaurant et CTA sont des sources uniques partagées. Une répétition visuelle volontaire d'une info entre accueil et À propos utilise le même composant et la même source, jamais une seconde donnée copiée.

## Arborescence cible (à implémenter)
```
app/
  _layout.tsx
  index.tsx
  carte.tsx
  a-propos.tsx
  +not-found.tsx
src/
  components/{layout,ui,food,media}/
  features/{home,menu,about}/
  design/{tokens,typography,breakpoints}/
  data/{menu,restaurant,media}/
  hooks/
  lib/
assets/{brand,food,venue,media}/
design/{references,MEASUREMENTS.md}
tests/{unit,e2e,visual}/
.github/workflows/ci.yml
```
Aucune route article/plat autonome. Les sections home et about partagent les composants communs ; /a-propos contient les ancres contact, horaires, mentions-legales et confidentialite si contenu validé. Prévoir un test d'inventaire des routes publiques pour empêcher les doublons. Les composants de page utilisent une enveloppe commune, un header adaptatif et un footer. Le document web conserve un seul scroll vertical ; sur natif, ScrollView adapté. Les liens web doivent avoir des href sémantiques.
Modèles : MenuItem (id, slug, name, category, imageId, description?, priceCents?, allergens?, availability), Asset (id, uri, alt, rightsStatus, dimensions), RestaurantInfo (adresse?, horaires?, phone?, socialLinks, reservationPolicy?, verifiedAt?), MediaItem (id, type, title, sourceUrl?, imageId?, publishedAt?). Les ? signifient non validé, jamais remplacé par donnée fictive.
Scripts cibles : npm run lint, typecheck, test, build:web (npx expo export --platform web), test:e2e, test:visual. Prévoir un serveur statique de dist pour CI. Ne pas prétendre que ces scripts existent avant implémentation.
## Sources techniques
- https://docs.expo.dev/router/introduction/
- https://docs.expo.dev/workflow/web/
- https://docs.expo.dev/router/web/static-rendering/
- https://playwright.dev/docs/test-snapshots
- https://www.w3.org/TR/WCAG22/


Le texte approuvé est dans docs/CONTENT.md ; le code possède une unique représentation de production dans src/data/restaurant.ts ou module équivalent, testée contre la copie approuvée. Aucun texte divergent par appareil.
