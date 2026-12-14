import { Image, StyleSheet, View } from 'react-native';
import { COLORS } from '@/design/tokens';
import { getAsset, type AssetId } from '@/lib/assetRegistry';

interface CircularDishImageProps {
  readonly imageId: AssetId;
  readonly size?: number;
  readonly ringColor?: string;
}

/**
 * Photo culinaire en médaillon circulaire 1:1 (consigne graphique Dany + FigCraft).
 * Dimensions réservées pour prévenir tout décalage de mise en page (CLS <= 0.1).
 */
export function CircularDishImage({
  imageId,
  size = 132,
  ringColor = COLORS.orangeCta,
}: CircularDishImageProps) {
  const asset = getAsset(imageId);
  const radius = size / 2;

  return (
    <View
      style={[
        styles.ring,
        {
          width: size,
          height: size,
          borderRadius: radius,
          borderColor: ringColor,
        },
      ]}
    >
      <Image
        source={asset.source}
        accessibilityLabel={asset.alt}
        resizeMode="cover"
        style={{
          width: size - 6,
          height: size - 6,
          borderRadius: (size - 6) / 2,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.creamCard,
    overflow: 'hidden',
    flexShrink: 0,
  },
});
