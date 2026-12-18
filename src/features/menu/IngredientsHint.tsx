import { Platform, Text, View } from 'react-native';
import { part } from './FlyerPhoto';
import type { MenuFilterValue } from './MenuFilterBar';

const subject: Record<MenuFilterValue, string> = {
  all: 'un plat',
  'plats-traditionnels': 'un plat',
  'plats-vegetariens': 'l’assiette',
  entrees: 'une entrée',
  salades: 'une salade',
  accompagnements: 'un accompagnement',
  sauces: 'une sauce',
  'menu-enfant': 'le menu enfant',
  desserts: 'un dessert',
  'bubble-teas': 'un bubble tea',
  boissons: 'une boisson',
};

export function IngredientsHint({ category = 'all' }: { category?: MenuFilterValue }) {
  return (
    <View {...part('hint')}>
      <Text {...part('hintText')}>
        {Platform.OS === 'web' && <Text {...part('mouse')}>Cliquez sur</Text>}
        <Text {...part('touch')}>Touchez</Text>
        {` ${subject[category]} `}
        <Text {...part('hintEnd')}>
          {category === 'boissons' ? 'pour voir sa fiche' : 'pour voir ses ingrédients'}
        </Text>
      </Text>
    </View>
  );
}

// Le bouton du plat porte déjà le nom accessible et ouvre la fiche.
export function IngredientsLabel() {
  return (
    <Text {...part('ingredients')} aria-hidden>
      Ingrédients
    </Text>
  );
}
