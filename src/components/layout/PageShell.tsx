import { useEffect, type ReactNode } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONTS, LAYOUT, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

interface PageShellProps {
  readonly title?: string;
  readonly fullBleed?: boolean;
  readonly children: ReactNode;
}

export function PageShell({ title, fullBleed = false, children }: PageShellProps) {
  const { containerPadding } = useResponsive();
  const { '#': anchor } = useLocalSearchParams();

  // Expo Router met à jour le fragment sans faire défiler la ScrollView.
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof anchor !== 'string' || !anchor) return;
    const reveal = () => document.getElementById(anchor)?.scrollIntoView({ block: 'start' });
    const frame = window.requestAnimationFrame(reveal);
    // Un second clic sur le même lien ne modifie pas les paramètres de route.
    const repeat = (event: MouseEvent) => {
      if (
        !(event.target instanceof Element) ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link = event.target.closest('a');
      if (link?.href === window.location.href) reveal();
    };
    document.addEventListener('click', repeat, true);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('click', repeat, true);
    };
  }, [anchor]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'right', 'bottom', 'left']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <SiteHeader />

        <View
          nativeID="main-content"
          role="main"
          style={[
            styles.mainBase,
            !fullBleed && [styles.mainContained, { paddingHorizontal: containerPadding }],
          ]}
        >
          {title ? (
            <Text accessibilityRole="header" aria-level={1} style={styles.pageTitle}>
              {title}
            </Text>
          ) : null}
          {children}
        </View>

        <SiteFooter />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.headerBg,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    backgroundColor: COLORS.cream,
    minWidth: 0,
  },
  mainBase: {
    width: '100%',
    flexGrow: 1,
    minWidth: 0,
    backgroundColor: COLORS.cream,
  },
  mainContained: {
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
    paddingVertical: SPACING.xl,
    gap: SPACING.lg,
  },
  pageTitle: {
    fontFamily: FONTS.sans,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '900',
    letterSpacing: -0.6,
    color: COLORS.inkPrimary,
    flexShrink: 1,
  },
});
