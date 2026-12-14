import { StyleSheet, Text, View } from 'react-native';
import type { Href } from 'expo-router';
import { ActionButton } from '@/components/ui/ActionButton';
import { NoReservationBanner } from '@/components/ui/NoReservationBanner';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { COLORS, FONTS, RADII, SPACING } from '@/design/tokens';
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
        <View style={[styles.hoursCard, !isDesktop && styles.hoursCardStacked]}>
          <Text accessibilityRole="header" aria-level={3} style={styles.cardHeading}>
            Horaires d&apos;ouverture
          </Text>
          <View style={styles.hoursTable}>
            {RESTAURANT_INFO.hours.map((slot) => (
              <View key={slot.day} style={styles.hourRow}>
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

        <View style={[styles.accessCard, !isDesktop && styles.accessCardStacked]}>
          <Text accessibilityRole="header" aria-level={3} style={styles.accessHeading}>
            Adresse &amp; itinéraire
          </Text>
          <Text style={styles.addressMain}>{RESTAURANT_INFO.streetAddress}</Text>
          <Text style={styles.addressCity}>
            {RESTAURANT_INFO.postalCode} {RESTAURANT_INFO.city}, France
          </Text>

          <View style={styles.infoList}>
            <View style={styles.infoRow}>
              <Text style={styles.infoDot}>●</Text>
              <Text style={styles.infoItem}>Service sur place et plats à emporter</Text>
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
    backgroundColor: COLORS.creamElevated,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    gap: SPACING.md,
    minWidth: 0,
  },
  hoursCardStacked: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
  },
  cardHeading: {
    fontFamily: FONTS.display,
    fontSize: 22,
    fontWeight: '700',
    textTransform: 'uppercase',
    color: COLORS.inkPrimary,
  },
  hoursTable: {
    gap: SPACING.xs,
  },
  hourRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.xs,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderWarm,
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
    backgroundColor: 'rgba(151, 24, 23, 0.12)',
    borderWidth: 1,
    borderColor: COLORS.redAlert,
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
    lineHeight: 18,
    color: COLORS.inkMuted,
  },
  accessCard: {
    flex: 1,
    backgroundColor: COLORS.surfaceDark,
    borderWidth: 1,
    borderColor: COLORS.surfaceDarkBorder,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    gap: SPACING.md,
    justifyContent: 'space-between',
    minWidth: 0,
  },
  accessCardStacked: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
  },
  accessHeading: {
    fontFamily: FONTS.display,
    fontSize: 22,
    fontWeight: '700',
    textTransform: 'uppercase',
    color: COLORS.goldAccent,
  },
  addressMain: {
    fontFamily: FONTS.sans,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '800',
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
