import { useEffect, useRef } from 'react';
import { Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ActionButton } from '@/components/ui/ActionButton';
import { OrderButton } from '@/components/ui/OrderButton';
import { AfricanFrieze } from '@/components/ui/AfricanFrieze';
import { CircularDishImage } from '@/components/ui/CircularDishImage';
import { useResponsive } from '@/hooks/useResponsive';
import { MENU_CATEGORIES } from '@/data/menu';
import type { MenuItem } from '@/data/types';
import { COLORS, FONTS, LAYOUT, RADII, SHADOWS, SPACING } from '@/design/tokens';
import type { AssetId } from '@/lib/assetRegistry';
import { ANCHORS } from '@/lib/routes';
import type { Href } from 'expo-router';
import { MenuComposition } from './MenuComposition';

interface MenuDetailModalProps {
  readonly item: MenuItem | null;
  readonly onClose: () => void;
}

export function MenuDetailModal({ item, onClose }: MenuDetailModalProps) {
  const { isMobile, isTiny, height } = useResponsive();
  const compact = isTiny || height < 650;
  const openerRef = useRef<{ focus?: () => void } | null>(null);
  const closeButtonRef = useRef<{ focus?: () => void } | null>(null);
  const webBackdropAttrs =
    Platform.OS === 'web' ? ({ dataSet: { wafModalBackdrop: 'true' } } as object) : {};

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') {
      return;
    }
    if (item) {
      if (!openerRef.current) {
        openerRef.current = document.activeElement as unknown as { focus?: () => void } | null;
      }
      const frame = window.requestAnimationFrame(() => closeButtonRef.current?.focus?.());
      return () => window.cancelAnimationFrame(frame);
    } else if (openerRef.current) {
      openerRef.current.focus?.();
      openerRef.current = null;
    }
    return undefined;
  }, [item]);

  useEffect(() => {
    if (!item || Platform.OS !== 'web' || typeof window === 'undefined') {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) {
    return null;
  }

  const categoryLabel =
    MENU_CATEGORIES.find((cat) => cat.id === item.category)?.label ?? item.category;

  return (
    <Modal
      visible={Boolean(item)}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      accessibilityViewIsModal
      aria-label={item.name}
    >
      <View {...webBackdropAttrs} style={styles.backdrop}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityLabel="Fermer la fiche plat"
          accessibilityRole="button"
        />
        <View style={[styles.dialog, compact && styles.compactDialog, SHADOWS.cardStrong]}>
          <AfricanFrieze height={8} />
          <View style={[styles.topBar, compact && styles.compactBar]}>
            <Text style={styles.categoryTag}>{categoryLabel}</Text>
            <Pressable
              ref={(node) => {
                closeButtonRef.current = node as unknown as { focus?: () => void } | null;
              }}
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Fermer les détails du plat"
              style={({ pressed }) => [styles.closeBtn, pressed && styles.closeBtnPressed]}
            >
              <Text style={styles.closeBtnText}>✕ Fermer</Text>
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={[styles.dialogContent, compact && styles.compactContent]}
          >
            <View style={styles.heroRow}>
              {item.imageId ? (
                <CircularDishImage
                  imageId={item.imageId as AssetId}
                  size={isTiny ? 84 : isMobile ? 112 : 156}
                  ringColor={COLORS.white}
                />
              ) : null}
              <View style={styles.titleCol}>
                <Text
                  accessibilityRole="header"
                  aria-level={2}
                  style={[styles.title, compact && styles.compactTitle]}
                >
                  {item.name}
                </Text>
                <View style={styles.pricePill}>
                  <Text style={styles.priceText}>
                    {(item.priceCents / 100).toFixed(2).replace('.', ',')} €
                  </Text>
                </View>
                {item.isVegetarian && !item.composition ? (
                  <View style={styles.vegPill}>
                    <Text style={styles.vegPillText}>100 % végétarien</Text>
                  </View>
                ) : null}
              </View>
            </View>

            {item.availabilityNote && (
              <Text style={styles.availability}>{item.availabilityNote}</Text>
            )}
            {item.description ? (
              <Text style={[styles.description, item.composition && styles.intro]}>
                {item.description}
              </Text>
            ) : null}
            {item.composition && <MenuComposition rows={item.composition} />}

            {item.allergens && item.allergens.length > 0 ? (
              <View style={styles.infoBox}>
                <Text style={styles.infoBoxTitle}>Allergènes signalés</Text>
                <Text style={styles.infoBoxBody}>
                  {item.allergens.join(' · ')} — Merci de confirmer toute allergie auprès de notre
                  équipe avant commande.
                </Text>
              </View>
            ) : (
              <View style={styles.infoBox}>
                <Text style={styles.infoBoxTitle}>Allergènes &amp; ingrédients</Text>
                <Text style={styles.infoBoxBody}>
                  En cas d’allergie ou d’intolérance, appelez-nous avant de commander.
                </Text>
              </View>
            )}

            {item.imageNote ? <Text style={styles.noteText}>{item.imageNote}</Text> : null}

            <View style={styles.actionsRow}>
              <OrderButton />
              <ActionButton
                label="Horaires &amp; accès à Dijon"
                href={ANCHORS.hours as Href}
                onPress={onClose}
                variant="creamOutline"
              />
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(14, 8, 5, 0.78)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.md,
  },
  dialog: {
    width: '100%',
    maxWidth: 560,
    maxHeight: '90%',
    backgroundColor: COLORS.white,
    borderRadius: RADII.sm,
    overflow: 'hidden',
  },
  compactDialog: { maxHeight: '100%' },
  compactContent: { padding: SPACING.md, gap: SPACING.sm },
  compactBar: { paddingHorizontal: SPACING.md, paddingTop: SPACING.sm },
  compactTitle: { fontSize: 24, lineHeight: 28 },
  dialogContent: {
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  topBar: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  categoryTag: {
    fontFamily: FONTS.sans,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: COLORS.orangeTextOnCream,
    flexShrink: 1,
  },
  closeBtn: {
    minHeight: LAYOUT.minTouchTarget,
    paddingHorizontal: 14,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    backgroundColor: COLORS.creamElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnPressed: {
    backgroundColor: COLORS.borderWarm,
  },
  closeBtnText: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.inkPrimary,
  },
  heroRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: SPACING.md,
  },
  titleCol: {
    flex: 1,
    minWidth: 120,
    gap: SPACING.xs,
  },
  title: {
    fontFamily: '"DIN Condensed", ' + FONTS.display,
    textTransform: 'uppercase',
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '700',
    color: COLORS.inkPrimary,
  },
  pricePill: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.menuOrange,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  priceText: {
    fontFamily: FONTS.sans,
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.inkPrimary,
  },
  vegPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(23, 132, 84, 0.14)',
    borderWidth: 1,
    borderColor: COLORS.tricolorGreen,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  vegPillText: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.greenTextOnCream,
  },
  availability: {
    fontFamily: FONTS.serif,
    fontSize: 21,
    lineHeight: 28,
    fontWeight: '700',
    color: COLORS.redLink,
  },
  description: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    lineHeight: 23,
    color: COLORS.inkPrimary,
  },
  intro: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  infoBox: {
    borderTopWidth: 1,
    borderTopColor: COLORS.borderWarm,
    paddingTop: SPACING.sm,
    gap: 4,
  },
  infoBoxTitle: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    color: COLORS.inkPrimary,
  },
  infoBoxBody: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.inkSecondary,
  },
  noteText: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    fontStyle: 'italic',
    color: COLORS.inkMuted,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
});
