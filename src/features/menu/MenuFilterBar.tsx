import { useRef, useState, type ComponentRef } from 'react';
import { useResponsive } from '@/hooks/useResponsive';
import { Platform, Pressable, Text, View, type KeyDownEvent } from 'react-native';
import { MENU_CATEGORIES } from '@/data/menu';
import type { MenuCategoryId } from '@/data/types';
import { part } from './FlyerPhoto';

export type MenuFilterValue = 'all' | MenuCategoryId;
const tabs = [{ id: 'all', shortLabel: 'Toute la carte' } as const, ...MENU_CATEGORIES];

interface MenuFilterBarProps {
  readonly activeCategory: MenuFilterValue;
  readonly vegetarianOnly: boolean;
  readonly onSelectCategory: (category: MenuFilterValue) => void;
  readonly onToggleVegetarian: () => void;
}

export function MenuFilterBar({
  activeCategory,
  vegetarianOnly,
  onSelectCategory,
  onToggleVegetarian,
}: MenuFilterBarProps) {
  const { isMobile } = useResponsive();
  const [expanded, setExpanded] = useState(false);
  const trigger = useRef<ComponentRef<typeof Pressable>>(null);
  function close() {
    setExpanded(false);
    trigger.current?.focus();
  }
  function select(id: MenuFilterValue) {
    onSelectCategory(id);
    if (isMobile) close();
  }
  // Pressable gère Entrée, mais réserve Espace aux éléments de rôle button.
  function handleKey(event: KeyDownEvent, index?: number) {
    if (Platform.OS !== 'web') return;
    const { key, repeat } = event.nativeEvent;
    if (key === ' ') {
      event.preventDefault();
      if (repeat) return;
      const tab = index !== undefined ? tabs[index] : undefined;
      if (tab) select(tab.id);
      else onToggleVegetarian();
    } else if (index !== undefined) {
      if (key === 'Escape' && expanded) close();
      const positions: Record<string, number> = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      const next = positions[key];
      if (next !== undefined && event.currentTarget instanceof HTMLElement) {
        event.preventDefault();
        const siblings =
          event.currentTarget.parentElement?.querySelectorAll<HTMLElement>('[role="tab"]');
        siblings?.[next]?.focus();
      }
    }
  }
  return (
    <View nativeID="categories-carte" {...part('filters')}>
      {isMobile && (
        <Pressable
          ref={trigger}
          {...part('choose')}
          accessibilityRole="button"
          aria-expanded={expanded}
          onPress={() => setExpanded(!expanded)}
        >
          <Text>
            {tabs.find((tab) => tab.id === activeCategory)?.shortLabel} {expanded ? '−' : '▾'}
          </Text>
        </Pressable>
      )}
      {(!isMobile || expanded) && (
        <View
          {...part('categories')}
          accessibilityRole="tablist"
          aria-label="Catégories de la carte"
        >
          {tabs.map(({ id, shortLabel }, index) => (
            <Pressable
              key={id}
              accessibilityRole="tab"
              aria-selected={activeCategory === id}
              onPress={() => select(id)}
              onKeyDown={(event) => handleKey(event, index)}
              {...part('tab')}
            >
              <Text>{shortLabel}</Text>
            </Pressable>
          ))}
        </View>
      )}
      <Pressable
        onPress={onToggleVegetarian}
        onKeyDown={handleKey}
        accessibilityRole="checkbox"
        aria-checked={vegetarianOnly}
        {...part('veg')}
      >
        <Text>Végétarien</Text>
      </Pressable>
    </View>
  );
}
