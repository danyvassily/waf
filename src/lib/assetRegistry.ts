import type { ImageSourcePropType } from 'react-native';

import brandLogo from '../../assets/brand/logo-west-africa.png';
import heroWestAfrica from '../../assets/food/hero-west-africa.jpg';

import foodAccrasDeMorue from '../../assets/food/accras-de-morue.jpg';
import foodAlloco from '../../assets/food/alloco.jpg';
import foodAttiekePoisson from '../../assets/food/attieke-poisson.jpg';
import foodAttieke from '../../assets/food/attieke.jpg';
import foodBeignets from '../../assets/food/beignets.jpg';
import foodBubbleTeaBissap from '../../assets/food/bubble-tea-bissap.jpg';
import foodBubbleTeaGinger from '../../assets/food/bubble-tea-ginger.jpg';
import foodDegueThiakry from '../../assets/food/degue-thiakry.jpg';
import foodFoutouBoeuf from '../../assets/food/foutou-boeuf.jpg';
import foodFoutouPoulet from '../../assets/food/foutou-poulet.jpg';
import foodFoutou from '../../assets/food/foutou.jpg';
import foodFritesPatatesDouces from '../../assets/food/frites-de-patates-douces.jpg';
import foodJusBissap from '../../assets/food/jus-de-bissap.jpg';
import foodJusGinger from '../../assets/food/jus-de-ginger.jpg';
import foodMafeBoeuf from '../../assets/food/mafe-boeuf.jpg';
import foodNuggets from '../../assets/food/nuggets.jpg';
import foodPastelsThon from '../../assets/food/pastels-thon.jpg';
import foodRizBlanc from '../../assets/food/riz-blanc.jpg';
import foodRizRouge from '../../assets/food/riz-rouge.jpg';
import foodSaladeWestPoulet from '../../assets/food/salade-west-poulet.jpg';
import foodSaladeWestThon from '../../assets/food/salade-west-thon.jpg';
import foodSaladeWestVeggie from '../../assets/food/salade-west-veggie.jpg';
import foodThiebBoeuf from '../../assets/food/thieb-boeuf.jpg';
import foodThiebPoulet from '../../assets/food/thieb-poulet.jpg';
import foodTiramisuFramboise from '../../assets/food/tiramisu-framboise.jpg';
import foodTiramisuFruitsExotiques from '../../assets/food/tiramisu-fruits-exotiques.jpg';
import foodVimto from '../../assets/food/vimto.jpg';
import foodWings from '../../assets/food/wings.jpg';
import foodYassaPoulet from '../../assets/food/yassa-poulet.jpg';

import mediaReel1 from '../../assets/media/reel-1-DG8NmMtIjwT.jpg';
import mediaReel2 from '../../assets/media/reel-2-Dc26HYWuHgj.jpg';
import mediaReel3 from '../../assets/media/reel-3-DcwhTWBxxSE.jpg';
import mediaReel4 from '../../assets/media/reel-4-DdTbhtgK32w.jpg';

