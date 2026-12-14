import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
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
