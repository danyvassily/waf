import { Pressable, Text, View } from 'react-native';
import type { MenuItem } from '@/data/types';
import { DishPhoto, part } from './FlyerPhoto';
import { IngredientsLabel } from './IngredientsHint';
import { MenuComposition } from './MenuComposition';

interface MenuItemCardProps {
  readonly item: MenuItem;
  readonly filtered: boolean;
  readonly onSelect: (item: MenuItem) => void;
}

export function MenuItemCard({ item, filtered, onSelect }: MenuItemCardProps) {
  const [title = '', sauce] = item.name.split(' · ');
  const plate = item.category === 'plats-traditionnels';
  const name = plate ? title.replace(/ *[-–] */, ' ') : title;
  const split = name.indexOf(' ');
  const euros = Math.floor(item.priceCents / 100);
  const cents = String(item.priceCents % 100).padStart(2, '0');
  const price = (
    <Text {...part('price')}>
      {euros}
      <Text {...part('cents')}>€{cents}</Text>
    </Text>
  );

  return (
    <Pressable
      {...part('item')}
      onPress={() => onSelect(item)}
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, ${euros},${cents} €. ${item.availabilityNote ? item.availabilityNote + '. ' : ''}Voir les ingrédients`}
    >
      {item.composition ? (
        <View {...part('platter')}>
          <DishPhoto item={item} filtered={false} />
          {price}
        </View>
      ) : (
        <DishPhoto item={item} filtered={filtered} />
      )}
      <View {...part('label')}>
        {plate && split > 0 && <Text {...part('plateTitle')}>{name.slice(0, split)}</Text>}
        <Text {...part('name')}>
          {plate && split > 0 ? name.slice(split + 1) : name}
          {item.availabilityNote && (
            <Text {...part('availability')}>
              {'\n'}
              {item.availabilityNote}
            </Text>
          )}
        </Text>
        {!item.composition && price}
        {sauce ? <Text {...part('sauce')}>{sauce}</Text> : null}
        {plate && <IngredientsLabel />}
        {item.composition && (
          <Text {...part('details')}>{item.description}</Text>
        )}
      </View>
      {item.composition && <MenuComposition rows={item.composition} />}
    </Pressable>
  );
}
