import { StyleSheet, Text, View } from 'react-native';
import type { Href } from 'expo-router';
import { ActionButton } from '@/components/ui/ActionButton';
import { AfricanFrieze } from '@/components/ui/AfricanFrieze';
import { COLORS, FONTS, LAYOUT, RADII, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';
import { ANCHORS } from '@/lib/routes';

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
    <View style={styles.outer}>
      <View style={[styles.inner, { paddingHorizontal: containerPadding }]}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>À PROPOS &amp; CONTACT · DIJON</Text>
        </View>
        <Text
          accessibilityRole="header"
          aria-level={1}
          style={[styles.title, isMobile && styles.titleMobile, isTiny && styles.titleTiny]}
        >
          À PROPOS &amp; CONTACT
        </Text>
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
    backgroundColor: 'rgba(228, 123, 40, 0.16)',
    borderWidth: 1,
    borderColor: COLORS.orangeCta,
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
  subtitle: {
    fontFamily: FONTS.sans,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.whiteWarm,
    maxWidth: 680,
  },
  anchorsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginTop: SPACING.xs,
  },
});
