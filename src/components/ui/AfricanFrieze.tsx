import { Platform, StyleSheet, View } from 'react-native';
import { COLORS } from '@/design/tokens';

interface AfricanFriezeProps {
  readonly height?: number;
  readonly variant?: 'strip' | 'corner';
}

const WEB_FRIEZE_BG =
  'repeating-linear-gradient(135deg, #E47B28 0px, #E47B28 8px, #160E09 8px, #160E09 13px, #E4AD43 13px, #E4AD43 19px, #178454 19px, #178454 24px, #F4EBE2 24px, #F4EBE2 28px, #971817 28px, #971817 34px)';

/**
 * Frise géométrique inspirée des motifs ouest-africains de la Référence 01.
 * Zéro débordement sur toute largeur CSS (320px à 2560px).
 */
export function AfricanFrieze({ height = 10, variant = 'strip' }: AfricanFriezeProps) {
  if (variant === 'corner') {
    return (
      <View
        accessible={false}
        importantForAccessibility="no-hide-descendants"
        style={[
          styles.corner,
          Platform.OS === 'web'
            ? ({ backgroundImage: WEB_FRIEZE_BG } as unknown as Record<string, string>)
            : styles.nativeFallback,
        ]}
      />
    );
  }

  return (
    <View
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.strip,
        { height },
        Platform.OS === 'web'
          ? ({ backgroundImage: WEB_FRIEZE_BG } as unknown as Record<string, string>)
          : styles.nativeFallback,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  strip: {
    width: '100%',
    backgroundColor: COLORS.orangeCta,
    borderTopWidth: 1,
    borderTopColor: 'rgba(228, 173, 67, 0.35)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(228, 173, 67, 0.22)',
  },
  corner: {
    width: 44,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.surfaceDarkGoldBorder,
    backgroundColor: COLORS.orangeCta,
  },
  nativeFallback: {
    borderTopWidth: 3,
    borderTopColor: COLORS.goldAccent,
    borderBottomWidth: 3,
    borderBottomColor: COLORS.tricolorGreen,
  },
});
