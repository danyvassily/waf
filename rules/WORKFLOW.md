# Gouvernance et workflow
AGENTS.md est l'entrée commune. Les skills détaillent les méthodes sans autoriser de déroger aux règles. Les agents Codex, Hermes, Claude, Gemini ou autres lisent les mêmes fichiers ; les fichiers MD ne garantissent pas qu'un outil les charge automatiquement.
Branches feature/* par lot, commits atomiques conventionnels (docs:, feat:, fix:, test:, perf:). Ne pas modifier main sans autorisation ; la création documentaire initiale est autorisée par Dany. Rebase ou merge non destructif selon équipe ; jamais force push. Ne pas écraser un changement concurrent. PR avec captures et checklist. Un agent reviewer distinct vérifie l'écart de design et les tests.
CI obligatoire avant fusion du code : lint, typecheck, tests unitaires, export, Playwright, vérifications assets/débordement. Baselines approuvées, versionnées et immuables sauf validation explicite. Aucun changement de seuil pour contourner un échec.
Après chaque lot, docs/STATUS.md avec date, responsable, branche, commit, tests, preuve, limites et prochaine tâche. Ne pas stocker identifiants, logs privés ni secrets. Aucun déploiement production sans feu vert du propriétaire.

