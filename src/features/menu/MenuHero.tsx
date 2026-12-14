import { StyleSheet, Text, View } from 'react-native';
import { AfricanFrieze } from '@/components/ui/AfricanFrieze';
import { MENU_ITEMS, MENU_TAGLINE } from '@/data/menu';
import { COLORS, FONTS, LAYOUT, RADII, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';

export function MenuHero() {
  const { isMobile, isTiny, containerPadding } = useResponsive();

  return (
    <View style={styles.outer}>
      <View style={[styles.inner, { paddingHorizontal: containerPadding }]}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>CARTE DU RESTAURANT · DIJON</Text>
        </View>
        <Text
          accessibilityRole="header"
          aria-level={1}
          style={[styles.title, isMobile && styles.titleMobile, isTiny && styles.titleTiny]}
        >
          NOTRE CARTE
        </Text>
        <Text style={styles.tagline}>{MENU_TAGLINE}</Text>
        <View style={styles.metaRow}>
          <View style={styles.metaPill}>
            <Text style={styles.metaPillText}>{MENU_ITEMS.length} spécialités &amp; boissons</Text>
          </View>
          <View style={styles.metaPill}>
            <Text style={styles.metaPillText}>Sur place &amp; à emporter</Text>
          </View>
          <View style={styles.metaPillAccent}>
            <Text style={styles.metaPillAccentText}>Sans réservation</Text>
          </View>
        </View>
      </View>
      <AfricanFrieze height={12} />
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    width: '100%',
    backgroundColor: COLORS.headerBg,
  },
  inner: {
    width: '100%',
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.xl,
    gap: SPACING.sm,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(233, 116, 25, 0.16)',
    borderWidth: 1,
    borderColor: COLORS.menuOrange,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADII.pill,
  },
  badgeText: {
    fontFamily: FONTS.sans,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.6,
    color: COLORS.goldAccent,
  },
  title: {
    fontFamily: FONTS.display,
    fontSize: 48,
    lineHeight: 52,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: COLORS.white,
  },
  titleMobile: {
    fontSize: 38,
    lineHeight: 42,
  },
  titleTiny: {
    fontSize: 32,
    lineHeight: 36,
  },
  tagline: {
    fontFamily: FONTS.sans,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.whiteWarm,
    maxWidth: 680,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginTop: SPACING.xs,
  },
  metaPill: {
    backgroundColor: COLORS.surfaceDark,
    borderWidth: 1,
    borderColor: COLORS.surfaceDarkBorder,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADII.pill,
  },
  metaPillText: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.whiteMuted,
  },
  metaPillAccent: {
    backgroundColor: COLORS.redAlert,
    borderWidth: 1,
    borderColor: COLORS.redAlertBorder,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADII.pill,
  },
  metaPillAccentText: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.white,
  },
});
