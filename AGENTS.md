# AGENTS.md — Contrat obligatoire de tous les agents WAF

## Mission et ordre de priorité
Reproduire les trois références visuelles approuvées par Dany, sans réinterprétation esthétique. Le produit est un site vitrine web du restaurant West Africa à Dijon, optimisé d'abord pour les navigateurs mobiles, puis tablette et desktop. React Native + React Native Web avec Expo Router et TypeScript sont imposés.

Lire intégralement PROMPT_MASTER.md, docs/REFERENCES.md, docs/ARCHITECTURE.md, docs/CTA.md, docs/ROADMAP.md, docs/ACCEPTANCE.md et rules/README.md avant toute modification. Charger les SKILL.md de skills/ correspondant au travail. Les instructions explicites du propriétaire les plus récentes priment ; les images approuvées priment sur les choix esthétiques antérieurs. Si deux références diffèrent, suivre le mapping approuvé et consigner le conflit, ne pas inventer une synthèse. Ne pas modifier les règles, références ou seuils pour faire passer un test.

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

