import type { RestaurantInfo } from './types';

/**
 * Texte officiel des fondateurs fourni par le propriétaire (docs/CONTENT.md).
 * Ne pas modifier, abréger ni réécrire.
 */
export const FOUNDERS_STORY =
  "Chers amis, derrière chaque plat que vous dégustez chez WEST AFRICA, il y a l'histoire de deux jeunes passionnés de Dijon : Ibrahim et Jean-Brice. Ils ont voulu partager avec vous les saveurs authentiques et riches de l'Afrique de l'Ouest, qu'ils affectionnent tant. En créant ce lieu chaleureux, ils avaient en tête de vous offrir bien plus qu'un simple repas, mais une véritable expérience culinaire. Chaque bouchée est préparée avec soin pour vous faire voyager, et c'est un plaisir pour eux de vous accueillir jour après jour. Alors, installez-vous et laissez-vous guider par leurs passions et découvertes.";

export const DELIVERY_AREA = 'Dijon et alentours';

export const ORDER_INSTRUCTIONS =
  `Sur place, à emporter ou en livraison sur ${DELIVERY_AREA}. Appelez-nous directement pour commander.`;

export const RESTAURANT_INFO: RestaurantInfo = {
  name: 'WEST AFRICA',
  subtitle: 'AFRO STREET FOOD',
  city: 'Dijon',
  foundersStory: FOUNDERS_STORY,
  address: "64 rue d'Auxonne, 21000 Dijon",
  streetAddress: "64 rue d'Auxonne",
  postalCode: '21000',
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=64+rue+d%27Auxonne+21000+Dijon",
  hours: [
    { day: 'Lundi', closed: true },
    { day: 'Mardi – Jeudi', midday: '11h30 – 14h30', evening: '18h30 – 23h00' },
    { day: 'Vendredi', evening: '18h30 – 00h00' },
    { day: 'Samedi', midday: '11h30 – 14h30', evening: '18h30 – 00h00' },
    { day: 'Dimanche', evening: '18h30 – 23h00' },
  ],
  deliveryTerms: `Livraison sur ${DELIVERY_AREA} dès 20 € de commande. Frais de livraison en supplément selon le secteur.`,
  phone: '03 80 51 30 55',
  phoneHref: 'tel:+33380513055',
  email: 'westafrica224@gmail.com',
  socialLinks: {
    instagram: 'https://www.instagram.com/westafriica/',
  },
  reservationPolicyTitle: 'PAS DE RÉSERVATION',
  reservationPolicy: 'Le restaurant ne prend pas de réservations. Venez directement nous rendre visite.',
  verifiedAt: '2026-12-14',
};
