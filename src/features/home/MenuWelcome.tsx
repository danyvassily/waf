import { useEffect, useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ActionButton } from '@/components/ui/ActionButton';
import { FEATURED_MENU_ITEMS } from '@/data/menu';
import { COLORS, FONTS, LAYOUT, RADII, SHADOWS, SPACING } from '@/design/tokens';
import { DishPhoto, part } from '@/features/menu/FlyerPhoto';
import { ROUTES } from '@/lib/routes';

const sessionKey = 'west-africa:menu-welcome';
const webBackdropAttrs = { dataSet: { wafModalBackdrop: 'true' } } as object;
let shownInPage = false;

export function MenuWelcome() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (Platform.OS !== 'web' || shownInPage || window.location.hash) return;
    const frame = window.requestAnimationFrame(() => {
      try {
        if (window.sessionStorage.getItem(sessionKey)) return;
        window.sessionStorage.setItem(sessionKey, '1');
      } catch {
        // Si le stockage est bloqué, garder le choix pendant la navigation en cours.
      }
      shownInPage = true;
      setOpen(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (!open) return null;

  return (
    <Modal transparent onRequestClose={close} aria-label="Bienvenue chez West Africa">
      <View style={styles.backdrop} {...webBackdropAttrs}>
        <View nativeID="bienvenue" style={[styles.panel, SHADOWS.cardStrong]}>
          <ScrollView contentContainerStyle={styles.content}>
            <View aria-hidden {...part('dishes')}>
              <View {...part('trim')} />
              {FEATURED_MENU_ITEMS.slice(0, 3).map((dish) => (
                <DishPhoto key={dish.id} item={dish} filtered={false} />
              ))}
            </View>
            <Text style={styles.welcome}>Bienvenue chez</Text>
            <Text accessibilityRole="header" aria-level={2} style={styles.title}>
              West Africa
            </Text>
            <Text style={styles.subtitle}>Afro Street Food · Fait maison</Text>
            <View style={styles.action}>
              <ActionButton
                label="Voir la carte →"
                accessibilityLabel="Voir la carte"
                href={ROUTES.menu}
                onPress={close}
              />
            </View>
            <Pressable accessibilityRole="button" onPress={close} style={styles.continue}>
              <Text style={styles.continueText}>Continuer sur l’accueil</Text>
            </Pressable>
          </ScrollView>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Fermer la fenêtre d’accueil"
            onPress={close}
            style={styles.close}
          >
            <Text style={styles.cross}>×</Text>
          </Pressable>
        </View>
        <View aria-hidden onPointerUp={close} style={StyleSheet.absoluteFill} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(14, 8, 5, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.md,
  },
  panel: {
    width: '100%',
    maxWidth: 440,
    maxHeight: '100%',
    zIndex: 1,
    backgroundColor: COLORS.creamElevated,
    borderRadius: RADII.md,
    overflow: 'hidden',
  },
  content: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: SPACING.md,
  },
  welcome: {
    fontFamily: FONTS.sans,
    color: COLORS.redLink,
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  title: {
    fontFamily: FONTS.serif,
    color: COLORS.inkPrimary,
    fontSize: 39,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: FONTS.sans,
    color: COLORS.inkSecondary,
    fontWeight: '600',
    fontSize: 15,
    textAlign: 'center',
    marginTop: SPACING.xs,
    paddingHorizontal: SPACING.sm,
  },
  action: { marginTop: SPACING.lg, marginBottom: SPACING.xs },
  continue: { minHeight: LAYOUT.minTouchTarget, justifyContent: 'center', paddingHorizontal: 10 },
  continueText: {
    color: COLORS.inkSecondary,
    fontFamily: FONTS.sans,
    fontWeight: '600',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  close: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: LAYOUT.minTouchTarget,
    height: LAYOUT.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cross: { fontSize: 30, lineHeight: 34, color: COLORS.inkPrimary },
});
