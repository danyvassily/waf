import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, type Href } from 'expo-router';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { NEWS_ITEMS, VIDEO_ITEMS } from '@/data/media';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { COLORS, FONTS, LAYOUT, RADII, SHADOWS, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';
import { getAsset, type AssetId } from '@/lib/assetRegistry';

const WEB_THUMB_GRADIENT =
  'linear-gradient(180deg, rgba(22,14,9,0.08) 0%, rgba(22,14,9,0.22) 55%, rgba(18,11,7,0.72) 100%)';

export function HomeMediaSections() {
  const { isTiny, isMobile } = useResponsive();
  const videoBasis = isTiny ? '100%' : isMobile ? '47%' : '23%';
  const webMediaAttrs = Platform.OS === 'web' ? ({ dataSet: { wafMedia: 'true' } } as object) : {};
  const webCardAttrs = Platform.OS === 'web' ? ({ dataSet: { wafCard: 'true' } } as object) : {};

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

      <View nativeID="actualites" style={styles.section}>
        <SectionHeading
          title="Nos dernières actualités"
          subtitle="Nouveautés de la carte, conseils de visite et vie du restaurant à Dijon."
        />

        <View style={[styles.newsGrid, isMobile && styles.newsGridMobile]}>
          {NEWS_ITEMS.map((news) => {
            const asset = getAsset(news.imageId as AssetId);
            return (
              <Link key={news.id} href={news.sourceUrl as Href} asChild>
                <Pressable
                  {...webCardAttrs}
                  accessibilityRole="link"
                  style={StyleSheet.flatten([
                    styles.newsCard,
                    SHADOWS.card,
                    !isMobile && styles.newsCardDesktop,
                    isMobile && styles.newsCardMobile,
                  ])}
                >
                  <Image
                    source={asset.source}
                    accessibilityLabel={asset.alt}
                    resizeMode="cover"
                    style={styles.newsImage}
                  />
                  <View style={styles.newsBody}>
                    {news.publishedAt ? (
                      <View style={styles.newsTagPill}>
                        <Text style={styles.newsTag}>{news.publishedAt}</Text>
                      </View>
                    ) : null}
                    <Text style={styles.newsTitle}>{news.title}</Text>
                    <Text style={styles.newsSummary}>{news.summary}</Text>
                    <Text style={styles.newsCta}>En savoir plus →</Text>
                  </View>
                </Pressable>
              </Link>
            );
          })}
        </View>
      </View>
    </View>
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
  newsGrid: {
    flexDirection: 'row',
    gap: SPACING.md,
    minWidth: 0,
  },
  newsGridMobile: {
    flexDirection: 'column',
  },
  newsCard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: COLORS.creamPure,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    borderRadius: RADII.lg,
    overflow: 'hidden',
    minWidth: 0,
  },
  newsCardDesktop: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
    width: 0,
  },
  newsImage: {
    width: 120,
    minHeight: 120,
    flexGrow: 0,
  },
  newsCardMobile: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
  },
  newsBody: {
    flex: 1,
    minWidth: 160,
    padding: SPACING.md,
    gap: 8,
  },
  newsTagPill: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.creamCard,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    borderRadius: RADII.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  newsTag: {
    fontFamily: FONTS.sans,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: COLORS.orangeTextOnCream,
  },
  newsTitle: {
    fontFamily: FONTS.serif,
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '700',
    color: COLORS.inkPrimary,
  },
  newsSummary: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.inkSecondary,
  },
  newsCta: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.redLink,
    marginTop: 2,
  },
});
