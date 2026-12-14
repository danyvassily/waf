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

// Mobile : l'image du plat est affichée en bandeau dédié, non recouverte par le scrim
// (seul un léger fondu en bas la raccorde au bloc de texte opaque).
const WEB_MOBILE_IMAGE_FADE =
  'linear-gradient(180deg, rgba(22,14,9,0) 0%, rgba(22,14,9,0) 70%, rgba(22,14,9,1) 100%)';

// Le plat occupe la partie droite de la photo (centre ≈ 73 % en x, ratio 1440×612).
// On dimensionne l'image à la hauteur du bandeau et on la décale pour centrer le plat,
// de façon portable (react-native-web rend <Image> en background-image : objectPosition inopérant).
const MOBILE_BAND_HEIGHT = 240;
const HERO_RATIO = 1440 / 612;
const DISH_CENTER_X = 0.73;

export function getMobileHeroImageFrame(viewportWidth: number): { width: number; left: number } {
  const width = Math.max(viewportWidth, Math.round(MOBILE_BAND_HEIGHT * HERO_RATIO));
  const left = Math.min(0, Math.max(viewportWidth - width, viewportWidth / 2 - width * DISH_CENTER_X));
  return { width, left };
}

export function HomeHero() {
  const { width, isTiny, isMobile, isTablet, containerPadding } = useResponsive();
  const hero = getAsset('hero-west-africa');
  const mobileFrame = getMobileHeroImageFrame(width);

  return (
    <View style={[styles.heroOuter, isMobile ? styles.heroMobile : styles.heroDesktop]}>
      {isMobile ? (
        <View key="hero-mobile-band" testID="hero-dish-image" style={styles.mobileImageBand}>
          <Image
            source={hero.source}
            accessibilityLabel={hero.alt}
            resizeMode="cover"
            style={[styles.mobileImage, { width: mobileFrame.width, left: mobileFrame.left }]}
          />
          <View
            accessible={false}
            style={[
              StyleSheet.absoluteFill,
              Platform.OS === 'web'
                ? ({
                    backgroundImage: WEB_MOBILE_IMAGE_FADE,
                  } as unknown as Record<string, string>)
                : null,
            ]}
          />
        </View>
      ) : (
        <>
          <Image
            key="hero-desktop-image"
            source={hero.source}
            accessibilityLabel={hero.alt}
            resizeMode="cover"
            style={StyleSheet.absoluteFill}
          />
          <View
            key="hero-desktop-scrim"
            accessible={false}
            style={[
              StyleSheet.absoluteFill,
              styles.scrimFallback,
              Platform.OS === 'web'
                ? ({
                    backgroundImage: WEB_SCRIM,
                    backgroundColor: 'transparent',
                  } as unknown as Record<string, string>)
                : null,
            ]}
          />
        </>
      )}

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
    paddingBottom: SPACING.xl,
    justifyContent: 'flex-start',
  },
  mobileImage: {
    position: 'absolute',
    top: 0,
    height: MOBILE_BAND_HEIGHT,
  },
  mobileImageBand: {
    width: '100%',
    height: MOBILE_BAND_HEIGHT,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    backgroundColor: COLORS.headerBg,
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
