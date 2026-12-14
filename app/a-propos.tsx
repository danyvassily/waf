import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, type Href } from 'expo-router';
import Head from 'expo-router/head';
import { PageShell } from '@/components/layout/PageShell';
import { RESTAURANT_INFO } from '@/data/restaurant';

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>À propos &amp; contact — WEST AFRICA | Dijon</title>
        <meta
          name="description"
          content="Histoire d'Ibrahim et Jean-Brice, informations pratiques, horaires et contact du restaurant WEST AFRICA à Dijon."
        />
      </Head>
      <PageShell title="À propos &amp; contact">
        <View nativeID="histoire" style={styles.section}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Notre histoire
          </Text>
          <Text style={styles.storyText}>{RESTAURANT_INFO.foundersStory}</Text>
        </View>

        <View nativeID="horaires" style={styles.section}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Horaires &amp; accès
          </Text>
          <Text style={styles.bodyText}>
            Adresse, horaires d&apos;ouverture et politique d&apos;accueil en attente de validation
            commerciale par le restaurant.
          </Text>
        </View>

        <View nativeID="contact" style={styles.section}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Contact &amp; réseaux
          </Text>
          <Text style={styles.bodyText}>
            Téléphone et e-mail en attente de validation commerciale par le restaurant.
          </Text>
          <Link
            href={RESTAURANT_INFO.socialLinks.instagram as Href}
            target="_blank"
            rel="noopener noreferrer"
            asChild
          >
            <Pressable style={styles.secondaryCta} accessibilityRole="link">
              <Text style={styles.secondaryCtaText}>Instagram officiel (@westafriica)</Text>
            </Pressable>
          </Link>
        </View>

        <View nativeID="mentions-legales" style={styles.section}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Mentions légales
          </Text>
          <Text style={styles.bodyText}>
            Informations légales de l&apos;éditeur et de l&apos;hébergeur à compléter après
            validation des données officielles.
          </Text>
        </View>

        <View nativeID="confidentialite" style={styles.section}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Politique de confidentialité
          </Text>
          <Text style={styles.bodyText}>
            Politique de confidentialité à compléter selon les obligations applicables validées.
          </Text>
        </View>
      </PageShell>
    </>
  );
}

const styles = StyleSheet.create({
  section: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 4,
    gap: 12,
    minWidth: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#171717',
    flexShrink: 1,
  },
  storyText: {
    fontSize: 16,
    lineHeight: 25,
    color: '#171717',
    flexShrink: 1,
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#404040',
    flexShrink: 1,
  },
  secondaryCta: {
    alignSelf: 'flex-start',
    minHeight: 44,
    minWidth: 44,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#171717',
    justifyContent: 'center',
  },
  secondaryCtaText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#171717',
  },
});
