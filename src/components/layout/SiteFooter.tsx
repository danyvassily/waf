import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, type Href } from 'expo-router';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { COLORS, FONTS, LAYOUT, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';
import { getAsset } from '@/lib/assetRegistry';
import { ANCHORS, PRIMARY_NAV_ITEMS } from '@/lib/routes';
import { AfricanFrieze } from '@/components/ui/AfricanFrieze';

export function SiteFooter() {
  const { isMobile, containerPadding } = useResponsive();
  const logo = getAsset('brand-logo');

  return (
    <View style={styles.footerOuter} role="contentinfo">
      <View style={[styles.footerInner, { paddingHorizontal: containerPadding }]}>
        <View style={[styles.columns, isMobile && styles.columnsMobile]}>
          <View style={[styles.brandCol, isMobile && styles.colMobileAuto]}>
            <View style={styles.brandRow}>
              <Image
                source={logo.source}
                accessibilityLabel={logo.alt}
                style={styles.logo}
                resizeMode="contain"
              />
              <View style={styles.brandTextCol}>
                <Text style={styles.brandName}>{RESTAURANT_INFO.name}</Text>
                <Text style={styles.brandSub}>{RESTAURANT_INFO.subtitle}</Text>
              </View>
            </View>
            <Text style={styles.tagline}>
              Cuisine ouest-africaine authentique, généreuse et faite maison à Dijon.
            </Text>
            <Text style={styles.addressLine}>{RESTAURANT_INFO.address}</Text>
            <Link href={RESTAURANT_INFO.phoneHref as Href} asChild>
              <Pressable style={styles.inlineLink} accessibilityRole="link">
                <Text style={styles.phoneText}>Tél. {RESTAURANT_INFO.phone}</Text>
              </Pressable>
            </Link>
          </View>

          <View style={[styles.linkCol, isMobile && styles.colMobileAuto]}>
            <Text style={styles.colTitle}>Navigation</Text>
            {PRIMARY_NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} asChild>
                <Pressable style={styles.footerLink} accessibilityRole="link">
                  <Text style={styles.footerLinkText}>{item.label}</Text>
                </Pressable>
              </Link>
            ))}
            <Link href={ANCHORS.videos as Href} asChild>
              <Pressable style={styles.footerLink} accessibilityRole="link">
                <Text style={styles.footerLinkText}>Nos vidéos</Text>
              </Pressable>
            </Link>
            <Link href={ANCHORS.news as Href} asChild>
              <Pressable style={styles.footerLink} accessibilityRole="link">
                <Text style={styles.footerLinkText}>Actualités</Text>
              </Pressable>
            </Link>
          </View>

          <View style={[styles.linkCol, isMobile && styles.colMobileAuto]}>
            <Text style={styles.colTitle}>Informations</Text>
            <Link href={ANCHORS.hours as Href} asChild>
              <Pressable style={styles.footerLink} accessibilityRole="link">
                <Text style={styles.footerLinkText}>Horaires</Text>
              </Pressable>
            </Link>
            <Link href={ANCHORS.contact as Href} asChild>
              <Pressable style={styles.footerLink} accessibilityRole="link">
                <Text style={styles.footerLinkText}>Contact</Text>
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
                <Text style={styles.footerLinkAccent}>Instagram @westafriica ↗</Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </View>

      <AfricanFrieze height={12} />

      <View style={[styles.bottomBar, { paddingHorizontal: containerPadding }]}>
        <View style={styles.bottomInner}>
          <Text style={styles.bottomText}>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name} Dijon — Sans réservation.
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
    borderTopColor: COLORS.surfaceDarkBorder,
  },
  footerInner: {
    width: '100%',
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
    paddingVertical: SPACING.xl,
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
    gap: 10,
  },
  logo: {
    width: 46,
    height: 46,
    borderRadius: 23,
  },
  brandTextCol: {
    minWidth: 0,
    flexShrink: 1,
  },
  brandName: {
    fontFamily: FONTS.serif,
    fontSize: 19,
    fontWeight: '900',
    color: COLORS.white,
  },
  brandSub: {
    fontFamily: FONTS.sans,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    color: COLORS.goldAccent,
  },
  tagline: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.whiteMuted,
    marginTop: 4,
    maxWidth: 360,
  },
  addressLine: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    color: COLORS.whiteWarm,
    marginTop: 4,
  },
  inlineLink: {
    minHeight: LAYOUT.minTouchTarget,
    justifyContent: 'center',
    alignSelf: 'flex-start',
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
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: COLORS.goldAccent,
    marginBottom: 6,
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
    paddingVertical: 12,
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
