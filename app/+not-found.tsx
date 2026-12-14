import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import Head from 'expo-router/head';
import { PageShell } from '@/components/layout/PageShell';
import { ROUTES } from '@/lib/routes';

export default function NotFoundPage() {
  return (
    <>
      <Head>
        <title>Page introuvable — WEST AFRICA</title>
        <meta name="robots" content="noindex" />
      </Head>
      <PageShell title="Page introuvable (404)">
        <View style={styles.section}>
          <Text style={styles.bodyText}>
            La page demandée n&apos;existe pas. Vous pouvez revenir à l&apos;accueil ou consulter
            notre carte.
          </Text>
          <View style={styles.actions}>
            <Link href={ROUTES.home} asChild>
              <Pressable style={styles.primaryCta} accessibilityRole="link">
                <Text style={styles.primaryCtaText}>Accueil</Text>
              </Pressable>
            </Link>
            <Link href={ROUTES.menu} asChild>
              <Pressable style={styles.secondaryCta} accessibilityRole="link">
                <Text style={styles.secondaryCtaText}>Notre carte</Text>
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
