import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, usePathname, type Href } from 'expo-router';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { COLORS, FONTS, LAYOUT, RADII, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';
import { getAsset } from '@/lib/assetRegistry';
import { PRIMARY_NAV_ITEMS, ROUTES } from '@/lib/routes';
import { AfricanFrieze } from '@/components/ui/AfricanFrieze';

export function SiteHeader() {
  const pathname = usePathname();
  const { isMobile, isDesktop, containerPadding } = useResponsive();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<ComponentRef<typeof Pressable>>(null);
  const logo = getAsset('brand-logo');
  const isDrawerOpen = isMobile && menuOpen;

  const webHeaderAttrs = Platform.OS === 'web' ? ({ dataSet: { wafHeader: 'true' } } as object) : {};
  const webNavAttrs = Platform.OS === 'web' ? ({ dataSet: { wafNav: 'true' } } as object) : {};
  const webIgAttrs =
    Platform.OS === 'web' ? ({ dataSet: { wafBtn: 'darkOutline' } } as object) : {};

  useEffect(() => {
    if (!isDrawerOpen || Platform.OS !== 'web' || typeof window === 'undefined') {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        const node = toggleRef.current as unknown as { focus?: () => void } | null;
        node?.focus?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen]);

  return (
    <View {...webHeaderAttrs} style={styles.headerOuter} role="banner">
      <View style={[styles.headerInner, { paddingHorizontal: containerPadding }]}>
        <Link href={ROUTES.home} asChild>
          <Pressable
            onPress={() => setMenuOpen(false)}
            style={StyleSheet.flatten([styles.brandLink])}
            accessibilityRole="link"
            accessibilityLabel="WEST AFRICA — Retour à l'accueil"
          >
            <View style={[styles.logoRing, isMobile && styles.logoRingMobile]}>
              <Image
                source={logo.source}
                accessibilityLabel={logo.alt}
                style={[styles.logoImage, isMobile && styles.logoImageMobile]}
                resizeMode="contain"
              />
            </View>
            <View style={styles.brandTextWrap}>
              <Text style={[styles.brandName, isMobile && styles.brandNameMobile]}>
                {RESTAURANT_INFO.name}
              </Text>
              <Text style={styles.brandSub}>{RESTAURANT_INFO.subtitle}</Text>
            </View>
          </Pressable>
        </Link>

        {!isMobile ? (
          <View style={styles.desktopRight}>
            <View style={styles.navDesktop} role="navigation" aria-label="Navigation principale">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href} asChild>
                    <Pressable
                      {...webNavAttrs}
                      style={StyleSheet.flatten([
                        styles.navLinkDesktop,
                        isActive && styles.navLinkDesktopActive,
                      ])}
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

            <Link
              href={RESTAURANT_INFO.socialLinks.instagram as Href}
              target="_blank"
              rel="noopener noreferrer"
              asChild
            >
              <Pressable
                {...webIgAttrs}
                style={StyleSheet.flatten([styles.instagramPill])}
                accessibilityRole="link"
                accessibilityLabel="Instagram officiel West Africa"
              >
                <Text style={styles.instagramPillText}>@westafriica</Text>
              </Pressable>
            </Link>

            {isDesktop ? <AfricanFrieze variant="corner" /> : null}
          </View>
        ) : (
          <Pressable
            ref={toggleRef}
            onPress={() => setMenuOpen((prev) => !prev)}
            style={styles.menuToggle}
            accessibilityRole="button"
            accessibilityLabel={
              menuOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'
            }
            accessibilityState={{ expanded: menuOpen }}
          >
            <Text style={styles.menuToggleText}>{menuOpen ? '✕' : '☰'}</Text>
          </Pressable>
        )}
      </View>

      {isMobile && menuOpen ? (
        <View
          style={[styles.mobileDrawer, { paddingHorizontal: containerPadding }]}
          role="navigation"
          aria-label="Navigation mobile"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} asChild>
                <Pressable
                  onPress={() => setMenuOpen(false)}
                  style={StyleSheet.flatten([
                    styles.mobileNavLink,
                    isActive && styles.mobileNavLinkActive,
                  ])}
                  accessibilityRole="link"
                  accessibilityState={{ selected: isActive }}
                >
                  <Text style={[styles.mobileNavText, isActive && styles.navTextActive]}>
                    {item.label}
                  </Text>
                </Pressable>
              </Link>
            );
          })}
          <Link
            href={RESTAURANT_INFO.socialLinks.instagram as Href}
            target="_blank"
            rel="noopener noreferrer"
            asChild
          >
            <Pressable
              onPress={() => setMenuOpen(false)}
              style={StyleSheet.flatten([styles.mobileInstagramLink])}
              accessibilityRole="link"
            >
              <Text style={styles.instagramPillText}>Instagram @westafriica ↗</Text>
            </Pressable>
          </Link>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  headerOuter: {
    width: '100%',
    backgroundColor: COLORS.headerBg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceDarkGoldBorder,
    zIndex: 40,
  },
  headerInner: {
    width: '100%',
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
    minHeight: LAYOUT.headerHeightDesktop,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  brandLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: LAYOUT.minTouchTarget,
    flexShrink: 1,
    minWidth: 0,
  },
  logoRing: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: 'rgba(228, 173, 67, 0.48)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surfaceDark,
    flexShrink: 0,
  },
  logoRingMobile: {
    width: 46,
    height: 46,
    borderRadius: 23,
  },
  logoImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    flexShrink: 0,
  },
  logoImageMobile: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  brandTextWrap: {
    minWidth: 0,
    flexShrink: 1,
  },
  brandName: {
    fontFamily: FONTS.serif,
    fontSize: 22,
    lineHeight: 25,
    fontWeight: '800',
    letterSpacing: 0.4,
    color: COLORS.white,
  },
  brandNameMobile: {
    fontSize: 18,
    lineHeight: 21,
  },
  brandSub: {
    fontFamily: FONTS.sans,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2.6,
    color: COLORS.goldAccent,
    marginTop: 2,
  },
  desktopRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
    flexShrink: 1,
  },
  navDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  navLinkDesktop: {
    minHeight: LAYOUT.minTouchTarget,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADII.sm,
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  navLinkDesktopActive: {
    borderBottomColor: COLORS.orangeCta,
    backgroundColor: 'rgba(228, 173, 67, 0.08)',
  },
  navText: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    letterSpacing: 0.2,
    fontWeight: '600',
    color: COLORS.whiteWarm,
  },
  navTextActive: {
    color: COLORS.goldAccent,
    fontWeight: '700',
  },
  instagramPill: {
    minHeight: LAYOUT.minTouchTarget,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: COLORS.goldHairline,
    backgroundColor: 'rgba(228, 173, 67, 0.08)',
    justifyContent: 'center',
  },
  instagramPillText: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.2,
    color: COLORS.goldAccent,
  },
  menuToggle: {
    width: LAYOUT.minTouchTarget,
    height: LAYOUT.minTouchTarget,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: COLORS.goldHairline,
    backgroundColor: 'rgba(228, 173, 67, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  menuToggleText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '700',
  },
  mobileDrawer: {
    backgroundColor: COLORS.brownDark,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceDarkGoldBorder,
    paddingVertical: SPACING.md,
    gap: SPACING.xs,
  },
  mobileNavLink: {
    minHeight: LAYOUT.minTouchTarget,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: RADII.sm,
    justifyContent: 'center',
    borderLeftWidth: 3,
    borderLeftColor: 'transparent',
  },
  mobileNavLinkActive: {
    backgroundColor: COLORS.surfaceDark,
    borderLeftColor: COLORS.orangeCta,
  },
  mobileNavText: {
    fontFamily: FONTS.sans,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.white,
  },
  mobileInstagramLink: {
    minHeight: LAYOUT.minTouchTarget,
    marginTop: SPACING.xs,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: COLORS.goldHairline,
    backgroundColor: 'rgba(228, 173, 67, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
