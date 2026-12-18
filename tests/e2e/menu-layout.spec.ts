import { expect, test, type Page } from '@playwright/test';
import { MENU_CATEGORIES, MENU_ITEMS } from '../../src/data/menu';
import { continueOnHome } from './welcome';

async function choose(page: Page, name: string) {
  const trigger = page.locator('[data-part="choose"]');
  if (await trigger.count()) await trigger.click();
  await page.getByRole('tab', { name, exact: true }).click();
}

async function checkLabels(page: Page, expected: number, context: string) {
  const items = page.locator('#carte [data-part="item"]');
  await expect(items).toHaveCount(expected);
  // A fixed-width button can fit the page while its text paints over the next dish.
  const problems = await items.evaluateAll((buttons) => {
    const errors: string[] = [];
    for (const button of buttons) {
      const area = button.getBoundingClientRect();
      if (area.left < -1 || area.right > innerWidth + 1) errors.push(button.textContent ?? '');
      for (const label of button.querySelectorAll(
        '[data-part="plateTitle"], [data-part="name"], [data-part="price"], [data-part="sauce"], [data-part="details"], [data-part="ingredients"]',
      )) {
        if (!label.getClientRects().length) continue;
        const range = document.createRange();
        range.selectNodeContents(label);
        const box = range.getBoundingClientRect();
        // Glyphs can overhang the line box by a couple of pixels.
        if (
          box.left < area.left - 3 ||
          box.right > area.right + 3 ||
          box.top < area.top - 3 ||
          box.bottom > area.bottom + 3 ||
          box.width === 0 ||
          box.height === 0
        ) {
          errors.push(
            `${label.textContent} (${Math.round(box.width)}×${Math.round(box.height)} dans ${Math.round(area.width)}×${Math.round(area.height)})`,
          );
        }
      }
    }
    return errors;
  });
  expect(problems, context).toEqual([]);
}

