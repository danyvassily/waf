import { Platform, StyleSheet, Text, View } from 'react-native';
import type { Href } from 'expo-router';
import { ActionButton } from '@/components/ui/ActionButton';
import { AfricanFrieze } from '@/components/ui/AfricanFrieze';
import { COLORS, FONTS, LAYOUT, RADII, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';
import { ANCHORS } from '@/lib/routes';

const WEB_HERO_GLOW =
  'radial-gradient(circle at 86% 18%, rgba(228, 123, 40, 0.20) 0%, rgba(228, 173, 67, 0.06) 36%, rgba(22, 14, 9, 0) 68%)';

const QUICK_ANCHORS: readonly { label: string; href: string }[] = [
  { label: 'Notre histoire', href: ANCHORS.story },
  { label: 'Horaires & accès', href: ANCHORS.hours },
  { label: 'Contact', href: ANCHORS.contact },
  { label: 'Mentions légales', href: ANCHORS.legal },
  { label: 'Confidentialité', href: ANCHORS.privacy },
];

export function AboutHero() {
  const { isMobile, isTiny, containerPadding } = useResponsive();

  return (
    <View
      style={[
        styles.outer,
        Platform.OS === 'web'
          ? ({ backgroundImage: WEB_HERO_GLOW } as unknown as Record<string, string>)
          : null,
      ]}
    >
      <View style={[styles.inner, { paddingHorizontal: containerPadding }]}>
        <View style={styles.badge}>
          <View style={styles.badgeDot} accessible={false} />
          <Text style={styles.badgeText}>À PROPOS &amp; CONTACT · DIJON</Text>
        </View>
        <Text
          accessibilityRole="header"
          aria-level={1}
          style={[styles.title, isMobile && styles.titleMobile, isTiny && styles.titleTiny]}
        >
          À PROPOS &amp; CONTACT
        </Text>
        <View style={styles.accentLine} accessible={false}>
          <View style={styles.accentPrimary} />
          <View style={styles.accentGold} />
        </View>
        <Text style={styles.subtitle}>
          L&apos;histoire d&apos;Ibrahim et Jean-Brice à Dijon, nos horaires d&apos;ouverture, notre
          adresse rue d&apos;Auxonne et nos coordonnées officielles.
        </Text>
        <View style={styles.anchorsRow}>
          {QUICK_ANCHORS.map((item) => (
            <ActionButton
              key={item.href}
              label={item.label}
              href={item.href as Href}
              variant="darkOutline"
            />
          ))}
        </View>
      </View>
      <AfricanFrieze height={10} />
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
    paddingTop: SPACING.xxl,
    paddingBottom: SPACING.xxl,
    gap: SPACING.sm,
  },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(228, 173, 67, 0.10)',
    borderWidth: 1,
    borderColor: COLORS.goldHairline,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: RADII.pill,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.orangeCta,
  },
  badgeText: {
    fontFamily: FONTS.sans,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.8,
    color: COLORS.goldAccent,
  },
  title: {
    fontFamily: FONTS.serif,
    fontSize: 48,
    lineHeight: 54,
    fontWeight: '700',
    letterSpacing: 0.6,
    color: COLORS.white,
  },
  titleMobile: {
    fontSize: 38,
    lineHeight: 44,
  },
  titleTiny: {
    fontSize: 30,
    lineHeight: 36,
  },
  accentLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  accentPrimary: {
    width: 56,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.orangeCta,
  },
  accentGold: {
    width: 16,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.goldAccent,
  },
  subtitle: {
    fontFamily: FONTS.sans,
    fontSize: 16,
    lineHeight: 25,
    color: COLORS.whiteWarm,
    maxWidth: 680,
    marginTop: 2,
  },
  anchorsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginTop: SPACING.xs,
  },
});
