import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, type Href } from 'expo-router';
import { ActionButton } from '@/components/ui/ActionButton';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { COLORS, FONTS, LAYOUT, RADII, SPACING } from '@/design/tokens';
import { ANCHORS } from '@/lib/routes';

export function PracticalSidebar() {
  return (
    <View style={styles.sidebar}>
      <View style={styles.darkCard}>
        <View style={styles.block}>
          <Text accessibilityRole="header" aria-level={2} style={styles.cardHeading}>
            📍 Où nous trouver ?
          </Text>
          <Text style={styles.placeName}>{RESTAURANT_INFO.name} Restaurant Dijon</Text>
          <Text style={styles.placeAddress}>{RESTAURANT_INFO.address}</Text>

          <View style={styles.mapPreview} accessible={false}>
            <View style={styles.mapRoadHorizontal} />
            <View style={styles.mapRoadVertical} />
            <View style={styles.mapPark} />
            <View style={styles.mapPin}>
              <View style={styles.mapPinDot} />
            </View>
            <View style={styles.mapChip}>
              <Text style={styles.mapChipText}>Dijon · Rue d&apos;Auxonne</Text>
            </View>
          </View>

          <View style={styles.actionRow}>
            <ActionButton
              label="Voir sur Google Maps ↗"
              href={RESTAURANT_INFO.mapsUrl as Href}
              external
              variant="darkOutline"
            />
          </View>

          <Link href={RESTAURANT_INFO.phoneHref as Href} asChild>
            <Pressable style={styles.phoneLink} accessibilityRole="link">
              <Text style={styles.phoneText}>Appeler · {RESTAURANT_INFO.phone}</Text>
            </Pressable>
          </Link>
        </View>

        <View style={styles.divider} />

        <View style={styles.block}>
          <Text accessibilityRole="header" aria-level={2} style={styles.cardHeading}>
            🕒 Horaires d&apos;ouverture
          </Text>

          <View style={styles.hoursList}>
            {RESTAURANT_INFO.hours.map((slot) => (
              <View key={slot.day} style={styles.hourRow}>
                <Text style={styles.hourDay}>{slot.day}</Text>
                {slot.closed ? (
                  <Text style={styles.hourClosed}>Fermé</Text>
                ) : (
                  <Text style={styles.hourValue}>
                    {slot.midday ? `${slot.midday}  |  ` : ''}
                    {slot.evening ?? ''}
                  </Text>
                )}
              </View>
            ))}
          </View>

          <Link href={ANCHORS.hours as Href} asChild>
            <Pressable style={styles.moreLink} accessibilityRole="link">
              <Text style={styles.moreLinkText}>Toutes les infos &amp; accès →</Text>
            </Pressable>
          </Link>
        </View>
      </View>

      <View style={styles.socialCard}>
        <View style={styles.socialHeadingWrap}>
          <Text accessibilityRole="header" aria-level={2} style={styles.socialHeading}>
            Suivez-nous !
          </Text>
          <View style={styles.socialUnderline} />
        </View>
        <Text style={styles.socialCopy}>
          Retrouvez nos plats, nos coulisses en cuisine et toute notre actualité sur Instagram.
        </Text>
        <ActionButton
          label="Suivre @westafriica ↗"
          href={RESTAURANT_INFO.socialLinks.instagram as Href}
          external
          variant="primary"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    gap: SPACING.md,
    minWidth: 0,
  },
  darkCard: {
    backgroundColor: COLORS.surfaceDark,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.surfaceDarkBorder,
    padding: SPACING.lg,
    gap: SPACING.lg,
    minWidth: 0,
  },
  block: {
    gap: SPACING.sm,
    minWidth: 0,
  },
  cardHeading: {
    fontFamily: FONTS.sans,
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.white,
  },
  placeName: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.goldAccent,
  },
  placeAddress: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.whiteWarm,
  },
  mapPreview: {
    height: 120,
    borderRadius: RADII.md,
    backgroundColor: '#E5DCCB',
    position: 'relative',
    overflow: 'hidden',
    marginVertical: 4,
  },
  mapRoadHorizontal: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 48,
    height: 12,
    backgroundColor: COLORS.white,
  },
  mapRoadVertical: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '62%',
    width: 10,
    backgroundColor: COLORS.white,
  },
  mapPark: {
    position: 'absolute',
    left: 16,
    top: 68,
    width: 56,
    height: 30,
    borderRadius: 6,
    backgroundColor: '#C2D4AC',
  },
  mapPin: {
    position: 'absolute',
    left: '62%',
    top: 34,
    marginLeft: -9,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.redAlert,
    borderWidth: 2,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapPinDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.white,
  },
  mapChip: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    backgroundColor: 'rgba(22, 14, 9, 0.86)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  mapChipText: {
    fontFamily: FONTS.sans,
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.white,
  },
  actionRow: {
    marginTop: 2,
  },
  phoneLink: {
    minHeight: LAYOUT.minTouchTarget,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  phoneText: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.whiteWarm,
    textDecorationLine: 'underline',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.surfaceDarkBorder,
  },
  hoursList: {
    gap: 8,
  },
  hourRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 6,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(228, 173, 67, 0.14)',
  },
  hourDay: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.white,
  },
  hourValue: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    color: COLORS.whiteMuted,
  },
  hourClosed: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '700',
    color: '#F28B7E',
  },
  moreLink: {
    minHeight: LAYOUT.minTouchTarget,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  moreLinkText: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.goldAccent,
  },
  socialCard: {
    backgroundColor: COLORS.creamElevated,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  socialHeadingWrap: {
    gap: 6,
  },
  socialHeading: {
    fontFamily: FONTS.sans,
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.inkPrimary,
  },
  socialUnderline: {
    width: 56,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.orangeCta,
  },
  socialCopy: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.inkSecondary,
  },
});
