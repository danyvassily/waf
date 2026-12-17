import { MENU_CATEGORIES, MENU_ITEMS } from './menu';
import { DELIVERY_AREA, RESTAURANT_INFO } from './restaurant';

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
  servesCuisine: 'Afro Street Food',
  email: RESTAURANT_INFO.email,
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
      description: item.composition
        ? [item.description, ...item.composition.map(({ label, value }) => `${label} : ${value}`)].join('\n')
        : item.description,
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
    title: 'WEST AFRICA — Afro Street Food à Dijon | Fait maison',
    description:
      `Afro Street Food à Dijon. Thiéb, mafé et yassa faits maison. Pour commander ou demander une livraison sur ${DELIVERY_AREA}, appelez le ${RESTAURANT_INFO.phone}.`,
    ogTitle: 'WEST AFRICA — Afro Street Food à Dijon | Fait maison',
    ogDescription:
      `Plats faits maison sur place ou à emporter. Livraison sur ${DELIVERY_AREA}. Appelez le ${RESTAURANT_INFO.phone}.`,
    robots: 'index,follow',
    jsonLd: restaurantJsonLd(),
  },
  menu: {
    title: 'Notre carte — WEST AFRICA | Dijon',
    description:
      'Découvrez la carte Afro Street Food de West Africa à Dijon. Thiéb, yassa, mafé, desserts faits maison et boissons. Commandes par téléphone.',
    ogTitle: 'Notre carte — WEST AFRICA | Dijon',
    ogDescription:
      `Thiéb, yassa, mafé et dégué faits maison à Dijon. Commandez par téléphone, à emporter ou en livraison sur ${DELIVERY_AREA}.`,
    robots: 'index,follow',
    jsonLd: menuJsonLd(),
  },
  about: {
    title: 'À propos & contact — WEST AFRICA | Dijon',
    description:
      `West Africa, 64 rue d’Auxonne. Devis pour vos événements par e-mail. Commandes et livraison sur ${DELIVERY_AREA} par téléphone au ${RESTAURANT_INFO.phone}.`,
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
