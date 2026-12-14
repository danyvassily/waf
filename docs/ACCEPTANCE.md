# Recette — Definition of Done
## Périmètre et anti-doublons
- Inventaire automatisé ou vérifié des routes : exactement /, /carte, /a-propos pour les pages commerciales. Aucun /contact, /notre-histoire, /notre-univers, /nous-trouver, route de détail ou page de variante en doublon ; 404 technique autorisée.
- Navigation desktop, mobile et footer cohérente ; vidéos/actualités sur accueil, contact/horaires dans À propos. Vérifier les ancres et le retour navigateur.
- Texte fondateurs identique caractère pour caractère à docs/CONTENT.md (hors mise en forme visuelle et retours à la ligne). Une seule source de données par contenu métier.
- Revue de l'arborescence : une seule app, un lockfile, pas de pages V2, copies de composants, fichiers morts ou assets identiques non justifiés. Vérifier imports avant nettoyage, et conserver les preuves de QA.
- Document Figcraft existant inspecté et mapping frames/routes approuvé, preuves jointes. Si non accessible, le lot UI est bloqué.
## Fidélité
- Trois originaux verrouillés avec hash, mapping et mesures.
- Aux viewports de référence approuvés : comparer captures normalisées section par section. Objectifs initiaux : écart géométrique <=2 CSS px sur ancres critiques ; écart couleur Delta E 2000 <=3 sur aplats ; aucune erreur textuelle ni substitution de photo non validée. Les maquettes raster/IA peuvent contenir incohérences ; chaque exception est documentée et validée humainement. Ces seuils ne prétendent pas garantir une identité inter-moteurs.
- Comparaison de référence : overlay 50 %, diff et revue humaine à taille identique. Pour régression future uniquement : snapshots Playwright approuvés dans environnement stable, maxDiffPixelRatio <=0,005 par capture comme seuil initial ; vérifier les zones importantes séparément. Ne jamais créer une baseline depuis un rendu non validé puis l'appeler conformité.
## Responsive
Toutes routes et états, largeurs de rules/RESPONSIVE.md. Échec si scrollWidth - clientWidth >1 px sur html/body ou contenu utile hors viewport. Test rectangle des éléments (hors décor clippé intentionnel, overlays cachés). Tester ouverture/fermeture menu, filtres, détail, galerie, contact, rotation et zoom. Vérifier que le footer et CTA restent accessibles.
Matrice : Chromium Android simulé, WebKit iPhone/iPad simulé, Chromium/Firefox/WebKit desktop ; recette manuelle Safari sur iPhone/iPad physiques et Chrome Android physique si disponibles ; indiquer non effectué autrement. Tests 200 % zoom texte et navigation clavier.
## Fonctionnel et qualité
- Tous les CTA fonctionnent, aucun lien vide, route 404 cohérente, retour navigateur et accès direct. Zéro erreur JS non traitée dans parcours principal.
- Lint, TypeScript strict, tests unitaires, export web, e2e et visual tests verts. Tester contenu long, images manquantes, réseau lent, reduced motion et focus.
- Accessibilité : axe sans violation critique/sérieuse non résolue, contrôle manuel clavier, contrastes, lecteur d'écran sur appareil quand disponible.
- Performance : budgets de rules/ENGINEERING.md, rapport Lighthouse mobile dans conditions documentées ; analyser LCP, CLS et JS, mesures terrain ultérieures. Objectif transfert initial <=1 Mo hors médias chargés à la demande sur réseau mobile, à ajuster après mesure avec accord.
- Données validées par restaurant, droits des médias, mentions légales et politique de confidentialité vérifiées. Pas de placeholder public.
## Livrables de preuve
Rapport par route/viewport avec capture, référence, diff, état pass/fail, navigateur, DPR, OS, commit, commande ; logs de CI, résultats manuels et liste des exceptions. Aucun test non réalisé ne peut être déclaré réussi.
