import { useState } from 'react';
import { Link, type Href } from 'expo-router';
import { Platform, Pressable, Text, View } from 'react-native';
import { PageShell } from '@/components/layout/PageShell';
import { MENU_CATEGORIES, MENU_ITEMS, MENU_PRICE_NOTE } from '@/data/menu';
import { DELIVERY_AREA, RESTAURANT_INFO } from '@/data/restaurant';
import type { MenuCategoryId, MenuItem } from '@/data/types';
import { FlyerPhoto, part } from '@/features/menu/FlyerPhoto';
import { IngredientsHint } from '@/features/menu/IngredientsHint';
import { MenuHero } from '@/features/menu/MenuHero';
import { MenuDetailModal } from '@/features/menu/MenuDetailModal';
import { MenuFilterBar, type MenuFilterValue } from '@/features/menu/MenuFilterBar';
import { MenuItemCard } from '@/features/menu/MenuItemCard';

const plateOrder = [
  'yassa-poulet',
  'foutou-poulet-sauce-arachide',
  'foutou-boeuf-sauce-graine',
  'attieke-poisson',
  'thieb-rouge-poulet',
  'attieke-poulet',
  'thieb-blanc-poisson',
  'thieb-rouge-boeuf',
  'mafe-boeuf',
  'mafe-poulet',
];

