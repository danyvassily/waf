import type { RestaurantInfo } from './types';

/**
 * Texte officiel des fondateurs fourni par le propriétaire (docs/CONTENT.md).
 * Ne pas modifier, abréger ni réécrire.
 */
export const FOUNDERS_STORY =
  "Chers amis, derrière chaque plat que vous dégustez chez WEST AFRICA, il y a l'histoire de deux jeunes passionnés de Dijon : Ibrahim et Jean-Brice. Ils ont voulu partager avec vous les saveurs authentiques et riches de l'Afrique de l'Ouest, qu'ils affectionnent tant. En créant ce lieu chaleureux, ils avaient en tête de vous offrir bien plus qu'un simple repas, mais une véritable expérience culinaire. Chaque bouchée est préparée avec soin pour vous faire voyager, et c'est un plaisir pour eux de vous accueillir jour après jour. Alors, installez-vous et laissez-vous guider par leurs passions et découvertes.";

export const RESTAURANT_INFO: RestaurantInfo = {
  name: 'WEST AFRICA',
  foundersStory: FOUNDERS_STORY,
  address: undefined,
  hours: undefined,
  phone: undefined,
  email: undefined,
  socialLinks: {
    instagram: 'https://www.instagram.com/westafriica/',
  },
  reservationPolicy: undefined,
  verifiedAt: undefined,
};
