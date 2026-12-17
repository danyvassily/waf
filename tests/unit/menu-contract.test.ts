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

  it('uses registered assets and the same approved photo for both pastels', () => {
    const validIds = new Set(Object.keys(ASSET_REGISTRY));
    for (const item of MENU_ITEMS) {
      if (item.imageId) {
        expect(validIds.has(item.imageId)).toBe(true);
      }
    }
    const pastelsViande = MENU_ITEMS.find((item) => item.id === 'pastels-viande-hachee');
    expect(pastelsViande).toBeDefined();
    const pastelsThon = MENU_ITEMS.find((item) => item.id === 'pastels-thon-4');
    expect(pastelsThon?.imageId).toBe('food-pastels-thon');
    expect(pastelsViande?.imageId).toBe(pastelsThon?.imageId);
    expect(pastelsViande?.description).toContain('viande hachée');
    expect(pastelsViande?.priceCents).toBe(750);
    expect(pastelsThon?.priceCents).toBe(650);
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

  it('distinguishes the chicken cuts, attiéké toppings and three choices for Afro Veggie', () => {
    const item = (id: string) => MENU_ITEMS.find((dish) => dish.id === id);
    expect(item('thieb-rouge-poulet')?.name).toBe('Thiéb rouge - poulet');
    expect(item('yassa-poulet')?.name).toBe('Yassa-poulet');
    expect(item('mafe-poulet')?.name).toBe('Mafé – cuisse de poulet');
    for (const id of ['thieb-rouge-poulet', 'mafe-poulet', 'yassa-poulet']) {
      expect(item(id)?.description).toMatch(/cuisse de poulet/i);
    }
    for (const id of ['attieke-poulet', 'attieke-poisson']) {
      expect(item(id)?.description).toMatch(
        /oignons caramélisés.*concombres, tomates et oignons rouges/,
      );
    }
    expect(item('attieke-poulet')?.description).toContain('Cuisse de poulet');
    expect(item('attieke-poisson')?.description).toContain('Poisson cuit');
    const veggie = item('assiette-afro-veggie');
    expect(veggie?.description).toBe(
      'Un plat complet et savoureux 100% végétarien inspiré des saveurs africaines',
    );
    expect(veggie?.composition).toEqual([
      { label: 'Base au choix', value: 'Riz blanc ou riz cassé rouge' },
      { label: 'Accompagnements', value: 'Banane plantain, légumes (carottes, chou)...' },
      { label: 'Sauce au choix', value: 'Sauce tomate épicée, sauce arachide, sauce oignons' },
    ]);
  });

  it('keeps still water separate and offers four distinct tiramisus at the confirmed price', () => {
    expect(MENU_ITEMS.find((dish) => dish.id === 'eau-plate')?.priceCents).toBe(100);
    expect(MENU_ITEMS.find((dish) => dish.id === 'eau-gazeuse')?.priceCents).toBe(200);
    const tiramisus = MENU_ITEMS.filter((dish) => dish.id.startsWith('tiramisu-'));
    expect(tiramisus).toHaveLength(4);
    expect(tiramisus.map((dish) => dish.name)).toContain('Tiramisu spéculoos');
    expect(tiramisus.map((dish) => dish.name)).toContain('Tiramisu Nutella');
    for (const dish of tiramisus) expect(dish.priceCents).toBe(450);
  });

  it('exposes featured dishes and formats euro prices cleanly', () => {
    expect(FEATURED_MENU_ITEMS.length).toBeGreaterThanOrEqual(4);
    expect(formatPrice(1400)).toBe('14 € 00');
    expect(formatPrice(450)).toBe('4 € 50');
    expect(formatPrice(50)).toBe('0 € 50');
  });
});
