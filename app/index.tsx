import { StyleSheet, View } from 'react-native';
import Head from 'expo-router/head';
import { PageShell } from '@/components/layout/PageShell';
import { FeaturedDishesSection } from '@/features/home/FeaturedDishesSection';
import { HomeHero } from '@/features/home/HomeHero';
import { HomeMediaSections } from '@/features/home/HomeMediaSections';
import { HomePromisesBar } from '@/features/home/HomePromisesBar';
import { PracticalSidebar } from '@/features/home/PracticalSidebar';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { LAYOUT, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';

const RESTAURANT_JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: `${RESTAURANT_INFO.name} Restaurant`,
  servesCuisine: ['West African', 'Cuisine ouest-africaine'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: RESTAURANT_INFO.streetAddress,
    postalCode: RESTAURANT_INFO.postalCode,
    addressLocality: RESTAURANT_INFO.city,
    addressCountry: 'FR',
  },
  telephone: '+33952259198',
  acceptsReservations: false,
  sameAs: [RESTAURANT_INFO.socialLinks.instagram],
});

export default function HomePage() {
  const { isDesktop, containerPadding } = useResponsive();

  return (
    <>
      <Head>
        <title>WEST AFRICA — Cuisine d&apos;Afrique de l&apos;Ouest à Dijon</title>
        <meta
          name="description"
          content="WEST AFRICA à Dijon (64 rue d'Auxonne) : thieb, yassa, mafé, foutou, attiéké et jus maison. Cuisine ouest-africaine authentique, sans réservation."
        />
        <meta
          property="og:title"
          content="WEST AFRICA — Cuisine d'Afrique de l'Ouest à Dijon"
        />
        <meta
          property="og:description"
          content="Découvrez nos spécialités traditionnelles ouest-africaines préparées chaque jour à Dijon : thieb, yassa, mafé, foutou, attiéké et desserts maison."
        />
        <script type="application/ld+json">{RESTAURANT_JSON_LD}</script>
      </Head>

      <PageShell fullBleed>
        <HomeHero />
        <HomePromisesBar />

        <View
          style={[
            styles.contentOuter,
            { paddingHorizontal: containerPadding },
            !isDesktop && styles.contentOuterStacked,
          ]}
        >
          <View style={[styles.leftColumn, !isDesktop && styles.leftColumnStacked]}>
            <FeaturedDishesSection />
            <HomeMediaSections />
          </View>
          <View style={[styles.rightColumn, !isDesktop && styles.rightColumnFull]}>
            <PracticalSidebar />
          </View>
        </View>
      </PageShell>
    </>
  );
}

const styles = StyleSheet.create({
  contentOuter: {
    width: '100%',
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
    paddingVertical: SPACING.xl,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.xl,
  },
  contentOuterStacked: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: SPACING.xl,
  },
  leftColumn: {
    flex: 2.1,
    gap: SPACING.xl,
    minWidth: 0,
  },
  // Colonne unique (< desktop) : `flex: 2.1` => flexBasis 0 écrasait la hauteur du bloc
  // et la sidebar « Où nous trouver ? » recouvrait la fin des actualités à 320 px.
  leftColumnStacked: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
  },
  rightColumn: {
    flex: 1,
    minWidth: 290,
    maxWidth: 400,
  },
  rightColumnFull: {
    minWidth: 0,
    maxWidth: '100%',
  },
});
