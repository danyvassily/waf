import type { MediaItem } from './types';

export const VIDEO_ITEMS: readonly MediaItem[] = [
  {
    id: 'reel-cuisine',
    type: 'video',
    title: 'En cuisine chez West Africa',
    summary: 'Nos sauces mijotées et recettes traditionnelles préparées chaque matin.',
    duration: 'Reel IG',
    sourceUrl: 'https://www.instagram.com/reel/DG8NmMtIjwT/',
    imageId: 'media-reel-1',
  },
  {
    id: 'reel-grillades',
    type: 'video',
    title: 'Grillades & assiettes chaudes',
    summary: 'Poulet mariné, alloco dorés et générosité à chaque service.',
    duration: 'Reel IG',
    sourceUrl: 'https://www.instagram.com/reel/Dc26HYWuHgj/',
    imageId: 'media-reel-2',
  },
  {
    id: 'reel-comptoir',
    type: 'video',
    title: 'Les saveurs du comptoir',
    summary: 'Thieb, yassa, mafé et accompagnements frais servis sur place ou à emporter.',
    duration: 'Reel IG',
    sourceUrl: 'https://www.instagram.com/reel/DcwhTWBxxSE/',
    imageId: 'media-reel-3',
  },
  {
    id: 'reel-ambiance',
    type: 'video',
    title: 'L’ambiance à Dijon',
    summary: 'Un moment convivial au 64 rue d’Auxonne autour de la cuisine ouest-africaine.',
    duration: 'Reel IG',
    sourceUrl: 'https://www.instagram.com/reel/DdTbhtgK32w/',
    imageId: 'media-reel-4',
  },
] as const;

export const NEWS_ITEMS: readonly MediaItem[] = [
  {
    id: 'news-afro-veggie',
    type: 'news',
    title: 'Assiette Afro Veggie & Bubble Teas maison',
    summary:
      'Découvrez notre assiette 100 % végétarienne (riz, alloco, légumes et sauce au choix) ainsi que nos bubble teas au bissap et au gingembre maison.',
    sourceUrl: '/carte',
    imageId: 'food-bubble-tea-bissap',
    publishedAt: 'À la carte',
  },
  {
    id: 'news-accueil-sans-reservation',
    type: 'news',
    title: 'Accueil direct sans réservation à Dijon',
    summary:
      'Nous vous accueillons du mardi au dimanche au 64 rue d’Auxonne, sans réservation préalable, sur place ou à emporter.',
    sourceUrl: '/a-propos#horaires',
    imageId: 'food-yassa-poulet',
    publishedAt: 'Infos pratiques',
  },
] as const;
