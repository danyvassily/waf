# Architecture des CTA
| Emplacement | Action | Destination / comportement |
|---|---|---|
| Logo / header | Accueil | / |
| Navigation | Notre carte | /carte |
| Navigation | À propos / Notre histoire | /notre-histoire |
| Navigation | Actualités / Notre univers | /notre-univers |
| Navigation | Contact / Nous trouver | /nous-trouver |
| Hero | Découvrir la carte | /carte |
| Plats signatures | Voir toute la carte | /carte |
| Carte plat | Voir le plat | /carte/[slug] si fiche validée, sinon carte non interactive |
| Catégories | Filtrer | état accessible, URL query si utile, pas d'historique pollué |
| Vidéo | Lire | lecteur réel/modal accessible ou lien vers publication autorisée |
| Actualité | Lire | /notre-univers/[slug] si contenu réel |
| Présentation | Découvrir notre histoire | /notre-histoire |
| Infos pratiques | Itinéraire | Google Maps vers adresse validée |
| Contact | Appeler | tel: numéro validé |
| Contact | Écrire | mailto: adresse validée |
| Réseaux | Instagram | https://www.instagram.com/westafriica/ |
| Footer | Mentions / confidentialité | routes dédiées |
Le libellé exact, l'emplacement et l'aspect des CTA suivent la maquette approuvée. La barre mobile fixe n'est pas ajoutée si elle contredit la référence ; si approuvée, prévoir safe area et espace de fin de page. Pas de réservation fictive, pas de commande/livraison sans besoin approuvé. Les liens externes sont identifiés, les liens en nouvel onglet protégés avec rel approprié. Tester destinations, états focus/pressed et absence de lien vide.

