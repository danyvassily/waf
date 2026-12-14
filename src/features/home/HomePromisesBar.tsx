import { StyleSheet, Text, View } from 'react-native';
import { NoReservationBanner } from '@/components/ui/NoReservationBanner';
import { COLORS, FONTS, LAYOUT, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';

const PROMISES = [
  {
    symbol: '♨',
    title: 'Cuisine ouest-africaine',
    subtitle: 'Des plats traditionnels et savoureux',
  },
  {
    symbol: '✦',
    title: 'Produits de qualité',
    subtitle: 'Sélectionnés et préparés chaque jour',
  },
  {
    symbol: '♡',
    title: 'Ambiance conviviale',
    subtitle: 'Un lieu chaleureux et familial à Dijon',
  },
] as const;

export function HomePromisesBar() {
  const { isDesktop, isMobile, containerPadding } = useResponsive();

  return (
    <View style={styles.barOuter}>
      <View
        style={[
          styles.barInner,
          { paddingHorizontal: containerPadding },
          !isDesktop && styles.barInnerStacked,
        ]}
      >
        <View
          style={[
            styles.promisesRow,
            !isDesktop && styles.promisesRowStacked,
            isMobile && styles.promisesRowMobile,
          ]}
        >
          {PROMISES.map((item, idx) => (
            <View
              key={item.title}
              style={[
                styles.promiseItem,
                isMobile && styles.promiseItemMobile,
                !isMobile && idx < PROMISES.length - 1 && styles.promiseDivider,
              ]}
            >
              <View style={styles.iconCircle} accessible={false}>
                <Text style={styles.iconText}>{item.symbol}</Text>
              </View>
              <View style={styles.textCol}>
                <Text style={styles.promiseTitle}>{item.title}</Text>
                <Text style={styles.promiseSubtitle}>{item.subtitle}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={[styles.alertWrap, !isDesktop && styles.alertWrapFull]}>
          <NoReservationBanner compact />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  barOuter: {
    width: '100%',
    backgroundColor: COLORS.brownDark,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceDarkBorder,
  },
  barInner: {
    width: '100%',
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
    paddingVertical: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.lg,
  },
  barInnerStacked: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: SPACING.md,
  },
  promisesRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    minWidth: 0,
  },
  promisesRowStacked: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
  },
  promisesRowMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: SPACING.sm,
  },
  promiseItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingRight: SPACING.sm,
    minWidth: 0,
  },
  promiseItemMobile: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
  },
  promiseDivider: {
    borderRightWidth: 1,
    borderRightColor: COLORS.surfaceDarkBorder,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: COLORS.goldAccent,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  iconText: {
    color: COLORS.goldAccent,
    fontSize: 16,
    fontWeight: '700',
  },
  textCol: {
    flex: 1,
    minWidth: 0,
  },
  promiseTitle: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.white,
    flexShrink: 1,
  },
  promiseSubtitle: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    lineHeight: 16,
    color: COLORS.whiteMuted,
    marginTop: 2,
    flexShrink: 1,
  },
  alertWrap: {
    width: 340,
    flexShrink: 0,
  },
  alertWrapFull: {
    width: '100%',
  },
});