function Heading({ children }: { children: string }) {
  return (
    <Text accessibilityRole="header" aria-level={2} {...part('heading')}>
      {children}
    </Text>
  );
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<MenuFilterValue>('all');
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const showAll = activeCategory === 'all' && !vegetarianOnly;
  const items = MENU_ITEMS.filter(
    (item) =>
      (activeCategory === 'all' || item.category === activeCategory) &&
      (!vegetarianOnly || item.isVegetarian),
  );
  const card = (item: MenuItem) => (
    <MenuItemCard key={item.id} item={item} filtered={!showAll} onSelect={setSelectedItem} />
  );
  const group = (category: MenuCategoryId) =>
    items.filter((item) => item.category === category).map(card);
  const starters = group('entrees');
  const plates = items
    .filter((item) => item.category === 'plats-traditionnels')
    .sort((a, b) => plateOrder.indexOf(a.id) - plateOrder.indexOf(b.id));
  const reset = () => {
    setActiveCategory('all');
    setVegetarianOnly(false);
  };

  const returnToMenu = () => {
    reset();
    if (Platform.OS === 'web') {
      // La liste complète est plus longue. Revenir aux filtres après son rendu.
      requestAnimationFrame(() => {
        const filters = document.getElementById('categories-carte');
        filters?.scrollIntoView({ block: 'start' });
        filters
          ?.querySelector<HTMLElement>('[aria-expanded], [aria-selected="true"]')
          ?.focus({ preventScroll: true });
      });
    }
  };

  return (
    <>
      <PageShell fullBleed>
        <View nativeID="carte">
          <MenuHero />
          <MenuFilterBar
            activeCategory={activeCategory}
            vegetarianOnly={vegetarianOnly}
            onSelectCategory={(id) => (id === 'all' ? reset() : setActiveCategory(id))}
            onToggleVegetarian={() => setVegetarianOnly(!vegetarianOnly)}
          />
          {items.length > 0 && <IngredientsHint category={activeCategory} />}
          {!showAll && (
            <Text {...part('results')} accessibilityLiveRegion="polite">
              {items.length} résultat{items.length === 1 ? '' : 's'}
            </Text>
          )}

          {showAll ? (
            <>
              <View {...part('spread')}>
                <View nativeID="plats-traditionnels" {...part('plates')}>
                  {plates.slice(0, 8).map(card)}
                </View>
                <View {...part('right')}>
                  <View {...part('plates')}>{plates.slice(8).map(card)}</View>
                  <View {...part('signature')}>
                    <Text>
                      Comme à la maison, des plats faits avec amour par nos mamans qui partagent
                      leur savoir-faire pour vous offrir une cuisine sincère et savoureuse à partir
                      de produits frais préparés chaque jour.
                    </Text>
                    <Text>West Africa</Text>
                  </View>
                  <View {...part('trim')} />
                  <View {...part('smallPlates')}>
                    <View nativeID="entrees" {...part('starters')}>
                      <Heading>Entrées</Heading>
                      <View {...part('mini')}>
                        {starters.slice(0, 3)}
                        {starters.slice(3).reverse()}
                        <View nativeID="menu-enfant" {...part('child')}>
                          {group('menu-enfant')}
                        </View>
                      </View>
                    </View>
                    <View {...part('sides')}>
                      <Heading>Accompagnements</Heading>
                      <View nativeID="accompagnements" {...part('mini')}>
                        {group('accompagnements')}
                      </View>
                      <View nativeID="sauces" {...part('sauces')}>
                        <Heading>Nos sauces</Heading>
                        <View {...part('mini')}>{group('sauces')}</View>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
              <View {...part('trim')} />
              <View {...part('spread')}>
                <View {...part('extras')}>
                  <View nativeID="plats-vegetariens" {...part('veggie')}>
                    {group('plats-vegetariens')}
                  </View>
                  <View {...part('trim')} />
                  <View nativeID="salades" {...part('salads')}>
                    <View>
                      <Heading>Nos salades</Heading>
                      <View {...part('saladList')}>{group('salades')}</View>
                    </View>
                    <FlyerPhoto id="salads" />
                  </View>
                  <View {...part('sweets')}>
                    <View nativeID="bubble-teas" {...part('tea')}>
                      <Heading>Bubble Tea</Heading>
                      <FlyerPhoto id="tea" />
                      <View {...part('lines')}>{group('bubble-teas')}</View>
                    </View>
                    <View {...part('drinks')}>
                      <Heading>Boissons</Heading>
                      <View nativeID="boissons" {...part('lines')}>
                        {group('boissons')}
                      </View>
                      <Heading>Desserts</Heading>
                      <View nativeID="desserts" {...part('lines')}>
                        {group('desserts')}
                      </View>
                    </View>
                  </View>
                </View>
                <View {...part('cover')}>
                  <FlyerPhoto id="cover" />
                  <View {...part('orangeBand')}>
                    <Text>Savourez nos plats faits maison</Text>
                    <Text>Sur place · À emporter · Livraison sur {DELIVERY_AREA}</Text>
                    <Text>Commandez directement par téléphone</Text>
                  </View>
                  <Link href={RESTAURANT_INFO.phoneHref as Href} {...part('bigPhone')}>
                    {RESTAURANT_INFO.phone}
                  </Link>
                  <Text {...part('address')}>{RESTAURANT_INFO.address}</Text>
                  <Text {...part('terms')}>{RESTAURANT_INFO.deliveryTerms}</Text>
                </View>
              </View>
            </>
          ) : (
            <View {...part('selection')}>
              {MENU_CATEGORIES.filter((category) =>
                items.some((item) => item.category === category.id),
              ).map((category) => (
                <View key={category.id}>
                  <Heading>{category.label}</Heading>
                  {category.id === 'plats-traditionnels' ? (
                    <View {...part('plates')}>{plates.map(card)}</View>
                  ) : (
                    <View {...part(category.id === 'plats-vegetariens' ? 'veggie' : 'lines')}>
                      {group(category.id)}
                    </View>
                  )}
                </View>
              ))}
              {!items.length && <Text>Aucun plat ne correspond à ces filtres.</Text>}
              <Pressable onPress={returnToMenu} accessibilityRole="button" {...part('reset')}>
                <Text>Afficher toute la carte</Text>
              </Pressable>
            </View>
          )}
          <View {...part('trim')} />
          <Text {...part('footnote')}>{MENU_PRICE_NOTE}</Text>
        </View>
      </PageShell>
      <MenuDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}
