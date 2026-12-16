import { StyleSheet, Text, View } from 'react-native';
import type { Href } from 'expo-router';
import { ActionButton } from '@/components/ui/ActionButton';
import { NoReservationBanner } from '@/components/ui/NoReservationBanner';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { COLORS, FONTS, RADII, SHADOWS, SPACING } from '@/design/tokens';
import { useResponsive } from '@/hooks/useResponsive';

export function HoursAndAccessSection() {
  const { isDesktop } = useResponsive();

  return (
    <View nativeID="horaires" style={styles.section}>
      <SectionHeading
        title="Horaires &amp; accès"
        subtitle="Venez directement nous retrouver au cœur de Dijon, sur place ou à emporter."
      />

      <NoReservationBanner />

      <View style={[styles.grid, !isDesktop && styles.gridStacked]}>
        <View style={[styles.hoursCard, SHADOWS.card, !isDesktop && styles.hoursCardStacked]}>
          <View style={styles.cardHeaderBlock}>
            <Text style={styles.cardKicker}>OUVERTURE HEBDOMADAIRE</Text>
            <Text accessibilityRole="header" aria-level={3} style={styles.cardHeading}>
              Horaires d&apos;ouverture
            </Text>
          </View>
          <View style={styles.hoursTable}>
            {RESTAURANT_INFO.hours.map((slot, index) => (
              <View
                key={slot.day}
                style={[
                  styles.hourRow,
                  index === RESTAURANT_INFO.hours.length - 1 && styles.hourRowLast,
                ]}
              >
                <Text style={styles.dayLabel}>{slot.day}</Text>
                {slot.closed ? (
                  <View style={styles.closedBadge}>
                    <Text style={styles.closedText}>Fermé</Text>
                  </View>
                ) : (
                  <View style={styles.slotTimes}>
                    {slot.midday ? (
                      <Text style={styles.timeText}>Midi : {slot.midday}</Text>
                    ) : null}
                    {slot.evening ? (
                      <Text style={styles.timeText}>Soir : {slot.evening}</Text>
                    ) : null}
                  </View>
                )}
              </View>
            ))}
          </View>
          <Text style={styles.hoursNote}>
            Horaires indicatifs susceptibles d&apos;évoluer les jours fériés. N&apos;hésitez pas à
            appeler le restaurant en cas de doute.
          </Text>
        </View>

        <View style={[styles.accessCard, SHADOWS.darkCard, !isDesktop && styles.accessCardStacked]}>
          <View style={styles.cardHeaderBlock}>
            <Text style={styles.accessKicker}>NOUS TROUVER À DIJON</Text>
            <Text accessibilityRole="header" aria-level={3} style={styles.accessHeading}>
              Adresse &amp; itinéraire
            </Text>
          </View>
          <Text style={styles.addressMain}>{RESTAURANT_INFO.streetAddress}</Text>
          <Text style={styles.addressCity}>
            {RESTAURANT_INFO.postalCode} {RESTAURANT_INFO.city}, France
          </Text>

          <View style={styles.infoList}>
            <View style={styles.infoRow}>
              <Text style={styles.infoDot}>●</Text>
              <Text style={styles.infoItem}>Sur place, à emporter ou en livraison indépendante par téléphone</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoDot}>●</Text>
              <Text style={styles.infoItem}>
                Accueil sans réservation — arrivée libre aux horaires d&apos;ouverture
              </Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoDot}>●</Text>
              <Text style={styles.infoItem}>
                Quartier rue d&apos;Auxonne, accessible depuis le centre-ville de Dijon
              </Text>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <ActionButton
              label="Ouvrir l'itinéraire Google Maps"
              href={RESTAURANT_INFO.mapsUrl as Href}
              external
              variant="primary"
            />
            <ActionButton
              label={`Appeler · ${RESTAURANT_INFO.phone}`}
              href={RESTAURANT_INFO.phoneHref as Href}
              variant="darkOutline"
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: SPACING.md,
    minWidth: 0,
  },
  grid: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: SPACING.lg,
    minWidth: 0,
  },
  gridStacked: {
    flexDirection: 'column',
  },
  hoursCard: {
    flex: 1.1,
    backgroundColor: COLORS.creamPure,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    borderRadius: RADII.lg,
    padding: SPACING.xl,
    gap: SPACING.md,
    minWidth: 0,
  },
  hoursCardStacked: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
  },
  cardHeaderBlock: {
    gap: 4,
  },
  cardKicker: {
    fontFamily: FONTS.sans,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.6,
    color: COLORS.orangeTextOnCream,
  },
  cardHeading: {
    fontFamily: FONTS.serif,
    fontSize: 24,
    lineHeight: 29,
    fontWeight: '700',
    color: COLORS.inkPrimary,
  },
  hoursTable: {
    gap: 2,
  },
  hourRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.xs,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSubtle,
  },
  hourRowLast: {
    borderBottomWidth: 0,
  },
  dayLabel: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.inkPrimary,
  },
  slotTimes: {
    alignItems: 'flex-end',
    gap: 2,
  },
  timeText: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  closedBadge: {
    backgroundColor: 'rgba(151, 24, 23, 0.10)',
    borderWidth: 1,
    borderColor: 'rgba(151, 24, 23, 0.35)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  closedText: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.redAlert,
  },
  hoursNote: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    lineHeight: 19,
    color: COLORS.inkMuted,
  },
  accessCard: {
    flex: 1,
    backgroundColor: COLORS.surfaceDark,
    borderWidth: 1,
    borderColor: COLORS.surfaceDarkGoldBorder,
    borderRadius: RADII.lg,
    padding: SPACING.xl,
    gap: SPACING.md,
    justifyContent: 'space-between',
    minWidth: 0,
  },
  accessCardStacked: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
  },
  accessKicker: {
    fontFamily: FONTS.sans,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.8,
    color: COLORS.orangeCta,
  },
  accessHeading: {
    fontFamily: FONTS.serif,
    fontSize: 24,
    lineHeight: 29,
    fontWeight: '700',
    color: COLORS.goldAccent,
  },
  addressMain: {
    fontFamily: FONTS.serif,
    fontSize: 25,
    lineHeight: 31,
    fontWeight: '700',
    color: COLORS.white,
  },
  addressCity: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    color: COLORS.whiteWarm,
    marginTop: -SPACING.xs,
  },
  infoList: {
    gap: SPACING.xs,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.xs,
  },
  infoDot: {
    color: COLORS.orangeCta,
    fontSize: 10,
    marginTop: 5,
  },
  infoItem: {
    flex: 1,
    fontFamily: FONTS.sans,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.whiteWarm,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
});
