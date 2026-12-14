import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Head from 'expo-router/head';
import type { Href } from 'expo-router';
import { PageShell } from '@/components/layout/PageShell';
import { ActionButton } from '@/components/ui/ActionButton';
import { NoReservationBanner } from '@/components/ui/NoReservationBanner';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MENU_CATEGORIES, MENU_ITEMS, MENU_PRICE_NOTE } from '@/data/menu';
import type { MenuItem } from '@/data/types';
import { COLORS, FONTS, LAYOUT, RADII, SPACING } from '@/design/tokens';
import { MenuDetailModal } from '@/features/menu/MenuDetailModal';
import { MenuFilterBar, type MenuFilterValue } from '@/features/menu/MenuFilterBar';
import { MenuHero } from '@/features/menu/MenuHero';
import { MenuItemCard } from '@/features/menu/MenuItemCard';
import { useResponsive } from '@/hooks/useResponsive';
import { ANCHORS, ROUTES } from '@/lib/routes';

const MENU_JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Menu',
  name: 'Carte du restaurant WEST AFRICA Dijon',
  inLanguage: 'fr-FR',
  hasMenuSection: MENU_CATEGORIES.map((category) => ({
    '@type': 'MenuSection',
    name: category.label,
    hasMenuItem: MENU_ITEMS.filter((item) => item.category === category.id).map((item) => ({
      '@type': 'MenuItem',
      name: item.name,
      description: item.description,
      offers: {
        '@type': 'Offer',
        priceCurrency: 'EUR',
        price: (item.priceCents / 100).toFixed(2),
      },
    })),
  })),
});

export default function MenuPage() {
  const { isTiny, isMobile, isDesktop, containerPadding } = useResponsive();
  const [activeCategory, setActiveCategory] = useState<MenuFilterValue>('all');
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const filteredSections = useMemo(() => {
    return MENU_CATEGORIES.filter(
      (category) => activeCategory === 'all' || category.id === activeCategory,
    )
      .map((category) => ({
        category,
        items: MENU_ITEMS.filter(
          (item) =>
            item.category === category.id && (!vegetarianOnly || Boolean(item.isVegetarian)),
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [activeCategory, vegetarianOnly]);

  const totalVisible = useMemo(
    () => filteredSections.reduce((sum, section) => sum + section.items.length, 0),
    [filteredSections],
  );

  const cardBasis = isDesktop ? '48.5%' : '100%';

  return (
    <>
      <Head>
        <title>Notre carte — WEST AFRICA | Dijon</title>
        <meta
          name="description"
          content="Consultez toute la carte WEST AFRICA à Dijon : plats traditionnels (thieb, yassa, mafé, foutou, attiéké), entrées, plat végétarien, salades, desserts maison, bubble teas et boissons."
        />
        <meta property="og:title" content="Notre carte — WEST AFRICA | Dijon" />
        <meta
          property="og:description"
          content="Plats traditionnels ouest-africains, entrées, accompagnements, desserts maison et jus frais préparés chaque jour à Dijon."
        />
        <script type="application/ld+json">{MENU_JSON_LD}</script>
      </Head>

      <PageShell fullBleed>
        <MenuHero />

        <View style={[styles.content, { paddingHorizontal: containerPadding }]}>
          <MenuFilterBar
            activeCategory={activeCategory}
            vegetarianOnly={vegetarianOnly}
            resultCount={totalVisible}
            onSelectCategory={setActiveCategory}
            onToggleVegetarian={() => setVegetarianOnly((prev) => !prev)}
          />

          {filteredSections.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>Aucun plat ne correspond à ce filtre</Text>
              <Text style={styles.emptyBody}>
                Essayez d&apos;afficher toute la carte ou désactivez le filtre végétarien.
              </Text>
              <ActionButton
                label="Réinitialiser les filtres"
                onPress={() => {
                  setActiveCategory('all');
                  setVegetarianOnly(false);
                }}
                variant="primary"
              />
            </View>
          ) : (
            filteredSections.map(({ category, items }) => (
              <View
                key={category.id}
                nativeID={category.id}
                style={styles.categorySection}
              >
                <SectionHeading title={category.label} subtitle={category.subtitle} />
                <View style={styles.itemsGrid}>
                  {items.map((item) => (
                    <View
                      key={item.id}
                      style={[styles.cardSlot, { flexBasis: cardBasis }]}
                    >
                      <MenuItemCard
                        item={item}
                        compact={isTiny || isMobile}
                        onSelect={setSelectedItem}
                      />
                    </View>
                  ))}
                </View>
              </View>
            ))
          )}

          <View style={styles.bottomBlock}>
            <NoReservationBanner />
            <View style={styles.noticeCard}>
              <Text style={styles.noticeText}>{MENU_PRICE_NOTE}</Text>
              <View style={styles.bottomActions}>
                <ActionButton
                  label="Horaires &amp; accès à Dijon"
                  href={ANCHORS.hours as Href}
                  variant="primary"
                />
                <ActionButton
                  label="À propos &amp; contact"
                  href={ANCHORS.contact as Href}
                  variant="creamOutline"
                />
                <ActionButton
                  label="Retour à l'accueil"
                  href={ROUTES.home}
                  variant="creamOutline"
                />
              </View>
            </View>
          </View>
        </View>
      </PageShell>

      <MenuDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
    paddingVertical: SPACING.xl,
    gap: SPACING.xl,
    minWidth: 0,
  },
  categorySection: {
    gap: SPACING.md,
    minWidth: 0,
  },
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    minWidth: 0,
  },
  cardSlot: {
    flexGrow: 1,
    minWidth: 0,
  },
  emptyState: {
    backgroundColor: COLORS.creamElevated,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    borderRadius: RADII.md,
    padding: SPACING.xl,
    gap: SPACING.sm,
    alignItems: 'flex-start',
  },
  emptyTitle: {
    fontFamily: FONTS.sans,
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.inkPrimary,
  },
  emptyBody: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.inkSecondary,
  },
  bottomBlock: {
    gap: SPACING.md,
    marginTop: SPACING.sm,
  },
  noticeCard: {
    backgroundColor: COLORS.creamElevated,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    borderRadius: RADII.md,
    padding: SPACING.md,
    gap: SPACING.md,
  },
  noticeText: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.inkSecondary,
  },
  bottomActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
});
