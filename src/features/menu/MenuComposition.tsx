import { StyleSheet, Text, View } from 'react-native';
import type { MenuItem } from '@/data/types';
import { COLORS, FONTS, SPACING } from '@/design/tokens';
import { part } from './FlyerPhoto';

export function MenuComposition({ rows }: { rows: NonNullable<MenuItem['composition']> }) {
  return (
    <View {...part('composition')} style={styles.list}>
      {rows.map(({ label, value }) => (
        <View key={label}>
          <Text style={styles.label}>{label} :</Text>
          <Text style={[styles.label, styles.value]}>{value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: SPACING.sm },
  label: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '800',
    textTransform: 'uppercase',
    textAlign: 'center',
    color: COLORS.inkPrimary,
  },
  value: { color: COLORS.orangeTextOnCream, fontWeight: '700' },
});
