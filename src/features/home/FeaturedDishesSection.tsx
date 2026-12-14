import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { CircularDishImage } from '@/components/ui/CircularDishImage';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FEATURED_MENU_ITEMS, formatPrice } from '@/data/menu';
import { COLORS, FONTS, RADII, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';
import type { AssetId } from '@/lib/assetRegistry';
import { ROUTES } from '@/lib/routes';

export function FeaturedDishesSection() {
  const { isTiny, isMobile, isWide } = useResponsive();

  const cardBasis = isTiny ? '100%' : isMobile ? '47%' : isWide ? '31%' : '47%';
  const imageSize = isTiny ? 116 : isMobile ? 104 : 118;

  return (
    <View style={styles.section}>
      <SectionHeading
        title="Nos incontournables"
        subtitle="Cinq spécialités emblématiques préparées chaque jour dans notre cuisine dijonnaise."
        actionLabel="Voir toute la carte"
        actionHref={ROUTES.menu}
      />

      <View style={styles.grid}>
        {FEATURED_MENU_ITEMS.map((dish) => (
          <Link key={dish.id} href={ROUTES.menu} asChild>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={`${dish.name} — ${formatPrice(dish.priceCents)}, voir sur la carte`}
              style={({ pressed }) => [
                styles.card,
                { flexBasis: cardBasis },
                pressed && styles.cardPressed,
              ]}
            >
              <View style={styles.photoWrap}>
                {dish.imageId ? (
                  <CircularDishImage
                    imageId={dish.imageId as AssetId}
                    size={imageSize}
                    ringColor={COLORS.orangeCta}
                  />
                ) : null}
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.dishName}>{dish.name}</Text>
                {dish.description ? (
                  <Text style={styles.dishDesc} numberOfLines={3}>
                    {dish.description}
                  </Text>
                ) : null}
                <Text style={styles.dishPrice}>{formatPrice(dish.priceCents)}</Text>
              </View>
            </Pressable>
          </Link>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: SPACING.md,
    minWidth: 0,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    minWidth: 0,
  },
  card: {
    flexGrow: 1,
    minWidth: 140,
    backgroundColor: COLORS.creamElevated,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    borderRadius: RADII.md,
    padding: SPACING.md,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  cardPressed: {
    borderColor: COLORS.orangeCta,
    opacity: 0.94,
  },
  photoWrap: {
    paddingTop: 2,
  },
  cardBody: {
    width: '100%',
    alignItems: 'center',
    gap: 5,
    minWidth: 0,
  },
  dishName: {
    fontFamily: FONTS.sans,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '800',
    color: COLORS.inkPrimary,
    textAlign: 'center',
    flexShrink: 1,
  },
  dishDesc: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.inkSecondary,
    textAlign: 'center',
    flexShrink: 1,
  },
  dishPrice: {
    fontFamily: FONTS.display,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.orangeTextOnCream,
    marginTop: 2,
  },
});
