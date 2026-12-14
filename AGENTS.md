# AGENTS.md — Contrat obligatoire de tous les agents WAF

## Mission et ordre de priorité
Reproduire les trois références visuelles approuvées par Dany, sans réinterprétation esthétique. Le produit est un site vitrine web du restaurant West Africa à Dijon, optimisé d'abord pour les navigateurs mobiles, puis tablette et desktop. React Native + React Native Web avec Expo Router et TypeScript sont imposés.

Lire intégralement PROMPT_MASTER.md, docs/REFERENCES.md, docs/ARCHITECTURE.md, docs/CTA.md, docs/ROADMAP.md, docs/ACCEPTANCE.md et rules/README.md avant toute modification. Charger les SKILL.md de skills/ correspondant au travail. Les instructions explicites du propriétaire les plus récentes priment ; les images approuvées priment sur les choix esthétiques antérieurs. Si deux références diffèrent, suivre le mapping approuvé et consigner le conflit, ne pas inventer une synthèse. Ne pas modifier les règles, références ou seuils pour faire passer un test.

## Périmètre impératif — décision de Dany du 14 décembre 2026
Exactement trois pages commerciales : Accueil `/`, Notre carte `/carte`, À propos & contact `/a-propos`. Les vidéos et actualités sont des sections de l'accueil (`/#actualites` ou `/#videos`), jamais des routes indépendantes. Histoire, fondateurs, adresse, horaires, itinéraire et contact cohabitent dans /a-propos ; CTA contact vers /a-propos#contact. Aucun détail plat/article en route autonome : utiliser un détail inline ou une modale accessible dans la page existante, uniquement si prévu par le design. La 404 est une surface technique hors navigation. Informations légales et confidentialité accessibles via sections/ancres dans À propos, sous réserve de validation des obligations applicables ; pas de quatrième page commerciale.
Cette décision remplace toute ancienne instruction prévoyant cinq pages ou plus. Les trois images initiales sont des références visuelles, pas nécessairement trois routes différentes : le mapping est fixé après inspection des frames Figcraft existantes.

## Verrou Figcraft — avant le code
Ouvrir/inspecter le document Figcraft déjà présent sur le Mac de Dany, via MCP ou interface graphique locale autorisée ; ne pas créer un nouveau document ni relancer la mission de dessin. Identifier nom, chemin/ID, pages, frames, dimensions, variantes, calques, composants, styles, photos, contraintes et interactions. Exporter des références à taille réelle si autorisé, et consigner un mapping des trois routes dans design/MEASUREMENTS.md. Respecter les trois images sources et les frames approuvées ; ne pas écraser le travail existant. Si la page À propos fusionnée manque, préparer uniquement cette frame dans le document existant après validation du propriétaire et réutiliser le design system. Ne pas inventer des mesures ou affirmer avoir vu un canvas inaccessible. Demander à Dany de confirmer le mapping et les écarts avant d'implémenter le graphisme. Si l'accès est bloqué, signaler le message exact, demander un export natif/PNG et poursuivre seulement les tâches indépendantes. Ne jamais publier un document privé ni des photos non autorisées dans ce dépôt public.

## Architecture sans doublons
Avant création, inspecter fichiers suivis, branches, exports et document Figcraft existant ; réutiliser les composants, styles, données et ressources déjà valides. Une seule implémentation active par composant, route, token ou donnée métier. Un seul projet Expo et un seul lockfile. Pas de HomeV2, HomeFinal, index-copy, dossiers backup, anciens prototypes ou projets imbriqués dans le dépôt. Les adaptations .web.tsx sont permises uniquement si réellement nécessaires à la plateforme et partagent logique/données. Ne pas dupliquer une page pour chaque breakpoint ; même route, layout adaptatif. Ne pas créer de wrapper inutile. Nettoyer les variantes obsolètes après vérification des usages, sans supprimer les originaux, preuves de QA ou travaux non intégrés d'un autre agent. Les captures responsive constituent des preuves de test, pas des pages supplémentaires. Le header/footer, les cartes, les données menu/restaurant et CTA sont des sources uniques partagées. Une répétition visuelle volontaire d'une info entre accueil et À propos utilise le même composant et la même source, jamais une seconde donnée copiée.

Lire également docs/CONTENT.md : texte des fondateurs à reproduire intégralement.

## Interdictions
- Aucun redesign, gradient décoratif supplémentaire, kit UI générique, glassmorphism, bento, badges ou animation superflue non présents dans la référence.
- Aucun défilement horizontal du document, aucun élément hors écran ; ne pas masquer un défaut avec overflow-x:hidden global.
- Aucun faux prix, horaire, numéro, adresse, vidéo, avis, statistiques, équipe ou fonctionnalité.
- Aucun secret, token, média privé ou contenu non autorisé dans ce dépôt public.
- Ne pas remplacer le rendu par une image de maquette utilisée comme fond, ni afficher des captures à la place de composants réels.
- Ne pas annoncer une validation, un déploiement ou un test appareil réel non effectués.

## Boucle d'exécution obligatoire
1. Inspecter le dépôt, les références originales, le registre assets et les règles ; relever les blocages.
2. Définir un lot petit et vérifiable, noter les fichiers et critères d'acceptation.
3. Implémenter avec des composants typés, accessibles et responsive ; conserver les tokens.
4. Exécuter lint, typecheck, tests, export web et tests visuels concernés.
5. Capturer les tailles ciblées, comparer aux références, corriger les écarts, vérifier tous les CTA et l'absence de débordement.
6. Mettre à jour docs/STATUS.md : preuves, commandes, écarts, limites, prochain lot. Commit atomique et push sur la branche autorisée, sans force push ; ne jamais écraser le travail d'un autre agent.
7. Si blocage, isoler le lot, signaler ce qui est non vérifié et poursuivre uniquement les tâches indépendantes. Ne pas clôturer un lot incomplet.

Pour les modifications simultanées : un agent responsable d'un lot, branches feature/*, intégration par revue ; pas de concurrence sur les mêmes fichiers. Toute modification du design exige une validation humaine explicite. Une revue ne peut pas auto-approuver sa propre dérive visuelle.
