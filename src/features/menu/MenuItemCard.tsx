import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { CircularDishImage } from '@/components/ui/CircularDishImage';
import { formatPrice } from '@/data/menu';
import type { MenuItem } from '@/data/types';
import { COLORS, FONTS, RADII, SHADOWS, SPACING } from '@/design/tokens';
import type { AssetId } from '@/lib/assetRegistry';

interface MenuItemCardProps {
  readonly item: MenuItem;
  readonly compact?: boolean;
  readonly onSelect: (item: MenuItem) => void;
}

export function MenuItemCard({ item, compact = false, onSelect }: MenuItemCardProps) {
  const dishSize = compact ? 78 : 96;
  const webCardAttrs = Platform.OS === 'web' ? ({ dataSet: { wafCard: 'true' } } as object) : {};
  const initials = item.name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <Pressable
      {...webCardAttrs}
      onPress={() => onSelect(item)}
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, ${formatPrice(item.priceCents)}. Voir les détails`}
      style={({ pressed }) => [styles.card, SHADOWS.card, pressed && styles.cardPressed]}
    >
      <View style={styles.mediaCol}>
        {item.imageId ? (
          <CircularDishImage
            imageId={item.imageId as AssetId}
            size={dishSize}
            ringColor={COLORS.goldAccent}
          />
        ) : (
          <View
            accessible={false}
            style={[
              styles.monogramRing,
              SHADOWS.dish,
              { width: dishSize, height: dishSize, borderRadius: dishSize / 2 },
            ]}
          >
            <Text style={styles.monogramText}>{initials}</Text>
          </View>
        )}
      </View>

      <View style={styles.body}>
        <View style={styles.headerRow}>
          <Text style={styles.name}>{item.name}</Text>
          <View style={styles.priceBadge}>
            <Text style={styles.priceText}>{formatPrice(item.priceCents)}</Text>
          </View>
        </View>

        {item.description ? <Text style={styles.description}>{item.description}</Text> : null}

        <View style={styles.tagsRow}>
          {item.isVegetarian ? (
            <View style={styles.vegBadge}>
              <Text style={styles.vegBadgeText}>Végétarien</Text>
            </View>
          ) : null}
          {item.allergens && item.allergens.length > 0 ? (
            <Text style={styles.allergenText}>Allergènes : {item.allergens.join(', ')}</Text>
          ) : null}
          <Text style={styles.detailHint}>Détails →</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.creamPure,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    minWidth: 0,
  },
  cardPressed: {
    backgroundColor: COLORS.creamCard,
    borderColor: COLORS.menuOrange,
  },
  mediaCol: {
    flexShrink: 0,
  },
  monogramRing: {
    borderWidth: 2,
    borderColor: COLORS.goldHairline,
    backgroundColor: COLORS.brownDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monogramText: {
    fontFamily: FONTS.serif,
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.goldAccent,
  },
  body: {
    flex: 1,
    minWidth: 0,
    gap: 6,
  },
  headerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.xs,
    minWidth: 0,
  },
  name: {
    fontFamily: FONTS.serif,
    fontSize: 19,
    lineHeight: 24,
    fontWeight: '700',
    color: COLORS.inkPrimary,
    flexShrink: 1,
  },
  priceBadge: {
    backgroundColor: COLORS.brownDark,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: RADII.pill,
    flexShrink: 0,
  },
  priceText: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.goldAccent,
  },
  description: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.inkSecondary,
    flexShrink: 1,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: SPACING.xs,
    marginTop: 4,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
  },
  vegBadge: {
    backgroundColor: 'rgba(23, 132, 84, 0.12)',
    borderWidth: 1,
    borderColor: COLORS.tricolorGreen,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADII.pill,
  },
  vegBadgeText: {
    fontFamily: FONTS.sans,
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.greenTextOnCream,
  },
  allergenText: {
    fontFamily: FONTS.sans,
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.inkMuted,
    flexShrink: 1,
  },
  detailHint: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.orangeTextOnCream,
    marginLeft: 'auto',
  },
});
