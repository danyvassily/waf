import type { ImageSourcePropType } from 'react-native';

import brandLogo from '../../assets/brand/logo-west-africa.png';
import heroWestAfrica from '../../assets/food/hero-west-africa.jpg';

import foodAfroVeggie from '../../assets/food/afro-veggie.jpg';
import foodAttiekePoulet from '../../assets/food/attieke-poulet.jpg';
import foodMafePoulet from '../../assets/food/mafe-poulet.jpg';
import foodThiebBlancPoisson from '../../assets/food/thieb-blanc-poisson.jpg';
import foodSaucePastels from '../../assets/food/sauce-pastels.jpg';
import foodSaucePiment from '../../assets/food/sauce-piment.jpg';
import foodSauceVerte from '../../assets/food/sauce-verte.jpg';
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
    alt: 'Thiéb à la cuisse de poulet servi chez West Africa à Dijon',
    width: 1440,
    height: 612,
  },
  'food-afro-veggie': {
    source: foodAfroVeggie,
    alt: 'Assiette Afro Veggie avec riz et banane plantain',
    width: 198,
    height: 198,
  },
  'food-attieke-poulet': {
    source: foodAttiekePoulet,
    alt: 'Attiéké, cuisse de poulet aux oignons caramélisés et crudités',
    width: 190,
    height: 190,
  },
  'food-mafe-poulet': {
    source: foodMafePoulet,
    alt: 'Mafé à la cuisse de poulet et riz blanc parfumé',
    width: 205,
    height: 205,
  },
  'food-thieb-blanc-poisson': {
    source: foodThiebBlancPoisson,
    alt: 'Thiéb blanc au poisson avec riz cassé blanc et légumes',
    width: 190,
    height: 190,
  },
  'food-sauce-pastels': {
    source: foodSaucePastels,
    alt: 'Sauce pastels',
    width: 72,
    height: 72,
  },
  'food-sauce-piment': {
    source: foodSaucePiment,
    alt: 'Sauce piment',
    width: 72,
    height: 72,
  },
  'food-sauce-verte': {
    source: foodSauceVerte,
    alt: 'Sauce verte',
    width: 74,
    height: 74,
  },
  'food-accras-de-morue': {
    source: foodAccrasDeMorue,
    alt: 'Accras de morue croustillants West Africa',
    width: 550,
    height: 550,
  },
  'food-alloco': {
    source: foodAlloco,
    alt: 'Alloco — bananes plantains frites',
    width: 550,
    height: 550,
  },
  'food-attieke-poisson': {
    source: foodAttiekePoisson,
    alt: 'Attiéké, poisson aux oignons caramélisés et crudités',
    width: 550,
    height: 550,
  },
  'food-attieke': {
    source: foodAttieke,
    alt: 'Attiéké — semoule de manioc traditionnelle',
    width: 550,
    height: 550,
  },
  'food-beignets': {
    source: foodBeignets,
    alt: 'Beignets maison West Africa',
    width: 550,
    height: 550,
  },
  'food-bubble-tea-bissap': {
    source: foodBubbleTeaBissap,
    alt: 'Bubble tea saveur bissap maison',
    width: 550,
    height: 550,
  },
  'food-bubble-tea-ginger': {
    source: foodBubbleTeaGinger,
    alt: 'Bubble tea saveur gingembre maison',
    width: 550,
    height: 550,
  },
  'food-degue-thiakry': {
    source: foodDegueThiakry,
    alt: 'Dégué au mil et au yaourt',
    width: 550,
    height: 550,
  },
  'food-foutou-boeuf': {
    source: foodFoutouBoeuf,
    alt: 'Foutou bœuf servi avec sauce graine traditionnelle',
    width: 550,
    height: 550,
  },
  'food-foutou-poulet': {
    source: foodFoutouPoulet,
    alt: 'Foutou poulet servi avec sauce arachide',
    width: 550,
    height: 550,
  },
  'food-foutou': {
    source: foodFoutou,
    alt: 'Portion de foutou banane plantain',
    width: 550,
    height: 550,
  },
  'food-frites-de-patates-douces': {
    source: foodFritesPatatesDouces,
    alt: 'Frites de patates douces dorées',
    width: 550,
    height: 550,
  },
  'food-jus-de-bissap': {
    source: foodJusBissap,
    alt: 'Jus de bissap maison à la fleur d’hibiscus',
    width: 550,
    height: 550,
  },
  'food-jus-de-ginger': {
    source: foodJusGinger,
    alt: 'Jus de gingembre frais fait maison',
    width: 550,
    height: 550,
  },
  'food-mafe-boeuf': {
    source: foodMafeBoeuf,
    alt: 'Mafé bœuf mijoté en sauce arachide onctueuse',
    width: 550,
    height: 550,
  },
  'food-nuggets': {
    source: foodNuggets,
    alt: 'Nuggets croustillants dorés',
    width: 550,
    height: 550,
  },
  'food-pastels-thon': {
    source: foodPastelsThon,
    alt: 'Pastels dorés',
    width: 550,
    height: 550,
  },
  'food-riz-blanc': {
    source: foodRizBlanc,
    alt: 'Portion de riz blanc parfumé',
    width: 550,
    height: 550,
  },
  'food-riz-rouge': {
    source: foodRizRouge,
    alt: 'Portion de riz rouge épicé',
    width: 550,
    height: 550,
  },
  'food-salade-west-poulet': {
    source: foodSaladeWestPoulet,
    alt: 'Salade West Poulet mariné fraîcheur',
    width: 550,
    height: 550,
  },
  'food-salade-west-thon': {
    source: foodSaladeWestThon,
    alt: 'Salade West Thon gourmand',
    width: 550,
    height: 550,
  },
  'food-salade-west-veggie': {
    source: foodSaladeWestVeggie,
    alt: 'Salade West Veggie fraîcheur',
    width: 550,
    height: 550,
  },
  'food-thieb-boeuf': {
    source: foodThiebBoeuf,
    alt: 'Thiéb au bœuf et riz cassé rouge',
    width: 550,
    height: 550,
  },
  'food-thieb-poulet': {
    source: foodThiebPoulet,
    alt: 'Thiéb à la cuisse de poulet et riz cassé rouge',
    width: 550,
    height: 550,
  },
  'food-tiramisu-framboise': {
    source: foodTiramisuFramboise,
    alt: 'Tiramisu framboise fait maison',
    width: 550,
    height: 550,
  },
  'food-tiramisu-fruits-exotiques': {
    source: foodTiramisuFruitsExotiques,
    alt: 'Tiramisu fruits exotiques fait maison',
    width: 550,
    height: 550,
  },
  'food-vimto': {
    source: foodVimto,
    alt: 'Boisson Vimto fraîche',
    width: 550,
    height: 550,
  },
  'food-wings': {
    source: foodWings,
    alt: 'Wings de poulet grillées et marinées',
    width: 550,
    height: 550,
  },
  'food-yassa-poulet': {
    source: foodYassaPoulet,
    alt: 'Yassa à la cuisse de poulet, oignons caramélisés et citron',
    width: 550,
    height: 550,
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
