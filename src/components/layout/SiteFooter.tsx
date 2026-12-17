import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, type Href } from 'expo-router';
import { DELIVERY_AREA, RESTAURANT_INFO } from '@/data/restaurant';
import { COLORS, FONTS, LAYOUT, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';
import { getAsset } from '@/lib/assetRegistry';
import { ANCHORS, PRIMARY_NAV_ITEMS } from '@/lib/routes';
import { AfricanFrieze } from '@/components/ui/AfricanFrieze';

export function SiteFooter() {
  const { isMobile, containerPadding } = useResponsive();
  const logo = getAsset('brand-logo');
  const webLinkAttrs = Platform.OS === 'web' ? ({ dataSet: { wafLink: 'true' } } as object) : {};

  return (
    <View style={styles.footerOuter} role="contentinfo">
      <View style={[styles.footerInner, { paddingHorizontal: containerPadding }]}>
        <View style={[styles.columns, isMobile && styles.columnsMobile]}>
          <View style={[styles.brandCol, isMobile && styles.colMobileAuto]}>
            <View style={styles.brandRow}>
              <View style={styles.logoRing}>
                <Image
                  source={logo.source}
                  accessibilityLabel={logo.alt}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.brandTextCol}>
                <Text style={styles.brandName}>{RESTAURANT_INFO.name}</Text>
                <Text style={styles.brandSub}>{RESTAURANT_INFO.subtitle}</Text>
              </View>
            </View>
            <Text style={styles.tagline}>
              Plats faits maison. Livraison sur {DELIVERY_AREA}. Commandez par téléphone.
            </Text>
            <Text style={styles.addressLine}>{RESTAURANT_INFO.address}</Text>
            <Link href={RESTAURANT_INFO.phoneHref as Href} asChild>
              <Pressable
                {...webLinkAttrs}
                style={StyleSheet.flatten([styles.inlineLink])}
                accessibilityRole="link"
              >
                <Text style={styles.phoneText}>Appeler le {RESTAURANT_INFO.phone}</Text>
              </Pressable>
            </Link>
            <View style={styles.eventContact}>
              <Text style={styles.footerLinkText}>Devis pour un événement</Text>
              <Link href={`mailto:${RESTAURANT_INFO.email}`} style={styles.footerLinkAccent}>
                {RESTAURANT_INFO.email}
              </Link>
            </View>
          </View>

          <View style={[styles.linkCol, isMobile && styles.colMobileAuto]}>
            <Text style={styles.colTitle}>Navigation</Text>
            {PRIMARY_NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} asChild>
                <Pressable
                  {...webLinkAttrs}
                  style={StyleSheet.flatten([styles.footerLink])}
                  accessibilityRole="link"
                >
                  <Text style={styles.footerLinkText}>{item.label}</Text>
                </Pressable>
              </Link>
            ))}
            <Link href={ANCHORS.videos as Href} asChild>
              <Pressable
                {...webLinkAttrs}
                style={StyleSheet.flatten([styles.footerLink])}
                accessibilityRole="link"
              >
                <Text style={styles.footerLinkText}>Nos vidéos</Text>
              </Pressable>
            </Link>
            <Link href={ANCHORS.news as Href} asChild>
              <Pressable
                {...webLinkAttrs}
                style={StyleSheet.flatten([styles.footerLink])}
                accessibilityRole="link"
              >
                <Text style={styles.footerLinkText}>Actualités</Text>
              </Pressable>
            </Link>
          </View>

          <View style={[styles.linkCol, isMobile && styles.colMobileAuto]}>
            <Text style={styles.colTitle}>Informations</Text>
            <Link href={ANCHORS.hours as Href} asChild>
              <Pressable
                {...webLinkAttrs}
                style={StyleSheet.flatten([styles.footerLink])}
                accessibilityRole="link"
              >
                <Text style={styles.footerLinkText}>Horaires</Text>
              </Pressable>
            </Link>
            <Link href={ANCHORS.contact as Href} asChild>
              <Pressable
                {...webLinkAttrs}
                style={StyleSheet.flatten([styles.footerLink])}
                accessibilityRole="link"
              >
                <Text style={styles.footerLinkText}>Contact</Text>
              </Pressable>
            </Link>
            <Link href={ANCHORS.legal as Href} asChild>
              <Pressable
                {...webLinkAttrs}
                style={StyleSheet.flatten([styles.footerLink])}
                accessibilityRole="link"
              >
                <Text style={styles.footerLinkText}>Mentions légales</Text>
              </Pressable>
            </Link>
            <Link href={ANCHORS.privacy as Href} asChild>
              <Pressable
                {...webLinkAttrs}
                style={StyleSheet.flatten([styles.footerLink])}
                accessibilityRole="link"
              >
                <Text style={styles.footerLinkText}>Confidentialité</Text>
              </Pressable>
            </Link>
            <Link
              href={RESTAURANT_INFO.socialLinks.instagram as Href}
              target="_blank"
              rel="noopener noreferrer"
              asChild
            >
              <Pressable
                {...webLinkAttrs}
                style={StyleSheet.flatten([styles.footerLink])}
                accessibilityRole="link"
              >
                <Text style={styles.footerLinkAccent}>Instagram @westafriica ↗</Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </View>

      <AfricanFrieze height={10} />

      <View style={[styles.bottomBar, { paddingHorizontal: containerPadding }]}>
        <View style={styles.bottomInner}>
          <Text style={styles.bottomText}>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name} Dijon — Cuisine d&apos;Afrique de
            l&apos;Ouest · Sans réservation.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footerOuter: {
    width: '100%',
    backgroundColor: COLORS.footerBg,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceDarkGoldBorder,
  },
  footerInner: {
    width: '100%',
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
    paddingVertical: SPACING.xxl,
  },
  columns: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.xl,
  },
  columnsMobile: {
    flexDirection: 'column',
    gap: SPACING.lg,
  },
  // En colonne, `flex: n` (flexBasis 0) écrasait la hauteur des blocs et provoquait
  // le chevauchement « Actualités » / « INFORMATIONS » à 320–393 px.
  colMobileAuto: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
  },
  brandCol: {
    flex: 1.5,
    gap: SPACING.xs,
    minWidth: 0,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoRing: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: 'rgba(228, 173, 67, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surfaceDark,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  brandTextCol: {
    minWidth: 0,
    flexShrink: 1,
  },
  brandName: {
    fontFamily: FONTS.serif,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.4,
    color: COLORS.white,
  },
  brandSub: {
    fontFamily: FONTS.sans,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2.4,
    color: COLORS.goldAccent,
  },
  tagline: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.whiteMuted,
    marginTop: 6,
    maxWidth: 360,
  },
  addressLine: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    color: COLORS.whiteWarm,
    marginTop: 6,
  },
  inlineLink: {
    minHeight: LAYOUT.minTouchTarget,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  eventContact: {
    gap: SPACING.xxs,
    alignItems: 'flex-start',
    minWidth: 0,
    paddingVertical: SPACING.xs,
  },
  phoneText: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.goldAccent,
  },
  linkCol: {
    flex: 1,
    gap: 2,
    minWidth: 0,
  },
  colTitle: {
    fontFamily: FONTS.sans,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: COLORS.goldAccent,
    marginBottom: 8,
  },
  footerLink: {
    minHeight: LAYOUT.minTouchTarget,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  footerLinkText: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    color: COLORS.whiteMuted,
  },
  footerLinkAccent: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.goldAccent,
  },
  bottomBar: {
    width: '100%',
    backgroundColor: '#0C0704',
    paddingVertical: 14,
  },
  bottomInner: {
    width: '100%',
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
  },
  bottomText: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    color: COLORS.whiteMuted,
  },
});
