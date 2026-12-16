import { describe, expect, it } from 'vitest';
import { ASSET_REGISTRY } from '@/lib/assetRegistry';
import {
  FEATURED_MENU_ITEMS,
  formatPrice,
  getMenuItemsByCategory,
  MENU_CATEGORIES,
  MENU_ITEMS,
} from '@/data/menu';

describe('menu catalog contract', () => {
  it('covers all 10 required categories with at least one item each', () => {
    expect(MENU_CATEGORIES).toHaveLength(10);
    for (const category of MENU_CATEGORIES) {
      expect(getMenuItemsByCategory(category.id).length).toBeGreaterThan(0);
    }
  });

  it('has unique item IDs and slugs with positive prices', () => {
    const ids = new Set(MENU_ITEMS.map((item) => item.id));
    const slugs = new Set(MENU_ITEMS.map((item) => item.slug));
    expect(ids.size).toBe(MENU_ITEMS.length);
    expect(slugs.size).toBe(MENU_ITEMS.length);
    for (const item of MENU_ITEMS) {
      expect(item.priceCents).toBeGreaterThan(0);
    }
  });

  it('references only registered assets and never duplicates Pastels Thon photo for Viande Hachée', () => {
    const validIds = new Set(Object.keys(ASSET_REGISTRY));
    for (const item of MENU_ITEMS) {
      if (item.imageId) {
        expect(validIds.has(item.imageId)).toBe(true);
      }
    }
    const pastelsViande = MENU_ITEMS.find((item) => item.id === 'pastels-viande-hachee');
    expect(pastelsViande).toBeDefined();
    expect(pastelsViande?.imageId).toBeUndefined();
  });

  it('uses the correct rice, vegetables and olives for each recipe', () => {
    const description = (id: string) => MENU_ITEMS.find((item) => item.id === id)?.description;
    for (const id of ['thieb-rouge-poulet', 'thieb-rouge-boeuf']) {
      expect(description(id)).toContain('riz cassé rouge');
    }
    expect(description('thieb-blanc-poisson')).toContain('riz cassé blanc');
    for (const id of ['thieb-rouge-poulet', 'thieb-rouge-boeuf', 'thieb-blanc-poisson']) {
      expect(description(id)).toMatch(/chou.*carottes/);
    }
    for (const id of ['mafe-poulet', 'mafe-boeuf', 'yassa-poulet']) {
      expect(description(id)).toContain('riz blanc parfumé');
      expect(description(id)).not.toMatch(/chou|carotte/i);
    }
    const withOlives = MENU_ITEMS.filter((item) => item.description?.includes('olives'));
    expect(withOlives.map((item) => item.id)).toEqual(['yassa-poulet']);
    expect(description('degue')).toMatch(/mil.*yaourt/);
    expect(description('degue')).not.toMatch(/olive|coco/i);
  });

  it('exposes featured dishes and formats euro prices cleanly', () => {
    expect(FEATURED_MENU_ITEMS.length).toBeGreaterThanOrEqual(4);
    expect(formatPrice(1400)).toBe('14 € 00');
    expect(formatPrice(450)).toBe('4 € 50');
    expect(formatPrice(50)).toBe('0 € 50');
  });
});
