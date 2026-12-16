import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, type Href } from 'expo-router';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { HOME_NEWS, VIDEO_ITEMS } from '@/data/media';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { COLORS, FONTS, LAYOUT, RADII, SHADOWS, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';
import { getAsset, type AssetId } from '@/lib/assetRegistry';

const WEB_THUMB_GRADIENT =
  'linear-gradient(180deg, rgba(22,14,9,0.08) 0%, rgba(22,14,9,0.22) 55%, rgba(18,11,7,0.72) 100%)';

export function HomeMediaSections() {
  const { width, isTiny, isMobile, isDesktop } = useResponsive();
  const videoBasis = isTiny ? '100%' : isMobile ? '47%' : '23%';
  const webMediaAttrs = Platform.OS === 'web' ? ({ dataSet: { wafMedia: 'true' } } as object) : {};
  const { feature, visit } = HOME_NEWS;
  const tea = getAsset(feature.tea);
  const plate = getAsset(feature.plate);
  const stacked = width < 640;
  const compact = isMobile || (isDesktop && width < 1200);

  return (
    <View style={styles.wrapper}>
      <View nativeID="videos" style={styles.section}>
        <SectionHeading
          title="Nos vidéos"
          subtitle="Plongez dans nos cuisines et découvrez nos plats en vidéo sur Instagram (@westafriica)."
          actionLabel="Voir sur Instagram"
          actionHref={RESTAURANT_INFO.socialLinks.instagram as Href}
          actionExternal
        />

        <View style={styles.videoGrid}>
          {VIDEO_ITEMS.map((video) => {
            const asset = getAsset(video.imageId as AssetId);
            return (
              <Link
                key={video.id}
                href={video.sourceUrl as Href}
                target="_blank"
                rel="noopener noreferrer"
                asChild
              >
                <Pressable
                  {...webMediaAttrs}
                  accessibilityRole="link"
                  accessibilityLabel={`Regarder la vidéo ${video.title} sur Instagram`}
                  style={StyleSheet.flatten([
                    styles.videoCard,
                    SHADOWS.card,
                    { flexBasis: videoBasis },
                  ])}
                >
                  <View style={styles.thumbFrame}>
                    <Image
                      source={asset.source}
                      accessibilityLabel={asset.alt}
                      resizeMode="cover"
                      style={styles.thumbImage}
                    />
                    <View
                      style={[
                        styles.thumbOverlay,
                        Platform.OS === 'web'
                          ? ({
                              backgroundImage: WEB_THUMB_GRADIENT,
                              backgroundColor: 'transparent',
                            } as unknown as Record<string, string>)
                          : null,
                      ]}
                      accessible={false}
                    >
                      <View style={styles.playCircle}>
                        <Text style={styles.playTriangle}>▶</Text>
                      </View>
                    </View>
                    {video.duration ? (
                      <View style={styles.durationBadge}>
                        <Text style={styles.durationText}>{video.duration}</Text>
                      </View>
                    ) : null}
                  </View>
                  <View style={styles.videoInfo}>
                    <Text style={styles.videoTitle} numberOfLines={2}>
                      {video.title}
                    </Text>
                  </View>
                </Pressable>
              </Link>
            );
          })}
        </View>
      </View>

      <View nativeID="actualites" style={[styles.news, isDesktop && styles.newsDesktop]}>
        <SectionHeading title="Nos actualités" />
        <View style={[styles.story, compact && styles.compactStory, stacked && styles.stacked]}>
          <View style={[styles.stillLife, stacked && styles.stillLifeMobile]}>
            <View nativeID="actualite-bissap" style={styles.tea}>
              <Image
                source={tea.source}
                accessibilityLabel={tea.alt}
                resizeMode="cover"
                style={styles.teaPhoto}
              />
            </View>
            <View nativeID="actualite-veggie" style={styles.veggie}>
              <Image
                source={plate.source}
                accessibilityLabel={plate.alt}
                resizeMode="cover"
                style={styles.thumbImage}
              />
            </View>
          </View>
          <View style={[styles.storyText, stacked ? styles.mobileStoryText : styles.storyColumn]}>
            <Text
              accessibilityRole="header"
              aria-level={3}
              style={[styles.headline, compact && styles.compactHeadline]}
            >
              {feature.title}
              {'\n'}
              <Text style={styles.italic}>{feature.accent}</Text>
            </Text>
            <Text style={styles.copy}>{feature.summary}</Text>
            <NewsLink href={feature.sourceUrl} label="Découvrir la carte" />
          </View>
        </View>

        <View style={[styles.visit, stacked && styles.visitStacked]}>
          <View style={[styles.visitText, !stacked && styles.storyColumn]}>
            <Text accessibilityRole="header" aria-level={3} style={styles.visitTitle}>
              {visit.title}
            </Text>
            <Text style={styles.visitCopy}>{visit.summary}</Text>
          </View>
          <NewsLink href={visit.sourceUrl} label="Horaires et accès" />
        </View>
      </View>
    </View>
  );
}

function NewsLink({ href, label }: { href: Href; label: string }) {
  return (
    <Link href={href} asChild>
      <Pressable accessibilityRole="link" accessibilityLabel={label} style={styles.newsLink}>
        <Text style={styles.linkLabel}>{label}</Text>
        <Text aria-hidden style={styles.arrow}>
          →
        </Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: SPACING.xxl,
    minWidth: 0,
  },
  section: {
    gap: SPACING.md,
    minWidth: 0,
  },
  videoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    minWidth: 0,
  },
  videoCard: {
    flexGrow: 1,
    minWidth: 140,
    backgroundColor: COLORS.surfaceDark,
    borderRadius: RADII.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.surfaceDarkGoldBorder,
  },
  thumbFrame: {
    width: '100%',
    aspectRatio: 480 / 346,
    position: 'relative',
    backgroundColor: COLORS.brownDark,
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  thumbOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(22, 14, 9, 0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playCircle: {
    width: LAYOUT.minTouchTarget,
    height: LAYOUT.minTouchTarget,
    borderRadius: 22,
    backgroundColor: 'rgba(22, 14, 9, 0.72)',
    borderWidth: 1.5,
    borderColor: COLORS.goldAccent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playTriangle: {
    color: COLORS.goldAccent,
    fontSize: 14,
    marginLeft: 2,
  },
  durationBadge: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    backgroundColor: 'rgba(18, 11, 7, 0.86)',
    borderWidth: 1,
    borderColor: 'rgba(228, 173, 67, 0.32)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  durationText: {
    fontFamily: FONTS.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
    color: COLORS.whiteWarm,
  },
  videoInfo: {
    padding: SPACING.sm,
    paddingVertical: 12,
  },
  videoTitle: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
    color: COLORS.whiteWarm,
  },
  news: { minWidth: 0, gap: SPACING.lg },
  newsDesktop: { gap: SPACING.xl, marginTop: SPACING.xs },
  story: { flexDirection: 'row', alignItems: 'center', minWidth: 0, gap: SPACING.xl },
  compactStory: { gap: SPACING.lg },
  stacked: { flexDirection: 'column', alignItems: 'stretch' },
  stillLife: { width: '48%', aspectRatio: 1.04, position: 'relative' },
  stillLifeMobile: { width: '100%', maxWidth: 440, alignSelf: 'center', aspectRatio: 1.13 },
  tea: { position: 'absolute', top: 0, left: 0, width: '84%', height: '90%', overflow: 'hidden' },
  veggie: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: '44%',
    aspectRatio: 1,
    padding: 7,
    backgroundColor: COLORS.cream,
  },
  // Décentrer le verre pour garder son bord visible derrière le détail de l’assiette.
  teaPhoto: { position: 'absolute', width: '113%', height: '113%', left: '-13%', top: '-13%' },
  storyText: { gap: SPACING.md, alignItems: 'flex-start', minWidth: 0 },
  mobileStoryText: { width: '100%', maxWidth: 440, alignSelf: 'center' },
  storyColumn: { flex: 1, minWidth: 0 },
  headline: {
    fontSize: 44,
    lineHeight: 52,
    fontFamily: FONTS.serif,
    fontWeight: '700',
    letterSpacing: -1.3,
    color: COLORS.inkPrimary,
  },
  compactHeadline: { fontSize: 36, lineHeight: 43 },
  italic: { fontStyle: 'italic', fontWeight: '600', color: COLORS.redLink },
  copy: { fontFamily: FONTS.sans, fontSize: 16, lineHeight: 25, color: COLORS.inkSecondary },
  visit: {
    borderTopWidth: 1,
    borderTopColor: COLORS.borderWarm,
    paddingTop: SPACING.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  visitStacked: {
    paddingTop: SPACING.lg,
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: SPACING.xs,
  },
  visitText: { gap: 5 },
  visitTitle: {
    fontFamily: FONTS.serif,
    fontWeight: '700',
    fontSize: 23,
    lineHeight: 30,
    color: COLORS.inkPrimary,
  },
  visitCopy: { fontFamily: FONTS.sans, fontSize: 15, lineHeight: 23, color: COLORS.inkSecondary },
  newsLink: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: LAYOUT.minTouchTarget,
    gap: 12,
    paddingRight: 4,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.redLink,
  },
  linkLabel: { fontFamily: FONTS.sans, fontWeight: '700', fontSize: 14, color: COLORS.redLink },
  arrow: { fontSize: 21, lineHeight: 23, color: COLORS.redLink },
});