export interface RegisteredAsset {
  readonly source: ImageSourcePropType;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export const ASSET_REGISTRY = {
  'brand-logo': {
    source: brandLogo,
    alt: 'Logo officiel West Africa — Afro Street Food',
    width: 256,
    height: 256,
  },
  'hero-west-africa': {
    source: heroWestAfrica,
    alt: 'Spécialités ouest-africaines servies chez West Africa à Dijon',
    width: 1440,
    height: 612,
  },
  'food-accras-de-morue': {
    source: foodAccrasDeMorue,
    alt: 'Accras de morue croustillants West Africa',
    width: 440,
    height: 440,
  },
  'food-alloco': {
    source: foodAlloco,
    alt: 'Alloco — bananes plantains frites',
    width: 440,
    height: 440,
  },
  'food-attieke-poisson': {
    source: foodAttiekePoisson,
    alt: 'Attiéké poisson grillé accompagné de condiments',
    width: 440,
    height: 440,
  },
  'food-attieke': {
    source: foodAttieke,
    alt: 'Attiéké — semoule de manioc traditionnelle',
    width: 440,
    height: 440,
  },
  'food-beignets': {
    source: foodBeignets,
    alt: 'Beignets maison West Africa',
    width: 440,
    height: 440,
  },
  'food-bubble-tea-bissap': {
    source: foodBubbleTeaBissap,
    alt: 'Bubble tea saveur bissap maison',
    width: 440,
    height: 440,
  },
  'food-bubble-tea-ginger': {
    source: foodBubbleTeaGinger,
    alt: 'Bubble tea saveur gingembre maison',
    width: 440,
    height: 440,
  },
  'food-degue-thiakry': {
    source: foodDegueThiakry,
    alt: 'Dégué (Thiakry) — dessert traditionnel ouest-africain',
    width: 440,
    height: 440,
  },
  'food-foutou-boeuf': {
    source: foodFoutouBoeuf,
    alt: 'Foutou bœuf servi avec sauce graine traditionnelle',
    width: 440,
    height: 440,
  },
  'food-foutou-poulet': {
    source: foodFoutouPoulet,
    alt: 'Foutou poulet servi avec sauce arachide',
    width: 440,
    height: 440,
  },
  'food-foutou': {
    source: foodFoutou,
    alt: 'Portion de foutou banane plantain',
    width: 440,
    height: 440,
  },
  'food-frites-de-patates-douces': {
    source: foodFritesPatatesDouces,
    alt: 'Frites de patates douces dorées',
    width: 440,
    height: 440,
  },
  'food-jus-de-bissap': {
    source: foodJusBissap,
    alt: 'Jus de bissap maison à la fleur d’hibiscus',
    width: 440,
    height: 440,
  },
  'food-jus-de-ginger': {
    source: foodJusGinger,
    alt: 'Jus de gingembre frais fait maison',
    width: 440,
    height: 440,
  },
  'food-mafe-boeuf': {
    source: foodMafeBoeuf,
    alt: 'Mafé bœuf mijoté en sauce arachide onctueuse',
    width: 440,
    height: 440,
  },
  'food-nuggets': {
    source: foodNuggets,
    alt: 'Nuggets croustillants dorés',
    width: 440,
    height: 440,
  },
  'food-pastels-thon': {
    source: foodPastelsThon,
    alt: 'Pastels croustillants au thon',
    width: 440,
    height: 440,
  },
  'food-riz-blanc': {
    source: foodRizBlanc,
    alt: 'Portion de riz blanc parfumé',
    width: 440,
    height: 440,
  },
  'food-riz-rouge': {
    source: foodRizRouge,
    alt: 'Portion de riz rouge épicé',
    width: 440,
    height: 440,
  },
  'food-salade-west-poulet': {
    source: foodSaladeWestPoulet,
    alt: 'Salade West Poulet mariné fraîcheur',
    width: 440,
    height: 440,
  },
  'food-salade-west-thon': {
    source: foodSaladeWestThon,
    alt: 'Salade West Thon gourmand',
    width: 440,
    height: 440,
  },
  'food-salade-west-veggie': {
    source: foodSaladeWestVeggie,
    alt: 'Salade West Veggie fraîcheur',
    width: 440,
    height: 440,
  },
  'food-thieb-boeuf': {
    source: foodThiebBoeuf,
    alt: 'Thieb rouge au bœuf mijoté',
    width: 440,
    height: 440,
  },
  'food-thieb-poulet': {
    source: foodThiebPoulet,
    alt: 'Thieb rouge au poulet parfumé',
    width: 440,
    height: 440,
  },
  'food-tiramisu-framboise': {
    source: foodTiramisuFramboise,
    alt: 'Tiramisu framboise fait maison',
    width: 440,
    height: 440,
  },
  'food-tiramisu-fruits-exotiques': {
    source: foodTiramisuFruitsExotiques,
    alt: 'Tiramisu fruits exotiques fait maison',
    width: 440,
    height: 440,
  },
  'food-vimto': {
    source: foodVimto,
    alt: 'Boisson Vimto fraîche',
    width: 440,
    height: 440,
  },
  'food-wings': {
    source: foodWings,
    alt: 'Wings de poulet grillées et marinées',
    width: 440,
    height: 440,
  },
  'food-yassa-poulet': {
    source: foodYassaPoulet,
    alt: 'Yassa poulet mariné aux oignons caramélisés et citron',
    width: 440,
    height: 440,
  },
  'media-reel-1': {
    source: mediaReel1,
    alt: 'Aperçu vidéo Instagram West Africa — préparations en cuisine',
    width: 480,
    height: 346,
  },
  'media-reel-2': {
    source: mediaReel2,
    alt: 'Aperçu vidéo Instagram West Africa — grillades et plats chauds',
    width: 480,
    height: 346,
  },
  'media-reel-3': {
    source: mediaReel3,
    alt: 'Aperçu vidéo Instagram West Africa — comptoir et recettes du jour',
    width: 480,
    height: 346,
  },
  'media-reel-4': {
    source: mediaReel4,
    alt: 'Aperçu vidéo Instagram West Africa — ambiance conviviale à Dijon',
    width: 480,
    height: 346,
  },
} as const satisfies Record<string, RegisteredAsset>;

export type AssetId = keyof typeof ASSET_REGISTRY;

export function getAsset(id: AssetId): RegisteredAsset {
  return ASSET_REGISTRY[id];
}
