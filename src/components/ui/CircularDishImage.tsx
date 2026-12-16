import { Image, StyleSheet, View } from 'react-native';
import { COLORS, SHADOWS } from '@/design/tokens';
import { getAsset, type AssetId } from '@/lib/assetRegistry';

interface CircularDishImageProps {
  readonly imageId: AssetId;
  readonly size: number;
  readonly ringColor?: string;
}

export function CircularDishImage({
  imageId,
  size,
  ringColor = COLORS.orangeCta,
}: CircularDishImageProps) {
  const asset = getAsset(imageId);
  // Les petites vignettes du flyer restent à leur taille native dans la fiche.
  const innerSize = Math.min(size - 8, asset.width, asset.height);
  const diameter = innerSize + 8;
  const radius = diameter / 2;

  return (
    <View
      style={[
        styles.ring,
        SHADOWS.dish,
        {
          width: diameter,
          height: diameter,
          borderRadius: radius,
          borderColor: ringColor,
        },
      ]}
    >
      <View
        style={[
          styles.mat,
          {
            width: innerSize,
            height: innerSize,
            borderRadius: innerSize / 2,
          },
        ]}
      >
        <Image
          source={asset.source}
          accessibilityLabel={asset.alt}
          resizeMode="cover"
          style={{
            width: innerSize,
            height: innerSize,
            borderRadius: innerSize / 2,
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.creamPure,
    flexShrink: 0,
  },
  mat: {
    overflow: 'hidden',
    backgroundColor: COLORS.creamCard,
  },
});
