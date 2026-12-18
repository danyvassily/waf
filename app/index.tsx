import { StyleSheet, View } from 'react-native';
import { PageShell } from '@/components/layout/PageShell';
import { FeaturedDishesSection } from '@/features/home/FeaturedDishesSection';
import { HomeHero } from '@/features/home/HomeHero';
import { HomeMediaSections } from '@/features/home/HomeMediaSections';
import { HomePromisesBar } from '@/features/home/HomePromisesBar';
import { MenuWelcome } from '@/features/home/MenuWelcome';
import { PracticalSidebar } from '@/features/home/PracticalSidebar';
import { LAYOUT, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';

export default function HomePage() {
  const { isDesktop, containerPadding } = useResponsive();

  return (
    <>
      <PageShell fullBleed>
        <HomeHero />
        <HomePromisesBar />
        <FeaturedDishesSection />

        <View
          style={[
            styles.contentOuter,
            { paddingHorizontal: containerPadding },
            !isDesktop && styles.contentOuterStacked,
          ]}
        >
          <View style={[styles.leftColumn, !isDesktop && styles.leftColumnStacked]}>
            <HomeMediaSections />
          </View>
          <View style={[styles.rightColumn, !isDesktop && styles.rightColumnFull]}>
            <PracticalSidebar />
          </View>
        </View>
      </PageShell>
      <MenuWelcome />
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
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
    minWidth: 0,
    maxWidth: '100%',
  },
});
