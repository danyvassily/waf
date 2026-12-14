import { Image, Platform, StyleSheet, Text, View } from 'react-native';
import { ActionButton } from '@/components/ui/ActionButton';
import { MENU_TAGLINE } from '@/data/menu';
import { COLORS, FONTS, LAYOUT, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';
import { getAsset } from '@/lib/assetRegistry';
import { ANCHORS, ROUTES } from '@/lib/routes';
import type { Href } from 'expo-router';

const WEB_SCRIM =
  'linear-gradient(90deg, rgba(22,14,9,0.92) 0%, rgba(22,14,9,0.78) 46%, rgba(22,14,9,0.30) 100%)';

const WEB_SCRIM_MOBILE =
  'linear-gradient(180deg, rgba(22,14,9,0.45) 0%, rgba(22,14,9,0.82) 48%, rgba(22,14,9,0.95) 100%)';

export function HomeHero() {
  const { isTiny, isMobile, isTablet, containerPadding } = useResponsive();
  const hero = getAsset('hero-west-africa');

  return (
    <View style={[styles.heroOuter, isMobile ? styles.heroMobile : styles.heroDesktop]}>
      <Image
        source={hero.source}
        accessibilityLabel={hero.alt}
        resizeMode="cover"
        style={StyleSheet.absoluteFill}
      />
      <View
        accessible={false}
        style={[
          StyleSheet.absoluteFill,
          styles.scrimFallback,
          Platform.OS === 'web'
            ? ({
                backgroundImage: isMobile ? WEB_SCRIM_MOBILE : WEB_SCRIM,
                backgroundColor: 'transparent',
              } as unknown as Record<string, string>)
            : null,
        ]}
      />

      <View style={[styles.heroInner, { paddingHorizontal: containerPadding }]}>
        <View style={styles.copyBlock}>
          <Text style={styles.eyebrow}>CUISINE OUEST-AFRICAINE · DIJON</Text>
          <Text
            accessibilityRole="header"
            aria-level={1}
            style={[
              styles.title,
              isTablet && styles.titleTablet,
              isMobile && styles.titleMobile,
              isTiny && styles.titleTiny,
            ]}
          >
            Les saveurs de l&apos;Afrique de l&apos;Ouest
          </Text>
          <View style={styles.scriptRow}>
            <Text style={[styles.scriptAccent, isMobile && styles.scriptAccentMobile]}>
              à Dijon
            </Text>
            <View style={styles.scriptUnderline} />
          </View>
          <Text style={[styles.lead, isMobile && styles.leadMobile]}>{MENU_TAGLINE}</Text>

          <View style={styles.ctaRow}>
            <ActionButton label="Découvrir notre carte →" href={ROUTES.menu} variant="primary" />
            <ActionButton
              label="Notre histoire"
              href={ANCHORS.story as Href}
              variant="darkOutline"
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heroOuter: {
    width: '100%',
    backgroundColor: COLORS.headerBg,
    position: 'relative',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  heroDesktop: {
    minHeight: 440,
    paddingVertical: SPACING.xxl,
  },
  heroMobile: {
    minHeight: 410,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.xl,
    justifyContent: 'flex-end',
  },
  scrimFallback: {
    backgroundColor: 'rgba(22, 14, 9, 0.72)',
  },
  heroInner: {
    width: '100%',
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
    zIndex: 1,
  },
  copyBlock: {
    maxWidth: 620,
    gap: SPACING.sm,
    minWidth: 0,
  },
  eyebrow: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2.2,
    color: COLORS.goldAccent,
  },
  title: {
    fontFamily: FONTS.sans,
    fontSize: 50,
    lineHeight: 55,
    fontWeight: '900',
    letterSpacing: -1.2,
    color: COLORS.white,
    flexShrink: 1,
  },
  titleTablet: {
    fontSize: 42,
    lineHeight: 46,
  },
  titleMobile: {
    fontSize: 34,
    lineHeight: 38,
  },
  titleTiny: {
    fontSize: 28,
    lineHeight: 33,
  },
  scriptRow: {
    alignSelf: 'flex-start',
    gap: 4,
    marginTop: -4,
  },
  scriptAccent: {
    fontFamily: FONTS.script,
    fontSize: 44,
    lineHeight: 50,
    color: COLORS.orangeCta,
  },
  scriptAccentMobile: {
    fontSize: 34,
    lineHeight: 40,
  },
  scriptUnderline: {
    height: 3,
    width: 112,
    borderRadius: 2,
    backgroundColor: COLORS.orangeCta,
  },
  lead: {
    fontFamily: FONTS.sans,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.whiteWarm,
    maxWidth: 520,
    marginTop: 4,
  },
  leadMobile: {
    fontSize: 15,
    lineHeight: 22,
  },
  ctaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
});
