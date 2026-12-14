import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, type Href } from 'expo-router';
import { ActionButton } from '@/components/ui/ActionButton';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { COLORS, FONTS, LAYOUT, RADII, SHADOWS, SPACING } from '@/design/tokens';
import { ANCHORS } from '@/lib/routes';

const WEB_DARK_CARD_GLOW =
  'radial-gradient(circle at 92% 6%, rgba(228, 173, 67, 0.12) 0%, rgba(228, 173, 67, 0) 50%)';

export function PracticalSidebar() {
  const webLinkAttrs = Platform.OS === 'web' ? ({ dataSet: { wafLink: 'true' } } as object) : {};

  return (
    <View style={styles.sidebar}>
      <View
        style={[
          styles.darkCard,
          SHADOWS.darkCard,
          Platform.OS === 'web'
            ? ({ backgroundImage: WEB_DARK_CARD_GLOW } as unknown as Record<string, string>)
            : null,
        ]}
      >
        <View style={styles.block}>
          <Text style={styles.kicker}>LOCALISATION · DIJON</Text>
          <Text accessibilityRole="header" aria-level={2} style={styles.cardHeading}>
            Où nous trouver ?
          </Text>
          <Text style={styles.placeName}>{RESTAURANT_INFO.name} Restaurant Dijon</Text>
          <Text style={styles.placeAddress}>{RESTAURANT_INFO.address}</Text>

          <View style={styles.mapPreview} accessible={false}>
            <View style={styles.mapRoadHorizontal} />
            <View style={styles.mapRoadSecondary} />
            <View style={styles.mapRoadVertical} />
            <View style={styles.mapPark} />
            <View style={styles.mapPinHalo}>
              <View style={styles.mapPin}>
                <View style={styles.mapPinDot} />
              </View>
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
            <Pressable
              {...webLinkAttrs}
              style={StyleSheet.flatten([styles.phoneLink])}
              accessibilityRole="link"
            >
              <Text style={styles.phoneText}>Appeler · {RESTAURANT_INFO.phone}</Text>
            </Pressable>
          </Link>
        </View>

        <View style={styles.divider} />

        <View style={styles.block}>
          <Text style={styles.kicker}>SERVICE MIDI &amp; SOIR</Text>
          <Text accessibilityRole="header" aria-level={2} style={styles.cardHeading}>
            Horaires d&apos;ouverture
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
            <Pressable
              {...webLinkAttrs}
              style={StyleSheet.flatten([styles.moreLink])}
              accessibilityRole="link"
            >
              <Text style={styles.moreLinkText}>Toutes les infos &amp; accès →</Text>
            </Pressable>
          </Link>
        </View>
      </View>

      <View style={[styles.socialCard, SHADOWS.card]}>
        <Text style={styles.socialKicker}>INSTAGRAM OFFICIEL</Text>
        <View style={styles.socialHeadingWrap}>
          <Text accessibilityRole="header" aria-level={2} style={styles.socialHeading}>
            Suivez-nous !
          </Text>
          <View style={styles.socialUnderlineRow} accessible={false}>
            <View style={styles.socialUnderline} />
            <View style={styles.socialUnderlineGold} />
          </View>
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
    borderColor: COLORS.surfaceDarkGoldBorder,
    padding: SPACING.lg,
    gap: SPACING.lg,
    minWidth: 0,
  },
  block: {
    gap: SPACING.sm,
    minWidth: 0,
  },
  kicker: {
    fontFamily: FONTS.sans,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.8,
    color: COLORS.goldAccent,
  },
  cardHeading: {
    fontFamily: FONTS.serif,
    fontSize: 23,
    lineHeight: 28,
    fontWeight: '700',
    color: COLORS.white,
    marginTop: -2,
  },
  placeName: {
    fontFamily: FONTS.sans,
    fontSize: 14,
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
    height: 128,
    borderRadius: RADII.md,
    backgroundColor: '#E7DEC9',
    borderWidth: 1,
    borderColor: COLORS.surfaceDarkGoldBorder,
    position: 'relative',
    overflow: 'hidden',
    marginVertical: 4,
  },
  mapRoadHorizontal: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 50,
    height: 12,
    backgroundColor: COLORS.creamPure,
  },
  mapRoadSecondary: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 90,
    height: 6,
    backgroundColor: 'rgba(255, 253, 249, 0.72)',
  },
  mapRoadVertical: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '62%',
    width: 10,
    backgroundColor: COLORS.creamPure,
  },
  mapPark: {
    position: 'absolute',
    left: 16,
    top: 68,
    width: 62,
    height: 30,
    borderRadius: 6,
    backgroundColor: '#C5D4AF',
  },
  mapPinHalo: {
    position: 'absolute',
    left: '62%',
    top: 28,
    marginLeft: -15,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(151, 24, 23, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapPin: {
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
    backgroundColor: 'rgba(22, 14, 9, 0.90)',
    borderWidth: 1,
    borderColor: 'rgba(228, 173, 67, 0.35)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADII.pill,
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
    backgroundColor: COLORS.surfaceDarkGoldBorder,
  },
  hoursList: {
    gap: 8,
  },
  hourRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 6,
    paddingBottom: 9,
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
    backgroundColor: COLORS.creamPure,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  socialKicker: {
    fontFamily: FONTS.sans,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.6,
    color: COLORS.orangeTextOnCream,
  },
  socialHeadingWrap: {
    gap: 7,
  },
  socialHeading: {
    fontFamily: FONTS.serif,
    fontSize: 24,
    lineHeight: 29,
    fontWeight: '700',
    color: COLORS.inkPrimary,
  },
  socialUnderlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  socialUnderline: {
    width: 44,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.orangeCta,
  },
  socialUnderlineGold: {
    width: 12,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.goldAccent,
  },
  socialCopy: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.inkSecondary,
  },
});
