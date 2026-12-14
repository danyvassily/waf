import { Platform, StyleSheet, View } from 'react-native';
import { COLORS } from '@/design/tokens';

interface AfricanFriezeProps {
  readonly height?: number;
  readonly variant?: 'strip' | 'corner';
}

const WEB_FRIEZE_BG =
  'repeating-linear-gradient(135deg, #E47B28 0px, #E47B28 10px, #160E09 10px, #160E09 16px, #E4AD43 16px, #E4AD43 24px, #178454 24px, #178454 30px, #F4EBE2 30px, #F4EBE2 36px, #971817 36px, #971817 42px)';

/**
 * Frise géométrique inspirée des motifs ouest-africains de la Référence 01.
 * Zéro débordement sur toute largeur CSS (320px à 2560px).
 */
export function AfricanFrieze({ height = 14, variant = 'strip' }: AfricanFriezeProps) {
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
  },
  corner: {
    width: 52,
    height: 52,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.surfaceDarkBorder,
    backgroundColor: COLORS.orangeCta,
  },
  nativeFallback: {
    borderTopWidth: 3,
    borderTopColor: COLORS.goldAccent,
    borderBottomWidth: 3,
    borderBottomColor: COLORS.tricolorGreen,
  },
});
