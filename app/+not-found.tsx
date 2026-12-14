import { StyleSheet, Text, View } from 'react-native';
import Head from 'expo-router/head';
import { PageShell } from '@/components/layout/PageShell';
import { ActionButton } from '@/components/ui/ActionButton';
import { AfricanFrieze } from '@/components/ui/AfricanFrieze';
import { COLORS, FONTS, LAYOUT, RADII, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';
import { ROUTES } from '@/lib/routes';

export default function NotFoundPage() {
  const { containerPadding } = useResponsive();

  return (
    <>
      <Head>
        <title>Page introuvable — WEST AFRICA | Dijon</title>
        <meta name="robots" content="noindex" />
      </Head>
      <PageShell fullBleed>
        <View style={styles.hero}>
          <View style={[styles.heroInner, { paddingHorizontal: containerPadding }]}>
            <Text style={styles.code}>404</Text>
            <Text accessibilityRole="header" aria-level={1} style={styles.title}>
              Page introuvable (404)
            </Text>
            <Text style={styles.lead}>
              La page demandée n&apos;existe pas ou a été déplacée.
            </Text>
          </View>
          <AfricanFrieze height={12} />
        </View>

        <View style={[styles.body, { paddingHorizontal: containerPadding }]}>
          <View style={styles.card}>
            <Text style={styles.bodyText}>
              Retrouvez toute la cuisine ouest-africaine de WEST AFRICA à Dijon depuis notre page
              d&apos;accueil, notre carte ou nos informations pratiques.
            </Text>
            <View style={styles.actions}>
              <ActionButton label="Accueil" href={ROUTES.home} variant="primary" />
              <ActionButton label="Notre carte" href={ROUTES.menu} variant="creamOutline" />
              <ActionButton
                label="À propos &amp; contact"
                href={ROUTES.about}
                variant="creamOutline"
              />
            </View>
          </View>
        </View>
      </PageShell>
    </>
  );
}

const styles = StyleSheet.create({
  hero: {
    width: '100%',
    backgroundColor: COLORS.headerBg,
  },
  heroInner: {
    width: '100%',
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
    paddingVertical: SPACING.xl,
    gap: SPACING.xs,
  },
  code: {
    fontFamily: FONTS.display,
    fontSize: 56,
    lineHeight: 60,
    fontWeight: '700',
    color: COLORS.orangeCta,
  },
  title: {
    fontFamily: FONTS.display,
    fontSize: 34,
    lineHeight: 38,
    fontWeight: '700',
    textTransform: 'uppercase',
    color: COLORS.white,
  },
  lead: {
    fontFamily: FONTS.sans,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.whiteWarm,
  },
  body: {
    width: '100%',
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
    paddingVertical: SPACING.xl,
  },
  card: {
    backgroundColor: COLORS.creamElevated,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  bodyText: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    lineHeight: 23,
    color: COLORS.inkSecondary,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
});
