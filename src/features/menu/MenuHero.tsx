import { Link, type Href } from 'expo-router';
import { Text, View } from 'react-native';
import { DELIVERY_AREA, RESTAURANT_INFO } from '@/data/restaurant';
import { part } from './FlyerPhoto';

export function MenuHero() {
  return (
    <View {...part('masthead')}>
      <Text accessibilityRole="header" aria-level={1} {...part('title')}>
        NOTRE CARTE
      </Text>
      <View {...part('order')}>
        <Text {...part('delivery')}>Fait maison · Livraison sur {DELIVERY_AREA}</Text>
        <Link href={RESTAURANT_INFO.phoneHref as Href} {...part('call')}>
          Commander au {RESTAURANT_INFO.phone}
        </Link>
      </View>
    </View>
  );
}
