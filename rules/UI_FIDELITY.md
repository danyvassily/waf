# Règles UI — copie rigoureuse
1. Relever les rectangles de référence en pixels, identifier la taille de l'image, le viewport CSS hypothétique et le ratio DPR ; ne pas confondre une planche composite avec une capture navigateur.
2. Construire un tableau par section : x/y/largeur/hauteur, typographie, line-height, espacements, couleur échantillonnée, bordure/rayon, image et object-position. Enregistrer les mesures dans design/MEASUREMENTS.md avant code UI.
3. Conserver noir/brun profond, crème, orange/or, rouge d'information et touches vert-jaune-rouge, motifs géométriques, logo Afrique, photos culinaires immersives, selon la référence verrouillée. Pas de nouvelle palette. Les couleurs exactes seront échantillonnées ; aucune valeur provisoire ne fait foi.
4. Respecter le header noir, hiérarchie hero, composition texte/photo, rangée d'atouts, section plats, vidéos, infos pratiques, réseaux et footer selon le mapping des références. Ne pas déplacer ni supprimer un élément pour simplifier le code.
5. Utiliser vrais textes et composants ; pas de rendu du site comme bitmap. Logo et motifs sont assets dédiés, pas extraits en basse qualité si l'original existe. Reconstituer uniquement les assets autorisés ; signaler les éléments manquants.
6. Identifier les fontes ; si inconnues, proposer une alternative mesurée et demander validation. Ne jamais supposer que la police d'une maquette générée est identifiable.
7. Comparer à taille identique, stabiliser les fontes et images, désactiver animation dans captures. Overlay 50 %, diff, inspection par section. Toute divergence visible importante bloque la recette.
8. Ne pas réintroduire le style des maquettes antérieures, sauf approbation. Le fond, la taille et la couleur des CTA suivent la référence ; les états interactifs manquants sont dérivés sobrement.

