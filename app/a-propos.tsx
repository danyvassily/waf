import { StyleSheet, View } from 'react-native';
import Head from 'expo-router/head';
import { PageShell } from '@/components/layout/PageShell';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { LAYOUT, SPACING } from '@/design/tokens';
import { AboutHero } from '@/features/about/AboutHero';
import { ContactAndLegalSection } from '@/features/about/ContactAndLegalSection';
import { FoundersStorySection } from '@/features/about/FoundersStorySection';
import { HoursAndAccessSection } from '@/features/about/HoursAndAccessSection';
import { useResponsive } from '@/hooks/useResponsive';

const ABOUT_JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: `${RESTAURANT_INFO.name} Restaurant`,
  description: RESTAURANT_INFO.foundersStory,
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

export default function AboutPage() {
  const { containerPadding } = useResponsive();

  return (
    <>
      <Head>
        <title>À propos &amp; contact — WEST AFRICA | Dijon</title>
        <meta
          name="description"
          content="Découvrez l'histoire d'Ibrahim et Jean-Brice chez WEST AFRICA à Dijon, nos horaires d'ouverture, notre adresse (64 rue d'Auxonne), notre téléphone et notre Instagram officiel."
        />
        <meta property="og:title" content="À propos &amp; contact — WEST AFRICA | Dijon" />
        <meta
          property="og:description"
          content="Histoire des fondateurs, horaires, itinéraire 64 rue d'Auxonne à Dijon, contact direct et politique sans réservation."
        />
        <script type="application/ld+json">{ABOUT_JSON_LD}</script>
      </Head>

      <PageShell fullBleed>
        <AboutHero />
        <View style={[styles.content, { paddingHorizontal: containerPadding }]}>
          <FoundersStorySection />
          <HoursAndAccessSection />
          <ContactAndLegalSection />
        </View>
      </PageShell>
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
    paddingVertical: SPACING.xl,
    gap: SPACING.xxl,
    minWidth: 0,
  },
});
