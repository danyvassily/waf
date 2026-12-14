import { StyleSheet, Text, View } from 'react-native';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { COLORS, FONTS, RADII, SHADOWS, SPACING } from '@/design/tokens';

interface NoReservationBannerProps {
  readonly compact?: boolean;
}

export function NoReservationBanner({ compact = false }: NoReservationBannerProps) {
  return (
    <View
      accessibilityRole="summary"
      style={[styles.card, SHADOWS.card, compact && styles.cardCompact]}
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
    borderWidth: 1,
    borderColor: COLORS.redAlertBorder,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: 5,
    minWidth: 0,
  },
  cardCompact: {
    paddingVertical: 11,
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
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.30)',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  badgeMark: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '900',
  },
  title: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.1,
    color: COLORS.white,
    flexShrink: 1,
  },
  body: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.whiteWarm,
    flexShrink: 1,
  },
});
