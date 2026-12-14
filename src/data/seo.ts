import { MENU_CATEGORIES, MENU_ITEMS } from './menu';
import { RESTAURANT_INFO } from './restaurant';

export interface SeoMetadata {
  readonly title: string;
  readonly description: string;
  readonly ogTitle: string;
  readonly ogDescription: string;
  readonly robots: string;
  readonly jsonLd: Readonly<Record<string, unknown>>;
}

const restaurantJsonLd = (description?: string): Readonly<Record<string, unknown>> => ({
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: `${RESTAURANT_INFO.name} Restaurant`,
  ...(description ? { description } : {}),
  servesCuisine: ['West African', 'Cuisine ouest-africaine'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: RESTAURANT_INFO.streetAddress,
    postalCode: RESTAURANT_INFO.postalCode,
    addressLocality: RESTAURANT_INFO.city,
    addressCountry: 'FR',
  },
  telephone: RESTAURANT_INFO.phoneHref.replace(/^tel:/, ''),
  acceptsReservations: false,
  sameAs: [RESTAURANT_INFO.socialLinks.instagram],
});

const menuJsonLd = (): Readonly<Record<string, unknown>> => ({
  '@context': 'https://schema.org',
  '@type': 'Menu',
  name: 'Carte du restaurant WEST AFRICA Dijon',
  inLanguage: 'fr-FR',
  hasMenuSection: MENU_CATEGORIES.map((category) => ({
    '@type': 'MenuSection',
    name: category.label,
    hasMenuItem: MENU_ITEMS.filter((item) => item.category === category.id).map((item) => ({
      '@type': 'MenuItem',
      name: item.name,
      description: item.description,
      offers: {
        '@type': 'Offer',
        priceCurrency: 'EUR',
        price: (item.priceCents / 100).toFixed(2),
      },
    })),
  })),
});

export const SEO_METADATA = {
  home: {
    title: 'WEST AFRICA — Cuisine d’Afrique de l’Ouest à Dijon',
    description:
      "WEST AFRICA à Dijon (64 rue d'Auxonne) : thieb, yassa, mafé, foutou, attiéké et jus maison. Cuisine ouest-africaine authentique, sans réservation.",
    ogTitle: "WEST AFRICA — Cuisine d'Afrique de l'Ouest à Dijon",
    ogDescription:
      "Découvrez nos spécialités traditionnelles ouest-africaines préparées chaque jour à Dijon : thieb, yassa, mafé, foutou, attiéké et desserts maison.",
    robots: 'index,follow',
    jsonLd: restaurantJsonLd(),
  },
  menu: {
    title: 'Notre carte — WEST AFRICA | Dijon',
    description:
      'Consultez toute la carte WEST AFRICA à Dijon : plats traditionnels (thieb, yassa, mafé, foutou, attiéké), entrées, plat végétarien, salades, desserts maison, bubble teas et boissons.',
    ogTitle: 'Notre carte — WEST AFRICA | Dijon',
    ogDescription:
      'Plats traditionnels ouest-africains, entrées, accompagnements, desserts maison et jus frais préparés chaque jour à Dijon.',
    robots: 'index,follow',
    jsonLd: menuJsonLd(),
  },
  about: {
    title: 'À propos & contact — WEST AFRICA | Dijon',
    description:
      "Découvrez l'histoire d'Ibrahim et Jean-Brice chez WEST AFRICA à Dijon, nos horaires d'ouverture, notre adresse (64 rue d'Auxonne), notre téléphone et notre Instagram officiel.",
    ogTitle: 'À propos & contact — WEST AFRICA | Dijon',
    ogDescription:
      "Histoire des fondateurs, horaires, itinéraire 64 rue d'Auxonne à Dijon, contact direct et politique sans réservation.",
    robots: 'index,follow',
    jsonLd: restaurantJsonLd(RESTAURANT_INFO.foundersStory),
  },
  notFound: {
    title: 'Page introuvable — WEST AFRICA | Dijon',
    description: 'La page demandée n’existe pas ou a été déplacée.',
    ogTitle: 'Page introuvable — WEST AFRICA | Dijon',
    ogDescription: 'Retrouvez l’accueil, la carte et les informations pratiques de WEST AFRICA à Dijon.',
    robots: 'noindex, nofollow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Page introuvable — WEST AFRICA | Dijon',
      description: 'La page demandée n’existe pas ou a été déplacée.',
      inLanguage: 'fr-FR',
    },
  },
} as const satisfies Record<string, SeoMetadata>;

export type SeoPage = keyof typeof SEO_METADATA;

export function serializeJsonLd(value: Readonly<Record<string, unknown>>): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
