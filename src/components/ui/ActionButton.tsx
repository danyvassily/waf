import { Pressable, StyleSheet, Text } from 'react-native';
import { Link, type Href } from 'expo-router';
import { COLORS, FONTS, LAYOUT, RADII } from '@/design/tokens';

type ButtonVariant = 'primary' | 'darkOutline' | 'creamOutline';

interface ActionButtonProps {
  readonly label: string;
  readonly href?: Href;
  readonly external?: boolean;
  readonly onPress?: () => void;
  readonly variant?: ButtonVariant;
  readonly accessibilityLabel?: string;
}

export function ActionButton({
  label,
  href,
  external = false,
  onPress,
  variant = 'primary',
  accessibilityLabel,
}: ActionButtonProps) {
  const buttonStyle = (pressed: boolean) => [
    styles.base,
    variant === 'primary' && styles.primary,
    variant === 'primary' && pressed && styles.primaryPressed,
    variant === 'darkOutline' && styles.darkOutline,
    variant === 'creamOutline' && styles.creamOutline,
    pressed && styles.pressedScale,
  ];

  const textStyle = [
    styles.label,
    variant === 'primary' && styles.labelPrimary,
    variant === 'darkOutline' && styles.labelDarkOutline,
    variant === 'creamOutline' && styles.labelCreamOutline,
  ];

  if (href) {
    return (
      <Link
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        asChild
      >
        <Pressable
          onPress={onPress}
          accessibilityRole="link"
          accessibilityLabel={accessibilityLabel ?? label}
          style={StyleSheet.flatten(buttonStyle(false))}
        >
          <Text style={textStyle}>{label}</Text>
        </Pressable>
      </Link>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      style={({ pressed }) => buttonStyle(pressed)}
    >
      <Text style={textStyle}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: LAYOUT.minTouchTarget,
    minWidth: LAYOUT.minTouchTarget,
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    maxWidth: '100%',
  },
  primary: {
    backgroundColor: COLORS.orangeCta,
  },
  primaryPressed: {
    backgroundColor: COLORS.orangeCtaPressed,
  },
  darkOutline: {
    backgroundColor: 'rgba(22, 14, 9, 0.72)',
    borderWidth: 1.5,
    borderColor: COLORS.goldAccent,
  },
  creamOutline: {
    backgroundColor: COLORS.creamElevated,
    borderWidth: 1.5,
    borderColor: COLORS.brownDark,
  },
  pressedScale: {
    opacity: 0.9,
  },
  label: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
    flexShrink: 1,
  },
  labelPrimary: {
    color: COLORS.headerBg,
    fontWeight: '800',
  },
  labelDarkOutline: {
    color: COLORS.goldAccent,
  },
  labelCreamOutline: {
    color: COLORS.brownDark,
  },
});
