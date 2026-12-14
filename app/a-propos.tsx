import { StyleSheet, View } from 'react-native';
import { PageShell } from '@/components/layout/PageShell';
import { LAYOUT, SPACING } from '@/design/tokens';
import { AboutHero } from '@/features/about/AboutHero';
import { ContactAndLegalSection } from '@/features/about/ContactAndLegalSection';
import { FoundersStorySection } from '@/features/about/FoundersStorySection';
import { HoursAndAccessSection } from '@/features/about/HoursAndAccessSection';
import { useResponsive } from '@/hooks/useResponsive';

export default function AboutPage() {
  const { containerPadding } = useResponsive();

  return (
    <>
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
