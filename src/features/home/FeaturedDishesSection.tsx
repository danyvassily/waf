import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Animated, Easing, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FEATURED_MENU_ITEMS as dishes } from '@/data/menu';
import type { MenuItem } from '@/data/types';
import { COLORS, FONTS, LAYOUT, SPACING } from '@/design/tokens';
import { DishPhoto } from '@/features/menu/FlyerPhoto';
import { IngredientsHint, IngredientsLabel } from '@/features/menu/IngredientsHint';
import { MenuDetailModal } from '@/features/menu/MenuDetailModal';
import { useResponsive } from '@/hooks/useResponsive';
import { ROUTES } from '@/lib/routes';

const INTERVAL = 6500;
const wrap = (index: number) => (index + dishes.length) % dishes.length;

export function FeaturedDishesSection() {
  const { width, containerPadding } = useResponsive();
  const columns = width >= 1024 ? 3 : width >= 600 ? 2 : 1;
  const [first, setFirst] = useState(0);
  const [direction, setDirection] = useState<-1 | 0 | 1>(0);
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [progress] = useState(() => new Animated.Value(0));
  const reducedMotion = useRef(true);
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const region = document.getElementById('incontournables');
    if (!region) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      reducedMotion.current = preference.matches;
      setPlaying(!preference.matches);
    };
    syncMotion();
    let onScreen = false;
    const syncVisibility = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = Boolean(entry?.isIntersecting);
      syncVisibility();
    });
    observer.observe(region);
    preference.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  useEffect(() => {
    if (!playing || !visible || hovered || direction || selected) return;
    const timer = setTimeout(() => setDirection(1), INTERVAL);
    return () => clearTimeout(timer);
  }, [playing, visible, hovered, direction, selected, first]);

  useLayoutEffect(() => {
    if (!direction) return;
    progress.setValue(0);
    const slide = Animated.timing(progress, {
      toValue: 1,
      duration: reducedMotion.current ? 0 : 460,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: false,
    });
    slide.start(({ finished }) => {
      if (finished) {
        setFirst((index) => wrap(index + direction));
        setDirection(0);
      }
    });
    return () => slide.stop();
  }, [direction, progress]);

  function step(delta: -1 | 1) {
    setPlaying(false);
    if (!direction) setDirection(delta);
  }

  // Include just the incoming dish while sliding, so wrapping has no empty slot.
  const shift = `-${100 / columns}%`;
  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: direction > 0 ? ['0%', shift] : [shift, '0%'],
  });
  const start = direction === -1 ? first - 1 : first;
  const slides = Array.from(
    { length: columns + (direction ? 1 : 0) },
    (_, index) => dishes[wrap(start + index)]!,
  );
  const imageWidth = Math.min(
    326,
    (Math.min(width, LAYOUT.maxContentWidth) - containerPadding * 2) / columns - 42,
  );

  return (
    <View
      nativeID="incontournables"
      style={[styles.section, { paddingHorizontal: containerPadding }]}
    >
      <SectionHeading
        title="Nos incontournables"
        actionLabel="Voir toute la carte"
        actionHref={ROUTES.menu}
      />
      <IngredientsHint />
      <View
        style={styles.window}
        onTouchStart={({ nativeEvent }) => {
          const point = nativeEvent.touches[0];
          touch.current =
            nativeEvent.touches.length === 1 && point ? { x: point.pageX, y: point.pageY } : null;
        }}
        onTouchEnd={({ nativeEvent }) => {
          const point = nativeEvent.changedTouches[0];
          if (!point || !touch.current) return;
          const dx = point.pageX - touch.current.x;
          const dy = point.pageY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
        }}
      >
        <Animated.View style={[styles.track, direction !== 0 && { transform: [{ translateX }] }]}>
          {slides.map((dish, index) => (
            <Pressable
              key={dish.id}
              accessibilityRole="button"
              accessibilityLabel={`${dish.name}, ${(dish.priceCents / 100).toFixed(2).replace('.', ',')} €. Voir les ingrédients`}
              aria-hidden={direction === -1 ? index === 0 : index === columns}
              tabIndex={direction ? -1 : 0}
              onFocus={() => setPlaying(false)}
              onHoverIn={() => setHovered(true)}
              onHoverOut={() => setHovered(false)}
              onPress={() => {
                if (!direction) {
                  setPlaying(false);
                  setSelected(dish);
                }
              }}
              style={[styles.dish, { width: `${100 / columns}%` }]}
            >
              <View style={[styles.plate, { width: imageWidth }]}>
                <DishPhoto item={dish} filtered={false} />
                <View style={styles.ticket}>
                  <Text style={styles.price}>
                    {(dish.priceCents / 100).toFixed(2).replace('.', ',')} €
                  </Text>
                </View>
              </View>
              <View style={[styles.caption, { minHeight: imageWidth < 300 ? 134 : 104 }]}>
                <Text style={styles.name}>{dish.name}</Text>
                <Text style={styles.description}>{dish.description}</Text>
              </View>
              <IngredientsLabel />
            </Pressable>
          ))}
        </Animated.View>
      </View>
      <View style={styles.controls}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Plat précédent"
          onPress={() => step(-1)}
          style={styles.control}
        >
          <Text style={styles.arrow}>←</Text>
        </Pressable>
        <Text style={styles.count} aria-live={playing ? 'off' : 'polite'}>
          {String(first + 1).padStart(2, '0')} / {String(dishes.length).padStart(2, '0')}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Plat suivant"
          onPress={() => step(1)}
          style={styles.control}
        >
          <Text style={styles.arrow}>→</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={playing ? 'Suspendre le défilement' : 'Lancer le défilement'}
          onPress={() => setPlaying(!playing)}
          style={styles.control}
        >
          <Text style={styles.play}>{playing ? 'Ⅱ' : '▶'}</Text>
        </Pressable>
      </View>
      <MenuDetailModal item={selected} onClose={() => setSelected(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderWarm,
  },
  window: { overflow: 'hidden', width: '100%' },
  track: { flexDirection: 'row', width: '100%' },
  dish: {
    alignItems: 'center',
    flexShrink: 0,
    paddingHorizontal: SPACING.sm,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.md,
  },
  plate: { maxWidth: '96%', position: 'relative', marginBottom: SPACING.lg },
  ticket: {
    position: 'absolute',
    right: -4,
    bottom: '6%',
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: COLORS.menuOrange,
    transform: [{ rotate: '-6deg' }],
  },
  price: {
    fontFamily: FONTS.sans,
    fontWeight: '900',
    fontSize: 21,
    color: COLORS.inkPrimary,
    letterSpacing: -0.6,
  },
  caption: { alignItems: 'center', width: '100%' },
  name: {
    fontFamily: FONTS.serif,
    fontSize: 23,
    lineHeight: 30,
    fontWeight: '700',
    textAlign: 'center',
    color: COLORS.inkPrimary,
  },
  description: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.inkSecondary,
    textAlign: 'center',
    maxWidth: 335,
    marginTop: SPACING.xs,
  },
  controls: {
    flexDirection: 'row',
    gap: SPACING.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  control: { minHeight: 46, minWidth: 46, justifyContent: 'center', alignItems: 'center' },
  arrow: { fontSize: 29, lineHeight: 35, color: COLORS.inkPrimary },
  play: { fontSize: 17, fontWeight: '900', color: COLORS.orangeTextOnCream },
  count: {
    fontSize: 14,
    fontFamily: FONTS.sans,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
    color: COLORS.inkSecondary,
  },
});
