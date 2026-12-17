import { Pressable, Text, View } from 'react-native';
import type { MenuItem } from '@/data/types';
import { DishPhoto, part } from './FlyerPhoto';

interface MenuItemCardProps {
  readonly item: MenuItem;
  readonly filtered: boolean;
  readonly onSelect: (item: MenuItem) => void;
}

export function MenuItemCard({ item, filtered, onSelect }: MenuItemCardProps) {
  const [name = '', sauce] = item.name.split(' · ');
  const split = name.indexOf(' ');
  const variant = name.slice(split + 1).replace(/^– /, '').replace(' – ', '\n');
  const plate = item.category === 'plats-traditionnels';
  const euros = Math.floor(item.priceCents / 100);
  const cents = String(item.priceCents % 100).padStart(2, '0');

  return (
    <Pressable
      {...part('item')}
      onPress={() => onSelect(item)}
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, ${euros},${cents} €. ${item.availabilityNote ? item.availabilityNote + '. ' : ''}Voir les ingrédients`}
    >
      <DishPhoto item={item} filtered={filtered} />
      <View {...part('label')}>
        {plate && split > 0 && <Text {...part('plateTitle')}>{name.slice(0, split)}</Text>}
        <Text {...part('name')}>
          {plate && split > 0 ? variant : name}
          {item.availabilityNote && (
            <Text {...part('availability')}>
              {'\n'}
              {item.availabilityNote}
            </Text>
          )}
        </Text>
        <Text {...part('price')}>
          {euros}
          <Text {...part('cents')}>€{cents}</Text>
        </Text>
        {sauce ? <Text {...part('sauce')}>{sauce}</Text> : null}
        {item.category === 'plats-vegetariens' && (
          <Text {...part('details')}>{item.description}</Text>
        )}
      </View>
    </Pressable>
  );
}
