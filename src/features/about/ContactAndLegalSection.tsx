import { StyleSheet, Text, View } from 'react-native';
import { Link, type Href } from 'expo-router';
import { ActionButton } from '@/components/ui/ActionButton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DELIVERY_AREA, RESTAURANT_INFO } from '@/data/restaurant';
import { COLORS, FONTS, RADII, SHADOWS, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';

export function ContactAndLegalSection() {
  const { isDesktop } = useResponsive();

  return (
    <View style={styles.wrapper}>
      <View nativeID="contact" style={styles.section}>
        <SectionHeading
          title="Contact &amp; réseaux"
          subtitle={`Pour commander ou organiser une livraison sur ${DELIVERY_AREA}, appelez directement le restaurant.`}
        />

        <View style={[styles.contactGrid, !isDesktop && styles.contactGridStacked]}>
          <View style={[styles.contactCard, SHADOWS.card, !isDesktop && styles.contactCardStacked]}>
            <Text style={styles.contactKicker}>COMMANDES PAR TÉLÉPHONE</Text>
            <Text style={styles.contactValue}>{RESTAURANT_INFO.phone}</Text>
            <Text style={styles.contactHint}>
              {RESTAURANT_INFO.deliveryTerms}
            </Text>
            <ActionButton
              label="Appeler le restaurant"
              href={RESTAURANT_INFO.phoneHref as Href}
              variant="primary"
            />
          </View>

          <View style={[styles.contactCard, SHADOWS.card, !isDesktop && styles.contactCardStacked]}>
            <Text style={styles.contactKicker}>INSTAGRAM OFFICIEL</Text>
            <Text style={styles.contactValue}>@westafriica</Text>
            <Text style={styles.contactHint}>
              Vidéos en cuisine, plats du moment et actualités en direct de Dijon.
            </Text>
            <ActionButton
              label="Suivre @westafriica ↗"
              href={RESTAURANT_INFO.socialLinks.instagram as Href}
              external
              variant="creamOutline"
            />
          </View>

          <View style={[styles.contactCard, SHADOWS.card, !isDesktop && styles.contactCardStacked]}>
            <Text style={styles.contactKicker}>SUR PLACE</Text>
            <Text style={styles.contactValue}>{RESTAURANT_INFO.streetAddress}</Text>
            <Text style={styles.contactHint}>
              {RESTAURANT_INFO.postalCode} {RESTAURANT_INFO.city} · Accueil sans réservation, sur
              place et à emporter.
            </Text>
            <ActionButton
              label="Voir sur Google Maps ↗"
              href={RESTAURANT_INFO.mapsUrl as Href}
              external
              variant="creamOutline"
            />
          </View>
        </View>
        <View style={styles.events}>
          <View style={styles.eventCopy}>
            <Text accessibilityRole="header" aria-level={3} style={styles.contactValue}>
              Événements et devis
            </Text>
            <Text style={styles.contactHint}>
              Vous organisez un événement ? Écrivez-nous pour demander un devis.
            </Text>
          </View>
          <Link href={`mailto:${RESTAURANT_INFO.email}`} style={styles.email}>
            {RESTAURANT_INFO.email}
          </Link>
        </View>
      </View>

      <View style={[styles.legalGrid, !isDesktop && styles.legalGridStacked]}>
        <View
          nativeID="mentions-legales"
          style={[styles.legalCard, !isDesktop && styles.legalCardStacked]}
        >
          <Text accessibilityRole="header" aria-level={2} style={styles.legalTitle}>
            Mentions légales
          </Text>
          <Text style={styles.legalBody}>
            <Text style={styles.bold}>Éditeur du site :</Text> {RESTAURANT_INFO.name} (
            {RESTAURANT_INFO.subtitle}), {RESTAURANT_INFO.address}, France. Téléphone :{' '}
            {RESTAURANT_INFO.phone}.
          </Text>
          <Text style={styles.legalBody}>
            <Text style={styles.bold}>Direction de la publication :</Text> Direction du restaurant
            WEST AFRICA à Dijon.
          </Text>
          <Text style={styles.legalBody}>
            <Text style={styles.bold}>Hébergement :</Text> Site vitrine statique hébergé sur
            infrastructure web sécurisée HTTPS. Les mentions d&apos;identification légales
            complémentaires (forme juridique, SIRET/RCS, numéro de TVA) sont tenues à disposition
            au restaurant et complétées avant mise en ligne commerciale définitive.
          </Text>
          <Text style={styles.legalBody}>
            <Text style={styles.bold}>Propriété intellectuelle :</Text> Les textes, l&apos;identité
            visuelle et les photographies présentées sur ce site sont la propriété de WEST AFRICA.
            Toute reproduction sans autorisation préalable est interdite.
          </Text>
        </View>

        <View
          nativeID="confidentialite"
          style={[styles.legalCard, !isDesktop && styles.legalCardStacked]}
        >
          <Text accessibilityRole="header" aria-level={2} style={styles.legalTitle}>
            Politique de confidentialité
          </Text>
          <Text style={styles.legalBody}>
            Ce site vitrine est purement informatif et statique : il ne propose ni création de
            compte, ni formulaire de collecte de données personnelles, ni réservation en ligne, ni
            paiement.
          </Text>
          <Text style={styles.legalBody}>
            <Text style={styles.bold}>Cookies &amp; traceurs :</Text> Aucun cookie publicitaire ou
            traceur de suivi marketing n&apos;est déposé par WEST AFRICA.
          </Text>
          <Text style={styles.legalBody}>
            <Text style={styles.bold}>Services tiers :</Text> Le chargement des polices web (Google
            Fonts) et l&apos;ouverture volontaire des liens externes (Google Maps, Instagram)
            s&apos;effectuent sous la responsabilité et les politiques de confidentialité de ces
            services tiers.
          </Text>
          <Text style={styles.legalBody}>
            <Text style={styles.bold}>Vos droits (RGPD) :</Text> Pour toute demande relative à vos
            données personnelles, vous pouvez contacter directement le restaurant au{' '}
            {RESTAURANT_INFO.phone} ou au {RESTAURANT_INFO.address}.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: SPACING.xl,
    minWidth: 0,
  },
  section: {
    gap: SPACING.md,
    minWidth: 0,
  },
  contactGrid: {
    flexDirection: 'row',
    gap: SPACING.md,
    minWidth: 0,
  },
  contactGridStacked: {
    flexDirection: 'column',
  },
  contactCard: {
    flex: 1,
    backgroundColor: COLORS.creamPure,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    gap: SPACING.sm,
    justifyContent: 'space-between',
    minWidth: 0,
  },
  contactCardStacked: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
  },
  contactKicker: {
    fontFamily: FONTS.sans,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.6,
    color: COLORS.orangeTextOnCream,
  },
  contactValue: {
    fontFamily: FONTS.serif,
    fontSize: 23,
    lineHeight: 28,
    fontWeight: '700',
    color: COLORS.inkPrimary,
  },
  events: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
    paddingVertical: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderWarm,
  },
  eventCopy: { gap: SPACING.xs, flexBasis: 440, flexGrow: 1, flexShrink: 1, minWidth: 0 },
  email: {
    fontFamily: FONTS.sans,
    fontSize: 16,
    lineHeight: 24,
    paddingVertical: 10,
    color: COLORS.redLink,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  contactHint: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.inkSecondary,
    flexShrink: 1,
  },
  legalGrid: {
    flexDirection: 'row',
    gap: SPACING.lg,
    minWidth: 0,
  },
  legalGridStacked: {
    flexDirection: 'column',
  },
  legalCard: {
    flex: 1,
    backgroundColor: COLORS.creamElevated,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    gap: SPACING.sm,
    minWidth: 0,
  },
  legalCardStacked: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
  },
  legalTitle: {
    fontFamily: FONTS.serif,
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.inkPrimary,
  },
  legalBody: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 21,
    color: COLORS.inkSecondary,
    flexShrink: 1,
  },
  bold: {
    fontWeight: '800',
    color: COLORS.inkPrimary,
  },
});
