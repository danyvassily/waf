import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import Head from 'expo-router/head';
import { PageShell } from '@/components/layout/PageShell';
import { ROUTES } from '@/lib/routes';

export default function MenuPage() {
  return (
    <>
      <Head>
        <title>Notre carte — WEST AFRICA | Dijon</title>
        <meta
          name="description"
          content="Carte du restaurant WEST AFRICA à Dijon : plats traditionnels, entrées, accompagnements, salades, desserts et boissons."
        />
      </Head>
      <PageShell title="Notre carte">
        <View style={styles.section}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Structure de la carte interactive
          </Text>
          <Text style={styles.bodyText}>
            Cette route regroupera toutes les catégories sur une page verticale unique avec filtres
            accessibles (plats traditionnels, entrées, accompagnements, sauces, menu enfant si
            confirmé, plats végétariens, salades, desserts, boissons et bubble teas).
          </Text>
          <Text style={styles.bodyText}>
            Les tarifs, associations photo/plat et allergènes seront publiés uniquement après
            validation explicite du propriétaire et de la maquette FigCraft dédiée.
          </Text>
          <View style={styles.actions}>
            <Link href={ROUTES.home} asChild>
              <Pressable style={styles.secondaryCta} accessibilityRole="link">
                <Text style={styles.secondaryCtaText}>Retour à l&apos;accueil</Text>
              </Pressable>
            </Link>
          </View>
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
  bodyText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#404040',
    flexShrink: 1,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  secondaryCta: {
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
