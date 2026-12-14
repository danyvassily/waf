# West Africa — WAF

Site vitrine du restaurant West Africa à Dijon. Objectif : reproduction fidèle des trois maquettes fournies par le client, en React Native + React Native Web avec Expo Router et TypeScript. Le web responsive est le livrable prioritaire.

## Périmètre impératif — décision de Dany du 14 décembre 2026
Exactement trois pages commerciales : Accueil `/`, Notre carte `/carte`, À propos & contact `/a-propos`. Les vidéos et actualités sont des sections de l'accueil (`/#actualites` ou `/#videos`), jamais des routes indépendantes. Histoire, fondateurs, adresse, horaires, itinéraire et contact cohabitent dans /a-propos ; CTA contact vers /a-propos#contact. Aucun détail plat/article en route autonome : utiliser un détail inline ou une modale accessible dans la page existante, uniquement si prévu par le design. La 404 est une surface technique hors navigation. Informations légales et confidentialité accessibles via sections/ancres dans À propos, sous réserve de validation des obligations applicables ; pas de quatrième page commerciale.
Cette décision remplace toute ancienne instruction prévoyant cinq pages ou plus. Les trois images initiales sont des références visuelles, pas nécessairement trois routes différentes : le mapping est fixé après inspection des frames Figcraft existantes.

## Démarrage pour les agents

1. Lire [AGENTS.md](AGENTS.md), puis [PROMPT_MASTER.md](PROMPT_MASTER.md).
2. Lire [les règles](rules/README.md), [l’architecture](docs/ARCHITECTURE.md), [les références](docs/REFERENCES.md) et [le plan de livraison](docs/ROADMAP.md).
3. Charger les skills nécessaires via [le catalogue](skills/README.md).
4. Lire [le contenu approuvé](docs/CONTENT.md). Inspecter le document Figcraft existant, verrouiller les références et inventorier les assets avant l'intégration graphique.

Le dépôt contient d'abord les spécifications ; il ne s'agit pas encore d'un site implémenté ou déployé. Aucun contenu non vérifié ne doit être publié comme une information officielle.
