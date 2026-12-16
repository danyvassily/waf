import { useState } from 'react';
import { useResponsive } from '@/hooks/useResponsive';
import { Pressable, Text, View } from 'react-native';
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
  return (
    <View {...part('filters')}>
      {isMobile && (
        <Pressable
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
          {tabs.map(({ id, shortLabel }) => (
            <Pressable
              key={id}
              accessibilityRole="tab"
              aria-selected={activeCategory === id}
              onPress={() => {
                onSelectCategory(id);
                setExpanded(false);
              }}
              {...part('tab')}
            >
              <Text>{shortLabel}</Text>
            </Pressable>
          ))}
        </View>
      )}
      <Pressable
        onPress={onToggleVegetarian}
        accessibilityRole="checkbox"
        aria-checked={vegetarianOnly}
        {...part('veg')}
      >
        <Text>Végétarien</Text>
      </Pressable>
    </View>
  );
}
