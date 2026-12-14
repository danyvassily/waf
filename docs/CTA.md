# Architecture des CTA — trois pages exclusivement
## Périmètre impératif — décision de Dany du 14 décembre 2026
Exactement trois pages commerciales : Accueil `/`, Notre carte `/carte`, À propos & contact `/a-propos`. Les vidéos et actualités sont des sections de l'accueil (`/#actualites` ou `/#videos`), jamais des routes indépendantes. Histoire, fondateurs, adresse, horaires, itinéraire et contact cohabitent dans /a-propos ; CTA contact vers /a-propos#contact. Aucun détail plat/article en route autonome : utiliser un détail inline ou une modale accessible dans la page existante, uniquement si prévu par le design. La 404 est une surface technique hors navigation. Informations légales et confidentialité accessibles via sections/ancres dans À propos, sous réserve de validation des obligations applicables ; pas de quatrième page commerciale.
Cette décision remplace toute ancienne instruction prévoyant cinq pages ou plus. Les trois images initiales sont des références visuelles, pas nécessairement trois routes différentes : le mapping est fixé après inspection des frames Figcraft existantes.

| Emplacement | Action | Destination / comportement |
|---|---|---|
| Logo / header | Accueil | / |
| Navigation | Notre carte | /carte |
| Navigation | À propos & contact | /a-propos |
| Hero | Découvrir la carte | /carte |
| Plats signatures | Voir toute la carte | /carte |
| Carte plat | Voir le plat | détail inline ou modale accessible si données validées ; sinon non interactif |
| Catégories | Filtrer | état accessible sur /carte, URL query si utile |
| Hero / lien vidéos | Nos vidéos | /#videos |
| Actualités | Voir les actualités | /#actualites ; lecture sur place ou lien autorisé |
| Vidéo | Lire | lecteur réel accessible ou lien vers publication autorisée |
| Présentation | Notre histoire | /a-propos#histoire |
| Infos pratiques | Contact / Nous trouver | /a-propos#contact |
| Horaires | Consulter | /a-propos#horaires |
| Itinéraire | Google Maps | adresse vérifiée |
| Contact | Appeler | tel: numéro validé |
| Contact | Écrire | mailto: adresse validée |
| Réseaux | Instagram | https://www.instagram.com/westafriica/ |
| Footer | Mentions / confidentialité | /a-propos#mentions-legales et /a-propos#confidentialite, données validées |
Sur toutes les plateformes, liens web réels, accès direct et retour navigateur ; ancres testées après navigation et chargement, en tenant compte du header, focus accessible. Menu mobile reprend seulement les trois pages. Le libellé et aspect des CTA suivent la frame approuvée ; si une ancienne frame contient un lien vers une route retirée, mapper à l'ancre prévue et signaler l'écart de libellé. Pas de CTA réservation, commande ou livraison fictif. Barre mobile fixe uniquement si approuvée. Pas de lien vide, ni bouton décoratif. Tester tous les CTA et états. Les coordonnées du mockup ne sont pas des données vérifiées.
