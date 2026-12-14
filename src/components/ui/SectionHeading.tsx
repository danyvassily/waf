import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, type Href } from 'expo-router';
import { COLORS, FONTS, SPACING } from '@/design/tokens';

interface SectionHeadingProps {
  readonly title: string;
  readonly subtitle?: string;
  readonly actionLabel?: string;
  readonly actionHref?: Href;
  readonly actionExternal?: boolean;
  readonly light?: boolean;
  readonly level?: 2 | 3;
}

export function SectionHeading({
  title,
  subtitle,
  actionLabel,
  actionHref,
  actionExternal = false,
  light = false,
  level = 2,
}: SectionHeadingProps) {
  const webLinkAttrs = Platform.OS === 'web' ? ({ dataSet: { wafLink: 'true' } } as object) : {};

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.titleBlock}>
          <Text
            accessibilityRole="header"
            aria-level={level}
            style={[styles.title, light && styles.titleLight]}
          >
            {title}
          </Text>
          <View style={styles.underlineRow} accessible={false}>
            <View style={styles.underlinePrimary} />
            <View style={styles.underlineGold} />
          </View>
        </View>
        {actionLabel && actionHref ? (
          <Link
            href={actionHref}
            target={actionExternal ? '_blank' : undefined}
            rel={actionExternal ? 'noopener noreferrer' : undefined}
            asChild
          >
            <Pressable
              {...webLinkAttrs}
              style={StyleSheet.flatten([styles.actionBtn])}
              accessibilityRole="link"
            >
              <Text style={[styles.actionText, light && styles.actionTextLight]}>
                {actionLabel} →
              </Text>
            </Pressable>
          </Link>
        ) : null}
      </View>
      {subtitle ? (
        <Text style={[styles.subtitle, light && styles.subtitleLight]}>{subtitle}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: SPACING.xs,
    minWidth: 0,
  },
  topRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    minWidth: 0,
  },
  titleBlock: {
    gap: 8,
    flexShrink: 1,
    minWidth: 0,
  },
  title: {
    fontFamily: FONTS.serif,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '700',
    letterSpacing: -0.3,
    color: COLORS.inkPrimary,
    flexShrink: 1,
  },
  titleLight: {
    color: COLORS.white,
  },
  underlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  underlinePrimary: {
    width: 48,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.orangeCta,
  },
  underlineGold: {
    width: 14,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.goldAccent,
  },
  subtitle: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    lineHeight: 23,
    color: COLORS.inkSecondary,
    flexShrink: 1,
  },
  subtitleLight: {
    color: COLORS.whiteMuted,
  },
  actionBtn: {
    minHeight: 44,
    justifyContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  actionText: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.redLink,
    letterSpacing: 0.2,
  },
  actionTextLight: {
    color: COLORS.goldAccent,
  },
});
