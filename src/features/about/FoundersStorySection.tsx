import { Image, StyleSheet, Text, View } from 'react-native';
import { ActionButton } from '@/components/ui/ActionButton';
import { CircularDishImage } from '@/components/ui/CircularDishImage';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { COLORS, FONTS, RADII, SHADOWS, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';
import { getAsset } from '@/lib/assetRegistry';
import { ROUTES } from '@/lib/routes';

export function FoundersStorySection() {
  const { isDesktop, isTiny } = useResponsive();
  const heroVisual = getAsset('hero-west-africa');
  const dishSize = isTiny ? 76 : 94;

  return (
    <View nativeID="histoire" style={styles.section}>
      <SectionHeading
        title="Notre histoire"
        subtitle="Deux jeunes passionnés de Dijon : Ibrahim et Jean-Brice."
      />

      <View style={[styles.grid, !isDesktop && styles.gridStacked]}>
        <View style={[styles.storyCard, SHADOWS.card, !isDesktop && styles.storyCardStacked]}>
          <View style={styles.storyHeader}>
            <Text style={styles.storyKicker}>LE MOT DES FONDATEURS</Text>
            <View style={styles.quoteAccentBar} accessible={false}>
              <View style={[styles.accentSeg, { backgroundColor: COLORS.orangeCta }]} />
              <View style={[styles.accentSeg, { backgroundColor: COLORS.goldAccent }]} />
            </View>
          </View>

          <View style={styles.quoteBody}>
            <Text style={styles.storyText}>{RESTAURANT_INFO.foundersStory}</Text>
          </View>

          <View style={styles.signatureRow}>
            <Text style={styles.signatureText}>Ibrahim &amp; Jean-Brice — WEST AFRICA, Dijon</Text>
          </View>

          <View style={styles.ctaRow}>
            <ActionButton label="Découvrir notre carte" href={ROUTES.menu} variant="primary" />
          </View>
        </View>

        <View style={[styles.visualColumn, !isDesktop && styles.visualColumnFull]}>
          <View style={[styles.bannerCard, SHADOWS.darkCard]}>
            <Image
              source={heroVisual.source}
              accessibilityLabel={heroVisual.alt}
              resizeMode="cover"
              style={styles.bannerImage}
            />
            <View style={styles.bannerCaption}>
              <Text style={styles.bannerCaptionTitle}>WEST AFRICA · AFRO STREET FOOD</Text>
              <Text style={styles.bannerCaptionSub}>
                Saveurs d&apos;Afrique de l&apos;Ouest préparées chaque jour à Dijon
              </Text>
            </View>
          </View>

          <View style={[styles.medallionsRow, SHADOWS.card]}>
            <CircularDishImage
              imageId="food-thieb-poulet"
              size={dishSize}
              ringColor={COLORS.orangeCta}
            />
            <CircularDishImage
              imageId="food-yassa-poulet"
              size={dishSize}
              ringColor={COLORS.goldAccent}
            />
            <CircularDishImage
              imageId="food-mafe-boeuf"
              size={dishSize}
              ringColor={COLORS.tricolorGreen}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: SPACING.md,
    minWidth: 0,
  },
  grid: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: SPACING.lg,
    minWidth: 0,
  },
  gridStacked: {
    flexDirection: 'column',
  },
  storyCard: {
    flex: 1.4,
    backgroundColor: COLORS.creamPure,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    borderRadius: RADII.lg,
    padding: SPACING.xl,
    gap: SPACING.md,
    justifyContent: 'space-between',
    minWidth: 0,
  },
  storyCardStacked: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
    padding: SPACING.lg,
  },
  storyHeader: {
    gap: 8,
  },
  storyKicker: {
    fontFamily: FONTS.sans,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.6,
    color: COLORS.orangeTextOnCream,
  },
  quoteAccentBar: {
    flexDirection: 'row',
    width: 64,
    height: 3,
    borderRadius: 2,
    overflow: 'hidden',
    gap: 4,
  },
  accentSeg: {
    flex: 1,
    borderRadius: 2,
  },
  quoteBody: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.goldAccent,
    paddingLeft: SPACING.md,
  },
  storyText: {
    fontFamily: FONTS.serif,
    fontSize: 18,
    lineHeight: 31,
    color: COLORS.inkPrimary,
    flexShrink: 1,
  },
  signatureRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
    paddingTop: SPACING.sm,
  },
  signatureText: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.4,
    color: COLORS.orangeTextOnCream,
  },
  ctaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  visualColumn: {
    flex: 1,
    gap: SPACING.md,
    minWidth: 260,
  },
  visualColumnFull: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
    minWidth: 0,
  },
  bannerCard: {
    backgroundColor: COLORS.surfaceDark,
    borderRadius: RADII.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.surfaceDarkGoldBorder,
  },
  bannerImage: {
    width: '100%',
    aspectRatio: 16 / 10,
  },
  bannerCaption: {
    padding: SPACING.md,
    gap: 4,
  },
  bannerCaptionTitle: {
    fontFamily: FONTS.serif,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.4,
    color: COLORS.goldAccent,
  },
  bannerCaptionSub: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.whiteWarm,
  },
  medallionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.creamPure,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    borderRadius: RADII.lg,
    padding: SPACING.md,
  },
});