for (const width of [320, 393, 768, 1024, 1440, 3384]) {
  test(`menu • labels stay inside their dish after every filter at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: width === 3384 ? 1350 : 852 });
    await page.goto('/carte', { waitUntil: 'networkidle' });
    await checkLabels(page, MENU_ITEMS.length, 'full menu');
    const hint = page.locator('[data-part="hint"]');
    await expect(hint).toBeVisible();
    await expect(page.locator('[data-part="ingredients"]')).toHaveCount(10);
    for (const category of MENU_CATEGORIES) {
      await choose(page, category.shortLabel);
      await expect(hint).toBeVisible();
      await checkLabels(
        page,
        MENU_ITEMS.filter((item) => item.category === category.id).length,
        category.label,
      );
      if (category.shortLabel === 'Plats') {
        await expect(page.locator('[data-part=plateTitle]')).toHaveCount(10);
        await page.getByRole('button', { name: /^Yassa-poulet/ }).getByText('Ingrédients').click();
        await expect(page.getByRole('dialog')).toContainText('olives');
        await page.keyboard.press('Escape');
        await expect(page.getByRole('dialog')).toHaveCount(0);
        await page.getByRole('button', { name: 'Afficher toute la carte' }).click();
        await expect(page.locator('#categories-carte')).toBeInViewport();
        await expect(page.locator('#categories-carte :focus')).toHaveCount(1);
        await checkLabels(page, MENU_ITEMS.length, 'back to the top of the menu');
      }
    }
    await choose(page, 'Toute la carte');
    await checkLabels(page, MENU_ITEMS.length, 'reset');
  });
}

test('menu • keyboard, empty combination, reset and fallback font', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/carte', { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: '#carte { --tall: Arial, sans-serif; }' });
  await checkLabels(page, MENU_ITEMS.length, 'fallback font');
  const trigger = page.locator('[data-part=choose]');
  await trigger.press('Enter');
  await page.getByRole('tab', { name: 'Toute la carte' }).press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Plats', exact: true })).toBeFocused();
  await page.keyboard.press('Space');
  await expect(trigger).toBeFocused();
  await checkLabels(page, 10, 'filtered fallback');
  const veg = page.getByRole('checkbox');
  await veg.press('Space');
  await expect(veg).toBeChecked();
  await expect(page.getByText('Aucun plat ne correspond à ces filtres.')).toBeVisible();
  await expect(page.locator('[data-part="hint"]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Afficher toute la carte' }).click();
  await expect(veg).not.toBeChecked();
  await checkLabels(page, MENU_ITEMS.length, 'clear both filters');
});

test('home • featured dishes adapt to viewport and support keyboard, wrap, details and reduced motion', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'networkidle' });
  await continueOnHome(page);
  const region = page.locator('#incontournables');
  const dishes = region.getByRole('button', { name: /Voir les ingrédients/ });
  await expect(region.getByText('Cliquez sur', { exact: true })).toBeVisible();
  await expect(region.getByText('Touchez', { exact: true })).toBeHidden();
  await expect(region.getByRole('button', { name: 'Lancer le défilement' })).toBeVisible();
  for (const [width, count] of [
    [1440, 3],
    [1024, 3],
    [768, 2],
    [600, 2],
    [393, 1],
    [320, 1],
  ] as const) {
    await page.setViewportSize({ width, height: 852 });
    await expect(dishes).toHaveCount(count);
    await expect(region.locator('[data-part="ingredients"]')).toHaveCount(count);
    await expect(region.locator('[data-part="photo"]')).toHaveCount(count);
    await expect
      .poll(() =>
        region.locator('[data-part="photo"]').evaluateAll((photos) =>
          photos.every((el) => {
            const r = el.getBoundingClientRect();
            return r.left >= 0 && r.right <= innerWidth && r.width >= 230 && r.height >= 230;
          }),
        ),
      )
      .toBe(true);
  }
  await region.getByRole('button', { name: 'Plat précédent' }).press('Enter');
  await expect(dishes.first()).toHaveAccessibleName(/^Attiéké poisson/);
  await region.getByRole('button', { name: 'Plat suivant' }).press('Enter');
  await expect(dishes.first()).toHaveAccessibleName(/^Thiéb rouge - poulet/);
  await dishes.first().press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('chou et carottes');
  await expect(dialog.locator('a[href^="tel:"]')).toHaveAttribute('href', 'tel:+33380513055');
  await page.keyboard.press('Escape');
  await expect(dishes.first()).toBeFocused();
  await region.getByRole('link', { name: /Voir toute la carte/ }).click();
  await expect(page).toHaveURL(/\/carte$/);
});

test.describe('home • gestures', () => {
  test.use({ hasTouch: true });
  test('touch guidance and ingredient labels open the correct dish on both pages', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 393, height: 852 });
    for (const [route, name] of [
      ['/', 'Thiéb rouge - poulet'],
      ['/carte', 'Mafé poulet'],
    ] as const) {
      await page.goto(route, { waitUntil: 'networkidle' });
      if (route === '/') await continueOnHome(page);
      await expect(page.getByText('Touchez', { exact: true })).toBeVisible();
      await expect(page.getByText('Cliquez sur', { exact: true })).toBeHidden();
      const dish = page.getByRole('button', { name: new RegExp('^' + name + ',') });
      await dish.getByText('Ingrédients', { exact: true }).tap();
      await expect(page.getByRole('dialog')).toHaveAccessibleName(name);
      await page.getByRole('button', { name: 'Fermer les détails du plat' }).tap();
      await expect(page.getByRole('dialog')).toHaveCount(0);
    }
    await choose(page, 'Boissons');
    await expect(page.locator('[data-part="hint"]')).toContainText('une boisson pour voir sa fiche');
  });

  test('horizontal swipe advances without opening a dish, vertical movement keeps the slide', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 393, height: 852 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await continueOnHome(page);
    const region = page.locator('#incontournables');
    await region.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    const dish = region.getByRole('button', { name: /Voir les ingrédients/ }).first();
    const swipe = async (x: number, y: number) => {
      // Synthetic touches do not infer page coordinates from client coordinates in all engines.
      const point = (pageX: number, pageY: number) => ({
        identifier: 1,
        clientX: pageX,
        clientY: pageY,
        pageX,
        pageY,
      });
      const start = point(280, 360);
      await dish.dispatchEvent('touchstart', { touches: [start], changedTouches: [start] });
      await dish.dispatchEvent('touchend', {
        touches: [],
        changedTouches: [point(x, y)],
      });
    };
    await swipe(250, 160);
    await expect(dish).toHaveAccessibleName(/^Thiéb rouge - poulet/);
    await swipe(80, 370);
    await expect(dish).toHaveAccessibleName(/^Yassa-poulet/);
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });
});

test('home • automatic rotation and pause', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 393, height: 852 });
  await page.goto('/', { waitUntil: 'networkidle' });
  await continueOnHome(page);
  await page.mouse.move(0, 0);
  const region = page.locator('#incontournables');
  await region.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await expect(region.getByText('02 / 05')).toBeVisible({ timeout: 11500 });
  await region.getByRole('button', { name: 'Suspendre le défilement' }).click();
  await expect(region.getByRole('button', { name: 'Lancer le défilement' })).toBeVisible();
  await expect(region.getByRole('button', { name: /^Yassa-poulet/ })).toBeInViewport();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(7300);
  await expect(region.getByText('02 / 05')).toBeVisible();
});

test('mobile • footer anchors and modal hours scroll into view', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/carte', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /^Yassa-poulet/ }).click();
  await page
    .getByRole('dialog')
    .getByRole('link', { name: /Horaires/ })
    .click();
  await expect(page.locator('#horaires')).toBeInViewport();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  for (const id of ['contact', 'histoire', 'contact', 'contact']) {
    await page.locator(`a[href="/a-propos#${id}"]`).last().click();
    await expect(page.locator('#' + id)).toBeInViewport();
  }
});
