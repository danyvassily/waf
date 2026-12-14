import { StyleSheet, Text, View } from 'react-native';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { COLORS, FONTS, RADII, SPACING } from '@/design/tokens';

interface NoReservationBannerProps {
  readonly compact?: boolean;
}

export function NoReservationBanner({ compact = false }: NoReservationBannerProps) {
  return (
    <View
      accessibilityRole="summary"
      style={[styles.card, compact && styles.cardCompact]}
    >
      <View style={styles.titleRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeMark} accessible={false}>
            ✕
          </Text>
        </View>
        <Text style={styles.title}>{RESTAURANT_INFO.reservationPolicyTitle}</Text>
      </View>
      <Text style={styles.body}>{RESTAURANT_INFO.reservationPolicy}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.redAlert,
    borderWidth: 2,
    borderColor: COLORS.redAlertBorder,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: 4,
    minWidth: 0,
  },
  cardCompact: {
    paddingVertical: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    minWidth: 0,
  },
  badge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  badgeMark: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '900',
  },
  title: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.7,
    color: COLORS.white,
    flexShrink: 1,
  },
  body: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.whiteWarm,
    flexShrink: 1,
  },
});
