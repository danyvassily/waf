import { Image, Platform, StyleSheet, Text, View } from 'react-native';
import { ActionButton } from '@/components/ui/ActionButton';
import { OrderButton } from '@/components/ui/OrderButton';
import { ORDER_INSTRUCTIONS } from '@/data/restaurant';
import { COLORS, FONTS, LAYOUT, RADII, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';
import { getAsset } from '@/lib/assetRegistry';
import { ANCHORS, ROUTES } from '@/lib/routes';
import type { Href } from 'expo-router';

const WEB_SCRIM =
  'linear-gradient(95deg, rgba(18,11,7,0.95) 0%, rgba(22,14,9,0.86) 38%, rgba(22,14,9,0.48) 64%, rgba(22,14,9,0.14) 100%), linear-gradient(180deg, rgba(22,14,9,0.18) 0%, rgba(22,14,9,0) 35%, rgba(22,14,9,0.52) 100%)';

// Mobile : l'image du plat est affichée en bandeau dédié, non recouverte par le scrim
// (seul un léger fondu en bas la raccorde au bloc de texte opaque).
const WEB_MOBILE_IMAGE_FADE =
  'linear-gradient(180deg, rgba(22,14,9,0) 0%, rgba(22,14,9,0) 68%, rgba(22,14,9,1) 100%)';

// Le plat occupe la partie droite de la photo (centre ≈ 73 % en x, ratio 1440×612).
// On dimensionne l'image à la hauteur du bandeau et on la décale pour centrer le plat,
// de façon portable (react-native-web rend <Image> en background-image : objectPosition inopérant).
const HERO_RATIO = 1440 / 612;
const DISH_CENTER_X = 0.73;

export function getMobileHeroImageFrame(viewportWidth: number, height = 240) {
  const width = Math.max(viewportWidth, Math.round(height * HERO_RATIO));
  const left = Math.min(0, Math.max(viewportWidth - width, viewportWidth / 2 - width * DISH_CENTER_X));
  return { width, left, height };
}

export function HomeHero() {
  const { width, isTiny, isMobile, isTablet, containerPadding } = useResponsive();
  const hero = getAsset('hero-west-africa');
  const mobileFrame = getMobileHeroImageFrame(width, isTiny ? 200 : 240);

  return (
    <View style={[styles.heroOuter, isMobile ? styles.heroMobile : styles.heroDesktop]}>
      {isMobile ? (
        <View
          key="hero-mobile-band"
          testID="hero-dish-image"
          style={[styles.mobileImageBand, { height: mobileFrame.height }]}
        >
          <Image
            source={hero.source}
            accessibilityLabel={hero.alt}
            resizeMode="cover"
            style={[styles.mobileImage, mobileFrame]}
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
        <View style={[styles.copyBlock, isTiny && styles.copyBlockTiny]}>
          <View style={styles.eyebrowPill}>
            <View style={styles.eyebrowDot} accessible={false} />
            <Text style={styles.eyebrow}>WEST AFRICA · DIJON</Text>
          </View>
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
            Afro Street Food
          </Text>
          <View style={styles.scriptRow}>
            <Text style={[styles.scriptAccent, isMobile && styles.scriptAccentMobile]}>
              Fait maison
            </Text>
            <View style={styles.scriptAccentLine} accessible={false}>
              <View style={styles.scriptUnderline} />
              <View style={styles.scriptUnderlineGold} />
            </View>
          </View>
          <Text style={[styles.lead, isMobile && styles.leadMobile]}>{ORDER_INSTRUCTIONS}</Text>

          <View style={styles.ctaRow}>
            <OrderButton />
            <ActionButton label="Découvrir notre carte →" href={ROUTES.menu} variant="darkOutline" />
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
    minHeight: 520,
    paddingVertical: SPACING.xxxl,
  },
  heroMobile: {
    paddingBottom: SPACING.xl,
    justifyContent: 'flex-start',
  },
  mobileImage: {
    position: 'absolute',
    top: 0,
  },
  mobileImageBand: {
    width: '100%',
    marginBottom: SPACING.sm,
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
    maxWidth: 680,
    gap: SPACING.sm,
    minWidth: 0,
  },
  copyBlockTiny: {
    gap: SPACING.xs,
  },
  eyebrowPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(22, 14, 9, 0.62)',
    borderWidth: 1,
    borderColor: COLORS.goldHairline,
    borderRadius: RADII.pill,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  eyebrowDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.orangeCta,
  },
  eyebrow: {
    fontFamily: FONTS.sans,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2.0,
    color: COLORS.goldAccent,
  },
  title: {
    fontFamily: FONTS.serif,
    fontSize: 54,
    lineHeight: 60,
    fontWeight: '700',
    letterSpacing: -0.8,
    color: COLORS.white,
    flexShrink: 1,
  },
  titleTablet: {
    fontSize: 44,
    lineHeight: 50,
  },
  titleMobile: {
    fontSize: 34,
    lineHeight: 40,
  },
  titleTiny: {
    fontSize: 28,
    lineHeight: 34,
  },
  scriptRow: {
    alignSelf: 'flex-start',
    gap: 6,
    marginTop: -6,
  },
  scriptAccent: {
    fontFamily: FONTS.script,
    fontSize: 46,
    lineHeight: 52,
    color: COLORS.orangeCta,
  },
  scriptAccentMobile: {
    fontSize: 36,
    lineHeight: 42,
  },
  scriptAccentLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  scriptUnderline: {
    height: 3,
    width: 96,
    borderRadius: 2,
    backgroundColor: COLORS.orangeCta,
  },
  scriptUnderlineGold: {
    height: 3,
    width: 24,
    borderRadius: 2,
    backgroundColor: COLORS.goldAccent,
  },
  lead: {
    fontFamily: FONTS.sans,
    fontSize: 16,
    lineHeight: 26,
    color: COLORS.whiteWarm,
    maxWidth: 530,
    marginTop: 6,
  },
  leadMobile: {
    marginTop: 0,
    fontSize: 15,
    lineHeight: 23,
  },
  ctaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
});
