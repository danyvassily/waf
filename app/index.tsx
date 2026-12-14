import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, type Href } from 'expo-router';
import Head from 'expo-router/head';
import { PageShell } from '@/components/layout/PageShell';
import { ANCHORS, ROUTES } from '@/lib/routes';

export default function HomePage() {
  return (
    <>
      <Head>
        <title>WEST AFRICA — Restaurant à Dijon | Accueil</title>
        <meta
          name="description"
          content="WEST AFRICA à Dijon : cuisine ouest-africaine authentique. Architecture technique prête en attente de validation graphique."
        />
      </Head>
      <PageShell title="WEST AFRICA · Dijon">
        <View style={styles.section}>
          <Text style={styles.lead}>
            Squelette technique Expo Router / React Native Web (LOT 01). L&apos;habillage graphique
            et les visuels officiels seront intégrés après validation du mapping FigCraft.
          </Text>
          <View style={styles.actions}>
            <Link href={ROUTES.menu} asChild>
              <Pressable style={styles.primaryCta} accessibilityRole="link">
                <Text style={styles.primaryCtaText}>Découvrir notre carte</Text>
              </Pressable>
            </Link>
            <Link href={ANCHORS.story as Href} asChild>
              <Pressable style={styles.secondaryCta} accessibilityRole="link">
                <Text style={styles.secondaryCtaText}>Notre histoire</Text>
              </Pressable>
            </Link>
          </View>
        </View>

        <View nativeID="videos" style={styles.section}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Nos vidéos
          </Text>
          <Text style={styles.bodyText}>
            Section dédiée aux vidéos du restaurant sur la page d&apos;accueil (médias en attente de
            validation des droits).
          </Text>
        </View>

        <View nativeID="actualites" style={styles.section}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Actualités
          </Text>
          <Text style={styles.bodyText}>
            Section dédiée aux actualités du restaurant sur la page d&apos;accueil (données en
            attente de validation).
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
  lead: {
    fontSize: 16,
    lineHeight: 24,
    color: '#262626',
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
  primaryCta: {
    minHeight: 44,
    minWidth: 44,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 4,
    backgroundColor: '#171717',
    justifyContent: 'center',
  },
  primaryCtaText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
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
