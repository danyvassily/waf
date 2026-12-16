import { ANCHORS, ROUTES } from '@/lib/routes';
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
    summary: 'Thiéb, yassa et mafé faits maison à Dijon.',
    duration: 'Reel IG',
    sourceUrl: 'https://www.instagram.com/reel/DcwhTWBxxSE/',
    imageId: 'media-reel-3',
  },
  {
    id: 'reel-ambiance',
    type: 'video',
    title: 'L’ambiance à Dijon',
    summary: 'À table chez West Africa, au 64 rue d’Auxonne à Dijon.',
    duration: 'Reel IG',
    sourceUrl: 'https://www.instagram.com/reel/DdTbhtgK32w/',
    imageId: 'media-reel-4',
  },
] as const;

export const HOME_NEWS = {
  feature: {
    title: 'Afro Veggie',
    accent: '& bubble teas',
    summary:
      'Riz, alloco, légumes et sauce au choix pour l’assiette végétarienne. Et pour le bubble tea maison, bissap ou gingembre ?',
    sourceUrl: ROUTES.menu,
    tea: 'food-bubble-tea-bissap',
    plate: 'food-afro-veggie',
  },
  visit: {
    title: 'Sans réservation',
    summary: 'Du mardi au dimanche, sur place ou à emporter.',
    sourceUrl: ANCHORS.hours,
  },
} as const;
