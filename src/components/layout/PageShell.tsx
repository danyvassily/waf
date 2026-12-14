import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link, usePathname, type Href } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { ANCHORS, PRIMARY_NAV_ITEMS, ROUTES } from '@/lib/routes';

interface PageShellProps {
  readonly title: string;
  readonly children: ReactNode;
}

export function PageShell({ title, children }: PageShellProps) {
  const pathname = usePathname();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'right', 'bottom', 'left']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header} accessibilityRole="header">
          <View style={styles.headerInner}>
            <Link href={ROUTES.home} asChild>
              <Pressable style={styles.brandLink} accessibilityRole="link" accessibilityLabel="WEST AFRICA - Accueil">
                <Text style={styles.brandText}>{RESTAURANT_INFO.name}</Text>
              </Pressable>
            </Link>

            <View style={styles.nav} accessibilityRole="menu">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href} asChild>
                    <Pressable
                      style={[styles.navLink, isActive && styles.navLinkActive]}
                      accessibilityRole="link"
                      accessibilityState={{ selected: isActive }}
                    >
                      <Text style={[styles.navText, isActive && styles.navTextActive]}>
                        {item.label}
                      </Text>
                    </Pressable>
                  </Link>
                );
              })}
            </View>
          </View>
        </View>

        <View style={styles.main}>
          <Text accessibilityRole="header" style={styles.pageTitle}>
            {title}
          </Text>
          {children}
        </View>

        <View style={styles.footer}>
          <View style={styles.footerInner}>
            <Text style={styles.footerBrand}>{RESTAURANT_INFO.name} · Dijon</Text>
            <View style={styles.footerLinks}>
              <Link href={ANCHORS.contact as Href} asChild>
                <Pressable style={styles.footerLink} accessibilityRole="link">
                  <Text style={styles.footerLinkText}>Contact</Text>
                </Pressable>
              </Link>
              <Link href={ANCHORS.hours as Href} asChild>
                <Pressable style={styles.footerLink} accessibilityRole="link">
                  <Text style={styles.footerLinkText}>Horaires</Text>
                </Pressable>
              </Link>
              <Link href={ANCHORS.legal as Href} asChild>
                <Pressable style={styles.footerLink} accessibilityRole="link">
                  <Text style={styles.footerLinkText}>Mentions légales</Text>
                </Pressable>
              </Link>
              <Link href={ANCHORS.privacy as Href} asChild>
                <Pressable style={styles.footerLink} accessibilityRole="link">
                  <Text style={styles.footerLinkText}>Confidentialité</Text>
                </Pressable>
              </Link>
              <Link
                href={RESTAURANT_INFO.socialLinks.instagram as Href}
                target="_blank"
                rel="noopener noreferrer"
                asChild
              >
                <Pressable style={styles.footerLink} accessibilityRole="link">
                  <Text style={styles.footerLinkText}>Instagram</Text>
                </Pressable>
              </Link>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    minWidth: 0,
  },
  header: {
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
    backgroundColor: '#FAFAFA',
  },
  headerInner: {
    width: '100%',
    maxWidth: 1200,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  brandLink: {
    minHeight: 44,
    minWidth: 44,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  brandText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#171717',
    flexShrink: 1,
  },
  nav: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    minWidth: 0,
    flexShrink: 1,
  },
  navLink: {
    minHeight: 44,
    minWidth: 44,
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#D4D4D4',
  },
  navLinkActive: {
    backgroundColor: '#171717',
    borderColor: '#171717',
  },
  navText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#171717',
  },
  navTextActive: {
    color: '#FFFFFF',
  },
  main: {
    width: '100%',
    maxWidth: 1200,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 24,
    gap: 20,
    flexGrow: 1,
    minWidth: 0,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#171717',
    flexShrink: 1,
  },
  footer: {
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    backgroundColor: '#FAFAFA',
  },
  footerInner: {
    width: '100%',
    maxWidth: 1200,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  footerBrand: {
    fontSize: 14,
    fontWeight: '600',
    color: '#404040',
  },
  footerLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  footerLink: {
    minHeight: 44,
    minWidth: 44,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  footerLinkText: {
    fontSize: 14,
    color: '#171717',
    textDecorationLine: 'underline',
  },
});
