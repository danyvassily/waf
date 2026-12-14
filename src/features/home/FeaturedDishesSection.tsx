import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { CircularDishImage } from '@/components/ui/CircularDishImage';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FEATURED_MENU_ITEMS, formatPrice } from '@/data/menu';
import { COLORS, FONTS, RADII, SHADOWS, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';
import type { AssetId } from '@/lib/assetRegistry';
import { ROUTES } from '@/lib/routes';

export function FeaturedDishesSection() {
  const { isTiny, isMobile, isWide } = useResponsive();

  const cardBasis = isTiny ? '100%' : isMobile ? '47%' : isWide ? '31%' : '47%';
  const imageSize = isTiny ? 116 : isMobile ? 106 : 124;
  const webCardAttrs = Platform.OS === 'web' ? ({ dataSet: { wafCard: 'true' } } as object) : {};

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
              {...webCardAttrs}
              accessibilityRole="link"
              accessibilityLabel={`${dish.name} — ${formatPrice(dish.priceCents)}, voir sur la carte`}
              style={StyleSheet.flatten([styles.card, SHADOWS.card, { flexBasis: cardBasis }])}
            >
              <View style={styles.photoWrap}>
                {dish.imageId ? (
                  <CircularDishImage
                    imageId={dish.imageId as AssetId}
                    size={imageSize}
                    ringColor={COLORS.goldAccent}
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
              </View>
              <View style={styles.cardFooter}>
                <View style={styles.pricePill}>
                  <Text style={styles.dishPrice}>{formatPrice(dish.priceCents)}</Text>
                </View>
                <Text style={styles.cardHint}>À la carte →</Text>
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
    gap: SPACING.md,
    minWidth: 0,
  },
  card: {
    flexGrow: 1,
    minWidth: 140,
    backgroundColor: COLORS.creamPure,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  photoWrap: {
    paddingTop: 4,
  },
  cardBody: {
    width: '100%',
    alignItems: 'center',
    gap: 6,
    minWidth: 0,
  },
  dishName: {
    fontFamily: FONTS.serif,
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '700',
    color: COLORS.inkPrimary,
    textAlign: 'center',
    flexShrink: 1,
  },
  dishDesc: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.inkSecondary,
    textAlign: 'center',
    flexShrink: 1,
  },
  cardFooter: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingTop: SPACING.sm,
    marginTop: 2,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
  },
  pricePill: {
    backgroundColor: COLORS.brownDark,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  dishPrice: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.goldAccent,
  },
  cardHint: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.orangeTextOnCream,
  },
});
