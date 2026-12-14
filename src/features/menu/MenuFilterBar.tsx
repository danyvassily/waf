import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MENU_CATEGORIES } from '@/data/menu';
import type { MenuCategoryId } from '@/data/types';
import { COLORS, FONTS, LAYOUT, RADII, SPACING } from '@/design/tokens';

export type MenuFilterValue = 'all' | MenuCategoryId;

interface MenuFilterBarProps {
  readonly activeCategory: MenuFilterValue;
  readonly vegetarianOnly: boolean;
  readonly resultCount: number;
  readonly onSelectCategory: (category: MenuFilterValue) => void;
  readonly onToggleVegetarian: () => void;
}

export function MenuFilterBar({
  activeCategory,
  vegetarianOnly,
  resultCount,
  onSelectCategory,
  onToggleVegetarian,
}: MenuFilterBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.label}>Filtrer par catégorie</Text>
        <View style={styles.rightControls}>
          <Pressable
            onPress={onToggleVegetarian}
            accessibilityRole="button"
            accessibilityState={{ selected: vegetarianOnly }}
            style={({ pressed }) => [
              styles.vegChip,
              vegetarianOnly && styles.vegChipActive,
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.vegChipText, vegetarianOnly && styles.vegChipTextActive]}>
              {vegetarianOnly ? '✓ Végétarien uniquement' : 'Option végétarienne'}
            </Text>
          </Pressable>
          <Text style={styles.counter} accessibilityLiveRegion="polite">
            {resultCount} {resultCount > 1 ? 'éléments' : 'élément'}
          </Text>
        </View>
      </View>

      <View
        style={styles.chipRow}
        accessibilityRole="tablist"
        aria-label="Catégories de la carte"
      >
        <Pressable
          onPress={() => onSelectCategory('all')}
          accessibilityRole="tab"
          accessibilityState={{ selected: activeCategory === 'all' }}
          style={({ pressed }) => [
            styles.chip,
            activeCategory === 'all' && styles.chipActive,
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.chipText, activeCategory === 'all' && styles.chipTextActive]}>
            Toute la carte
          </Text>
        </Pressable>

        {MENU_CATEGORIES.map((category) => {
          const isSelected = activeCategory === category.id;
          return (
            <Pressable
              key={category.id}
              onPress={() => onSelectCategory(category.id)}
              accessibilityRole="tab"
              accessibilityState={{ selected: isSelected }}
              style={({ pressed }) => [
                styles.chip,
                isSelected && styles.chipActive,
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.chipText, isSelected && styles.chipTextActive]}>
                {category.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.creamElevated,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    borderRadius: RADII.md,
    padding: SPACING.md,
    gap: SPACING.sm,
    minWidth: 0,
  },
  topRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  label: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: COLORS.inkSecondary,
  },
  rightControls: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  vegChip: {
    minHeight: LAYOUT.minTouchTarget,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADII.pill,
    borderWidth: 1.5,
    borderColor: COLORS.tricolorGreen,
    backgroundColor: COLORS.creamElevated,
    justifyContent: 'center',
  },
  vegChipActive: {
    backgroundColor: COLORS.greenTextOnCream,
  },
  vegChipText: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.greenTextOnCream,
  },
  vegChipTextActive: {
    color: COLORS.white,
  },
  counter: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.inkMuted,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    minWidth: 0,
  },
  chip: {
    minHeight: LAYOUT.minTouchTarget,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    backgroundColor: COLORS.creamCard,
    justifyContent: 'center',
    maxWidth: '100%',
  },
  chipActive: {
    backgroundColor: COLORS.brownDark,
    borderColor: COLORS.brownDark,
  },
  chipText: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.inkPrimary,
    flexShrink: 1,
  },
  chipTextActive: {
    color: COLORS.white,
  },
  pressed: {
    opacity: 0.88,
  },
});
