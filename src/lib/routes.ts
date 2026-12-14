export const ROUTES = {
  home: '/',
  menu: '/carte',
  about: '/a-propos',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

export const ANCHORS = {
  videos: '/#videos',
  news: '/#actualites',
  story: '/a-propos#histoire',
  hours: '/a-propos#horaires',
  contact: '/a-propos#contact',
  legal: '/a-propos#mentions-legales',
  privacy: '/a-propos#confidentialite',
} as const;

export interface PrimaryNavItem {
  readonly label: string;
  readonly href: AppRoute;
}

export const PRIMARY_NAV_ITEMS: readonly PrimaryNavItem[] = [
  { label: 'Accueil', href: ROUTES.home },
  { label: 'Notre carte', href: ROUTES.menu },
  { label: 'À propos', href: ROUTES.about },
] as const;
