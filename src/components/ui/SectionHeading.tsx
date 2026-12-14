import { Pressable, StyleSheet, Text, View } from 'react-native';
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
          <View style={styles.underline} />
        </View>
        {actionLabel && actionHref ? (
          <Link
            href={actionHref}
            target={actionExternal ? '_blank' : undefined}
            rel={actionExternal ? 'noopener noreferrer' : undefined}
            asChild
          >
            <Pressable style={styles.actionBtn} accessibilityRole="link">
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
    gap: 6,
    flexShrink: 1,
    minWidth: 0,
  },
  title: {
    fontFamily: FONTS.sans,
    fontSize: 28,
    lineHeight: 33,
    fontWeight: '800',
    letterSpacing: -0.5,
    color: COLORS.inkPrimary,
    flexShrink: 1,
  },
  titleLight: {
    color: COLORS.white,
  },
  underline: {
    width: 68,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.orangeCta,
  },
  subtitle: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    lineHeight: 22,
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
  },
  actionTextLight: {
    color: COLORS.goldAccent,
  },
});
