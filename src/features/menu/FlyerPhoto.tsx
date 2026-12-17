import { getAsset, type AssetId } from '@/lib/assetRegistry';
import type { MenuItem } from '@/data/types';
import { Image, Platform, View, type ViewStyle } from 'react-native';

// Repères dans les deux photos de carte de 1600 × 1131 px.
// Pour les assiettes, l'encoche retire l'étiquette imprimée. Le texte et le prix
// sont toujours ceux de la fiche du restaurant, y compris après filtrage.
type Crop = readonly [
  x: number,
  y: number,
  width: number,
  height: number,
  labelX?: number,
  labelTop?: number,
  labelBottom?: number,
];

const dishes: Record<string, Crop> = {
  'attieke-poulet': [432, 560, 254, 254, 636, 607, 730],
  'thieb-blanc-poisson': [52, 838, 258, 256, 257, 890, 1002],
  'mafe-poulet': [1192, 39, 300, 296, 1431, 84, 225],
  'menu-enfant-west-kirikou': [1050, 996, 137, 77],
};
const extras: Record<string, Crop> = {
  'assiette-afro-veggie': [0, 0, 350, 311, 251, 36, 119],
  salads: [501, 310, 268, 263],
  tea: [0, 671, 410, 382],
  cover: [801, 0, 799, 825],
};

export function part(name: string) {
  return Platform.OS === 'web' ? ({ dataSet: { part: name } } as object) : {};
}

export function FlyerPhoto({ id }: { id: string }) {
  const crop = dishes[id] ?? extras[id];
  if (!crop || Platform.OS !== 'web') return null;
  const [x, y, w, h, cut, top, bottom] = crop;
  const notch =
    cut && top && bottom
      ? `100% ${(100 * (top - y)) / h}%, ${(100 * (cut - x)) / w}% ${(100 * (top - y)) / h}%, ${(100 * (cut - x)) / w}% ${(100 * (bottom - y)) / h}%, 100% ${(100 * (bottom - y)) / h}%,`
      : '';
  const style = {
    aspectRatio: w / h,
    backgroundImage: `url("/carte-${dishes[id] ? 'plats' : 'saveurs'}.jpg")`,
    backgroundSize: `${160000 / w}% ${113100 / h}%`,
    backgroundPosition: `${(100 * x) / (1600 - w)}% ${(100 * y) / (1131 - h)}%`,
    clipPath: notch ? `polygon(0 0,100% 0,${notch}100% 100%,0 100%)` : undefined,
  } as ViewStyle;
  return <View {...part('photo')} aria-hidden style={style} />;
}

// Diamètre de l'assiette et centre vertical dans les fichiers de 550 px.
// Le cadrage reste dans le navigateur, sans rééchantillonner les originaux.
const pastelsCrop = [418, 272] as const;
const bowls: Record<string, readonly [number, number?]> = {
  'yassa-poulet': [425, 273],
  'foutou-poulet-sauce-arachide': [414, 271],
  'foutou-boeuf-sauce-graine': [399, 274],
  'attieke-poisson': [397, 272],
  'thieb-rouge-poulet': [417, 270],
  'thieb-rouge-boeuf': [498, 257],
  'mafe-boeuf': [452],
  'wings-4': [438],
  'pastels-thon-4': pastelsCrop,
  'pastels-viande-hachee': pastelsCrop,
  'nuggets-4': [422],
  'accras-de-morue-4': [408],
  alloco: [412, 268],
  foutou: [352],
  attieke: [446, 270],
  'patates-douces': [392],
  'riz-blanc': [458],
  'riz-rouge': [390, 270],
  'salade-west-veggie': [440, 270],
  'salade-west-thon': [448, 270],
  'salade-west-poulet': [423, 270],
  'beignets-topping-8': [376],
  degue: [335],
};

export function DishPhoto({ item, filtered }: { item: MenuItem; filtered: boolean }) {
  if (dishes[item.id] || (extras[item.id] && !filtered)) {
    return <FlyerPhoto id={item.id} />;
  }
  if (!item.imageId || (!filtered && ['boissons', 'bubble-teas'].includes(item.category))) {
    return null;
  }
  const asset = getAsset(item.imageId as AssetId);
  const [diameter, centerY = 275] = bowls[item.id] ?? [550];
  const size = 55000 / diameter;
  return (
    <View {...part('photo')}>
      <View {...part('bowl')}>
        <Image
          accessibilityLabel={asset.alt}
          source={asset.source}
          resizeMode="cover"
          style={{
            width: `${size}%`,
            height: `${size}%`,
            left: `${50 - size / 2}%`,
            top: `${50 - (100 * centerY) / diameter}%`,
            position: 'absolute',
          }}
        />
      </View>
    </View>
  );
}
